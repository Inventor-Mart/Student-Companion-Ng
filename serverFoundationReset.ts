import type { Express, Request, Response } from 'express';
import {
  verifyFirebaseBearerToken,
  type VerifiedAuthUser,
} from './serverLedger';
import {
  extractFirebaseBearerToken,
  extractRequestAuthToken,
  fsRestListDocs,
  fsRestSetDoc,
} from './serverFirestoreRest';
import {
  applyAdminUpdateToServerUser,
  syncDirectoryUserToFirestore,
  syncPublicTutorToFirestore,
} from './serverUserDirectory';
import { buildPublicTutorListing } from './src/utils/publicTutorProjection';
import type {
  FeedbackCategory,
  FoundationCheckIn,
  FoundationCoachCategory,
  FoundationLevel,
  FoundationMilestone,
  FoundationResetPlan,
  FoundationSubject,
  UserFeedbackEntry,
} from './src/types';

export interface FoundationResetRouteDeps {
  verifyAdminHmacToken: (token: string) => { ok: boolean; email?: string } | boolean;
  verifyUserSessionToken: (token: string) => { ok: boolean; uid?: string; email?: string; error?: string };
  verifySuperAdminRequest: (req: Request) => Promise<{ ok: boolean; email?: string; error?: string }>;
}

const VALID_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

const plansStore = new Map<string, FoundationResetPlan>();
const checkInsStore = new Map<string, FoundationCheckIn>();
const feedbackStore = new Map<string, UserFeedbackEntry>();

function cleanId(raw: unknown, prefix: string): string {
  const s = String(raw || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 120);
  return s && VALID_ID_RE.test(s) ? s : `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function cleanStr(raw: unknown, maxLen: number): string {
  return String(raw || '').trim().slice(0, maxLen);
}

const VALID_BANDS = new Set(['primary', 'jss', 'ss1']);
const VALID_TRACKS = new Set(['reading', 'maths', 'both']);
const VALID_LEVELS = new Set(['Level 1', 'Level 2', 'Level 3']);
const VALID_FEEDBACK_CATEGORIES = new Set<FeedbackCategory>([
  'suggestion',
  'issue',
  'foundation_reset',
  'tutor_question',
  'general',
]);

export function registerFoundationResetRoutes(app: Express, deps: FoundationResetRouteDeps) {
  const verifyActor = async (req: Request): Promise<VerifiedAuthUser | null> => {
    const rawToken = extractRequestAuthToken(req);
    if (rawToken && rawToken.startsWith('scadmin.')) {
      const adminRes = deps.verifyAdminHmacToken(rawToken);
      const ok = typeof adminRes === 'boolean' ? adminRes : Boolean(adminRes?.ok);
      if (ok) {
        return {
          uid: 'superadmin',
          email: (typeof adminRes === 'object' ? adminRes.email : undefined) || 'martorefe@gmail.com',
          emailVerified: true,
          isSuperAdmin: true,
        };
      }
    }
    if (rawToken && rawToken.startsWith('scuser.')) {
      const verified = deps.verifyUserSessionToken(rawToken);
      if (verified.ok && verified.uid) {
        return {
          uid: verified.uid,
          email: verified.email || `${verified.uid}@phone.studentcompanion.ng`,
          emailVerified: true,
          isSuperAdmin: false,
        };
      }
    }
    const fbToken = extractFirebaseBearerToken(req);
    if (fbToken) {
      return verifyFirebaseBearerToken(req);
    }
    return null;
  };

  // ---------------------------------------------------------------------------
  // 1. Foundation Reset Plans (Learner & Parent Progress + Diagnostic Levels)
  // ---------------------------------------------------------------------------
  app.get('/api/foundation-reset/plans', async (req: Request, res: Response) => {
    try {
      const actor = await verifyActor(req);
      if (!actor) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        const fsPlans = await fsRestListDocs<FoundationResetPlan>('foundation_reset_plans', idToken, 100).catch(
          () => []
        );
        for (const p of fsPlans) {
          const pid = String((p as any).id || (p as any)._docId || '').trim();
          if (!pid) continue;
          const { _docId: _omit, ...rest } = p as any;
          plansStore.set(pid, { ...rest, id: pid });
        }
      }

      const scope = String(req.query.scope || '').trim();
      const filtered = Array.from(plansStore.values()).filter((p) => {
        if (actor.isSuperAdmin) return true;
        if (
          p.ownerId === actor.uid ||
          p.learnerId === actor.uid ||
          p.parentId === actor.uid ||
          (Array.isArray(p.assignedTutorIds) && p.assignedTutorIds.includes(actor.uid))
        ) {
          return true;
        }
        return scope === 'tutor' && Array.isArray(p.assignedTutorIds) && p.assignedTutorIds.includes(actor.uid);
      });

      filtered.sort((a, b) => Date.parse(b.updatedAt || b.createdAt) - Date.parse(a.updatedAt || a.createdAt));
      return res.json({ success: true, plans: filtered });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Unable to load Foundation Reset plans.' });
    }
  });

  app.post('/api/foundation-reset/plans', async (req: Request, res: Response) => {
    try {
      const actor = await verifyActor(req);
      if (!actor) {
        return res.status(401).json({ success: false, error: 'Authentication required to save your plan.' });
      }

      const body = req.body || {};
      const planId = cleanId(body.id, 'frplan');
      const nowIso = new Date().toISOString();
      const existing = plansStore.get(planId);

      if (
        existing &&
        !actor.isSuperAdmin &&
        existing.ownerId !== actor.uid &&
        existing.learnerId !== actor.uid &&
        existing.parentId !== actor.uid &&
        !(Array.isArray(existing.assignedTutorIds) && existing.assignedTutorIds.includes(actor.uid))
      ) {
        return res.status(403).json({ success: false, error: 'You do not have permission to update this plan.' });
      }

      const band = VALID_BANDS.has(String(body.band)) ? body.band : existing?.band || 'primary';
      const selectedTrack = VALID_TRACKS.has(String(body.selectedTrack))
        ? body.selectedTrack
        : existing?.selectedTrack || 'both';
      const diagnosticMode =
        body.diagnosticMode === 'during_first_session' || body.diagnosticMode === 'self_check'
          ? body.diagnosticMode
          : existing?.diagnosticMode || 'self_check';

      const milestones: FoundationMilestone[] = Array.isArray(body.milestones)
        ? body.milestones.slice(0, 12).map((m: any, idx: number) => ({
            id: cleanId(m?.id, `ms_${idx + 1}`),
            track: m?.track === 'maths' ? 'maths' : 'reading',
            title: cleanStr(m?.title || `Milestone ${idx + 1}`, 120),
            goal: cleanStr(m?.goal || '', 260),
            weekRange: cleanStr(m?.weekRange || `Weeks ${idx * 2 + 1}-${idx * 2 + 2}`, 40),
            status:
              m?.status === 'completed' || m?.status === 'current_focus' || m?.status === 'next_up'
                ? m.status
                : 'next_up',
            skillCardId: cleanStr(m?.skillCardId || '', 80),
            ...(m?.completedAt ? { completedAt: cleanStr(m.completedAt, 50) } : {}),
          }))
        : existing?.milestones || [];

      const plan: FoundationResetPlan = {
        id: planId,
        ownerId: existing?.ownerId || actor.uid,
        learnerId: body.learnerId ? cleanId(body.learnerId, 'std') : existing?.learnerId,
        parentId: body.parentId ? cleanId(body.parentId, 'par') : existing?.parentId,
        learnerName: cleanStr(body.learnerName || existing?.learnerName || 'Learner', 100),
        schoolClass: cleanStr(body.schoolClass || existing?.schoolClass || 'Primary 4', 40),
        band,
        selectedTrack,
        diagnosticMode,
        ...(VALID_LEVELS.has(String(body.readingLevel))
          ? { readingLevel: body.readingLevel as FoundationLevel }
          : existing?.readingLevel
          ? { readingLevel: existing.readingLevel }
          : {}),
        ...(VALID_LEVELS.has(String(body.mathsLevel))
          ? { mathsLevel: body.mathsLevel as FoundationLevel }
          : existing?.mathsLevel
          ? { mathsLevel: existing.mathsLevel }
          : {}),
        ...(typeof body.readingScore === 'number'
          ? { readingScore: Math.max(0, Math.min(50, body.readingScore)) }
          : existing?.readingScore !== undefined
          ? { readingScore: existing.readingScore }
          : {}),
        ...(typeof body.readingTotal === 'number'
          ? { readingTotal: Math.max(0, Math.min(50, body.readingTotal)) }
          : existing?.readingTotal !== undefined
          ? { readingTotal: existing.readingTotal }
          : {}),
        ...(typeof body.mathsScore === 'number'
          ? { mathsScore: Math.max(0, Math.min(50, body.mathsScore)) }
          : existing?.mathsScore !== undefined
          ? { mathsScore: existing.mathsScore }
          : {}),
        ...(typeof body.mathsTotal === 'number'
          ? { mathsTotal: Math.max(0, Math.min(50, body.mathsTotal)) }
          : existing?.mathsTotal !== undefined
          ? { mathsTotal: existing.mathsTotal }
          : {}),
        milestones,
        assignedTutorIds: Array.isArray(body.assignedTutorIds)
          ? Array.from(
              new Set<string>(
                body.assignedTutorIds.map((t: unknown) => cleanStr(t, 128)).filter((t: string) => Boolean(t))
              )
            ).slice(0, 10)
          : existing?.assignedTutorIds || [],
        preferredSessionMode:
          body.preferredSessionMode === 'online' || body.preferredSessionMode === 'offline'
            ? body.preferredSessionMode
            : existing?.preferredSessionMode || 'online',
        preferredDuration:
          body.preferredDuration === '30_min' || body.preferredDuration === '1_hr' || body.preferredDuration === '1_wk'
            ? body.preferredDuration
            : existing?.preferredDuration || '1_hr',
        createdAt: existing?.createdAt || nowIso,
        updatedAt: nowIso,
      };

      plansStore.set(plan.id, plan);

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('foundation_reset_plans', plan.id, plan, idToken).catch(() => null);
      }

      return res.json({ success: true, plan });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Unable to save Foundation Reset plan.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Foundation Reset Tutor Check-Ins (Mark Milestone & Advance Next Target)
  // ---------------------------------------------------------------------------
  app.get('/api/foundation-reset/checkins', async (req: Request, res: Response) => {
    try {
      const actor = await verifyActor(req);
      if (!actor) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        const fsCheckIns = await fsRestListDocs<FoundationCheckIn>('foundation_checkins', idToken, 120).catch(
          () => []
        );
        for (const c of fsCheckIns) {
          const cid = String((c as any).id || (c as any)._docId || '').trim();
          if (!cid) continue;
          const { _docId: _omit, ...rest } = c as any;
          checkInsStore.set(cid, { ...rest, id: cid });
        }
      }

      const planIdFilter = String(req.query.planId || '').trim();
      const filtered = Array.from(checkInsStore.values()).filter((c) => {
        if (planIdFilter && c.planId !== planIdFilter) return false;
        if (actor.isSuperAdmin) return true;
        return c.tutorId === actor.uid || c.learnerId === actor.uid || c.parentId === actor.uid;
      });

      filtered.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      return res.json({ success: true, checkIns: filtered });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Unable to fetch check-ins.' });
    }
  });

  app.post('/api/foundation-reset/checkins', async (req: Request, res: Response) => {
    try {
      const actor = await verifyActor(req);
      if (!actor) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const body = req.body || {};
      const gapNote = cleanStr(body.gapAddressedNote, 800);
      const nextNote = cleanStr(body.nextTargetNote, 500);
      if (gapNote.length < 2 || nextNote.length < 2) {
        return res.status(400).json({
          success: false,
          error: 'Please enter both the gap addressed today and the next target note.',
        });
      }

      const planId = cleanId(body.planId, 'frplan');
      const checkInId = cleanId(body.id, 'frchk');
      const nowIso = new Date().toISOString();
      const outcome = body.milestoneOutcome === 'completed_advanced' ? 'completed_advanced' : 'kept_focus';
      const track: FoundationSubject | undefined =
        body.track === 'reading' || body.track === 'maths' ? body.track : undefined;
      const updatedLevel: FoundationLevel | undefined = VALID_LEVELS.has(String(body.updatedLevel))
        ? (body.updatedLevel as FoundationLevel)
        : undefined;

      const checkIn: FoundationCheckIn = {
        id: checkInId,
        planId,
        learnerId: body.learnerId ? cleanId(body.learnerId, 'std') : undefined,
        parentId: body.parentId ? cleanId(body.parentId, 'par') : undefined,
        learnerName: cleanStr(body.learnerName || 'Learner', 100),
        tutorId: actor.uid,
        tutorName: cleanStr(body.tutorName || actor.email?.split('@')[0] || 'Catch-Up Coach', 120),
        ...(body.bookingId ? { bookingId: cleanStr(body.bookingId, 128) } : {}),
        ...(body.milestoneId ? { milestoneId: cleanStr(body.milestoneId, 128) } : {}),
        ...(body.milestoneTitle ? { milestoneTitle: cleanStr(body.milestoneTitle, 160) } : {}),
        milestoneOutcome: outcome,
        ...(track ? { track } : {}),
        ...(updatedLevel ? { updatedLevel } : {}),
        gapAddressedNote: gapNote,
        nextTargetNote: nextNote,
        ...(body.sessionFormat === 'online' || body.sessionFormat === 'offline'
          ? { sessionFormat: body.sessionFormat }
          : {}),
        createdAt: nowIso,
      };

      checkInsStore.set(checkIn.id, checkIn);

      let updatedPlan: FoundationResetPlan | undefined = plansStore.get(planId);
      if (updatedPlan) {
        const nextMilestones = [...updatedPlan.milestones];
        if (outcome === 'completed_advanced') {
          let targetIdx = checkIn.milestoneId
            ? nextMilestones.findIndex((m) => m.id === checkIn.milestoneId)
            : nextMilestones.findIndex((m) => m.status === 'current_focus' && (!track || m.track === track));
          if (targetIdx === -1) {
            targetIdx = nextMilestones.findIndex((m) => m.status === 'current_focus');
          }
          if (targetIdx !== -1) {
            const completedTrack = nextMilestones[targetIdx].track;
            nextMilestones[targetIdx] = {
              ...nextMilestones[targetIdx],
              status: 'completed',
              completedAt: nowIso,
            };
            const nextUpIdx = nextMilestones.findIndex(
              (m, idx) => idx > targetIdx && m.status === 'next_up' && m.track === completedTrack
            );
            const fallbackNextUpIdx =
              nextUpIdx !== -1 ? nextUpIdx : nextMilestones.findIndex((m) => m.status === 'next_up');
            if (fallbackNextUpIdx !== -1) {
              nextMilestones[fallbackNextUpIdx] = {
                ...nextMilestones[fallbackNextUpIdx],
                status: 'current_focus',
              };
            }
          }
        }

        updatedPlan = {
          ...updatedPlan,
          ...(updatedLevel && track === 'reading' ? { readingLevel: updatedLevel } : {}),
          ...(updatedLevel && track === 'maths' ? { mathsLevel: updatedLevel } : {}),
          milestones: nextMilestones,
          assignedTutorIds: Array.from(new Set([...(updatedPlan.assignedTutorIds || []), actor.uid])).slice(0, 10),
          updatedAt: nowIso,
        };
        plansStore.set(planId, updatedPlan);
      }

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('foundation_checkins', checkIn.id, checkIn, idToken).catch(() => null);
        if (updatedPlan) {
          await fsRestSetDoc('foundation_reset_plans', updatedPlan.id, updatedPlan, idToken).catch(() => null);
        }
      }

      return res.json({ success: true, checkIn, plan: updatedPlan || null });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Unable to save Foundation check-in.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Super Admin Foundation Reset Tutor Curation (Visibility & Subject Toggles)
  // ---------------------------------------------------------------------------
  app.post('/api/admin/foundation-reset/tutor-curation', async (req: Request, res: Response) => {
    const authCheck = await deps.verifySuperAdminRequest(req);
    if (!authCheck.ok) {
      return res.status(403).json({
        success: false,
        error: authCheck.error || 'Only Super Admins can curate Catch-Up Coaches for Foundation Reset.',
      });
    }

    const tutorId = cleanStr(req.body?.tutorId, 128);
    if (!tutorId) {
      return res.status(400).json({ success: false, error: 'tutorId is required.' });
    }

    const approved = Boolean(req.body?.foundationResetApproved);
    const rawSubjects = Array.isArray(req.body?.foundationSubjects) ? req.body.foundationSubjects : [];
    const foundationSubjects: FoundationSubject[] = Array.from(
      new Set<FoundationSubject>(
        rawSubjects.filter((s: unknown): s is FoundationSubject => s === 'reading' || s === 'maths')
      )
    );
    const finalSubjects: FoundationSubject[] =
      approved && foundationSubjects.length === 0 ? ['reading', 'maths'] : foundationSubjects;

    const rawLevels = Array.isArray(req.body?.foundationLevels) ? req.body.foundationLevels : [];
    const foundationLevels: FoundationCoachCategory[] = Array.from(
      new Set<FoundationCoachCategory>(
        rawLevels.filter(
          (l: unknown): l is FoundationCoachCategory =>
            l === 'nursery_primary' || l === 'jss' || l === 'ss'
        )
      )
    ).slice(0, 3);
    const finalLevels: FoundationCoachCategory[] =
      approved && foundationLevels.length === 0 ? ['nursery_primary', 'jss', 'ss'] : foundationLevels;

    const fallbackProfile = req.body?.fallbackProfile;
    const updatedUser = applyAdminUpdateToServerUser(
      tutorId,
      {
        tutorData: {
          foundationResetApproved: approved,
          foundationSubjects: finalSubjects,
          foundationLevels: finalLevels,
        },
      } as any,
      fallbackProfile
    );

    const adminIdToken = extractFirebaseBearerToken(req);
    if (updatedUser && adminIdToken) {
      await syncDirectoryUserToFirestore(updatedUser, adminIdToken).catch(() => false);
      await syncPublicTutorToFirestore(updatedUser, adminIdToken).catch(() => false);
    }

    const publicListing = updatedUser
      ? buildPublicTutorListing(updatedUser as any)
      : fallbackProfile
      ? buildPublicTutorListing({
          ...fallbackProfile,
          id: tutorId,
          tutorData: {
            ...(fallbackProfile?.tutorData || {}),
            foundationResetApproved: approved,
            foundationSubjects: finalSubjects,
            foundationLevels: finalLevels,
          },
        })
      : null;

    if (publicListing && adminIdToken && !updatedUser) {
      await fsRestSetDoc('public_tutors', publicListing.id, publicListing, adminIdToken).catch(() => false);
    }

    return res.json({
      success: true,
      tutorId,
      foundationResetApproved: approved,
      foundationSubjects: finalSubjects,
      foundationLevels: finalLevels,
      user: updatedUser,
      listing: publicListing,
    });
  });

  // ---------------------------------------------------------------------------
  // 4. User Contact, Suggestions & Feedback Inbox
  // ---------------------------------------------------------------------------
  app.post('/api/feedback', async (req: Request, res: Response) => {
    try {
      const actor = await verifyActor(req).catch(() => null);
      const body = req.body || {};
      const message = cleanStr(body.message, 1500);
      if (message.length < 3) {
        return res.status(400).json({ success: false, error: 'Please enter a message of at least 3 characters.' });
      }

      const category: FeedbackCategory = VALID_FEEDBACK_CATEGORIES.has(body.category)
        ? body.category
        : 'general';
      const feedbackId = cleanId(body.id, 'fb');

      const entry: UserFeedbackEntry = {
        id: feedbackId,
        ...(actor?.uid ? { userId: actor.uid } : {}),
        userName: cleanStr(body.userName || 'Visitor', 120),
        userRole: cleanStr(body.userRole || 'guest', 40),
        ...(body.contactInfo ? { contactInfo: cleanStr(body.contactInfo, 150) } : {}),
        category,
        message,
        ...(body.sourceScreen ? { sourceScreen: cleanStr(body.sourceScreen, 120) } : {}),
        status: 'open',
        createdAt: new Date().toISOString(),
      };

      feedbackStore.set(entry.id, entry);

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('user_feedback', entry.id, entry, idToken).catch(() => null);
      }

      return res.json({ success: true, feedback: entry });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err?.message || 'Unable to save feedback.' });
    }
  });

  app.get('/api/feedback', async (req: Request, res: Response) => {
    const authCheck = await deps.verifySuperAdminRequest(req);
    if (!authCheck.ok) {
      return res.status(403).json({
        success: false,
        error: authCheck.error || 'Only Super Admins can view user feedback inbox.',
      });
    }

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      const fsRows = await fsRestListDocs<UserFeedbackEntry>('user_feedback', idToken, 150).catch(() => []);
      for (const row of fsRows) {
        const fid = String((row as any).id || (row as any)._docId || '').trim();
        if (!fid) continue;
        const { _docId: _omit, ...rest } = row as any;
        feedbackStore.set(fid, { ...rest, id: fid });
      }
    }

    const list = Array.from(feedbackStore.values()).sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );
    return res.json({ success: true, items: list });
  });

  app.patch('/api/feedback/:id', async (req: Request, res: Response) => {
    const authCheck = await deps.verifySuperAdminRequest(req);
    if (!authCheck.ok) {
      return res.status(403).json({
        success: false,
        error: authCheck.error || 'Only Super Admins can update feedback status.',
      });
    }

    const feedbackId = cleanId(req.params.id, 'fb');
    const existing = feedbackStore.get(feedbackId);
    const nextStatus = req.body?.status === 'reviewed' ? 'reviewed' : 'open';
    if (!existing) {
      return res.status(404).json({ success: false, error: 'Feedback entry not found.' });
    }

    const updated: UserFeedbackEntry = { ...existing, status: nextStatus };
    feedbackStore.set(feedbackId, updated);

    const idToken = extractFirebaseBearerToken(req);
    if (idToken) {
      await fsRestSetDoc('user_feedback', feedbackId, updated, idToken).catch(() => null);
    }

    return res.json({ success: true, item: updated });
  });
}
