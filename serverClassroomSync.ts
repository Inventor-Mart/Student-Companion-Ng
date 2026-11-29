import crypto from 'crypto';
import type { Server as HttpServer, IncomingMessage } from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import type {
  BoardStickerNote,
  ClassroomChatMessage,
  ClassroomPeerState,
  ClassroomVideoQuality,
  WhiteboardGridMode,
  WhiteboardStroke,
} from './src/types';

interface ClassroomClientSocket extends WebSocket {
  isAlive?: boolean;
  peerId?: string;
  roomId?: string;
}

interface ClassroomRoom {
  roomId: string;
  clients: Map<string, { ws: ClassroomClientSocket; state: ClassroomPeerState }>;
  strokes: WhiteboardStroke[];
  stickerNotes: BoardStickerNote[];
  gridMode: WhiteboardGridMode;
  chatMessages: ClassroomChatMessage[];
  lastActivityAt: number;
}

const MAX_PEERS_PER_ROOM = 6;
const MAX_STROKES_PER_ROOM = 2500;
const MAX_NOTES_PER_ROOM = 200;
const MAX_CHAT_PER_ROOM = 300;
const ROOM_IDLE_TTL_MS = 30 * 60 * 1000;

const VALID_GRID_MODES = new Set<WhiteboardGridMode>([
  'graph',
  'green-chalk',
  'whiteboard',
  'dot-grid',
  'blueprint',
  'ruled',
  'blank',
]);

const VALID_QUALITIES = new Set<ClassroomVideoQuality>(['audio-only', '240p', '480p']);

const rooms = new Map<string, ClassroomRoom>();

export interface ClassroomIceServer {
  urls: string | string[];
  username?: string;
  credential?: string;
}

export type ClassroomTurnProvider = 'cloudflare' | 'metered_fallback' | 'stun_only';

export interface ClassroomIceConfigResult {
  iceServers: ClassroomIceServer[];
  provider: ClassroomTurnProvider;
  ttlSeconds: number;
  fallbackUsed: boolean;
  cached?: boolean;
}

export interface ClassroomTurnStatus {
  primaryProvider: 'cloudflare' | 'metered' | 'stun_only';
  cloudflareConfigured: boolean;
  meteredFallbackConfigured: boolean;
  ttlSeconds: number;
}

const DEFAULT_CLOUDFLARE_TURN_TTL_SECONDS = 14400; // 4 hours
const MIN_CLOUDFLARE_TURN_TTL_SECONDS = 300; // 5 minutes
const MAX_CLOUDFLARE_TURN_TTL_SECONDS = 86400; // 24 hours
const CLOUDFLARE_TURN_FETCH_TIMEOUT_MS = 5000;
const USER_ICE_CACHE_TTL_MS = 60_000; // 60s anti-burst cache per verified user
const MAX_ICE_CACHE_ENTRIES = 500;

const ICE_RATE_WINDOW_MS = 60_000;
const ICE_MAX_REQ_PER_USER_PER_MIN = 10;
const ICE_MAX_REQ_PER_IP_PER_MIN = 20;

const userIceCache = new Map<string, { expiresAt: number; result: ClassroomIceConfigResult }>();
const iceUserRateWindow = new Map<string, number[]>();
const iceIpRateWindow = new Map<string, number[]>();

const BASELINE_STUN_SERVERS: ClassroomIceServer[] = [
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
];

export function getConfiguredCloudflareTurnTtl(): number {
  const raw = Number(process.env.CLOUDFLARE_TURN_TTL_SECONDS);
  if (!Number.isFinite(raw) || raw <= 0) {
    return DEFAULT_CLOUDFLARE_TURN_TTL_SECONDS;
  }
  return Math.min(
    MAX_CLOUDFLARE_TURN_TTL_SECONDS,
    Math.max(MIN_CLOUDFLARE_TURN_TTL_SECONDS, Math.round(raw))
  );
}

function getCloudflareTurnCredentials(): { keyId: string; apiToken: string } | null {
  const keyId = String(process.env.CLOUDFLARE_TURN_KEY_ID || '').trim();
  const apiToken = String(process.env.CLOUDFLARE_TURN_API_TOKEN || '').trim();
  if (!keyId || !apiToken) return null;
  return { keyId, apiToken };
}

function getStaticTurnServer(): ClassroomIceServer | null {
  const turnUrl = String(process.env.TURN_SERVER_URL || '').trim();
  if (!turnUrl) return null;
  const turnUsername = String(process.env.TURN_USERNAME || '').trim();
  const turnCredential = String(process.env.TURN_CREDENTIAL || '').trim();
  const parsedUrls = turnUrl.includes(',')
    ? turnUrl.split(',').map((u) => u.trim()).filter(Boolean)
    : turnUrl;
  if (Array.isArray(parsedUrls) && parsedUrls.length === 0) return null;
  return {
    urls: parsedUrls,
    ...(turnUsername ? { username: turnUsername } : {}),
    ...(turnCredential ? { credential: turnCredential } : {}),
  };
}

export function getClassroomTurnStatus(): ClassroomTurnStatus {
  const cloudflareConfigured = Boolean(getCloudflareTurnCredentials());
  const meteredFallbackConfigured = Boolean(getStaticTurnServer());
  return {
    primaryProvider: cloudflareConfigured
      ? 'cloudflare'
      : meteredFallbackConfigured
      ? 'metered'
      : 'stun_only',
    cloudflareConfigured,
    meteredFallbackConfigured,
    ttlSeconds: getConfiguredCloudflareTurnTtl(),
  };
}

export function getClassroomIceServers(): ClassroomIceServer[] {
  const servers: ClassroomIceServer[] = BASELINE_STUN_SERVERS.map((s) => ({ ...s }));
  const staticTurn = getStaticTurnServer();
  if (staticTurn) {
    servers.push(staticTurn);
  }
  return servers;
}

function isValidIceUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  const clean = url.trim().toLowerCase();
  return clean.startsWith('stun:') || clean.startsWith('turn:') || clean.startsWith('turns:');
}

function normalizeCloudflareIceServers(raw: unknown): ClassroomIceServer[] {
  if (!raw) return [];
  const entries = Array.isArray(raw) ? raw : [raw];
  const normalized: ClassroomIceServer[] = [];

  for (const item of entries) {
    if (!item || typeof item !== 'object') continue;
    const candidate = item as Record<string, unknown>;
    let cleanUrls: string | string[] | null = null;
    if (typeof candidate.urls === 'string' && isValidIceUrl(candidate.urls)) {
      cleanUrls = candidate.urls.trim();
    } else if (Array.isArray(candidate.urls)) {
      const filtered = candidate.urls.filter(isValidIceUrl).map((u) => u.trim());
      if (filtered.length > 0) cleanUrls = filtered;
    }
    if (!cleanUrls) continue;

    const entry: ClassroomIceServer = { urls: cleanUrls };
    if (typeof candidate.username === 'string' && candidate.username.trim()) {
      entry.username = candidate.username.trim();
    }
    if (typeof candidate.credential === 'string' && candidate.credential.trim()) {
      entry.credential = candidate.credential.trim();
    }
    normalized.push(entry);
  }

  return normalized;
}

function recordSlidingWindow(
  map: Map<string, number[]>,
  key: string,
  maxReq: number,
  now: number
): { allowed: boolean; retryAfterSeconds: number } {
  const existing = (map.get(key) || []).filter((ts) => now - ts < ICE_RATE_WINDOW_MS);
  if (existing.length >= maxReq) {
    const oldest = existing[0] || now;
    const retryMs = Math.max(1000, ICE_RATE_WINDOW_MS - (now - oldest));
    map.set(key, existing);
    return { allowed: false, retryAfterSeconds: Math.ceil(retryMs / 1000) };
  }
  existing.push(now);
  map.set(key, existing);

  if (map.size > 1000) {
    for (const [k, list] of map.entries()) {
      const fresh = list.filter((ts) => now - ts < ICE_RATE_WINDOW_MS);
      if (fresh.length === 0) map.delete(k);
      else map.set(k, fresh);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function checkClassroomIceRateLimit(
  userKey: string,
  ipKey: string
): { allowed: boolean; retryAfterSeconds?: number; scope?: 'user' | 'ip' } {
  const now = Date.now();
  const userCheck = recordSlidingWindow(
    iceUserRateWindow,
    `u:${userKey}`,
    ICE_MAX_REQ_PER_USER_PER_MIN,
    now
  );
  if (!userCheck.allowed) {
    return { allowed: false, retryAfterSeconds: userCheck.retryAfterSeconds, scope: 'user' };
  }

  const ipCheck = recordSlidingWindow(
    iceIpRateWindow,
    `ip:${ipKey}`,
    ICE_MAX_REQ_PER_IP_PER_MIN,
    now
  );
  if (!ipCheck.allowed) {
    return { allowed: false, retryAfterSeconds: ipCheck.retryAfterSeconds, scope: 'ip' };
  }

  return { allowed: true };
}

async function fetchCloudflareTurnIceServers(
  keyId: string,
  apiToken: string,
  ttlSeconds: number
): Promise<ClassroomIceServer[] | null> {
  const endpoint = `https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(
    keyId
  )}/credentials/generate-ice-servers`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ttl: ttlSeconds }),
      signal: AbortSignal.timeout(CLOUDFLARE_TURN_FETCH_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.warn(
        `[Classroom TURN] Cloudflare credential API returned HTTP ${response.status}; falling back.`
      );
      return null;
    }

    const payload: any = await response.json();
    const normalized = normalizeCloudflareIceServers(payload?.iceServers);
    if (normalized.length === 0) {
      console.warn('[Classroom TURN] Cloudflare response contained no valid ICE servers; falling back.');
      return null;
    }

    // Ensure baseline Google STUN redundancy is also present alongside Cloudflare STUN/TURN
    const hasGoogleStun = normalized.some((entry) => {
      const urls = Array.isArray(entry.urls) ? entry.urls : [entry.urls];
      return urls.some((u) => u.includes('stun.l.google.com'));
    });

    return hasGoogleStun
      ? normalized
      : [...normalized, { urls: 'stun:stun.l.google.com:19302' }];
  } catch (err: any) {
    const reason = err?.name === 'TimeoutError' ? 'timeout (>5s)' : err?.message || 'network error';
    console.warn(`[Classroom TURN] Cloudflare credential fetch failed (${reason}); falling back.`);
    return null;
  }
}

export async function resolveClassroomIceConfig(
  cacheKey?: string
): Promise<ClassroomIceConfigResult> {
  const now = Date.now();
  const cleanCacheKey = cacheKey ? String(cacheKey).trim() : '';

  if (cleanCacheKey) {
    const cached = userIceCache.get(cleanCacheKey);
    if (cached && cached.expiresAt > now) {
      return { ...cached.result, cached: true };
    }
  }

  const cfCreds = getCloudflareTurnCredentials();
  const ttlSeconds = getConfiguredCloudflareTurnTtl();

  if (cfCreds) {
    const cfServers = await fetchCloudflareTurnIceServers(
      cfCreds.keyId,
      cfCreds.apiToken,
      ttlSeconds
    );
    if (cfServers && cfServers.length > 0) {
      const result: ClassroomIceConfigResult = {
        iceServers: cfServers,
        provider: 'cloudflare',
        ttlSeconds,
        fallbackUsed: false,
      };
      if (cleanCacheKey) {
        if (userIceCache.size >= MAX_ICE_CACHE_ENTRIES) {
          for (const [k, v] of userIceCache.entries()) {
            if (v.expiresAt <= now) userIceCache.delete(k);
          }
          if (userIceCache.size >= MAX_ICE_CACHE_ENTRIES) {
            const firstKey = userIceCache.keys().next().value;
            if (firstKey) userIceCache.delete(firstKey);
          }
        }
        userIceCache.set(cleanCacheKey, {
          expiresAt: now + USER_ICE_CACHE_TTL_MS,
          result,
        });
      }
      return result;
    }
  }

  // Automatic fallback to Metered/static TURN + public STUN
  const staticTurn = getStaticTurnServer();
  const fallbackServers = getClassroomIceServers();
  return {
    iceServers: fallbackServers,
    provider: staticTurn ? 'metered_fallback' : 'stun_only',
    ttlSeconds: 0,
    fallbackUsed: Boolean(cfCreds),
  };
}

function sanitizeRoomId(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
  return cleaned.length >= 2 ? cleaned : null;
}

function getOrCreateRoom(roomId: string): ClassroomRoom {
  let room = rooms.get(roomId);
  if (!room) {
    room = {
      roomId,
      clients: new Map(),
      strokes: [],
      stickerNotes: [],
      gridMode: 'graph',
      chatMessages: [],
      lastActivityAt: Date.now(),
    };
    rooms.set(roomId, room);
  }
  room.lastActivityAt = Date.now();
  return room;
}

function sendJson(ws: WebSocket, payload: Record<string, unknown>): void {
  if (ws.readyState === WebSocket.OPEN) {
    try {
      ws.send(JSON.stringify(payload));
    } catch {
      // Socket closed mid-send; disconnect cleanup will handle it
    }
  }
}

function broadcastRoom(
  room: ClassroomRoom,
  payload: Record<string, unknown>,
  excludePeerId?: string
): void {
  const encoded = JSON.stringify(payload);
  for (const [peerId, client] of room.clients.entries()) {
    if (excludePeerId && peerId === excludePeerId) continue;
    if (client.ws.readyState === WebSocket.OPEN) {
      try {
        client.ws.send(encoded);
      } catch {
        // Ignore transient write errors
      }
    }
  }
}

function getPeersList(room: ClassroomRoom): ClassroomPeerState[] {
  return Array.from(room.clients.values()).map((c) => c.state);
}

export function getClassroomSyncMetrics(): { activeRooms: number; activePeers: number } {
  let activePeers = 0;
  for (const room of rooms.values()) {
    activePeers += room.clients.size;
  }
  return { activeRooms: rooms.size, activePeers };
}

export function attachClassroomWebSocketServer(httpServer: HttpServer): WebSocketServer {
  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 * 1024 });

  httpServer.on('upgrade', (request: IncomingMessage, socket, head) => {
    try {
      const reqUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (reqUrl.pathname !== '/ws/classroom') {
        return;
      }

      const roomId = sanitizeRoomId(reqUrl.searchParams.get('roomId'));
      if (!roomId) {
        socket.write('HTTP/1.1 400 Bad Request\r\n\r\n');
        socket.destroy();
        return;
      }

      const room = getOrCreateRoom(roomId);
      if (room.clients.size >= MAX_PEERS_PER_ROOM) {
        socket.write('HTTP/1.1 429 Too Many Connections\r\n\r\n');
        socket.destroy();
        return;
      }

      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request, reqUrl, roomId);
      });
    } catch {
      socket.destroy();
    }
  });

  wss.on(
    'connection',
    (
      rawWs: WebSocket,
      _request: IncomingMessage,
      reqUrl: URL,
      roomId: string
    ) => {
      const ws = rawWs as ClassroomClientSocket;
      const room = getOrCreateRoom(roomId);

      const peerId = `peer_${crypto.randomBytes(6).toString('hex')}`;
      const userId = String(reqUrl.searchParams.get('userId') || peerId).trim().slice(0, 100);
      const roleParam = reqUrl.searchParams.get('role') === 'tutor' ? 'tutor' : 'student';
      const name = String(reqUrl.searchParams.get('name') || (roleParam === 'tutor' ? 'Tutor' : 'Student'))
        .trim()
        .slice(0, 80);
      const micOn = reqUrl.searchParams.get('micOn') === 'true';
      // Student privacy rule: student camera always starts OFF unless explicitly toggled on later
      const camOn = roleParam === 'tutor' && reqUrl.searchParams.get('camOn') === 'true';
      const requestedQuality = reqUrl.searchParams.get('quality') as ClassroomVideoQuality | null;
      const quality: ClassroomVideoQuality =
        requestedQuality && VALID_QUALITIES.has(requestedQuality) ? requestedQuality : '240p';

      const peerState: ClassroomPeerState = {
        peerId,
        userId,
        name,
        role: roleParam,
        micOn,
        camOn,
        quality,
        joinedAt: new Date().toISOString(),
      };

      ws.isAlive = true;
      ws.peerId = peerId;
      ws.roomId = roomId;

      room.clients.set(peerId, { ws, state: peerState });
      room.lastActivityAt = Date.now();

      ws.on('pong', () => {
        ws.isAlive = true;
      });

      // 1. Send authoritative full state snapshot to newly connected client
      sendJson(ws, {
        type: 'room:init',
        roomId,
        peerId,
        peers: getPeersList(room),
        board: {
          strokes: room.strokes,
          stickerNotes: room.stickerNotes,
          gridMode: room.gridMode,
        },
        chatMessages: room.chatMessages,
      });

      // 2. Notify existing peers in the same isolated room
      broadcastRoom(
        room,
        {
          type: 'peer:joined',
          peer: peerState,
          peers: getPeersList(room),
        },
        peerId
      );

      // 3. Handle incoming real-time classroom & WebRTC signaling events
      ws.on('message', (rawData) => {
        room.lastActivityAt = Date.now();
        let msg: any;
        try {
          msg = JSON.parse(rawData.toString('utf8'));
        } catch {
          return;
        }
        if (!msg || typeof msg.type !== 'string') return;

        switch (msg.type) {
          case 'ping': {
            sendJson(ws, { type: 'pong', ts: Date.now() });
            break;
          }

          case 'media:state': {
            const clientEntry = room.clients.get(peerId);
            if (!clientEntry) break;
            if (typeof msg.micOn === 'boolean') clientEntry.state.micOn = msg.micOn;
            if (typeof msg.camOn === 'boolean') clientEntry.state.camOn = msg.camOn;
            if (typeof msg.quality === 'string' && VALID_QUALITIES.has(msg.quality as ClassroomVideoQuality)) {
              clientEntry.state.quality = msg.quality as ClassroomVideoQuality;
            }
            broadcastRoom(
              room,
              {
                type: 'peer:updated',
                peer: clientEntry.state,
                peers: getPeersList(room),
              },
              peerId
            );
            break;
          }

          // WebRTC Signaling Relay (Offer / Answer / ICE Candidate / Renegotiate Request)
          case 'webrtc:offer':
          case 'webrtc:answer':
          case 'webrtc:ice-candidate':
          case 'webrtc:request-offer': {
            const envelope = {
              type: msg.type,
              fromPeerId: peerId,
              fromRole: peerState.role,
              payload: msg.payload,
            };
            const targetPeerId = typeof msg.targetPeerId === 'string' ? msg.targetPeerId : null;
            if (targetPeerId && room.clients.has(targetPeerId)) {
              sendJson(room.clients.get(targetPeerId)!.ws, envelope);
            } else {
              broadcastRoom(room, envelope, peerId);
            }
            break;
          }

          // Whiteboard: Idempotent Stroke Creation
          case 'board:stroke': {
            const stroke = msg.stroke as WhiteboardStroke | undefined;
            if (!stroke || typeof stroke.id !== 'string' || !Array.isArray(stroke.points)) break;
            if (room.strokes.some((s) => s.id === stroke.id)) break; // Idempotent guard
            if (room.strokes.length >= MAX_STROKES_PER_ROOM) {
              room.strokes = room.strokes.slice(-Math.floor(MAX_STROKES_PER_ROOM * 0.8));
            }
            room.strokes.push(stroke);
            broadcastRoom(room, { type: 'board:stroke', stroke, fromPeerId: peerId }, peerId);
            break;
          }

          // Whiteboard: Undo specific stroke
          case 'board:undo': {
            const strokeId = typeof msg.strokeId === 'string' ? msg.strokeId : null;
            if (strokeId) {
              const prevLen = room.strokes.length;
              room.strokes = room.strokes.filter((s) => s.id !== strokeId);
              if (room.strokes.length === prevLen) break;
              broadcastRoom(room, { type: 'board:undo', strokeId, fromPeerId: peerId }, peerId);
            } else if (room.strokes.length > 0) {
              const removed = room.strokes.pop();
              if (removed) {
                broadcastRoom(room, { type: 'board:undo', strokeId: removed.id, fromPeerId: peerId }, peerId);
              }
            }
            break;
          }

          // Whiteboard: Clear all strokes & notes
          case 'board:clear': {
            room.strokes = [];
            room.stickerNotes = [];
            broadcastRoom(room, { type: 'board:clear', fromPeerId: peerId }, peerId);
            break;
          }

          // Whiteboard: Idempotent Sticker Note Create / Move / Edit
          case 'board:note-upsert': {
            const note = msg.note as BoardStickerNote | undefined;
            if (!note || typeof note.id !== 'string' || typeof note.text !== 'string') break;
            const cleanNote: BoardStickerNote = {
              id: note.id.slice(0, 80),
              type: note.type === 'stamp' ? 'stamp' : 'text',
              x: Number.isFinite(note.x) ? note.x : 36,
              y: Number.isFinite(note.y) ? note.y : 72,
              text: note.text.slice(0, 2000),
              color: typeof note.color === 'string' ? note.color.slice(0, 20) : '#F8FAFC',
              fontSize: Number.isFinite(note.fontSize) ? Math.max(10, Math.min(48, note.fontSize)) : 15,
              authorRole: note.authorRole === 'tutor' ? 'tutor' : 'student',
              ...(note.stampSymbol ? { stampSymbol: String(note.stampSymbol).slice(0, 16) } : {}),
            };
            const existingIdx = room.stickerNotes.findIndex((n) => n.id === cleanNote.id);
            if (existingIdx >= 0) {
              room.stickerNotes[existingIdx] = cleanNote;
            } else {
              if (room.stickerNotes.length >= MAX_NOTES_PER_ROOM) {
                room.stickerNotes.shift();
              }
              room.stickerNotes.push(cleanNote);
            }
            broadcastRoom(room, { type: 'board:note-upsert', note: cleanNote, fromPeerId: peerId }, peerId);
            break;
          }

          // Whiteboard: Delete Sticker Note
          case 'board:note-delete': {
            const noteId = typeof msg.noteId === 'string' ? msg.noteId : '';
            if (!noteId) break;
            const prevLen = room.stickerNotes.length;
            room.stickerNotes = room.stickerNotes.filter((n) => n.id !== noteId);
            if (room.stickerNotes.length === prevLen) break;
            broadcastRoom(room, { type: 'board:note-delete', noteId, fromPeerId: peerId }, peerId);
            break;
          }

          // Whiteboard: Background Grid Mode Sync
          case 'board:grid': {
            const gridMode = msg.gridMode as WhiteboardGridMode;
            if (!VALID_GRID_MODES.has(gridMode)) break;
            room.gridMode = gridMode;
            broadcastRoom(room, { type: 'board:grid', gridMode, fromPeerId: peerId }, peerId);
            break;
          }

          // Class Chat: Idempotent Message Broadcast
          case 'chat:send': {
            const chat = msg.message as ClassroomChatMessage | undefined;
            if (!chat || typeof chat.id !== 'string' || typeof chat.text !== 'string') break;
            const trimmed = chat.text.trim().slice(0, 1500);
            if (!trimmed) break;
            if (room.chatMessages.some((m) => m.id === chat.id)) break; // Idempotent guard
            const cleanMessage: ClassroomChatMessage = {
              id: chat.id.slice(0, 80),
              senderId: peerState.userId,
              senderName: peerState.name,
              senderRole: peerState.role,
              text: trimmed,
              timestamp:
                typeof chat.timestamp === 'string' && chat.timestamp.trim()
                  ? chat.timestamp.slice(0, 24)
                  : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              ...(chat.isFormula ? { isFormula: true } : {}),
            };
            if (room.chatMessages.length >= MAX_CHAT_PER_ROOM) {
              room.chatMessages.shift();
            }
            room.chatMessages.push(cleanMessage);
            broadcastRoom(room, { type: 'chat:message', message: cleanMessage, fromPeerId: peerId }, peerId);
            break;
          }

          default:
            break;
        }
      });

      const handleDisconnect = () => {
        if (!room.clients.has(peerId)) return;
        room.clients.delete(peerId);
        room.lastActivityAt = Date.now();
        broadcastRoom(room, {
          type: 'peer:left',
          peerId,
          peers: getPeersList(room),
        });
      };

      ws.on('close', handleDisconnect);
      ws.on('error', handleDisconnect);
    }
  );

  // Heartbeat & idle room garbage collection
  const interval = setInterval(() => {
    const now = Date.now();
    for (const rawClient of wss.clients) {
      const client = rawClient as ClassroomClientSocket;
      if (client.isAlive === false) {
        client.terminate();
        continue;
      }
      client.isAlive = false;
      try {
        client.ping();
      } catch {
        client.terminate();
      }
    }

    for (const [roomId, room] of rooms.entries()) {
      if (room.clients.size === 0 && now - room.lastActivityAt > ROOM_IDLE_TTL_MS) {
        rooms.delete(roomId);
      }
    }
  }, 25_000);

  wss.on('close', () => {
    clearInterval(interval);
  });

  return wss;
}
