import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ClassroomConnectionState,
  ClassroomLayoutMode,
  ClassroomVideoQuality,
} from '../../types';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  SwitchCamera,
  GripHorizontal,
  Minimize2,
  Maximize2,
  Columns2,
  PictureInPicture2,
  PenTool,
  ShieldCheck,
  Radio,
  Wifi,
} from 'lucide-react';

interface MediaStreamVideoProps {
  stream: MediaStream | null;
  isLocal?: boolean;
  facingMode?: 'user' | 'environment';
  className?: string;
}

const MediaStreamVideo: React.FC<MediaStreamVideoProps> = ({
  stream,
  isLocal = false,
  facingMode = 'user',
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (el.srcObject !== stream) {
      el.srcObject = stream;
    }
    if (stream) {
      el.play().catch(() => {
        // Autoplay may wait for gesture on strict mobile browsers; muted video normally plays automatically
      });
    }
  }, [stream]);

  return (
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className={`w-full h-full object-cover ${
        isLocal && facingMode === 'user' ? '-scale-x-100' : ''
      } ${className}`}
    />
  );
};

interface ParticipantTileProps {
  stream: MediaStream | null;
  name: string;
  roleLabel: 'Tutor' | 'Student';
  isLocal?: boolean;
  camOn: boolean;
  micOn: boolean;
  facingMode?: 'user' | 'environment';
  quality?: ClassroomVideoQuality;
  isWaitingForPeer?: boolean;
  compact?: boolean;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const ParticipantTile: React.FC<ParticipantTileProps> = ({
  stream,
  name,
  roleLabel,
  isLocal = false,
  camOn,
  micOn,
  facingMode = 'user',
  quality = '240p',
  isWaitingForPeer = false,
  compact = false,
  className = '',
}) => {
  const hasLiveVideoTrack =
    camOn &&
    !!stream &&
    stream.getVideoTracks().some((t) => t.readyState === 'live' && t.enabled);

  const initials = getInitials(name);

  return (
    <div
      className={`relative w-full h-full rounded-2xl overflow-hidden bg-[#0A1324] border border-slate-800/90 select-none ${className}`}
    >
      {hasLiveVideoTrack ? (
        <MediaStreamVideo
          stream={stream}
          isLocal={isLocal}
          facingMode={facingMode}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-[#0E1A30] to-[#08101E]">
          <div
            className={`${
              compact ? 'w-11 h-11 text-sm' : 'w-16 h-16 sm:w-20 sm:h-20 text-xl sm:text-2xl'
            } rounded-2xl flex items-center justify-center font-black tracking-tight border shadow-inner mb-2 ${
              roleLabel === 'Tutor'
                ? 'bg-emerald-950/90 border-emerald-700/70 text-emerald-300'
                : 'bg-slate-900 border-slate-700 text-slate-200'
            }`}
          >
            {initials}
          </div>
          <p
            className={`font-bold text-slate-100 truncate max-w-[90%] ${
              compact ? 'text-[11px]' : 'text-xs sm:text-sm'
            }`}
          >
            {name}
          </p>
          <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 max-w-[92%] leading-snug">
            {isWaitingForPeer
              ? `Waiting for ${roleLabel.toLowerCase()} to join live...`
              : quality === 'audio-only'
              ? 'Audio-Only Mode (Data-Saver)'
              : isLocal && roleLabel === 'Student'
              ? 'Camera Off (Private by default)'
              : 'Camera Off · Voice & Board Active'}
          </p>
        </div>
      )}

      {/* Top-Left Role Badge & Top-Right Quality Indicator */}
      <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1.5 pointer-events-none">
        <span
          className={`px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide uppercase backdrop-blur-md border ${
            roleLabel === 'Tutor'
              ? 'bg-emerald-950/80 border-emerald-700/70 text-emerald-300'
              : 'bg-slate-950/80 border-slate-700/80 text-slate-200'
          }`}
        >
          {isLocal ? `You (${roleLabel})` : roleLabel}
        </span>

        {hasLiveVideoTrack && !compact && (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-950/80 backdrop-blur-md border border-slate-700/70 text-slate-200 flex items-center gap-1">
            <Wifi className="w-2.5 h-2.5 text-emerald-400" />
            <span>{quality === '480p' ? '480p' : '240p Saver'}</span>
          </span>
        )}
      </div>

      {/* Measured Bottom Scrim with Dual-Coded Nameplate & Media Badges */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pt-6 pb-2 flex items-end justify-between gap-2 pointer-events-none">
        <div className="min-w-0">
          <p className="text-[11px] sm:text-xs font-bold text-white truncate">
            {isLocal ? `${name} (You)` : name}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
              micOn
                ? 'bg-emerald-950/90 border-emerald-600/70 text-emerald-300'
                : 'bg-rose-950/90 border-rose-700/70 text-rose-300'
            }`}
          >
            {micOn ? <Mic className="w-2.5 h-2.5" /> : <MicOff className="w-2.5 h-2.5" />}
            {!compact && <span>{micOn ? 'Mic' : 'Muted'}</span>}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-bold border ${
              camOn
                ? 'bg-emerald-950/90 border-emerald-600/70 text-emerald-300'
                : 'bg-slate-900/90 border-slate-700 text-slate-300'
            }`}
          >
            {camOn ? <Video className="w-2.5 h-2.5" /> : <VideoOff className="w-2.5 h-2.5" />}
            {!compact && <span>{camOn ? 'Cam' : 'Off'}</span>}
          </span>
        </div>
      </div>
    </div>
  );
};

export interface ClassroomVideoStageProps {
  mode: ClassroomLayoutMode;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  localName: string;
  localRole: 'student' | 'tutor';
  remoteName: string;
  remoteRole: 'student' | 'tutor';
  micOn: boolean;
  camOn: boolean;
  remoteMicOn: boolean;
  remoteCamOn: boolean;
  quality: ClassroomVideoQuality;
  facingMode: 'user' | 'environment';
  hasMultipleCameras: boolean;
  connectionState: ClassroomConnectionState;
  hasRemotePeer: boolean;
  isWhiteboardCollapsed: boolean;
  onToggleMic: () => void;
  onToggleCamera: () => void;
  onSwitchCamera: () => void;
  onToggleWhiteboard: () => void;
  onChangeLayout: (mode: ClassroomLayoutMode) => void;
}

export const ClassroomVideoStage: React.FC<ClassroomVideoStageProps> = ({
  mode,
  localStream,
  remoteStream,
  localName,
  localRole,
  remoteName,
  remoteRole,
  micOn,
  camOn,
  remoteMicOn,
  remoteCamOn,
  quality,
  facingMode,
  hasMultipleCameras,
  connectionState,
  hasRemotePeer,
  isWhiteboardCollapsed,
  onToggleMic,
  onToggleCamera,
  onSwitchCamera,
  onToggleWhiteboard,
  onChangeLayout,
}) => {
  // Draggable PiP offset relative to top-right anchor
  const [pipOffset, setPipOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPipCollapsed, setIsPipCollapsed] = useState<boolean>(false);
  const [isDraggingPip, setIsDraggingPip] = useState<boolean>(false);
  const pipRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  // Reset PiP offset when switching layouts so it never drifts off-screen
  useEffect(() => {
    setPipOffset({ x: 0, y: 0 });
  }, [mode]);

  const handlePipPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    // Ignore button clicks inside drag handle
    if ((e.target as HTMLElement).closest('button')) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDraggingPip(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: pipOffset.x,
      originY: pipOffset.y,
    };
  }, [pipOffset.x, pipOffset.y]);

  const handlePipPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    e.stopPropagation();

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    const parent = pipRef.current?.parentElement;
    const box = pipRef.current;

    let nextX = drag.originX + dx;
    let nextY = drag.originY + dy;

    if (parent && box) {
      // PiP is anchored top-right (right: 12px, top: 64px)
      const minX = -(parent.clientWidth - box.offsetWidth - 24);
      const maxX = 0;
      const minY = -52;
      const maxY = Math.max(0, parent.clientHeight - box.offsetHeight - 80);
      nextX = Math.max(Math.min(0, minX), Math.min(maxX, nextX));
      nextY = Math.max(minY, Math.min(maxY, nextY));
    }

    setPipOffset({ x: nextX, y: nextY });
  }, []);

  const handlePipPointerUp = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    e.stopPropagation();
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
    }
    dragRef.current = null;
    setIsDraggingPip(false);
  }, []);

  const localRoleLabel = localRole === 'tutor' ? 'Tutor' : 'Student';
  const remoteRoleLabel = remoteRole === 'tutor' ? 'Tutor' : 'Student';

  // =========================================================================
  // MODE 1: FLOATING DRAGGABLE PICTURE-IN-PICTURE OVER WHITEBOARD
  // =========================================================================
  if (mode === 'pip') {
    return (
      <div
        ref={pipRef}
        style={{
          transform: `translate3d(${pipOffset.x}px, ${pipOffset.y}px, 0)`,
        }}
        className={`absolute top-16 right-3 z-30 rounded-2xl bg-[#0B1526]/95 backdrop-blur-md border shadow-2xl transition-shadow ${
          isDraggingPip
            ? 'border-emerald-400/80 shadow-emerald-950/70'
            : 'border-slate-700/90 shadow-black/70'
        } ${isPipCollapsed ? 'w-60 sm:w-64' : 'w-56 sm:w-72'}`}
      >
        {/* Drag Handle Header */}
        <div
          onPointerDown={handlePipPointerDown}
          onPointerMove={handlePipPointerMove}
          onPointerUp={handlePipPointerUp}
          onPointerCancel={handlePipPointerUp}
          style={{ touchAction: 'none' }}
          className={`px-2.5 py-1.5 flex items-center justify-between gap-2 border-b border-slate-800/90 rounded-t-2xl ${
            isDraggingPip ? 'cursor-grabbing bg-slate-800/80' : 'cursor-grab bg-slate-900/90'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <GripHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[11px] font-bold text-slate-200 truncate">
              {hasRemotePeer ? remoteName : `Live Video (${remoteRoleLabel})`}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onChangeLayout('split')}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Switch to Split-Screen layout"
            >
              <Columns2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeLayout('video-stage')}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Expand to Large Video Stage"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPipCollapsed((prev) => !prev)}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title={isPipCollapsed ? 'Expand video box' : 'Minimize video to bar'}
            >
              {isPipCollapsed ? (
                <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Minimize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Collapsible Body */}
        {isPipCollapsed ? (
          <div className="px-2.5 py-2 flex items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1.5 min-w-0 text-slate-300">
              <Radio
                className={`w-3.5 h-3.5 shrink-0 ${
                  connectionState === 'connected' ? 'text-emerald-400' : 'text-amber-400'
                }`}
              />
              <span className="truncate font-medium">
                {camOn ? 'Camera On' : 'Camera Off'} · {micOn ? 'Mic Live' : 'Muted'}
              </span>
            </div>
            <button
              type="button"
              onClick={onToggleCamera}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold border whitespace-nowrap shrink-0 cursor-pointer ${
                camOn
                  ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {camOn ? 'Cam On' : 'Turn On'}
            </button>
          </div>
        ) : (
          <div className="p-2 space-y-2">
            {/* Remote Primary Tile + Corner Self-View */}
            <div className="relative aspect-[16/10] w-full">
              <ParticipantTile
                stream={remoteStream}
                name={remoteName}
                roleLabel={remoteRoleLabel}
                camOn={remoteCamOn}
                micOn={remoteMicOn}
                quality={quality}
                isWaitingForPeer={!hasRemotePeer}
                compact
              />

              {/* Self-View Thumbnail Inset */}
              <div className="absolute bottom-2 right-2 w-20 sm:w-24 aspect-[4/3] rounded-xl overflow-hidden border border-slate-600/90 shadow-lg bg-[#091221]">
                {camOn && localStream && localStream.getVideoTracks().some((t) => t.readyState === 'live') ? (
                  <MediaStreamVideo
                    stream={localStream}
                    isLocal
                    facingMode={facingMode}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950/95 text-center px-1">
                    <VideoOff className="w-3.5 h-3.5 text-slate-400 mb-0.5" />
                    <span className="text-[9px] font-bold text-slate-300 leading-tight">
                      You: Off
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Compact Quick Controls Row */}
            <div className="flex items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={onToggleMic}
                className={`flex-1 h-8 px-2 rounded-xl text-[11px] font-bold border flex items-center justify-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  micOn
                    ? 'bg-emerald-950/90 border-emerald-600/80 text-emerald-300'
                    : 'bg-rose-950/80 border-rose-700/70 text-rose-300'
                }`}
              >
                {micOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                <span>{micOn ? 'Mic On' : 'Muted'}</span>
              </button>

              <button
                type="button"
                onClick={onToggleCamera}
                className={`flex-1 h-8 px-2 rounded-xl text-[11px] font-bold border flex items-center justify-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  camOn
                    ? 'bg-emerald-950/90 border-emerald-600/80 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}
              >
                {camOn ? <Video className="w-3.5 h-3.5" /> : <VideoOff className="w-3.5 h-3.5" />}
                <span>{camOn ? 'Cam On' : 'Cam Off'}</span>
              </button>

              {camOn && (
                <button
                  type="button"
                  onClick={onSwitchCamera}
                  className="h-8 w-8 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  title={hasMultipleCameras ? 'Switch Front / Rear Camera' : 'Flip Camera'}
                >
                  <SwitchCamera className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MODE 2: SPLIT-SCREEN (VIDEO PANEL ALONGSIDE LIVE WHITEBOARD)
  // =========================================================================
  if (mode === 'split') {
    return (
      <section
        aria-label="Live classroom video feeds"
        className="w-full md:w-[38%] lg:w-[40%] h-44 sm:h-52 md:h-full bg-[#07101E] border-b md:border-b-0 md:border-r border-slate-800 p-2.5 sm:p-3 flex flex-col gap-2.5 shrink-0 overflow-hidden"
      >
        <div className="flex-1 min-h-0 flex flex-row md:flex-col gap-2.5">
          {/* Remote Participant Feed */}
          <div className="flex-1 min-h-0 min-w-0">
            <ParticipantTile
              stream={remoteStream}
              name={remoteName}
              roleLabel={remoteRoleLabel}
              camOn={remoteCamOn}
              micOn={remoteMicOn}
              quality={quality}
              isWaitingForPeer={!hasRemotePeer}
            />
          </div>

          {/* Local Self-View Feed */}
          <div className="w-[44%] md:w-full md:h-[38%] min-h-0 shrink-0">
            <ParticipantTile
              stream={localStream}
              name={localName}
              roleLabel={localRoleLabel}
              isLocal
              camOn={camOn}
              micOn={micOn}
              facingMode={facingMode}
              quality={quality}
            />
          </div>
        </div>

        {/* Split Mode Quick Controls Bar */}
        <div className="hidden md:flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80 shrink-0">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 min-w-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">Peer-to-Peer Encrypted · Recording Off</span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {camOn && (
              <button
                type="button"
                onClick={onSwitchCamera}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SwitchCamera className="w-3.5 h-3.5" />
                <span>Flip Cam</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onChangeLayout('video-stage')}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Focus Video</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // =========================================================================
  // MODE 3: LARGE VIDEO STAGE WITH COLLAPSIBLE WHITEBOARD
  // =========================================================================
  return (
    <section
      aria-label="Full video stage"
      className="flex-1 min-h-0 bg-[#060D17] p-3 sm:p-4 flex flex-col gap-3 relative overflow-hidden"
    >
      {/* Main Spotlight Area */}
      <div className="flex-1 min-h-0 relative">
        <ParticipantTile
          stream={remoteStream}
          name={remoteName}
          roleLabel={remoteRoleLabel}
          camOn={remoteCamOn}
          micOn={remoteMicOn}
          quality={quality}
          isWaitingForPeer={!hasRemotePeer}
        />

        {/* Self-View Picture-in-Picture Corner */}
        <div className="absolute bottom-3 right-3 w-32 sm:w-48 aspect-video rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700/90 bg-[#08101E] z-10">
          <ParticipantTile
            stream={localStream}
            name={localName}
            roleLabel={localRoleLabel}
            isLocal
            camOn={camOn}
            micOn={micOn}
            facingMode={facingMode}
            quality={quality}
            compact
            className="border-0 rounded-none"
          />
        </div>
      </div>

      {/* Stage Control Dock */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B1526] border border-slate-800 rounded-2xl px-3 py-2 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onToggleMic}
            className={`h-10 px-3.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              micOn
                ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300'
                : 'bg-rose-950/80 border-rose-700 text-rose-300'
            }`}
          >
            {micOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            <span>{micOn ? 'Live Mic' : 'Mic Muted'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleCamera}
            className={`h-10 px-3.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              camOn
                ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
          >
            {camOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            <span>{camOn ? 'Camera On' : 'Camera Off'}</span>
          </button>

          {camOn && (
            <button
              type="button"
              onClick={onSwitchCamera}
              className="h-10 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SwitchCamera className="w-4 h-4" />
              <span>Flip Camera</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onToggleWhiteboard}
            className={`h-10 px-3.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              !isWhiteboardCollapsed
                ? 'bg-emerald-600 border-emerald-500 text-white'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-emerald-300'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>{isWhiteboardCollapsed ? 'Show Whiteboard' : 'Hide Whiteboard'}</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeLayout('split')}
            className="h-10 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Columns2 className="w-4 h-4" />
            <span>Split</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeLayout('pip')}
            className="h-10 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <PictureInPicture2 className="w-4 h-4" />
            <span>PiP</span>
          </button>
        </div>
      </div>
    </section>
  );
};
