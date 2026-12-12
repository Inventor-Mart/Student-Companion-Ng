import type { Express, Request, Response } from 'express';
import type { ChatMessage, ChatThreadSummary, ForumMessage, ForumReport } from './src/types';
import {
  INITIAL_FORUM_MESSAGES,
  INITIAL_FORUM_REPORTS,
  mergeForumMessages,
  normalizeForumChannelId
} from './src/data/forumData';
import { verifyFirebaseBearerToken, type VerifiedAuthUser } from './serverLedger';
import {
  extractFirebaseBearerToken,
  extractRequestAuthToken,
  fsRestDeleteDoc,
  fsRestGetDoc,
  fsRestListDocs,
  fsRestQueryEqual,
  fsRestSetDoc
} from './serverFirestoreRest';

export interface ChatForumRouteOptions {
  verifyAdminHmacToken?: (token: string) => { ok: boolean; email?: string } | boolean;
  verifyUserSessionToken?: (token: string) => { ok: boolean; uid?: string; email?: string; error?: string };
  verifySuperAdminRequest?: (req: Request) => Promise<{ ok: boolean; email?: string; error?: string }>;
}

const forumMessagesStore = new Map<string, ForumMessage>();
const forumReportsStore = new Map<string, ForumReport>();
const chatThreadsStore = new Map<string, ChatThreadSummary>();
const chatMessagesStore = new Map<string, Map<string, ChatMessage>>();

for (const seed of INITIAL_FORUM_MESSAGES) {
  forumMessagesStore.set(seed.id, seed);
}
for (const seedRep of INITIAL_FORUM_REPORTS) {
  forumReportsStore.set(seedRep.id, seedRep);
}

export function getCanonicalChatId(idA: string, idB: string): string {
  const cleanA = String(idA || '').trim().replace(/[^A-Za-z0-9_.-]/g, '_');
  const cleanB = String(idB || '').trim().replace(/[^A-Za-z0-9_.-]/g, '_');
  const sorted = [cleanA, cleanB].sort((x, y) => x.localeCompare(y));
  return `chat_${sorted[0]}_${sorted[1]}`;
}

export function registerChatForumRoutes(app: Express, options: ChatForumRouteOptions = {}) {
  const verifyActor = async (req: Request): Promise<VerifiedAuthUser | null> => {
    const rawToken = extractRequestAuthToken(req);
    if (rawToken && rawToken.startsWith('scuser.') && options.verifyUserSessionToken) {
      const verified = options.verifyUserSessionToken(rawToken);
      if (verified.ok && verified.uid) {
        return {
          uid: verified.uid,
          email: verified.email || `${verified.uid}@phone.studentcompanion.ng`,
          emailVerified: true,
          isSuperAdmin: false,
        };
      }
    }
    if (rawToken && rawToken.startsWith('scadmin.') && options.verifyAdminHmacToken) {
      const res = options.verifyAdminHmacToken(rawToken);
      const isOk = typeof res === 'boolean' ? res : Boolean(res?.ok);
      if (isOk) {
        const email = typeof res === 'object' && res?.email ? res.email : 'superadmin@studentcompanion.ng';
        return {
          uid: `admin_${email}`,
          email,
          emailVerified: true,
          isSuperAdmin: true,
        };
      }
    }
    return await verifyFirebaseBearerToken(req);
  };

  // =====================================================================
  // COMMUNITY FORUM MESSAGES (STUDENT JSS/SS/ASPIRANT & PARENT)
  // =====================================================================
  app.get('/api/forums/messages', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to read forum messages.' });
    }

    const rawChannelId = typeof req.query.channelId === 'string' ? req.query.channelId.trim() : '';
    const channelId = rawChannelId ? normalizeForumChannelId(rawChannelId) : '';
    const idToken = extractFirebaseBearerToken(req);

    if (idToken) {
      try {
        const remoteDocs = channelId
          ? await fsRestQueryEqual<ForumMessage>('forum_messages', 'channelId', channelId, idToken, 100)
          : await fsRestListDocs<ForumMessage>('forum_messages', idToken, 200);
        for (const docItem of remoteDocs) {
          if (!docItem?.id && !docItem?._docId) continue;
          const id = docItem.id || docItem._docId;
          const normalized: ForumMessage = {
            ...docItem,
            id,
            channelId: normalizeForumChannelId(docItem.channelId),
          };
          forumMessagesStore.set(id, normalized);
        }
      } catch {
        // Non-blocking fallback to synchronized store
      }
    }

    const all = mergeForumMessages([], Array.from(forumMessagesStore.values()));
    const filtered = channelId ? all.filter((m) => normalizeForumChannelId(m.channelId) === channelId) : all;
    return res.json({
      success: true,
      messages: filtered.slice(-100),
    });
  });

  app.post('/api/forums/messages', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to post in forums.' });
    }

    const body = req.body || {};
    const channelId = normalizeForumChannelId(String(body.channelId || ''));
    const text = String(body.text || '').trim();
    const senderRole = body.senderRole === 'parent' ? 'parent' : 'student';
    const subscriptionTier = String(body.subscriptionTier || '').toLowerCase();

    if (!channelId) {
      return res.status(400).json({ success: false, error: 'Channel ID is required.' });
    }
    if (!text || text.length > 500) {
      return res.status(400).json({ success: false, error: 'Message text must be between 1 and 500 characters.' });
    }
    if (senderRole === 'student' && subscriptionTier === 'free') {
      return res.status(403).json({
        success: false,
        error: 'Free tier accounts can read forum rooms. Upgrade to Basic Plan (₦8,000/term) or above to post.',
      });
    }

    const nowMs = Date.now();
    const id = String(body.id || '').trim() || `msg-${nowMs}-${Math.random().toString(36).slice(2, 7)}`;
    const message: ForumMessage = {
      id,
      channelId,
      senderId: String(body.senderId || actor.uid),
      senderName: String(body.senderName || (senderRole === 'parent' ? 'Verified Parent' : 'Scholar Student')).slice(0, 80),
      senderRole,
      ...(body.senderClassLevel ? { senderClassLevel: body.senderClassLevel } : {}),
      ...(body.senderRank ? { senderRank: body.senderRank } : {}),
      ...(body.senderSchool ? { senderSchool: String(body.senderSchool).slice(0, 120) } : {}),
      text,
      reactions: {
        thumbsUp: [],
        lightbulb: [],
        fire: [],
        clap: [],
      },
      ...(body.replyToId ? { replyToId: String(body.replyToId) } : {}),
      ...(body.replyToText ? { replyToText: String(body.replyToText).slice(0, 120) } : {}),
      createdAt: String(body.createdAt || 'Just now'),
      createdAtMs: typeof body.createdAtMs === 'number' ? body.createdAtMs : nowMs,
    };

    forumMessagesStore.set(message.id, message);

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      void fsRestSetDoc('forum_messages', message.id, message, idToken);
    }

    return res.json({ success: true, message });
  });

  app.post('/api/forums/react', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to react.' });
    }

    const body = req.body || {};
    const messageId = String(body.messageId || '').trim();
    const reactionType = String(body.reactionType || '').trim() as 'thumbsUp' | 'lightbulb' | 'fire' | 'clap';
    const actorUserId = String(body.actorId || actor.uid);

    if (!messageId || !['thumbsUp', 'lightbulb', 'fire', 'clap'].includes(reactionType)) {
      return res.status(400).json({ success: false, error: 'Valid messageId and reactionType required.' });
    }

    const idToken = extractFirebaseBearerToken(req);
    let existing = forumMessagesStore.get(messageId);
    if (!existing && idToken) {
      const fetched = await fsRestGetDoc<ForumMessage>('forum_messages', messageId, idToken);
      if (fetched) {
        existing = { ...fetched, id: fetched.id || messageId };
      }
    }
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Message not found.' });
    }

    const currentList = Array.isArray(existing.reactions?.[reactionType]) ? existing.reactions[reactionType] : [];
    const hasReacted = currentList.includes(actorUserId);
    const updatedList = hasReacted
      ? currentList.filter((id) => id !== actorUserId)
      : [...currentList, actorUserId];

    const updated: ForumMessage = {
      ...existing,
      reactions: {
        thumbsUp: existing.reactions?.thumbsUp || [],
        lightbulb: existing.reactions?.lightbulb || [],
        fire: existing.reactions?.fire || [],
        clap: existing.reactions?.clap || [],
        [reactionType]: updatedList,
      },
    };
    forumMessagesStore.set(messageId, updated);

    if (idToken) {
      void fsRestSetDoc('forum_messages', messageId, { reactions: updated.reactions }, idToken, { merge: true });
    }

    return res.json({ success: true, message: updated });
  });

  // =====================================================================
  // FORUM MODERATION REPORTS
  // =====================================================================
  app.get('/api/forums/reports', async (req: Request, res: Response) => {
    const adminCheck = options.verifySuperAdminRequest
      ? await options.verifySuperAdminRequest(req)
      : { ok: false, error: 'Super Admin verifier not configured.' };
    if (!adminCheck.ok) {
      return res.status(403).json({ success: false, error: adminCheck.error || 'Super Admin access required.' });
    }

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      try {
        const remoteReports = await fsRestListDocs<ForumReport>('forum_reports', idToken, 150);
        for (const r of remoteReports) {
          const id = r.id || r._docId;
          if (!id) continue;
          forumReportsStore.set(id, { ...r, id, channelId: normalizeForumChannelId(r.channelId) });
        }
      } catch {
        // Fallback to in-memory reports
      }
    }

    return res.json({
      success: true,
      reports: Array.from(forumReportsStore.values()),
    });
  });

  app.post('/api/forums/reports', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to report a message.' });
    }

    const body = req.body || {};
    const id = String(body.id || '').trim() || `rep-${Date.now()}`;
    const messageId = String(body.messageId || '').trim();
    const channelId = normalizeForumChannelId(String(body.channelId || ''));
    if (!messageId || !channelId) {
      return res.status(400).json({ success: false, error: 'messageId and channelId are required.' });
    }

    const report: ForumReport = {
      id,
      messageId,
      channelId,
      reportedUserId: String(body.reportedUserId || 'unknown'),
      reportedUserName: String(body.reportedUserName || 'Scholar User'),
      reporterUserId: String(body.reporterUserId || actor.uid),
      messageText: String(body.messageText || '').slice(0, 500),
      reason: (['spam', 'bullying', 'inappropriate', 'contact_sharing', 'other'].includes(body.reason)
        ? body.reason
        : 'inappropriate') as ForumReport['reason'],
      status: 'pending',
      createdAt: String(body.createdAt || 'Just now'),
    };

    forumReportsStore.set(report.id, report);

    const existingMsg = forumMessagesStore.get(messageId);
    if (existingMsg) {
      forumMessagesStore.set(messageId, { ...existingMsg, isReported: true });
    }

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      void fsRestSetDoc('forum_reports', report.id, report, idToken);
      if (existingMsg) {
        void fsRestSetDoc('forum_messages', messageId, { isReported: true }, idToken, { merge: true });
      }
    }

    return res.json({ success: true, report });
  });

  app.post('/api/forums/reports/:id/resolve', async (req: Request, res: Response) => {
    const adminCheck = options.verifySuperAdminRequest
      ? await options.verifySuperAdminRequest(req)
      : { ok: false, error: 'Super Admin verifier not configured.' };
    if (!adminCheck.ok) {
      return res.status(403).json({ success: false, error: adminCheck.error || 'Super Admin access required.' });
    }

    const reportId = String(req.params.id || '').trim();
    const status = req.body?.status === 'dismissed' ? 'dismissed' : 'resolved';
    const deleteMessage = Boolean(req.body?.deleteMessage);
    const idToken = extractFirebaseBearerToken(req);

    let report = forumReportsStore.get(reportId);
    if (!report && idToken) {
      const fetched = await fsRestGetDoc<ForumReport>('forum_reports', reportId, idToken);
      if (fetched) report = { ...fetched, id: fetched.id || reportId };
    }
    if (!report) {
      return res.status(404).json({ success: false, error: 'Forum report not found.' });
    }

    const updatedReport: ForumReport = { ...report, status };
    forumReportsStore.set(reportId, updatedReport);

    if (deleteMessage && report.messageId) {
      forumMessagesStore.delete(report.messageId);
      if (idToken) {
        void fsRestDeleteDoc('forum_messages', report.messageId, idToken);
      }
    }

    if (idToken) {
      void fsRestSetDoc('forum_reports', reportId, { status }, idToken, { merge: true });
    }

    return res.json({ success: true, report: updatedReport });
  });

  // =====================================================================
  // 1-ON-1 DIRECT CHAT THREADS & MESSAGES (STUDENT / PARENT <-> TUTOR)
  // =====================================================================
  app.get('/api/chats/threads', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to fetch chat threads.' });
    }

    const idToken = extractFirebaseBearerToken(req);
    const participantAliases = new Set<string>([actor.uid]);
    if (typeof req.query.aliasId === 'string' && req.query.aliasId.trim()) {
      participantAliases.add(req.query.aliasId.trim());
    }

    if (idToken) {
      try {
        const docs = await fsRestListDocs<ChatThreadSummary>('chats', idToken, 100);
        for (const d of docs) {
          const cid = d.chatId || d._docId;
          if (!cid) continue;
          chatThreadsStore.set(cid, { ...d, chatId: cid });
        }
      } catch {
        // Use in-memory fallback cleanly
      }
    }

    const matches = Array.from(chatThreadsStore.values())
      .filter((t) => {
        const ids = Array.isArray(t.participantIds) ? t.participantIds : [];
        return (
          ids.some((id) => participantAliases.has(id)) ||
          Array.from(participantAliases).some((alias) => t.chatId.includes(alias))
        );
      })
      .sort((a, b) => (b.updatedAtMs || 0) - (a.updatedAtMs || 0));

    return res.json({ success: true, threads: matches });
  });

  app.get('/api/chats/:chatId/messages', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to read direct messages.' });
    }

    const chatId = String(req.params.chatId || '').trim();
    if (!chatId.startsWith('chat_')) {
      return res.status(400).json({ success: false, error: 'Invalid chat ID format.' });
    }

    const thread = chatThreadsStore.get(chatId);
    const aliasId = typeof req.query.aliasId === 'string' ? req.query.aliasId.trim() : '';
    const isParticipant =
      chatId.includes(actor.uid) ||
      (aliasId && chatId.includes(aliasId)) ||
      (thread?.participantIds || []).includes(actor.uid) ||
      (aliasId && (thread?.participantIds || []).includes(aliasId));

    if (!isParticipant && !actor.isSuperAdmin) {
      return res.status(403).json({ success: false, error: 'You do not have access to this direct conversation.' });
    }

    const idToken = extractFirebaseBearerToken(req);
    if (!chatMessagesStore.has(chatId)) {
      chatMessagesStore.set(chatId, new Map());
    }
    const bucket = chatMessagesStore.get(chatId)!;

    if (idToken) {
      try {
        const docs = await fsRestListDocs<ChatMessage>(`chats/${chatId}/messages`, idToken, 100);
        for (const d of docs) {
          const mid = d.id || d._docId;
          if (!mid) continue;
          bucket.set(mid, { ...d, id: mid });
        }
      } catch {
        // Non-blocking fallback
      }
    }

    const messages = Array.from(bucket.values()).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
    return res.json({ success: true, chatId, messages: messages.slice(-100) });
  });

  app.post('/api/chats/messages', async (req: Request, res: Response) => {
    const actor = await verifyActor(req);
    if (!actor) {
      return res.status(401).json({ success: false, error: 'Authentication required to send direct messages.' });
    }

    const body = req.body || {};
    const targetUserId = String(body.targetUserId || '').trim();
    const senderProfileId = String(body.senderProfileId || actor.uid).trim();
    const sender = (['student', 'parent', 'tutor'].includes(body.sender) ? body.sender : 'student') as
      | 'student'
      | 'parent'
      | 'tutor';
    const text = String(body.text || '').trim();

    if (!targetUserId) {
      return res.status(400).json({ success: false, error: 'targetUserId is required.' });
    }
    if (!text || text.length > 1000) {
      return res.status(400).json({ success: false, error: 'Message text must be between 1 and 1000 characters.' });
    }

    const chatId = getCanonicalChatId(senderProfileId, targetUserId);
    const nowMs = Date.now();
    const timestamp =
      String(body.timestamp || '').trim() ||
      new Date(nowMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const messageId = String(body.id || '').trim() || `cmsg-${nowMs}-${Math.random().toString(36).slice(2, 7)}`;

    const senderName = String(
      body.senderName || (sender === 'tutor' ? 'Verified Tutor' : sender === 'parent' ? 'Parent' : 'Student')
    ).slice(0, 80);
    const targetName = String(
      body.targetName || (sender === 'tutor' ? 'Learner / Parent' : 'Verified Tutor')
    ).slice(0, 80);
    const targetRole = (['student', 'parent', 'tutor'].includes(body.targetRole)
      ? body.targetRole
      : sender === 'tutor'
      ? 'student'
      : 'tutor') as 'student' | 'parent' | 'tutor';

    const message: ChatMessage = {
      id: messageId,
      sender,
      senderId: senderProfileId,
      senderName,
      text,
      timestamp,
      createdAtMs: nowMs,
    };

    if (!chatMessagesStore.has(chatId)) {
      chatMessagesStore.set(chatId, new Map());
    }
    chatMessagesStore.get(chatId)!.set(messageId, message);

    const tutorId = sender === 'tutor' ? senderProfileId : targetUserId;
    const tutorName = sender === 'tutor' ? senderName : targetName;
    const learnerId = sender === 'tutor' ? targetUserId : senderProfileId;
    const learnerName = sender === 'tutor' ? targetName : senderName;
    const learnerRole: 'student' | 'parent' =
      sender === 'tutor' ? (targetRole === 'parent' ? 'parent' : 'student') : sender === 'parent' ? 'parent' : 'student';

    const participantIds = Array.from(new Set([senderProfileId, actor.uid, targetUserId]));
    const threadSummary: ChatThreadSummary = {
      chatId,
      participantIds,
      participantNames: {
        [senderProfileId]: senderName,
        [actor.uid]: senderName,
        [targetUserId]: targetName,
      },
      participantRoles: {
        [senderProfileId]: sender,
        [actor.uid]: sender,
        [targetUserId]: targetRole,
      },
      tutorId,
      tutorName,
      learnerId,
      learnerName,
      learnerRole,
      lastMessageText: text.slice(0, 140),
      lastMessageAt: timestamp,
      lastSenderRole: sender,
      updatedAtMs: nowMs,
    };
    chatThreadsStore.set(chatId, threadSummary);

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      void fsRestSetDoc('chats', chatId, threadSummary, idToken, { merge: true });
      void fsRestSetDoc(`chats/${chatId}/messages`, messageId, message, idToken);
    }

    return res.json({
      success: true,
      chatId,
      thread: threadSummary,
      message,
    });
  });
}
