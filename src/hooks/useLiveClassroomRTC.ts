import { useState, useEffect, useRef, useCallback } from 'react';
import { auth, buildAppAuthHeader } from '../lib/firebase';
import { getSuperAdminAuthHeader } from '../services/otaService';
import type {
  BoardStickerNote,
  ClassroomChatMessage,
  ClassroomConnectionState,
  ClassroomPeerState,
  ClassroomVideoQuality,
  WhiteboardGridMode,
  WhiteboardStroke,
} from '../types';

export interface UseLiveClassroomRTCOptions {
  roomId: string;
  userId: string;
  userName: string;
  role: 'student' | 'tutor';
  initialQuality?: ClassroomVideoQuality;
  initialDefaultMessages?: ClassroomChatMessage[];
  initialDefaultNotes?: BoardStickerNote[];
}

export interface UseLiveClassroomRTCResult {
  // Streams & media states
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  micOn: boolean;
  camOn: boolean;
  quality: ClassroomVideoQuality;
  facingMode: 'user' | 'environment';
  hasMultipleCameras: boolean;
  liveAudioLevel: number;
  mediaError: string | null;
  clearMediaError: () => void;

  // Connection & presence
  connectionState: ClassroomConnectionState;
  peerId: string | null;
  remotePeer: ClassroomPeerState | null;
  peers: ClassroomPeerState[];

  // Media controls
  toggleMic: () => Promise<void>;
  toggleCamera: () => Promise<void>;
  switchCamera: () => Promise<void>;
  setQualityPreset: (nextQuality: ClassroomVideoQuality) => Promise<void>;
  retryMediaConnection: () => void;

  // Real-time synced whiteboard & chat state
  strokes: WhiteboardStroke[];
  stickerNotes: BoardStickerNote[];
  gridMode: WhiteboardGridMode;
  chatMessages: ClassroomChatMessage[];

  // Real-time state emitters
  emitStroke: (stroke: WhiteboardStroke) => void;
  emitUndoStroke: (strokeId?: string) => void;
  emitClearBoard: () => void;
  emitUpsertNote: (note: BoardStickerNote) => void;
  emitDeleteNote: (noteId: string) => void;
  emitGridMode: (mode: WhiteboardGridMode) => void;
  emitChatMessage: (text: string, isFormula?: boolean) => void;
}

const DEFAULT_ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

function getVideoConstraints(
  quality: ClassroomVideoQuality,
  facingMode: 'user' | 'environment'
): MediaTrackConstraints | false {
  if (quality === 'audio-only') return false;
  if (quality === '480p') {
    return {
      facingMode,
      width: { ideal: 640, max: 640 },
      height: { ideal: 480, max: 480 },
      frameRate: { ideal: 24, max: 24 },
    };
  }
  // Data-Saver 240p default for Nigerian mobile networks
  return {
    facingMode,
    width: { ideal: 320, max: 320 },
    height: { ideal: 240, max: 240 },
    frameRate: { ideal: 15, max: 15 },
  };
}

function getMaxBitrateForQuality(quality: ClassroomVideoQuality): number {
  return quality === '480p' ? 550_000 : 180_000;
}

function buildClassroomWsUrl(params: {
  roomId: string;
  userId: string;
  userName: string;
  role: 'student' | 'tutor';
  micOn: boolean;
  camOn: boolean;
  quality: ClassroomVideoQuality;
}): string {
  const meta = (window as any).__SC_RUNTIME_META__ as { apiOrigin?: string } | undefined;
  const baseHttp = meta?.apiOrigin?.trim() || window.location.origin;
  const parsed = new URL(baseHttp);
  const wsProtocol = parsed.protocol === 'https:' ? 'wss:' : 'ws:';
  const query = new URLSearchParams({
    roomId: params.roomId,
    userId: params.userId,
    name: params.userName,
    role: params.role,
    micOn: String(params.micOn),
    camOn: String(params.camOn),
    quality: params.quality,
  });
  return `${wsProtocol}//${parsed.host}/ws/classroom?${query.toString()}`;
}

export function useLiveClassroomRTC(options: UseLiveClassroomRTCOptions): UseLiveClassroomRTCResult {
  const {
    roomId,
    userId,
    userName,
    role,
    initialQuality = '240p',
    initialDefaultMessages = [],
    initialDefaultNotes = [],
  } = options;

  // Privacy default: Student camera ALWAYS starts OFF; both tutor & student can toggle freely
  const [micOn, setMicOn] = useState<boolean>(false);
  const [camOn, setCamOn] = useState<boolean>(false);
  const [quality, setQuality] = useState<ClassroomVideoQuality>(initialQuality);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [hasMultipleCameras, setHasMultipleCameras] = useState<boolean>(false);
  const [liveAudioLevel, setLiveAudioLevel] = useState<number>(0);
  const [mediaError, setMediaError] = useState<string | null>(null);

  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);

  const [connectionState, setConnectionState] = useState<ClassroomConnectionState>('connecting');
  const [peerId, setPeerId] = useState<string | null>(null);
  const [peers, setPeers] = useState<ClassroomPeerState[]>([]);

  // Real-time synced whiteboard & chat state
  const [strokes, setStrokes] = useState<WhiteboardStroke[]>([]);
  const [stickerNotes, setStickerNotes] = useState<BoardStickerNote[]>(initialDefaultNotes);
  const [gridMode, setGridMode] = useState<WhiteboardGridMode>('graph');
  const [chatMessages, setChatMessages] = useState<ClassroomChatMessage[]>(initialDefaultMessages);

  // Mutable refs for WebSocket, PeerConnection, Audio Analyser & Perfect Negotiation
  const wsRef = useRef<WebSocket | null>(null);
  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const iceServersRef = useRef<RTCIceServer[]>(DEFAULT_ICE_SERVERS);
  const peerIdRef = useRef<string | null>(null);
  const remotePeerIdRef = useRef<string | null>(null);
  const isUnmountedRef = useRef<boolean>(false);
  const reconnectAttemptsRef = useRef<number>(0);
  const reconnectTimerRef = useRef<number | null>(null);
  const pendingIceCandidatesRef = useRef<RTCIceCandidateInit[]>([]);

  // Perfect Negotiation flags (student = polite, tutor = impolite)
  const isPolite = role === 'student';
  const makingOfferRef = useRef<boolean>(false);
  const ignoreOfferRef = useRef<boolean>(false);

  // Live media state refs for callbacks
  const micOnRef = useRef<boolean>(micOn);
  micOnRef.current = micOn;
  const camOnRef = useRef<boolean>(camOn);
  camOnRef.current = camOn;
  const qualityRef = useRef<ClassroomVideoQuality>(quality);
  qualityRef.current = quality;
  const facingModeRef = useRef<'user' | 'environment'>(facingMode);
  facingModeRef.current = facingMode;

  // Web Audio API level analyser refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioMeterRafRef = useRef<number | null>(null);

  const sendWs = useCallback((payload: Record<string, unknown>) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(payload));
      } catch {
        // Ignore transient send error
      }
    }
  }, []);

  const broadcastMediaState = useCallback(
    (nextMic: boolean, nextCam: boolean, nextQuality: ClassroomVideoQuality) => {
      sendWs({
        type: 'media:state',
        micOn: nextMic,
        camOn: nextCam,
        quality: nextQuality,
      });
    },
    [sendWs]
  );

  // Stop Web Audio level analyser cleanly
  const stopAudioMeter = useCallback(() => {
    if (audioMeterRafRef.current) {
      cancelAnimationFrame(audioMeterRafRef.current);
      audioMeterRafRef.current = null;
    }
    try {
      audioSourceRef.current?.disconnect();
    } catch {}
    audioSourceRef.current = null;
    analyserRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close().catch(() => {});
    }
    audioCtxRef.current = null;
    setLiveAudioLevel(0);
  }, []);

  // Start Web Audio level analyser on the real microphone track
  const startAudioMeter = useCallback(
    (stream: MediaStream) => {
      stopAudioMeter();
      const audioTracks = stream.getAudioTracks();
      if (audioTracks.length === 0) return;

      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        const source = ctx.createMediaStreamSource(new MediaStream([audioTracks[0]]));
        source.connect(analyser);

        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        audioSourceRef.current = source;

        const data = new Uint8Array(analyser.frequencyBinCount);
        let lastUpdate = 0;

        const tick = (now: number) => {
          if (isUnmountedRef.current || !analyserRef.current) return;
          if (now - lastUpdate >= 60) {
            lastUpdate = now;
            if (!micOnRef.current) {
              setLiveAudioLevel(0);
            } else {
              analyserRef.current.getByteTimeDomainData(data);
              let sumSquares = 0;
              for (let i = 0; i < data.length; i++) {
                const centered = (data[i] - 128) / 128;
                sumSquares += centered * centered;
              }
              const rms = Math.sqrt(sumSquares / data.length);
              const normalized = Math.min(1, rms * 4.5);
              setLiveAudioLevel(normalized);
            }
          }
          audioMeterRafRef.current = requestAnimationFrame(tick);
        };
        audioMeterRafRef.current = requestAnimationFrame(tick);
      } catch {
        // AudioContext may require user gesture; HUD still functions cleanly
      }
    },
    [stopAudioMeter]
  );

  // Detect multiple cameras (e.g., front & back on phones)
  const refreshCameraDevices = useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = devices.filter((d) => d.kind === 'videoinput');
      setHasMultipleCameras(videoInputs.length > 1);
    } catch {
      // Ignore permission restrictions before first camera grant
    }
  }, []);

  // Apply bitrate cap on active RTCRtpSender video track
  const applyVideoBitrateCap = useCallback(async (targetQuality: ClassroomVideoQuality) => {
    const pc = pcRef.current;
    if (!pc || targetQuality === 'audio-only') return;
    const videoSender = pc.getSenders().find((s) => s.track?.kind === 'video');
    if (!videoSender) return;
    try {
      const params = videoSender.getParameters();
      if (!params.encodings || params.encodings.length === 0) {
        params.encodings = [{}];
      }
      params.encodings[0].maxBitrate = getMaxBitrateForQuality(targetQuality);
      await videoSender.setParameters(params);
    } catch {
      // Some mobile browsers ignore setParameters; MediaTrackConstraints still cap capture resolution/fps
    }
  }, []);

  // Ensure local MediaStream container exists and refresh React reference when tracks change
  const ensureLocalStream = useCallback((): MediaStream => {
    if (!localStreamRef.current) {
      localStreamRef.current = new MediaStream();
    }
    return localStreamRef.current;
  }, []);

  const syncLocalStreamState = useCallback(() => {
    if (!localStreamRef.current) {
      setLocalStream(null);
      return;
    }
    const tracks = localStreamRef.current.getTracks().filter((t) => t.readyState === 'live');
    setLocalStream(tracks.length > 0 ? new MediaStream(tracks) : null);
  }, []);

  // Create or rebuild RTCPeerConnection
  const createPeerConnection = useCallback((): RTCPeerConnection => {
    if (pcRef.current) {
      try {
        pcRef.current.onicecandidate = null;
        pcRef.current.ontrack = null;
        pcRef.current.onnegotiationneeded = null;
        pcRef.current.onconnectionstatechange = null;
        pcRef.current.close();
      } catch {}
    }

    const pc = new RTCPeerConnection({
      iceServers: iceServersRef.current,
    });
    pcRef.current = pc;

    // Ensure bidirectional audio + video transceivers exist so toggling camera later uses replaceTrack cleanly
    try {
      pc.addTransceiver('audio', { direction: 'sendrecv' });
      pc.addTransceiver('video', { direction: 'sendrecv' });
    } catch {
      // Fallback for older implementations
    }

    // Attach any already-live local tracks to matching transceivers
    const currentLocal = localStreamRef.current;
    if (currentLocal) {
      const audioTrack = currentLocal.getAudioTracks().find((t) => t.readyState === 'live');
      const videoTrack = currentLocal.getVideoTracks().find((t) => t.readyState === 'live');
      const audioTransceiver = pc.getTransceivers().find((t) => t.receiver.track?.kind === 'audio');
      const videoTransceiver = pc.getTransceivers().find((t) => t.receiver.track?.kind === 'video');
      if (audioTrack && audioTransceiver?.sender) {
        void audioTransceiver.sender.replaceTrack(audioTrack).catch(() => {});
      }
      if (videoTrack && videoTransceiver?.sender) {
        void videoTransceiver.sender.replaceTrack(videoTrack).catch(() => {});
      }
    }

    const incomingStream = new MediaStream();
    remoteStreamRef.current = incomingStream;

    pc.ontrack = (event) => {
      const targetStream = remoteStreamRef.current || new MediaStream();
      remoteStreamRef.current = targetStream;

      const existing = targetStream.getTracks().find((t) => t.id === event.track.id);
      if (!existing) {
        // Remove stale track of same kind if replaced
        targetStream
          .getTracks()
          .filter((t) => t.kind === event.track.kind)
          .forEach((old) => targetStream.removeTrack(old));
        targetStream.addTrack(event.track);
      }

      event.track.onended = () => {
        if (remoteStreamRef.current) {
          remoteStreamRef.current.removeTrack(event.track);
          setRemoteStream(new MediaStream(remoteStreamRef.current.getTracks()));
        }
      };

      setRemoteStream(new MediaStream(targetStream.getTracks()));
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        sendWs({
          type: 'webrtc:ice-candidate',
          targetPeerId: remotePeerIdRef.current || undefined,
          payload: event.candidate.toJSON(),
        });
      }
    };

    pc.onnegotiationneeded = async () => {
      // Only negotiate when another peer is actually present in the room
      if (!remotePeerIdRef.current) return;
      try {
        makingOfferRef.current = true;
        setConnectionState('negotiating');
        const offer = await pc.createOffer();
        if (pc.signalingState !== 'stable') return;
        await pc.setLocalDescription(offer);
        sendWs({
          type: 'webrtc:offer',
          targetPeerId: remotePeerIdRef.current || undefined,
          payload: pc.localDescription,
        });
      } catch (err) {
        console.warn('[ClassroomRTC] Negotiation skipped:', err);
      } finally {
        makingOfferRef.current = false;
      }
    };

    pc.onconnectionstatechange = () => {
      if (isUnmountedRef.current) return;
      const state = pc.connectionState;
      if (state === 'connected') {
        setConnectionState('connected');
        void applyVideoBitrateCap(qualityRef.current);
      } else if (state === 'connecting') {
        setConnectionState('negotiating');
      } else if (state === 'disconnected') {
        setConnectionState('reconnecting');
      } else if (state === 'failed') {
        setConnectionState('reconnecting');
        if (remotePeerIdRef.current && !isPolite) {
          try {
            pc.restartIce();
          } catch {}
        }
      }
    };

    return pc;
  }, [applyVideoBitrateCap, isPolite, sendWs]);

  const initiateOfferToPeer = useCallback(async () => {
    const pc = pcRef.current || createPeerConnection();
    if (!remotePeerIdRef.current) return;
    try {
      makingOfferRef.current = true;
      setConnectionState('negotiating');
      const offer = await pc.createOffer({ offerToReceiveAudio: true, offerToReceiveVideo: true });
      await pc.setLocalDescription(offer);
      sendWs({
        type: 'webrtc:offer',
        targetPeerId: remotePeerIdRef.current,
        payload: pc.localDescription,
      });
    } catch (err) {
      console.warn('[ClassroomRTC] Offer creation failed:', err);
    } finally {
      makingOfferRef.current = false;
    }
  }, [createPeerConnection, sendWs]);

  const flushPendingIceCandidates = useCallback(async (pc: RTCPeerConnection) => {
    const queued = [...pendingIceCandidatesRef.current];
    pendingIceCandidatesRef.current = [];
    for (const candidate of queued) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      } catch {
        // Ignore stale ICE candidates
      }
    }
  }, []);

  const handleSignalingMessage = useCallback(
    async (msg: any) => {
      if (!msg || typeof msg.type !== 'string') return;

      switch (msg.type) {
        case 'room:init': {
          peerIdRef.current = msg.peerId;
          setPeerId(msg.peerId);
          const roomPeers: ClassroomPeerState[] = Array.isArray(msg.peers) ? msg.peers : [];
          setPeers(roomPeers);

          // Hydrate authoritative server board & chat state (merge with defaults only if server empty)
          if (msg.board) {
            if (Array.isArray(msg.board.strokes)) {
              setStrokes(msg.board.strokes);
            }
            if (Array.isArray(msg.board.stickerNotes) && msg.board.stickerNotes.length > 0) {
              setStickerNotes(msg.board.stickerNotes);
            }
            if (msg.board.gridMode) {
              setGridMode(msg.board.gridMode);
            }
          }
          if (Array.isArray(msg.chatMessages) && msg.chatMessages.length > 0) {
            setChatMessages(msg.chatMessages);
          }

          const otherPeer = roomPeers.find((p) => p.peerId !== msg.peerId) || null;
          remotePeerIdRef.current = otherPeer?.peerId || null;

          if (otherPeer) {
            createPeerConnection();
            // Tutor initiates offer; student waits politely or requests offer if tutor is already there
            if (!isPolite) {
              void initiateOfferToPeer();
            } else {
              sendWs({ type: 'webrtc:request-offer', targetPeerId: otherPeer.peerId });
              setConnectionState('negotiating');
            }
          } else {
            setConnectionState('waiting-for-peer');
          }
          break;
        }

        case 'peer:joined': {
          const updatedPeers: ClassroomPeerState[] = Array.isArray(msg.peers) ? msg.peers : [];
          setPeers(updatedPeers);
          const otherPeer = updatedPeers.find((p) => p.peerId !== peerIdRef.current) || null;
          remotePeerIdRef.current = otherPeer?.peerId || null;

          if (otherPeer) {
            createPeerConnection();
            if (!isPolite) {
              void initiateOfferToPeer();
            } else {
              setConnectionState('negotiating');
            }
          }
          break;
        }

        case 'peer:updated': {
          if (Array.isArray(msg.peers)) {
            setPeers(msg.peers);
          }
          break;
        }

        case 'peer:left': {
          const updatedPeers: ClassroomPeerState[] = Array.isArray(msg.peers) ? msg.peers : [];
          setPeers(updatedPeers);
          if (msg.peerId === remotePeerIdRef.current) {
            const nextOther = updatedPeers.find((p) => p.peerId !== peerIdRef.current) || null;
            remotePeerIdRef.current = nextOther?.peerId || null;
            if (!nextOther) {
              setRemoteStream(null);
              remoteStreamRef.current = null;
              setConnectionState('waiting-for-peer');
            }
          }
          break;
        }

        case 'webrtc:request-offer': {
          if (msg.fromPeerId) {
            remotePeerIdRef.current = msg.fromPeerId;
          }
          if (!isPolite) {
            if (!pcRef.current) createPeerConnection();
            void initiateOfferToPeer();
          }
          break;
        }

        case 'webrtc:offer': {
          const pc = pcRef.current || createPeerConnection();
          if (msg.fromPeerId) remotePeerIdRef.current = msg.fromPeerId;
          const description = msg.payload as RTCSessionDescriptionInit;
          if (!description) break;

          const offerCollision = makingOfferRef.current || pc.signalingState !== 'stable';
          ignoreOfferRef.current = !isPolite && offerCollision;
          if (ignoreOfferRef.current) return;

          try {
            setConnectionState('negotiating');
            await pc.setRemoteDescription(new RTCSessionDescription(description));
            await flushPendingIceCandidates(pc);
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            sendWs({
              type: 'webrtc:answer',
              targetPeerId: msg.fromPeerId || remotePeerIdRef.current || undefined,
              payload: pc.localDescription,
            });
          } catch (err) {
            console.warn('[ClassroomRTC] Failed to answer offer:', err);
          }
          break;
        }

        case 'webrtc:answer': {
          const pc = pcRef.current;
          const description = msg.payload as RTCSessionDescriptionInit;
          if (!pc || !description) break;
          try {
            if (pc.signalingState === 'have-local-offer') {
              await pc.setRemoteDescription(new RTCSessionDescription(description));
              await flushPendingIceCandidates(pc);
            }
          } catch (err) {
            console.warn('[ClassroomRTC] Failed to apply remote answer:', err);
          }
          break;
        }

        case 'webrtc:ice-candidate': {
          const pc = pcRef.current;
          const candidate = msg.payload as RTCIceCandidateInit;
          if (!candidate) break;
          if (!pc || !pc.remoteDescription) {
            pendingIceCandidatesRef.current.push(candidate);
            return;
          }
          try {
            await pc.addIceCandidate(new RTCIceCandidate(candidate));
          } catch {
            if (!ignoreOfferRef.current) {
              // Ignore benign ICE race errors
            }
          }
          break;
        }

        // Real-Time Idempotent Whiteboard & Chat Sync
        case 'board:stroke': {
          const incoming = msg.stroke as WhiteboardStroke | undefined;
          if (!incoming?.id) break;
          setStrokes((prev) => (prev.some((s) => s.id === incoming.id) ? prev : [...prev, incoming]));
          break;
        }

        case 'board:undo': {
          const strokeId = msg.strokeId as string | undefined;
          if (!strokeId) break;
          setStrokes((prev) => prev.filter((s) => s.id !== strokeId));
          break;
        }

        case 'board:clear': {
          setStrokes([]);
          setStickerNotes([]);
          break;
        }

        case 'board:note-upsert': {
          const note = msg.note as BoardStickerNote | undefined;
          if (!note?.id) break;
          setStickerNotes((prev) => {
            const exists = prev.some((n) => n.id === note.id);
            return exists ? prev.map((n) => (n.id === note.id ? note : n)) : [...prev, note];
          });
          break;
        }

        case 'board:note-delete': {
          const noteId = msg.noteId as string | undefined;
          if (!noteId) break;
          setStickerNotes((prev) => prev.filter((n) => n.id !== noteId));
          break;
        }

        case 'board:grid': {
          if (msg.gridMode) setGridMode(msg.gridMode);
          break;
        }

        case 'chat:message': {
          const chat = msg.message as ClassroomChatMessage | undefined;
          if (!chat?.id) break;
          setChatMessages((prev) => (prev.some((m) => m.id === chat.id) ? prev : [...prev, chat]));
          break;
        }

        default:
          break;
      }
    },
    [createPeerConnection, flushPendingIceCandidates, initiateOfferToPeer, isPolite, sendWs]
  );

  // Connect WebSocket with exponential backoff reconnection
  const connectWebSocket = useCallback(() => {
    if (isUnmountedRef.current || !roomId) return;
    if (reconnectTimerRef.current) {
      window.clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.onclose = null;
        wsRef.current.close();
      } catch {}
    }

    setConnectionState(reconnectAttemptsRef.current > 0 ? 'reconnecting' : 'connecting');

    const url = buildClassroomWsUrl({
      roomId,
      userId,
      userName,
      role,
      micOn: micOnRef.current,
      camOn: camOnRef.current,
      quality: qualityRef.current,
    });

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      reconnectAttemptsRef.current = 0;
    };

    ws.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        void handleSignalingMessage(parsed);
      } catch {
        // Ignore malformed payloads
      }
    };

    ws.onerror = () => {
      // onclose handles reconnection
    };

    ws.onclose = () => {
      if (isUnmountedRef.current) return;
      setConnectionState('reconnecting');
      const attempt = reconnectAttemptsRef.current++;
      const delayMs = Math.min(8000, 1000 * Math.pow(2, Math.min(attempt, 3)));
      reconnectTimerRef.current = window.setTimeout(() => {
        connectWebSocket();
      }, delayMs);
    };
  }, [handleSignalingMessage, role, roomId, userId, userName]);

  // Bootstrap ICE config + WebSocket on mount
  useEffect(() => {
    isUnmountedRef.current = false;
    let cancelled = false;

    const boot = async () => {
      try {
        if (typeof (auth as any)?.authStateReady === 'function') {
          await Promise.race([
            (auth as any).authStateReady(),
            new Promise((resolve) => window.setTimeout(resolve, 1500)),
          ]).catch(() => undefined);
        }

        const authHeaders = await getSuperAdminAuthHeader();
        let res = await fetch('/api/classroom/ice-config', {
          cache: 'no-store',
          headers: authHeaders,
        });

        // If the cached ID token just expired, force-refresh once and retry cleanly
        if (res.status === 401 && auth.currentUser) {
          const freshToken = await auth.currentUser.getIdToken(true).catch(() => '');
          if (freshToken) {
            res = await fetch('/api/classroom/ice-config', {
              cache: 'no-store',
              headers: buildAppAuthHeader(freshToken),
            });
          }
        }

        if (res.ok) {
          const json = await res.json();
          if (!cancelled && Array.isArray(json?.iceServers) && json.iceServers.length > 0) {
            iceServersRef.current = json.iceServers;
          }
        }
      } catch {
        // Public Cloudflare/Google STUN fallback already configured
      }
      if (!cancelled) {
        connectWebSocket();
        void refreshCameraDevices();
      }
    };

    void boot();

    return () => {
      cancelled = true;
      isUnmountedRef.current = true;
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current);
      }
      stopAudioMeter();
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((t) => {
          try {
            t.stop();
          } catch {}
        });
        localStreamRef.current = null;
      }
      if (pcRef.current) {
        try {
          pcRef.current.close();
        } catch {}
        pcRef.current = null;
      }
      if (wsRef.current) {
        try {
          wsRef.current.onclose = null;
          wsRef.current.close();
        } catch {}
        wsRef.current = null;
      }
    };
  }, [connectWebSocket, refreshCameraDevices, roomId, stopAudioMeter]);

  // Attach/replace a track on the active RTCPeerConnection cleanly
  const attachTrackToPeerConnection = useCallback(
    async (kind: 'audio' | 'video', track: MediaStreamTrack | null) => {
      const pc = pcRef.current;
      if (!pc) return;
      const transceiver = pc.getTransceivers().find((t) => t.receiver.track?.kind === kind);
      if (transceiver?.sender) {
        await transceiver.sender.replaceTrack(track);
      } else if (track) {
        pc.addTrack(track, ensureLocalStream());
      }
      if (kind === 'video' && track) {
        await applyVideoBitrateCap(qualityRef.current);
      }
    },
    [applyVideoBitrateCap, ensureLocalStream]
  );

  // Stop local video hardware completely (turns camera LED off!)
  const stopLocalVideoTrack = useCallback(async () => {
    const stream = localStreamRef.current;
    if (stream) {
      stream.getVideoTracks().forEach((t) => {
        try {
          t.stop();
        } catch {}
        stream.removeTrack(t);
      });
    }
    await attachTrackToPeerConnection('video', null);
    syncLocalStreamState();
  }, [attachTrackToPeerConnection, syncLocalStreamState]);

  // Acquire & attach local camera track at target quality + facingMode
  const startLocalVideoTrack = useCallback(
    async (targetQuality: ClassroomVideoQuality, targetFacing: 'user' | 'environment'): Promise<boolean> => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMediaError('Camera access is not supported in this browser. Voice and live whiteboard remain active.');
        return false;
      }

      const constraints = getVideoConstraints(targetQuality, targetFacing);
      if (!constraints) return false;

      try {
        setMediaError(null);
        // Stop previous video track before opening new one (required on many Android phones for camera flip)
        const existingStream = ensureLocalStream();
        existingStream.getVideoTracks().forEach((t) => {
          try {
            t.stop();
          } catch {}
          existingStream.removeTrack(t);
        });

        const captured = await navigator.mediaDevices.getUserMedia({
          video: constraints,
          audio: false,
        });
        const videoTrack = captured.getVideoTracks()[0];
        if (!videoTrack) {
          setMediaError('No camera device was detected on this device.');
          return false;
        }

        existingStream.addTrack(videoTrack);
        await attachTrackToPeerConnection('video', videoTrack);
        syncLocalStreamState();
        void refreshCameraDevices();

        videoTrack.onended = () => {
          setCamOn(false);
          broadcastMediaState(micOnRef.current, false, qualityRef.current);
          syncLocalStreamState();
        };
        return true;
      } catch (err: any) {
        const name = err?.name || '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setMediaError(
            'Camera permission was blocked. Allow camera access in your browser address bar, or continue with voice + whiteboard.'
          );
        } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setMediaError('No camera found on this device. You can still teach/learn using voice and the live whiteboard.');
        } else {
          setMediaError('Could not start camera right now. Another app may be using it—retry or switch to Audio Only.');
        }
        return false;
      }
    },
    [attachTrackToPeerConnection, broadcastMediaState, ensureLocalStream, refreshCameraDevices, syncLocalStreamState]
  );

  // Toggle Microphone (real WebRTC audio + Web Audio live level meter)
  const toggleMic = useCallback(async () => {
    const stream = ensureLocalStream();
    const existingAudio = stream.getAudioTracks().find((t) => t.readyState === 'live');

    if (micOnRef.current) {
      if (existingAudio) {
        existingAudio.enabled = false;
      }
      setMicOn(false);
      setLiveAudioLevel(0);
      broadcastMediaState(false, camOnRef.current, qualityRef.current);
      return;
    }

    if (existingAudio) {
      existingAudio.enabled = true;
      setMicOn(true);
      setMediaError(null);
      startAudioMeter(stream);
      broadcastMediaState(true, camOnRef.current, qualityRef.current);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaError('Microphone access is not supported in this browser.');
      return;
    }

    try {
      setMediaError(null);
      const captured = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });
      const audioTrack = captured.getAudioTracks()[0];
      if (!audioTrack) {
        setMediaError('No microphone detected on this device.');
        return;
      }
      stream.addTrack(audioTrack);
      await attachTrackToPeerConnection('audio', audioTrack);
      syncLocalStreamState();
      setMicOn(true);
      startAudioMeter(stream);
      broadcastMediaState(true, camOnRef.current, qualityRef.current);
    } catch (err: any) {
      const name = err?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setMediaError('Microphone permission was denied. Enable mic access in your browser settings to speak live.');
      } else {
        setMediaError('Unable to access your microphone. Check that a mic is connected and not in use.');
      }
    }
  }, [attachTrackToPeerConnection, broadcastMediaState, ensureLocalStream, startAudioMeter, syncLocalStreamState]);

  // Toggle Camera (student starts OFF by default; turning off stops hardware track completely)
  const toggleCamera = useCallback(async () => {
    if (camOnRef.current) {
      await stopLocalVideoTrack();
      setCamOn(false);
      broadcastMediaState(micOnRef.current, false, qualityRef.current);
      return;
    }

    const effectiveQuality: ClassroomVideoQuality =
      qualityRef.current === 'audio-only' ? '240p' : qualityRef.current;
    if (qualityRef.current === 'audio-only') {
      setQuality('240p');
    }

    const ok = await startLocalVideoTrack(effectiveQuality, facingModeRef.current);
    if (ok) {
      setCamOn(true);
      broadcastMediaState(micOnRef.current, true, effectiveQuality);
    }
  }, [broadcastMediaState, startLocalVideoTrack, stopLocalVideoTrack]);

  // Flip front/rear camera (great for showing handwritten notebook solutions on mobile)
  const switchCamera = useCallback(async () => {
    const nextFacing: 'user' | 'environment' = facingModeRef.current === 'user' ? 'environment' : 'user';
    setFacingMode(nextFacing);
    if (!camOnRef.current) return;
    const ok = await startLocalVideoTrack(
      qualityRef.current === 'audio-only' ? '240p' : qualityRef.current,
      nextFacing
    );
    if (!ok) {
      // Revert if device only has one camera
      setFacingMode(facingModeRef.current);
    }
  }, [startLocalVideoTrack]);

  // Switch Data-Saver Quality Preset ('audio-only' | '240p' | '480p')
  const setQualityPreset = useCallback(
    async (nextQuality: ClassroomVideoQuality) => {
      setQuality(nextQuality);
      if (nextQuality === 'audio-only') {
        await stopLocalVideoTrack();
        setCamOn(false);
        broadcastMediaState(micOnRef.current, false, 'audio-only');
        return;
      }

      if (camOnRef.current) {
        const currentVideo = localStreamRef.current?.getVideoTracks().find((t) => t.readyState === 'live');
        const nextConstraints = getVideoConstraints(nextQuality, facingModeRef.current);
        if (currentVideo && nextConstraints) {
          try {
            await currentVideo.applyConstraints(nextConstraints);
            await applyVideoBitrateCap(nextQuality);
          } catch {
            await startLocalVideoTrack(nextQuality, facingModeRef.current);
          }
        } else {
          await startLocalVideoTrack(nextQuality, facingModeRef.current);
        }
      }
      broadcastMediaState(micOnRef.current, camOnRef.current, nextQuality);
    },
    [applyVideoBitrateCap, broadcastMediaState, startLocalVideoTrack, stopLocalVideoTrack]
  );

  const retryMediaConnection = useCallback(() => {
    setMediaError(null);
    connectWebSocket();
  }, [connectWebSocket]);

  // =========================================================================
  // REAL-TIME WHITEBOARD & CHAT EMITTERS (Optimistic Local + Server Broadcast)
  // =========================================================================
  const emitStroke = useCallback(
    (stroke: WhiteboardStroke) => {
      setStrokes((prev) => (prev.some((s) => s.id === stroke.id) ? prev : [...prev, stroke]));
      sendWs({ type: 'board:stroke', stroke });
    },
    [sendWs]
  );

  const emitUndoStroke = useCallback(
    (strokeId?: string) => {
      setStrokes((prev) => {
        if (prev.length === 0) return prev;
        const targetId = strokeId || prev[prev.length - 1].id;
        sendWs({ type: 'board:undo', strokeId: targetId });
        return prev.filter((s) => s.id !== targetId);
      });
    },
    [sendWs]
  );

  const emitClearBoard = useCallback(() => {
    setStrokes([]);
    setStickerNotes([]);
    sendWs({ type: 'board:clear' });
  }, [sendWs]);

  const emitUpsertNote = useCallback(
    (note: BoardStickerNote) => {
      setStickerNotes((prev) => {
        const exists = prev.some((n) => n.id === note.id);
        return exists ? prev.map((n) => (n.id === note.id ? note : n)) : [...prev, note];
      });
      sendWs({ type: 'board:note-upsert', note });
    },
    [sendWs]
  );

  const emitDeleteNote = useCallback(
    (noteId: string) => {
      setStickerNotes((prev) => prev.filter((n) => n.id !== noteId));
      sendWs({ type: 'board:note-delete', noteId });
    },
    [sendWs]
  );

  const emitGridMode = useCallback(
    (mode: WhiteboardGridMode) => {
      setGridMode(mode);
      sendWs({ type: 'board:grid', gridMode: mode });
    },
    [sendWs]
  );

  const emitChatMessage = useCallback(
    (text: string, isFormula?: boolean) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const message: ClassroomChatMessage = {
        id: `cm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        senderId: userId,
        senderName: userName,
        senderRole: role,
        text: trimmed,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        ...(isFormula ? { isFormula: true } : {}),
      };
      setChatMessages((prev) => [...prev, message]);
      sendWs({ type: 'chat:send', message });
    },
    [role, sendWs, userId, userName]
  );

  const remotePeer = peers.find((p) => p.peerId !== peerId) || null;

  return {
    localStream,
    remoteStream,
    micOn,
    camOn,
    quality,
    facingMode,
    hasMultipleCameras,
    liveAudioLevel,
    mediaError,
    clearMediaError: () => setMediaError(null),
    connectionState,
    peerId,
    remotePeer,
    peers,
    toggleMic,
    toggleCamera,
    switchCamera,
    setQualityPreset,
    retryMediaConnection,
    strokes,
    stickerNotes,
    gridMode,
    chatMessages,
    emitStroke,
    emitUndoStroke,
    emitClearBoard,
    emitUpsertNote,
    emitDeleteNote,
    emitGridMode,
    emitChatMessage,
  };
}
