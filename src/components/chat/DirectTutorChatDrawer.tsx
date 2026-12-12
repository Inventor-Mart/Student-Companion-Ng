import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useBackHandler } from '../../lib/backNavigation';
import { PersonaAvatar } from '../common/PersonaAvatar';
import { playSound } from '../../utils/audioSynthesis';
import {
  AlertTriangle,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
  X
} from 'lucide-react';

interface DirectTutorChatDrawerProps {
  senderRole: 'student' | 'parent';
}

export const DirectTutorChatDrawer: React.FC<DirectTutorChatDrawerProps> = ({ senderRole }) => {
  const {
    isTutorChatDrawerOpen,
    activeTutorChatId,
    activeTutorChatMeta,
    closeTutorChat,
    chatMessages,
    sendChatMessage,
    registeredTutors,
    lastSecurityAlert
  } = useApp();

  const [inputText, setInputText] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useBackHandler(isTutorChatDrawerOpen, closeTutorChat, 'direct-tutor-chat-drawer');

  const tutorRecord = activeTutorChatId
    ? registeredTutors.find((t) => t.id === activeTutorChatId)
    : undefined;

  const tutorName = activeTutorChatMeta?.tutorName || tutorRecord?.name || 'Verified Tutor';
  const tutorAvatar = activeTutorChatMeta?.avatarUrl || tutorRecord?.avatarUrl;
  const tutorSubjects = activeTutorChatMeta?.subjects || tutorRecord?.subjects || [];
  const tutorLocation = activeTutorChatMeta?.location || tutorRecord?.zoneName || tutorRecord?.location || '';
  const messages = activeTutorChatId ? chatMessages[activeTutorChatId] || [] : [];

  useEffect(() => {
    if (isTutorChatDrawerOpen) {
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  }, [isTutorChatDrawerOpen, messages.length]);

  useEffect(() => {
    if (lastSecurityAlert && isTutorChatDrawerOpen) {
      setLocalError(lastSecurityAlert);
    }
  }, [lastSecurityAlert, isTutorChatDrawerOpen]);

  if (!isTutorChatDrawerOpen || !activeTutorChatId) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;
    setLocalError(null);
    playSound.correct();
    sendChatMessage(activeTutorChatId, trimmed, senderRole, {
      targetName: tutorName,
      targetRole: 'tutor'
    });
    setInputText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div
        className="flex-1"
        onClick={() => {
          playSound.tileTap();
          closeTutorChat();
        }}
      />

      <div className="w-full max-w-md h-full bg-[#0B1526] border-l-2 border-[#84CC16]/50 flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-4 py-3.5 bg-[#101C34] border-b border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <PersonaAvatar
              name={tutorName}
              src={tutorAvatar}
              alt={tutorName}
              className="w-11 h-11 rounded-2xl ring-2 ring-[#84CC16]/60 shrink-0"
              textClassName="text-sm"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-black text-white truncate">{tutorName}</h3>
                <span className="text-[10px] font-bold text-[#84CC16] bg-[#84CC16]/15 px-1.5 py-0.5 rounded border border-[#84CC16]/40 shrink-0">
                  {senderRole === 'parent' ? 'Parent Chat' : 'Student Chat'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-300 truncate mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
                <span className="truncate">
                  {tutorSubjects.slice(0, 2).join(', ') || 'Direct Masked Tutor Channel'}
                </span>
                {tutorLocation && (
                  <>
                    <span className="text-slate-600">·</span>
                    <span className="inline-flex items-center gap-0.5 text-slate-400 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {tutorLocation}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound.tileTap();
              closeTutorChat();
            }}
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-[#14203D] hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shrink-0"
            title="Close Chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Privacy Notice Strip */}
        <div className="px-4 py-2 bg-[#14203D]/90 border-b border-slate-800/80 text-[11px] text-slate-300 flex items-center gap-2 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#84CC16] shrink-0" />
          <span>
            Masked in-app messaging. Personal phone numbers and home addresses stay hidden until physical booking acceptance.
          </span>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 bg-[#0B1526] touch-pan-y">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-2.5">
              <div className="w-12 h-12 rounded-2xl bg-[#14203D] border border-[#84CC16]/40 flex items-center justify-center text-[#84CC16]">
                <MessageSquare className="w-6 h-6" />
              </div>
              <p className="text-sm font-black text-white">Start your 1-on-1 conversation</p>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Ask {tutorName} about lesson availability, target subjects{tutorSubjects[0] ? ` (${tutorSubjects[0]})` : ''}, or study goals.
              </p>
            </div>
          ) : (
            messages.map((msg) => {
              const isMine = msg.sender === senderRole;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mb-1 px-1">
                    <span className={`font-bold ${isMine ? 'text-[#84CC16]' : 'text-slate-200'}`}>
                      {isMine ? 'You' : msg.senderName || tutorName}
                    </span>
                    <span className="tabular-nums">· {msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-md break-words ${
                      isMine
                        ? 'bg-[#FF5B00] text-white rounded-br-sm font-medium'
                        : 'bg-[#14203D] text-slate-100 rounded-bl-sm border border-[#84CC16]/40'
                    }`}
                  >
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Compose Footer */}
        <div className="p-3 bg-[#101C34] border-t border-slate-800 shrink-0 space-y-2">
          {localError && (
            <div className="px-3 py-2 rounded-xl bg-amber-950/80 border border-amber-700/70 text-[11px] text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{localError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (localError) setLocalError(null);
              }}
              maxLength={1000}
              placeholder={`Message ${tutorName}...`}
              className="flex-1 min-h-[44px] bg-[#14203D] border-2 border-slate-700 focus:border-[#84CC16] rounded-2xl px-3.5 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="min-h-[44px] min-w-[44px] p-3 rounded-2xl bg-[#84CC16] hover:bg-[#A3E635] disabled:opacity-40 text-slate-950 font-black transition-all cursor-pointer active:scale-95 shrink-0 flex items-center justify-center"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
