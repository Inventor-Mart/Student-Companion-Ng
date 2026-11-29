import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CollaborativeWhiteboard } from './CollaborativeWhiteboard';
import { ClassroomCanvasHUD } from './ClassroomCanvasHUD';
import { ClassroomVideoStage } from './ClassroomVideoStage';
import { InteractiveStemFormulaDrawer } from './InteractiveStemFormulaDrawer';
import { useLiveClassroomRTC } from '../../hooks/useLiveClassroomRTC';
import {
  VirtualClassroomSession,
  BoardStickerNote,
  ClassroomChatMessage,
  ClassroomLayoutMode,
  ClassroomVideoQuality,
} from '../../types';
import { NairaText } from '../../utils/currency';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  SwitchCamera,
  Volume2,
  VolumeX,
  MessageSquare,
  BookOpen,
  Send,
  X,
  CheckCircle2,
  ShieldCheck,
  Star,
  Wifi,
  Calculator,
  PictureInPicture2,
  Columns2,
  Maximize2,
  PenTool,
  AlertTriangle,
  RefreshCw,
  Radio,
} from 'lucide-react';

const QUICK_MATH_FORMULAS = [
  'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
  'v = u + at',
  'F = ma',
  '\\text{Area} = \\pi r^2',
  '\\sin^2\\theta + \\cos^2\\theta = 1',
  'E = mc^2',
  'PV = nRT',
  'Q = mc\\Delta T'
];

interface VirtualClassroomSessionViewProps {
  session: VirtualClassroomSession;
  currentRole: string;
  onClose: () => void;
  onCompleteAndRelease: (bookingId: string, rating?: number, feedback?: string) => void;
}

const VirtualClassroomSessionView: React.FC<VirtualClassroomSessionViewProps> = ({
  session,
  currentRole,
  onClose,
  onCompleteAndRelease,
}) => {
  const isTutor = session.activeRole === 'tutor' || currentRole === 'tutor';
  const isStudent = !isTutor;
  const localRole: 'student' | 'tutor' = isTutor ? 'tutor' : 'student';
  const remoteRole: 'student' | 'tutor' = isTutor ? 'student' : 'tutor';
  const localUserId = isTutor ? session.tutorId : session.studentId;
  const localUserName = isTutor ? session.tutorName : session.studentName;
  const remoteUserName = isTutor ? session.studentName : session.tutorName;

  const initialDefaultMessages = useMemo<ClassroomChatMessage[]>(
    () => [
      {
        id: `cm-welcome-${session.bookingId}`,
        senderId: session.tutorId,
        senderName: session.tutorName,
        senderRole: 'tutor',
        text: `Welcome to our virtual session on "${session.topic}". Feel free to draw, type, or turn on your camera whenever you are ready.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ],
    [session.bookingId, session.topic, session.tutorId, session.tutorName]
  );

  const initialDefaultNotes = useMemo<BoardStickerNote[]>(
    () => [
      {
        id: 'sn-init-1',
        type: 'text',
        x: 36,
        y: 72,
        text: `Lesson Topic: ${session.topic}\n• Subject: ${session.subject}\n• Educator: ${session.tutorName}`,
        color: '#38BDF8',
        fontSize: 15,
        authorRole: 'tutor',
      },
      {
        id: 'sn-init-2',
        type: 'text',
        x: 36,
        y: 184,
        text: 'Shared Live Board Ready\n• Draw equations or drag notes to move\n• Double-click any note to edit',
        color: '#10B981',
        fontSize: 14,
        authorRole: 'student',
      },
    ],
    [session.subject, session.topic, session.tutorName]
  );

  // Real-Time WebRTC Video/Audio + Authoritative WebSocket Board & Chat Hook
  const rtc = useLiveClassroomRTC({
    roomId: session.bookingId,
    userId: localUserId,
    userName: localUserName,
    role: localRole,
    initialQuality: '240p',
    initialDefaultMessages,
    initialDefaultNotes,
  });

  // UI Layout & Classroom States
  const [layoutMode, setLayoutMode] = useState<ClassroomLayoutMode>('pip');
  const [isWhiteboardCollapsed, setIsWhiteboardCollapsed] = useState<boolean>(true);
  const [activeSideTab, setActiveSideTab] = useState<'chat' | 'formulas'>('chat');
  const [isSpeakerMuted, setIsSpeakerMuted] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>('');
  const [isConfirmCompletionModalOpen, setIsConfirmCompletionModalOpen] = useState<boolean>(false);
  const [isTutorFinishConfirmOpen, setIsTutorFinishConfirmOpen] = useState<boolean>(false);
  const [sessionRating, setSessionRating] = useState<number>(5);
  const [studentFeedback, setStudentFeedback] = useState<string>(
    'Excellent lesson! Clear step-by-step explanations.'
  );
  const [isReleasingEscrow, setIsReleasingEscrow] = useState<boolean>(false);
  const [pendingBoardFormula, setPendingBoardFormula] = useState<{ id: number; latex: string } | null>(null);
  const [isSideFormulaBuilderOpen, setIsSideFormulaBuilderOpen] = useState<boolean>(true);

  // Persistent hidden <audio> element so remote voice continues cleanly across all 3 layouts & Audio-Only mode
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const audioEl = remoteAudioRef.current;
    if (!audioEl) return;
    if (audioEl.srcObject !== rtc.remoteStream) {
      audioEl.srcObject = rtc.remoteStream;
    }
    audioEl.muted = isSpeakerMuted;
    if (rtc.remoteStream) {
      audioEl.play().catch(() => {
        // Browser autoplay waits for next user interaction if muted policy applies
      });
    }
  }, [rtc.remoteStream, isSpeakerMuted]);

  const handleChangeLayout = (nextLayout: ClassroomLayoutMode) => {
    setLayoutMode(nextLayout);
    if (nextLayout === 'video-stage') {
      setIsWhiteboardCollapsed(true);
    }
  };

  const handleSendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    rtc.emitChatMessage(chatInput.trim());
    setChatInput('');
  };

  const handleInsertFormula = (formula: string) => {
    setChatInput((prev) => (prev ? `${prev} ${formula}` : formula));
  };

  const handleConfirmAndReleaseEscrow = () => {
    setIsReleasingEscrow(true);
    setTimeout(() => {
      onCompleteAndRelease(session.bookingId, sessionRating, studentFeedback);
      setIsReleasingEscrow(false);
      setIsConfirmCompletionModalOpen(false);
    }, 700);
  };

  const connectionMeta = (() => {
    switch (rtc.connectionState) {
      case 'connected':
        return {
          label: 'Live Connected',
          classes: 'bg-emerald-950/90 border-emerald-700/80 text-emerald-300',
          iconColor: 'text-emerald-400',
        };
      case 'negotiating':
      case 'connecting':
        return {
          label: 'Connecting...',
          classes: 'bg-amber-950/80 border-amber-700/70 text-amber-300',
          iconColor: 'text-amber-400',
        };
      case 'reconnecting':
        return {
          label: 'Reconnecting...',
          classes: 'bg-amber-950/80 border-amber-700/70 text-amber-300',
          iconColor: 'text-amber-400',
        };
      case 'offline':
        return {
          label: 'Offline',
          classes: 'bg-rose-950/80 border-rose-700/70 text-rose-300',
          iconColor: 'text-rose-400',
        };
      case 'waiting-for-peer':
      default:
        return {
          label: `Waiting for ${isTutor ? 'Student' : 'Tutor'}`,
          classes: 'bg-slate-900 border-slate-700 text-slate-300',
          iconColor: 'text-slate-400',
        };
    }
  })();

  const remoteDisplayName = rtc.remotePeer?.name || remoteUserName;
  const remoteMicOn = rtc.remotePeer?.micOn ?? false;
  const remoteCamOn = rtc.remotePeer?.camOn ?? false;

  const qualityOptions: { id: ClassroomVideoQuality; label: string; title: string }[] = [
    { id: 'audio-only', label: 'Audio Only', title: 'Lowest mobile data (~18 kbps), turns camera off' },
    { id: '240p', label: '240p Saver', title: 'Data-Saver video (320×240 @ 15fps, ~180 kbps)' },
    { id: '480p', label: '480p', title: 'Standard clarity video (640×480 @ 24fps, ~550 kbps)' },
  ];

  const layoutOptions: { id: ClassroomLayoutMode; label: string; icon: React.ReactNode }[] = [
    { id: 'pip', label: 'PiP', icon: <PictureInPicture2 className="w-3.5 h-3.5" /> },
    { id: 'split', label: 'Split', icon: <Columns2 className="w-3.5 h-3.5" /> },
    { id: 'video-stage', label: 'Video Stage', icon: <Maximize2 className="w-3.5 h-3.5" /> },
  ];

  const whiteboardElement = (
    <CollaborativeWhiteboard
      participantRole={localRole}
      topic={session.topic}
      subject={session.subject}
      tutorName={session.tutorName}
      syncedStrokes={rtc.strokes}
      syncedStickerNotes={rtc.stickerNotes}
      syncedGridMode={rtc.gridMode}
      onStrokeDrawn={rtc.emitStroke}
      onUndoStroke={rtc.emitUndoStroke}
      onClearBoard={rtc.emitClearBoard}
      onNoteUpsert={rtc.emitUpsertNote}
      onNoteDelete={rtc.emitDeleteNote}
      onGridModeChange={rtc.emitGridMode}
      externalFormulaToStamp={pendingBoardFormula}
    />
  );

  return (
    <div className="fixed inset-0 z-50 bg-[#060D17] text-slate-100 flex flex-col overflow-hidden">
      {/* Persistent Remote WebRTC Audio Output */}
      <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />

      {/* Top Classroom Header */}
      <header className="bg-[#0B1526] border-b border-slate-800 px-3 sm:px-4 py-2 flex items-center justify-between gap-2.5 shrink-0 z-20 shadow-md">
        {/* Left: Subject, Topic & Child-Safety Badge */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shrink-0 shadow-sm font-bold text-xs">
            {session.subject.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-bold text-white truncate max-w-[180px] sm:max-w-sm">
                {session.topic}
              </h1>
              <span className="text-[10px] bg-emerald-950 text-emerald-400 font-semibold px-2 py-0.5 rounded-md border border-emerald-800 shrink-0 hidden lg:inline-flex items-center gap-1 whitespace-nowrap">
                <ShieldCheck className="w-3 h-3" />
                <span>Recording Off · Child-Safe</span>
              </span>
            </div>
            <p className="text-[10px] text-slate-400 truncate">
              {session.subject} · Educator: <strong>{session.tutorName}</strong> · Student:{' '}
              <strong>{session.studentName}</strong>
            </p>
          </div>
        </div>

        {/* Center: Canvas HUD (Real Web Audio Meter + High-Precision Countdown Timer) */}
        <div className="hidden md:flex items-center justify-center min-w-0">
          <ClassroomCanvasHUD
            initialSecondsLeft={session.remainingSeconds || 7200}
            isMicActive={rtc.micOn}
            isLowDataMode={rtc.quality !== '480p'}
            liveAudioLevel={rtc.liveAudioLevel}
          />
        </div>

        {/* Right: Complete / Escrow Release & Close */}
        <div className="flex items-center gap-2 shrink-0">
          {isStudent ? (
            <button
              type="button"
              onClick={() => setIsConfirmCompletionModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-950/50 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Complete & Release Escrow</span>
              <span className="sm:hidden">Complete</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsTutorFinishConfirmOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Finish Teaching</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            title="Leave Classroom View"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Secondary Compact Live Media, Quality & Layout Bar */}
      <div className="bg-[#081120] border-b border-slate-800/90 px-3 sm:px-4 py-1.5 flex items-center justify-between gap-2.5 overflow-x-auto scrollbar-none shrink-0 z-20">
        {/* Left Group: Connection Status + Mic / Camera / Flip / Speaker */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border whitespace-nowrap shrink-0 ${connectionMeta.classes}`}
          >
            <Radio className={`w-3.5 h-3.5 ${connectionMeta.iconColor}`} />
            <span>{connectionMeta.label}</span>
          </div>

          <button
            type="button"
            onClick={() => void rtc.toggleMic()}
            className={`h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              rtc.micOn
                ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300'
                : 'bg-rose-950/80 border-rose-700 text-rose-300'
            }`}
            title={rtc.micOn ? 'Mute Microphone' : 'Unmute Microphone'}
          >
            {rtc.micOn ? (
              <Mic className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <MicOff className="w-3.5 h-3.5 text-rose-400" />
            )}
            <span>{rtc.micOn ? 'Live Mic' : 'Muted'}</span>
          </button>

          <button
            type="button"
            onClick={() => void rtc.toggleCamera()}
            className={`h-8 sm:h-9 px-2.5 sm:px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              rtc.camOn
                ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title={
              rtc.camOn
                ? 'Turn Camera Off (stops camera hardware)'
                : isStudent
                ? 'Student camera starts off for privacy. Click to turn on.'
                : 'Turn Camera On'
            }
          >
            {rtc.camOn ? (
              <Video className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <VideoOff className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>{rtc.camOn ? 'Camera On' : 'Camera Off'}</span>
          </button>

          {rtc.camOn && (
            <button
              type="button"
              onClick={() => void rtc.switchCamera()}
              className="h-8 sm:h-9 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0"
              title="Switch Front / Rear Camera"
            >
              <SwitchCamera className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Flip</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsSpeakerMuted((prev) => !prev)}
            className={`h-8 sm:h-9 px-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 ${
              isSpeakerMuted
                ? 'bg-rose-950/70 border-rose-800 text-rose-300'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
            }`}
            title={isSpeakerMuted ? 'Unmute Remote Speaker' : 'Mute Remote Speaker'}
          >
            {isSpeakerMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span className="hidden xl:inline">{isSpeakerMuted ? 'Speaker Off' : 'Audio'}</span>
          </button>
        </div>

        {/* Right Group: Data-Saver Quality Switcher + 3-Layout Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quality Presets */}
          <div
            role="group"
            aria-label="Video quality preset"
            className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-0.5 shrink-0"
          >
            <span className="px-1.5 text-[10px] font-semibold text-slate-500 hidden lg:inline-flex items-center gap-1 whitespace-nowrap">
              <Wifi className="w-3 h-3 text-emerald-500" />
            </span>
            {qualityOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => void rtc.setQualityPreset(opt.id)}
                title={opt.title}
                className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  rtc.quality === opt.id
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Layout Switcher */}
          <div
            role="group"
            aria-label="Classroom video layout"
            className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-0.5 shrink-0"
          >
            {layoutOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleChangeLayout(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  layoutMode === opt.id
                    ? 'bg-slate-800 text-emerald-300 border border-emerald-700/60'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

          {layoutMode === 'video-stage' && (
            <button
              type="button"
              onClick={() => setIsWhiteboardCollapsed((prev) => !prev)}
              className={`h-8 px-2.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                !isWhiteboardCollapsed
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-emerald-300'
              }`}
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>{isWhiteboardCollapsed ? 'Show Board' : 'Hide Board'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Media Permission / Fallback Banner (never blocks whiteboard or chat) */}
      {rtc.mediaError && (
        <div className="bg-amber-950/90 border-b border-amber-700/70 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-100 shrink-0 z-20">
          <div className="flex items-center gap-2 min-w-0">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="leading-snug">{rtc.mediaError}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void rtc.setQualityPreset('audio-only')}
              className="px-2.5 py-1 rounded-lg bg-amber-900/90 hover:bg-amber-800 border border-amber-600/70 text-[11px] font-bold whitespace-nowrap cursor-pointer"
            >
              Use Audio Only
            </button>
            <button
              type="button"
              onClick={rtc.retryMediaConnection}
              className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={rtc.clearMediaError}
              className="p-1 rounded-lg text-amber-300 hover:text-white hover:bg-amber-900/60 cursor-pointer"
              aria-label="Dismiss media alert"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Classroom Body: Adaptive Video + Collaborative Whiteboard + Right Dock */}
      <div className="flex-1 w-full flex flex-col lg:flex-row overflow-hidden relative">
        {/* Primary Stage Area (Whiteboard + Video according to selected layout) */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden relative">
          {layoutMode === 'pip' && (
            <div className="flex-1 h-full flex flex-col overflow-hidden relative">
              {whiteboardElement}
              <ClassroomVideoStage
                mode="pip"
                localStream={rtc.localStream}
                remoteStream={rtc.remoteStream}
                localName={localUserName}
                localRole={localRole}
                remoteName={remoteDisplayName}
                remoteRole={remoteRole}
                micOn={rtc.micOn}
                camOn={rtc.camOn}
                remoteMicOn={remoteMicOn}
                remoteCamOn={remoteCamOn}
                quality={rtc.quality}
                facingMode={rtc.facingMode}
                hasMultipleCameras={rtc.hasMultipleCameras}
                connectionState={rtc.connectionState}
                hasRemotePeer={!!rtc.remotePeer}
                isWhiteboardCollapsed={isWhiteboardCollapsed}
                onToggleMic={() => void rtc.toggleMic()}
                onToggleCamera={() => void rtc.toggleCamera()}
                onSwitchCamera={() => void rtc.switchCamera()}
                onToggleWhiteboard={() => setIsWhiteboardCollapsed((prev) => !prev)}
                onChangeLayout={handleChangeLayout}
              />
            </div>
          )}

          {layoutMode === 'split' && (
            <>
              <ClassroomVideoStage
                mode="split"
                localStream={rtc.localStream}
                remoteStream={rtc.remoteStream}
                localName={localUserName}
                localRole={localRole}
                remoteName={remoteDisplayName}
                remoteRole={remoteRole}
                micOn={rtc.micOn}
                camOn={rtc.camOn}
                remoteMicOn={remoteMicOn}
                remoteCamOn={remoteCamOn}
                quality={rtc.quality}
                facingMode={rtc.facingMode}
                hasMultipleCameras={rtc.hasMultipleCameras}
                connectionState={rtc.connectionState}
                hasRemotePeer={!!rtc.remotePeer}
                isWhiteboardCollapsed={isWhiteboardCollapsed}
                onToggleMic={() => void rtc.toggleMic()}
                onToggleCamera={() => void rtc.toggleCamera()}
                onSwitchCamera={() => void rtc.switchCamera()}
                onToggleWhiteboard={() => setIsWhiteboardCollapsed((prev) => !prev)}
                onChangeLayout={handleChangeLayout}
              />
              <div className="flex-1 min-h-0 h-full flex flex-col overflow-hidden relative">
                {whiteboardElement}
              </div>
            </>
          )}

          {layoutMode === 'video-stage' && (
            <>
              <ClassroomVideoStage
                mode="video-stage"
                localStream={rtc.localStream}
                remoteStream={rtc.remoteStream}
                localName={localUserName}
                localRole={localRole}
                remoteName={remoteDisplayName}
                remoteRole={remoteRole}
                micOn={rtc.micOn}
                camOn={rtc.camOn}
                remoteMicOn={remoteMicOn}
                remoteCamOn={remoteCamOn}
                quality={rtc.quality}
                facingMode={rtc.facingMode}
                hasMultipleCameras={rtc.hasMultipleCameras}
                connectionState={rtc.connectionState}
                hasRemotePeer={!!rtc.remotePeer}
                isWhiteboardCollapsed={isWhiteboardCollapsed}
                onToggleMic={() => void rtc.toggleMic()}
                onToggleCamera={() => void rtc.toggleCamera()}
                onSwitchCamera={() => void rtc.switchCamera()}
                onToggleWhiteboard={() => setIsWhiteboardCollapsed((prev) => !prev)}
                onChangeLayout={handleChangeLayout}
              />
              {!isWhiteboardCollapsed && (
                <div className="w-full md:w-[48%] h-[46vh] md:h-full border-t md:border-t-0 md:border-l border-slate-800 flex flex-col overflow-hidden relative shrink-0">
                  {whiteboardElement}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Dock: Real-Time Synced Live Chat & Curriculum Formulas Drawer */}
        <div className="w-full lg:w-80 xl:w-96 bg-[#0B1526] border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col h-56 lg:h-full shrink-0">
          {/* Dock Tabs Header */}
          <div className="flex items-center bg-slate-900/90 p-1.5 border-b border-slate-800 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setActiveSideTab('chat')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                activeSideTab === 'chat'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Class Chat</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSideTab('formulas')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                activeSideTab === 'formulas'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Formulas & Tips</span>
            </button>
          </div>

          {activeSideTab === 'chat' ? (
            <div className="flex-1 flex flex-col overflow-hidden">
              {/* Quick Formula Inserter Ribbon */}
              <div className="bg-slate-950/80 px-2.5 py-1.5 border-b border-slate-800/80 flex items-center gap-1 overflow-x-auto scrollbar-none shrink-0">
                <span className="text-[10px] text-slate-500 font-mono shrink-0">Quick Math:</span>
                {QUICK_MATH_FORMULAS.map((f, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleInsertFormula(f)}
                    className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-mono shrink-0 border border-slate-700 transition-colors cursor-pointer"
                  >
                    {f}
                  </button>
                ))}
              </div>

              {/* Chat Messages List (Live Synced over WebSocket) */}
              <div className="flex-1 overflow-y-auto p-3 space-y-2.5 text-xs">
                {rtc.chatMessages.map((msg) => {
                  const isCurrentSender = msg.senderRole === localRole;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col space-y-1 ${
                        isCurrentSender ? 'ml-auto items-end max-w-[85%]' : 'mr-auto items-start max-w-[85%]'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-[10px] text-slate-400">
                        <span className="font-bold text-slate-200">{msg.senderName}</span>
                        <span className="text-slate-500">· {msg.timestamp}</span>
                      </div>
                      <div
                        className={`p-2.5 rounded-2xl leading-relaxed text-xs break-words shadow-sm ${
                          isCurrentSender
                            ? 'bg-emerald-950/80 text-emerald-100 border border-emerald-700/60 rounded-tr-sm'
                            : 'bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Chat Input Form */}
              <form
                onSubmit={handleSendChatMessage}
                className="p-2.5 bg-slate-900 border-t border-slate-800 flex gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type equation or question..."
                  className="flex-1 bg-slate-950 text-xs text-white px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 font-sans"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          ) : (
            /* Curriculum Formulas Value Input & Quick Reference Drawer */
            <div className="flex-1 overflow-y-auto p-3 space-y-3 text-xs">
              {isSideFormulaBuilderOpen ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Calculator className="w-3.5 h-3.5" />
                      <span>Formula Value Input</span>
                    </span>
                    <span className="text-[10px] text-slate-400">Enter values & stamp</span>
                  </div>
                  <InteractiveStemFormulaDrawer
                    insertButtonLabel="Send to Chat"
                    onStampFormula={(latex) => {
                      setPendingBoardFormula({ id: Date.now(), latex });
                    }}
                    onInsertLatex={(latex) => {
                      setChatInput((prev) => (prev ? `${prev} ${latex}` : latex));
                      setActiveSideTab('chat');
                    }}
                    onClose={() => setIsSideFormulaBuilderOpen(false)}
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSideFormulaBuilderOpen(true)}
                  className="w-full py-2.5 px-3 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/70 border border-emerald-700/60 text-emerald-300 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Open Formula Value Input</span>
                </button>
              )}

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                  WAEC & JAMB High-Yield Formulas
                </span>
                <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
                  <div className="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span className="text-amber-400 font-bold block">Quadratic Formula:</span>
                    <span>x = (-b ± √(b² - 4ac)) / 2a</span>
                  </div>
                  <div className="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span className="text-sky-400 font-bold block">Kinematics (Motion):</span>
                    <span>v = u + at</span>
                    <span className="block">s = ut + ½at²</span>
                    <span className="block">v² = u² + 2as</span>
                  </div>
                  <div className="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span className="text-emerald-400 font-bold block">Electric Current & Ohm&apos;s Law:</span>
                    <span>V = IR · P = IV = I²R</span>
                  </div>
                  <div className="p-1.5 bg-slate-900 rounded border border-slate-800">
                    <span className="text-violet-400 font-bold block">Chemistry Mole Concept:</span>
                    <span>Moles = Mass (g) / Molar Mass (g/mol)</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  Child Safety & Privacy Policy
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Sessions follow Nigeria&apos;s Child Online Safety Guidelines. Student cameras start OFF by default and live video recording is disabled; use Save Notes for static PNG board captures.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tutor Finish Teaching Confirmation Modal (No browser window.confirm) */}
      {isTutorFinishConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-emerald-600/70 rounded-3xl max-w-sm w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white">Finish Live Teaching Session?</h3>
              <button
                type="button"
                onClick={() => setIsTutorFinishConfirmOpen(false)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This will mark <strong className="text-white">{session.topic}</strong> as completed and close the live video and whiteboard session.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsTutorFinishConfirmOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Keep Teaching
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsTutorFinishConfirmOpen(false);
                  onCompleteAndRelease(session.bookingId);
                }}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
              >
                Confirm & Finish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Student Session Completion & Escrow Release Confirmation Modal */}
      {isConfirmCompletionModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-emerald-500/80 rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Confirm Lesson Completion</h3>
                  <span className="text-[10px] text-slate-400">Automated Escrow Disbursement</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsConfirmCompletionModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Educator:</span>
                <span className="font-bold text-white">{session.tutorName}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Topic:</span>
                <span className="font-bold text-emerald-400">{session.topic}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Escrow Amount to Release:</span>
                <span className="font-mono font-black text-amber-400 text-sm">
                  <NairaText amount={session.amountNaira} />
                </span>
              </div>
            </div>

            {/* Star Rating Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300 block">
                Rate Educator Delivery (1 - 5 Stars):
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setSessionRating(star)}
                    className="p-1 transition-transform hover:scale-110 cursor-pointer"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= sessionRating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-mono font-bold text-amber-400 ml-2">
                  {sessionRating}.0 / 5.0
                </span>
              </div>
            </div>

            {/* Student Feedback Note */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Lesson Feedback / What did you learn?
              </label>
              <textarea
                value={studentFeedback}
                onChange={(e) => setStudentFeedback(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 text-xs text-white p-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsConfirmCompletionModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
              >
                Continue Lesson
              </button>
              <button
                type="button"
                onClick={handleConfirmAndReleaseEscrow}
                disabled={isReleasingEscrow}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-950/60 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isReleasingEscrow ? (
                  <span>Releasing Escrow...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>
                      Authorize & Release <NairaText amount={session.amountNaira} />
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const VirtualClassroomModal: React.FC = () => {
  const {
    activeClassroomSession,
    closeVirtualClassroom,
    completeVirtualSessionAndReleaseEscrow,
    currentRole,
  } = useApp();

  if (!activeClassroomSession) return null;

  return (
    <VirtualClassroomSessionView
      key={activeClassroomSession.bookingId}
      session={activeClassroomSession}
      currentRole={currentRole}
      onClose={closeVirtualClassroom}
      onCompleteAndRelease={completeVirtualSessionAndReleaseEscrow}
    />
  );
};
