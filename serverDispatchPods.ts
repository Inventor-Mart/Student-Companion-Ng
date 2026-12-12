import type { Express, Request, Response } from 'express';
import {
  getAllBeninZones,
  getZoneById,
  normalizeZoneId,
  calculateCoordsRoadDistanceKm,
  resolveRateCardItem,
  calculateDynamicBookingSplit,
  isCommunityZoneOfflineDistanceAllowed,
  type ZoneTier,
  type LessonMode
} from './src/utils/zonePricing';
import { classifyNigerianZoneAndTier, composeStructuredAddress } from './src/utils/beninZoneMatcher';
import type { PublicTutorListing } from './src/utils/publicTutorProjection';
import rateCardData from './src/config/rateCard.json';
import beninZonesData from './src/config/beninZones.json';
import {
  verifyFirebaseBearerToken,
  type VerifiedAuthUser
} from './serverLedger';
import {
  extractFirebaseBearerToken,
  extractRequestAuthToken,
  fsRestGetDoc,
  fsRestListDocs,
  fsRestSetDoc
} from './serverFirestoreRest';
import { GoogleGenAI } from '@google/genai';

interface ConciergeRequestBody {
  message?: string;
  audioBase64?: string;
  parentContext?: {
    zoneId?: string;
    city?: string;
    state?: string;
    childName?: string;
    classLevel?: string;
    parentPhone?: string;
    durationMin?: number;
  };
}

// Public broadcast record (ZERO private home address or parentPhone before tutor acceptance)
interface InMemoryDispatch {
  id: string;
  parentId: string;
  parentName: string;
  childId: string;
  childName: string;
  classLevel: string;
  subject: string;
  serviceFormat: LessonMode;
  durationMin: number;
  zoneTier: ZoneTier;
  zoneId: string;
  zoneName: string;
  corridor: string;
  maskedLandmark: string;
  genderPreference: 'female_only' | 'any';
  ninVerifiedOnly: boolean;
  isRebookRegular: boolean;
  targetTutorId?: string;
  estimatedDistanceKm: number;
  tuitionGrossNaira: number;
  transportFeeNaira: number;
  commissionRatePercent: number;
  platformFeeNaira: number;
  tutorNetNaira: number;
  waveNumber: number;
  candidateTutorIds: string[];
  matchedTutorId?: string;
  matchedTutorName?: string;
  bookingId?: string;
  homeCheckInPin: string;
  status: 'BROADCASTING' | 'ACCEPTED' | 'EXPIRED' | 'CANCELLED';
  expiresAt: string;
  createdAt: string;
}

interface PrivateDispatchDetails {
  parentId: string;
  parentPhone: string;
  houseNumber: string;
  streetName: string;
  exactAddress: string;
  landmark: string;
}

const activeDispatches = new Map<string, InMemoryDispatch>();
const privateDispatchDetails = new Map<string, PrivateDispatchDetails>();
const parentChildrenStore = new Map<string, any[]>();
const tutorLessonReportsStore = new Map<string, any[]>();

export interface DispatchAndPodRouteOptions {
  verifyAdminHmacToken?: (token: string) => { ok: boolean; email?: string } | boolean;
  verifyUserSessionToken?: (token: string) => { ok: boolean; uid?: string; email?: string; error?: string };
  getPublicTutorCandidates?: () => Promise<PublicTutorListing[]> | PublicTutorListing[];
}

// Helper to initialize or retrieve Gemini client
function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build-concierge' }
    }
  });
}

/**
 * Register Smart Dispatch, Study Pods, and Parent Concierge routes
 */
export function registerDispatchAndPodRoutes(
  app: Express,
  optionsOrVerifier?:
    | DispatchAndPodRouteOptions
    | ((token: string) => { ok: boolean; email?: string } | boolean)
) {
  const options: DispatchAndPodRouteOptions =
    typeof optionsOrVerifier === 'function'
      ? { verifyAdminHmacToken: optionsOrVerifier }
      : optionsOrVerifier || {};
  const adminVerifier = options.verifyAdminHmacToken as any;
  const userSessionVerifier = options.verifyUserSessionToken;
  const getPublicTutorCandidates = options.getPublicTutorCandidates;

  const verifyDispatchActor = async (req: Request): Promise<VerifiedAuthUser | null> => {
    const rawToken = extractRequestAuthToken(req);
    if (rawToken && rawToken.startsWith('scuser.') && userSessionVerifier) {
      const verified = userSessionVerifier(rawToken);
      if (verified.ok && verified.uid) {
        return {
          uid: verified.uid,
          email: verified.email || `${verified.uid}@phone.studentcompanion.ng`,
          emailVerified: true,
          isSuperAdmin: false
        };
      }
    }
    return verifyFirebaseBearerToken(req, adminVerifier);
  };

  // ---------------------------------------------------------------------------
  // 1. AI Voice & Text Booking Concierge (Powered by Gemini)
  // ---------------------------------------------------------------------------
  app.post('/api/parent/booking-concierge', async (req: Request, res: Response) => {
    try {
      const body: ConciergeRequestBody = req.body || {};
      const userText = String(body.message || '').trim();
      const audioBase64 = body.audioBase64;
      const ctx = body.parentContext || {};

      const ai = getGenAI();
      let extractedData: any = {
        childName: ctx.childName || 'Child',
        classLevel: ctx.classLevel || 'Primary 3',
        subject: 'Mathematics',
        serviceFormat: 'OFFLINE_POD' as LessonMode,
        zoneId: normalizeZoneId(ctx.zoneId) || 'egbaen_market_core',
        genderPreference: 'any',
        intent: 'book_lesson'
      };

      if (ai && (userText || audioBase64)) {
        try {
          const systemPrompt = `You are the Student Companion Parent Booking Concierge for Benin City and nationwide Nigeria.
Parents may speak or type in English or Nigerian Pidgin (e.g., "I need tutor for my pikin in Primary 2 near Egbaen Market", "Find female teacher for WAEC Maths").
Analyze the user request and output JSON strictly conforming to this schema:
{
  "childName": "string (name or Child)",
  "classLevel": "Nursery 1" | "Nursery 2" | "KG 1" | "KG 2" | "Primary 1" | "Primary 2" | "Primary 3" | "Primary 4" | "Primary 5" | "Primary 6" | "JSS 1" | "JSS 2" | "JSS 3" | "SS 1" | "SS 2" | "SS 3" | "WAEC/JAMB",
  "subject": "string (e.g. Mathematics, English, Phonics, Sciences)",
  "serviceFormat": "OFFLINE_POD" | "ONLINE_POD" | "OFFLINE_1ON1" | "ONLINE_1ON1" | "OFFLINE_EXAM_PREP" | "ONLINE_EXAM_PREP",
  "zoneId": "egbaen_market_core" | "egbaen_north_iguedayi" | "siluko_egor_market" | "siluko_uwelu" | "siluko_ogida" | "ugbowo_uniben_main_gate" | "ugbowo_bdpa" | "ugbowo_south_uselu" | "sapele_rd_country_home" | "gra_ihama_core" | "gra_boundary_rd" | "airport_rd_central" | "airport_rd_irhirhi" | "ring_road_kings_square" | "sapele_rd_adesuwa",
  "genderPreference": "female_only" | "any",
  "spokenResponse": "string (Warm, comforting Nigerian educator voice explaining the rate, format, 4-digit check-in PIN safeguard, and escrow guarantee in 2-3 sentences)"
}
Important:
- If learner is Nursery, KG, or Primary 1-2, online pods are NOT allowed; recommend OFFLINE_POD or OFFLINE_1ON1.
- In COMMUNITY_ZONE (Egbaen, Siluko, Ugbowo, and developing communities nationwide), 60m Offline Pod is only ₦500 per student.
- In STANDARD_URBAN (GRA, Airport Rd, Ring Rd, Sapele Rd, and urban hubs), rates follow the urban card (e.g. ₦1,200 Pod, ₦3,000 1-on-1).
Return raw JSON only, without markdown fences.`;

          const contents: any[] = [];
          if (audioBase64) {
            contents.push({
              inlineData: {
                mimeType: 'audio/webm;codecs=opus',
                data: audioBase64
              }
            });
          }
          if (userText) {
            contents.push({ text: `Parent request: "${userText}". Existing parent context: ${JSON.stringify(ctx)}` });
          }

          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
              { role: 'user', parts: [{ text: systemPrompt }, ...contents.map(c => c.text ? { text: c.text } : { inlineData: c.inlineData })] }
            ],
            config: {
              responseMimeType: 'application/json',
              temperature: 0.2
            }
          });

          const rawJson = response.text?.trim() || '{}';
          const parsed = JSON.parse(rawJson);
          extractedData = { ...extractedData, ...parsed };
        } catch (aiErr) {
          console.warn('[Concierge] Gemini parsing fallback to rule-based parser:', aiErr);
        }
      }

      // Rule-based fallback & canonical zone classification
      const normalizedConciergeZone = normalizeZoneId(extractedData.zoneId);
      const beninMatch = getZoneById(normalizedConciergeZone);
      const classified = classifyNigerianZoneAndTier({
        zoneId: normalizedConciergeZone,
        city: ctx.city,
        state: ctx.state,
        landmark: userText
      });
      const matchedZone = beninMatch || {
        id: classified.zoneId,
        name: classified.zoneName,
        corridor: classified.corridor,
        zone_tier: classified.zoneTier,
        landmarks: [classified.zoneName]
      };
      const zoneTier = matchedZone.zone_tier;

      // Disallow online pod and exam prep for early years
      const classLevelUpper = String(extractedData.classLevel || '').toUpperCase();
      if ((classLevelUpper.includes('NURSERY') || classLevelUpper.includes('KG') || classLevelUpper.includes('PRIMARY 1') || classLevelUpper.includes('PRIMARY 2')) && extractedData.serviceFormat === 'ONLINE_POD') {
        extractedData.serviceFormat = 'OFFLINE_POD';
      }
      if ((classLevelUpper.includes('NURSERY') || classLevelUpper.includes('KG') || classLevelUpper.includes('PRIMARY')) && String(extractedData.serviceFormat || '').includes('EXAM_PREP')) {
        extractedData.serviceFormat = 'OFFLINE_1ON1';
      }

      const reqDuration = Number(ctx.durationMin || extractedData.durationMin || 60);
      const isPod = String(extractedData.serviceFormat || '').includes('POD');
      const isExam = String(extractedData.serviceFormat || '').includes('EXAM_PREP');
      const effectiveDuration = isPod ? 60 : isExam ? 90 : (reqDuration === 30 ? 30 : 60);
      extractedData.durationMin = effectiveDuration;

      const split = calculateDynamicBookingSplit({
        zoneTier,
        gradeCategory: extractedData.classLevel,
        mode: extractedData.serviceFormat,
        distanceKm: 0.0,
        isOnline: extractedData.serviceFormat.startsWith('ONLINE'),
        durationMin: effectiveDuration
      });

      const spokenResponse = extractedData.spokenResponse ||
        `Great choice! For ${extractedData.childName} in ${extractedData.classLevel}, our verified tutor in ${matchedZone.name} is ₦${split.pricePerStudentNaira.toLocaleString()} (${effectiveDuration} mins) with full escrow protection. Your payment is held safely until you give your 4-digit check-in PIN.`;

      return res.json({
        success: true,
        extracted: {
          ...extractedData,
          zoneTier,
          zoneName: matchedZone.name,
          corridor: matchedZone.corridor,
          landmarks: matchedZone.landmarks
        },
        quote: {
          rateCardId: split.rateCardId,
          zoneTier: split.zoneTier,
          mode: split.mode,
          durationMin: split.durationMin,
          pricePerStudentNaira: split.pricePerStudentNaira,
          tuitionGrossNaira: split.tuitionGrossNaira,
          transportFeeNaira: split.transportFeeNaira,
          commissionRatePercent: split.commissionRatePercent,
          platformFeeNaira: split.platformFeeNaira,
          tutorNetNaira: split.tutorTotalNetNaira,
          escrowGuarantee: 'Held until 4-digit PIN confirmed at lesson start + 24hr auto-release safeguard'
        },
        spokenResponse
      });
    } catch (err: any) {
      console.error('[Concierge API Error]', err);
      return res.status(500).json({ success: false, error: 'Could not process concierge request.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 2. Instant Smart Dispatch Radar (Request Lesson Broadcast)
  // ---------------------------------------------------------------------------
  app.post('/api/dispatch/request', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required to broadcast dispatch request.' });
      }

      const {
        childId,
        childName,
        classLevel,
        subject,
        serviceFormat,
        durationMin,
        zoneId,
        city,
        state,
        houseNumber = '',
        streetName = '',
        address = '',
        maskedLandmark,
        genderPreference = 'any',
        ninVerifiedOnly = false,
        isRebookRegular = false,
        targetTutorId,
        estimatedDistanceKm = 0.0,
        parentName,
        parentPhone,
        lat,
        lng
      } = req.body || {};

      if (!childName || !classLevel || !subject || !serviceFormat || !zoneId) {
        return res.status(400).json({ success: false, error: 'Missing required dispatch parameters.' });
      }

      const normalizedZoneId = normalizeZoneId(zoneId);
      const beninZone = getZoneById(normalizedZoneId);
      const classified = classifyNigerianZoneAndTier({
        zoneId: normalizedZoneId,
        city,
        state,
        landmark: maskedLandmark,
        houseNumber,
        streetName,
        address,
        lat: typeof lat === 'number' ? lat : undefined,
        lng: typeof lng === 'number' ? lng : undefined
      });
      const resolvedZone = beninZone
        ? {
            id: beninZone.id,
            name: beninZone.name,
            corridor: beninZone.corridor,
            zone_tier: beninZone.zone_tier,
            lat: beninZone.lat,
            lng: beninZone.lng,
            landmarks: beninZone.landmarks
          }
        : {
            id: classified.zoneId,
            name: classified.zoneName,
            corridor: classified.corridor,
            zone_tier: classified.zoneTier,
            lat: classified.lat,
            lng: classified.lng,
            landmarks: [maskedLandmark || classified.zoneName]
          };

      // Check Community Zone 7km limit for offline classes
      const isOnline = String(serviceFormat).startsWith('ONLINE');
      if (!isOnline && resolvedZone.zone_tier === 'COMMUNITY_ZONE') {
        if (!isCommunityZoneOfflineDistanceAllowed(Number(estimatedDistanceKm))) {
          return res.status(400).json({
            success: false,
            error: 'Offline tutoring in Community Zones is capped within 7.0 km to keep transport affordable.'
          });
        }
      }

      const rawDuration = Number(durationMin) || 60;
      const isPod = String(serviceFormat).includes('POD');
      const isExam = String(serviceFormat).includes('EXAM_PREP');
      const effectiveDuration = isPod ? 60 : isExam ? 90 : (rawDuration === 30 ? 30 : 60);

      // Calculate authoritative rate from rate card
      const split = calculateDynamicBookingSplit({
        zoneTier: resolvedZone.zone_tier,
        gradeCategory: classLevel,
        mode: serviceFormat as LessonMode,
        distanceKm: Number(estimatedDistanceKm),
        isOnline,
        durationMin: effectiveDuration
      });

      // 4-digit check-in PIN
      const homeCheckInPin = Math.floor(1000 + Math.random() * 9000).toString();
      const requestId = `dispatch_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const now = new Date();
      const expiresAt = new Date(now.getTime() + 15 * 60 * 1000).toISOString(); // 15-minute dispatch wave

      // Discover live eligible candidate tutors strictly matched by zone, corridor, distance, subject, NIN & gender
      let candidateTutorIds: string[] = [];
      if (targetTutorId) {
        candidateTutorIds = [String(targetTutorId)];
      } else if (getPublicTutorCandidates) {
        try {
          const allPublicTutors = await getPublicTutorCandidates();
          const wantedSubject = String(subject || '').toLowerCase();
          const scored = allPublicTutors
            .filter((t: any) => {
              if (!t?.id || t.status === 'hidden') return false;
              if (t.availableForDispatch === false) return false;
              if (ninVerifiedOnly && !t.isNinVerified) return false;
              if (genderPreference === 'female_only' && t.gender && t.gender !== 'Female') return false;
              const tLat = typeof t.lat === 'number' ? t.lat : resolvedZone.lat;
              const tLng = typeof t.lng === 'number' ? t.lng : resolvedZone.lng;
              const dist = calculateCoordsRoadDistanceKm(resolvedZone.lat, resolvedZone.lng, tLat, tLng);
              if (!isOnline && resolvedZone.zone_tier === 'COMMUNITY_ZONE' && !isCommunityZoneOfflineDistanceAllowed(dist)) {
                return false;
              }
              return true;
            })
            .map((t: any) => {
              const tZoneId = normalizeZoneId(t.zoneId);
              const tLat = typeof t.lat === 'number' ? t.lat : resolvedZone.lat;
              const tLng = typeof t.lng === 'number' ? t.lng : resolvedZone.lng;
              const dist = tZoneId === resolvedZone.id ? 0 : calculateCoordsRoadDistanceKm(resolvedZone.lat, resolvedZone.lng, tLat, tLng);
              const subjectMatch = Array.isArray(t.subjects)
                ? t.subjects.some((s: string) => {
                    const lower = String(s || '').toLowerCase();
                    return lower.includes(wantedSubject) || wantedSubject.includes(lower);
                  })
                : false;
              let score = 0;
              if (tZoneId === resolvedZone.id) score += 1000;
              if (t.corridor && resolvedZone.corridor && t.corridor === resolvedZone.corridor) score += 500;
              if (subjectMatch) score += 300;
              if (t.isNinVerified) score += 100;
              score -= Math.min(200, dist * 10);
              return { id: t.id, score };
            })
            .sort((a, b) => b.score - a.score);
          candidateTutorIds = scored.slice(0, 12).map((item) => item.id);
        } catch {
          candidateTutorIds = [];
        }
      }

      const safeLandmark = String(maskedLandmark || resolvedZone.landmarks[0] || resolvedZone.name).slice(0, 200);
      const composedFullAddress = composeStructuredAddress(houseNumber, streetName, address);

      const dispatchDoc: InMemoryDispatch = {
        id: requestId,
        parentId: verifiedUser.uid,
        parentName: String(parentName || (verifiedUser.email ? verifiedUser.email.split('@')[0] : 'Verified Parent')),
        childId: String(childId || `child_${Date.now()}`),
        childName: String(childName).slice(0, 100),
        classLevel: String(classLevel).slice(0, 50),
        subject: String(subject).slice(0, 100),
        serviceFormat: serviceFormat as LessonMode,
        durationMin: effectiveDuration,
        zoneTier: resolvedZone.zone_tier,
        zoneId: resolvedZone.id,
        zoneName: resolvedZone.name,
        corridor: resolvedZone.corridor,
        maskedLandmark: safeLandmark,
        genderPreference: genderPreference === 'female_only' ? 'female_only' : 'any',
        ninVerifiedOnly: Boolean(ninVerifiedOnly),
        isRebookRegular: Boolean(isRebookRegular),
        targetTutorId: targetTutorId ? String(targetTutorId) : undefined,
        estimatedDistanceKm: split.distanceKm,
        tuitionGrossNaira: split.tuitionGrossNaira,
        transportFeeNaira: split.transportFeeNaira,
        commissionRatePercent: split.commissionRatePercent,
        platformFeeNaira: split.platformFeeNaira,
        tutorNetNaira: split.tutorTotalNetNaira,
        waveNumber: 1,
        candidateTutorIds,
        homeCheckInPin,
        status: 'BROADCASTING',
        expiresAt,
        createdAt: now.toISOString()
      };

      const privateDoc: PrivateDispatchDetails = {
        parentId: verifiedUser.uid,
        parentPhone: String(parentPhone || '').trim(),
        houseNumber: String(houseNumber || '').trim().slice(0, 40),
        streetName: String(streetName || '').trim().slice(0, 140),
        exactAddress: composedFullAddress.slice(0, 220),
        landmark: safeLandmark
      };

      activeDispatches.set(requestId, dispatchDoc);
      privateDispatchDetails.set(requestId, privateDoc);

      // Write public dispatch summary and isolated private address subdoc to Firestore
      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('/tutor_dispatch_requests', requestId, dispatchDoc as any, idToken).catch(() => null);
        await fsRestSetDoc(`/tutor_dispatch_requests/${requestId}/private`, 'details', privateDoc as any, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        requestId,
        dispatch: {
          ...dispatchDoc,
          homeCheckInPin
        },
        quote: split,
        candidateCount: candidateTutorIds.length,
        expiresInSeconds: 900
      });
    } catch (err: any) {
      console.error('[Dispatch Request Error]', err);
      return res.status(500).json({ success: false, error: 'Could not create dispatch request.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 3. Tutor Accepts Dispatch Broadcast (Atomic Claim + Private Address Reveal)
  // ---------------------------------------------------------------------------
  app.post('/api/dispatch/accept', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required to accept dispatch.' });
      }

      const { requestId, tutorName } = req.body || {};
      if (!requestId) {
        return res.status(400).json({ success: false, error: 'requestId is required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let dispatch = activeDispatches.get(requestId);
      if (!dispatch && idToken) {
        const fsDoc = await fsRestGetDoc<InMemoryDispatch>('/tutor_dispatch_requests', requestId, idToken).catch(() => null);
        if (fsDoc) {
          dispatch = fsDoc;
          activeDispatches.set(requestId, dispatch);
        }
      }
      if (!dispatch) {
        return res.status(404).json({ success: false, error: 'Dispatch request not found or expired.' });
      }

      if (dispatch.status !== 'BROADCASTING') {
        return res.status(409).json({ success: false, error: 'This request has already been claimed by another tutor.' });
      }

      const now = new Date();
      if (new Date(dispatch.expiresAt).getTime() < now.getTime()) {
        dispatch.status = 'EXPIRED';
        return res.status(410).json({ success: false, error: 'Dispatch broadcast has expired.' });
      }

      // Claim dispatch
      dispatch.status = 'ACCEPTED';
      dispatch.matchedTutorId = verifiedUser.uid;
      dispatch.matchedTutorName = String(tutorName || (verifiedUser.email ? verifiedUser.email.split('@')[0] : 'Verified Tutor'));

      const bookingId = `booking_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      dispatch.bookingId = bookingId;

      const durationMin = dispatch.durationMin || 60;
      const scheduledStart = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour out
      const scheduledEnd = new Date(scheduledStart.getTime() + durationMin * 60 * 1000);
      const autoReleaseAt = new Date(scheduledEnd.getTime() + 24 * 60 * 60 * 1000).toISOString();

      let priv = privateDispatchDetails.get(requestId);
      if (!priv && idToken) {
        priv = (await fsRestGetDoc<PrivateDispatchDetails>(`/tutor_dispatch_requests/${requestId}/private`, 'details', idToken).catch(() => null)) || undefined;
      }

      // Create tutor booking object
      const bookingData: Record<string, any> = {
        id: bookingId,
        tutorId: verifiedUser.uid,
        tutorName: dispatch.matchedTutorName,
        studentId: dispatch.parentId,
        studentName: `${dispatch.childName} (Parent: ${dispatch.parentName})`,
        subject: dispatch.subject,
        topic: `${dispatch.serviceFormat.replace(/_/g, ' ')} Session (${durationMin}m)`,
        bookingType: dispatch.serviceFormat.startsWith('ONLINE') ? 'online' : 'physical',
        durationMin,
        date: scheduledStart.toISOString().split('T')[0],
        timeSlot: scheduledStart.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        scheduledStartIso: scheduledStart.toISOString(),
        scheduledEndIso: scheduledEnd.toISOString(),
        status: 'confirmed',
        amountNaira: dispatch.tuitionGrossNaira + dispatch.transportFeeNaira,
        commissionRatePercent: dispatch.commissionRatePercent,
        platformFeeNaira: dispatch.platformFeeNaira,
        tutorNetNaira: dispatch.tutorNetNaira,
        isParentApproved: true,
        parentApprovalDate: now.toISOString(),
        isTutorApproved: true,
        tutorApprovalDate: now.toISOString(),
        escrowStatus: 'held_in_escrow',
        zoneTier: dispatch.zoneTier,
        zoneId: dispatch.zoneId,
        transportFeeNaira: dispatch.transportFeeNaira,
        serviceFormat: dispatch.serviceFormat,
        homeCheckInPin: dispatch.homeCheckInPin,
        autoReleaseAt,
        disputeStatus: 'none',
        createdAt: now.toISOString()
      };

      if (idToken) {
        await fsRestSetDoc('/tutorBookings', bookingId, bookingData, idToken).catch(() => null);
        await fsRestSetDoc('/tutor_dispatch_requests', requestId, dispatch as any, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        bookingId,
        studentName: dispatch.childName,
        parentName: dispatch.parentName,
        parentPhone: priv?.parentPhone || '',
        houseNumber: priv?.houseNumber || '',
        streetName: priv?.streetName || '',
        exactAddress: priv?.exactAddress || '',
        landmark: priv?.landmark || dispatch.maskedLandmark,
        tutorNetNaira: dispatch.tutorNetNaira,
        transportFeeNaira: dispatch.transportFeeNaira,
        homeCheckInPinRequired: true
      });
    } catch (err: any) {
      console.error('[Dispatch Accept Error]', err);
      return res.status(500).json({ success: false, error: 'Could not accept dispatch broadcast.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Create & Manage Neighborhood Study Pods
  // ---------------------------------------------------------------------------
  app.post('/api/pods/create', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required to create study pod.' });
      }

      const {
        zoneId,
        city,
        state,
        gradeBand,
        subject,
        hostType = 'TUTOR_HUB',
        hostAddress,
        startTimeIso,
        endTimeIso,
        tutorName,
        hostParentName
      } = req.body || {};

      if (!zoneId || !gradeBand || !subject || !startTimeIso) {
        return res.status(400).json({ success: false, error: 'Missing required study pod parameters.' });
      }

      const normalizedZoneId = normalizeZoneId(zoneId);
      const beninZone = getZoneById(normalizedZoneId);
      const classified = classifyNigerianZoneAndTier({ zoneId: normalizedZoneId, city, state });
      const zone = beninZone
        ? beninZone
        : {
            id: classified.zoneId,
            name: classified.zoneName,
            corridor: classified.corridor,
            zone_tier: classified.zoneTier,
            lat: classified.lat,
            lng: classified.lng,
            landmarks: [classified.zoneName]
          };

      // Disallow online pods for Early Years
      if ((gradeBand === 'KG_P2' || gradeBand === 'NURSERY') && hostType === 'ONLINE_POD') {
        return res.status(400).json({
          success: false,
          error: 'Nursery and KG to Primary 2 pods are offline-only to safeguard early childhood developmental engagement.'
        });
      }

      const mode: LessonMode = hostType === 'ONLINE_POD' ? 'ONLINE_POD' : 'OFFLINE_POD';
      const rateItem = resolveRateCardItem(zone.zone_tier, gradeBand, mode, 60);
      const pricePerStudent = rateItem?.price_per_student || (zone.zone_tier === 'COMMUNITY_ZONE' ? 500 : 1200);
      const hostCreditNaira = rateItem?.host_credit_full_pod || (hostType === 'HOST_PARENT' ? 100 : 0);

      const podId = `pod_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const now = new Date().toISOString();

      const userDisplayName = verifiedUser.email ? verifiedUser.email.split('@')[0] : 'User';

      const podDoc: Record<string, any> = {
        podId,
        tutorId: hostType === 'TUTOR_HUB' ? verifiedUser.uid : 'tutor_pending_dispatch',
        tutorName: hostType === 'TUTOR_HUB' ? String(tutorName || userDisplayName) : 'Verified Tutor',
        zoneId: zone.id,
        zoneTier: zone.zone_tier,
        gradeBand,
        subject: String(subject).slice(0, 100),
        hostType,
        hostParentId: hostType === 'HOST_PARENT' ? verifiedUser.uid : undefined,
        hostParentName: hostType === 'HOST_PARENT' ? String(hostParentName || userDisplayName) : undefined,
        hostAddress: String(hostAddress || zone.landmarks[0] || zone.name).slice(0, 300),
        rateCardId: rateItem?.id || 'pod_rate',
        pricePerStudent,
        maxSeats: 4,
        seatsFilled: 0,
        startTimeIso: String(startTimeIso),
        endTimeIso: String(endTimeIso || new Date(new Date(startTimeIso).getTime() + 60 * 60 * 1000).toISOString()),
        status: 'OPEN',
        commissionRatePercent: 20,
        hostCreditNaira,
        createdAt: now
      };

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('/study_pods', podId, podDoc, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        podId,
        pod: podDoc,
        shareText: `Join our 4-student ${subject} Study Pod at ${zone.name}! Only ₦${pricePerStudent.toLocaleString()} per student with verified tutors on Student Companion.`
      });
    } catch (err: any) {
      console.error('[Create Pod Error]', err);
      return res.status(500).json({ success: false, error: 'Could not create study pod.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 5. Join Study Pod Seat (1-Tap Escrow Hold & WhatsApp Share)
  // ---------------------------------------------------------------------------
  app.post('/api/pods/join', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required to join study pod.' });
      }

      const { podId, childId, childName, parentName, parentPhone } = req.body || {};
      if (!podId || !childName) {
        return res.status(400).json({ success: false, error: 'podId and childName are required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let pod: any = null;
      if (idToken) {
        pod = await fsRestGetDoc('/study_pods', podId, idToken).catch(() => null);
      }

      if (!pod) {
        return res.status(404).json({ success: false, error: 'Study Pod not found.' });
      }

      const seatsFilled = Number(pod.seatsFilled || 0);
      if (seatsFilled >= 4) {
        return res.status(400).json({ success: false, error: 'This Study Pod is already full (max 4 students).' });
      }

      const seatId = `seat_${verifiedUser.uid}_${Date.now()}`;
      const checkInPin = Math.floor(1000 + Math.random() * 9000).toString();
      const amountPaidNaira = Number(pod.pricePerStudent || 500);

      const seatDoc: Record<string, any> = {
        seatId,
        podId,
        parentId: verifiedUser.uid,
        parentName: String(parentName || (verifiedUser.email ? verifiedUser.email.split('@')[0] : 'Verified Parent')),
        parentPhone: String(parentPhone || '+2348000000000'),
        childId: String(childId || `child_${Date.now()}`),
        childName: String(childName).slice(0, 100),
        amountPaidNaira,
        checkInPin,
        isCheckedIn: false,
        escrowStatus: 'held_in_escrow',
        joinedAt: new Date().toISOString()
      };

      const newSeatsFilled = seatsFilled + 1;
      const updatedStatus = newSeatsFilled >= 3 ? 'CONFIRMED' : 'OPEN';

      if (idToken) {
        await fsRestSetDoc(`/study_pods/${podId}/seats`, seatId, seatDoc, idToken).catch(() => null);
        await fsRestSetDoc('/study_pods', podId, { ...pod, seatsFilled: newSeatsFilled, status: updatedStatus }, idToken).catch(() => null);
      }

      const remainingSeats = 4 - newSeatsFilled;
      const shareUrl = `https://wa.me/?text=${encodeURIComponent(
        `Join our ${pod.subject} Study Pod (${pod.gradeBand}) in Benin City! ₦${amountPaidNaira.toLocaleString()}/student. Only ${remainingSeats} seat${remainingSeats === 1 ? '' : 's'} left: https://studentcompanion.ng/pods/${podId}`
      )}`;

      return res.json({
        success: true,
        seatId,
        checkInPin,
        seatsFilled: newSeatsFilled,
        status: updatedStatus,
        whatsAppShareUrl: shareUrl
      });
    } catch (err: any) {
      console.error('[Join Pod Error]', err);
      return res.status(500).json({ success: false, error: 'Could not join study pod.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 6. Automated T-2h Study Pod Cutoff Check (Duo Fee Shield & Auto-Refund)
  // ---------------------------------------------------------------------------
  app.post('/api/pods/t2-cutoff', async (req: Request, res: Response) => {
    try {
      const { podId } = req.body || {};
      if (!podId) {
        return res.status(400).json({ success: false, error: 'podId is required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let pod: any = null;
      if (idToken) {
        pod = await fsRestGetDoc('/study_pods', podId, idToken).catch(() => null);
      }

      if (!pod) {
        return res.status(404).json({ success: false, error: 'Study Pod not found.' });
      }

      const seats = Number(pod.seatsFilled || 0);
      let newStatus = pod.status;
      let appliedPolicy = '';
      let tutorCommission = pod.commissionRatePercent || 20;

      if (seats >= 3) {
        // 3 or 4 seats: Auto-confirm at standard 20% commission
        newStatus = 'CONFIRMED';
        appliedPolicy = '3+ seats filled: Confirmed at standard 20% platform commission.';
      } else if (seats === 2) {
        // 2 seats filled:
        if (pod.rateCardId === 'comm_lower_pod_off_60' || pod.pricePerStudent === 500) {
          // Duo Fee Shield on Community Lower Pod: drop commission to 15%, tutor receives ₦850, parent price stays ₦500
          newStatus = 'CONFIRMED';
          tutorCommission = 15;
          appliedPolicy = 'Duo Fee Shield applied: 15% platform fee, tutor receives ₦850, parent fee unchanged at ₦500.';
        } else {
          // Senior or Urban: Offer 15-minute Semi-Private Duo upgrade
          newStatus = 'FALLBACK_OFFERED';
          appliedPolicy = 'Semi-Private Duo upgrade offered to tutor & parents for 15 minutes before refund.';
        }
      } else {
        // 1 or 0 seats: Auto-cancel and refund 100% to parent wallet
        newStatus = 'CANCELLED_REFUNDED';
        appliedPolicy = 'Single seat unfilled at T-2h: 100% auto-refunded to parent wallet with rollover options.';
      }

      if (idToken && newStatus !== pod.status) {
        await fsRestSetDoc('/study_pods', podId, {
          ...pod,
          status: newStatus,
          commissionRatePercent: tutorCommission,
          cutoffEvaluatedAt: new Date().toISOString(),
          cutoffPolicySummary: appliedPolicy
        }, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        podId,
        seatsFilled: seats,
        previousStatus: pod.status,
        newStatus,
        commissionRatePercent: tutorCommission,
        policy: appliedPolicy
      });
    } catch (err: any) {
      console.error('[Pod Cutoff Error]', err);
      return res.status(500).json({ success: false, error: 'Could not process pod cutoff evaluation.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 7. Verify 4-Digit Check-In PIN at Lesson Start
  // ---------------------------------------------------------------------------
  app.post('/api/bookings/verify-checkin', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const { bookingId, enteredPin } = req.body || {};
      if (!bookingId || !enteredPin) {
        return res.status(400).json({ success: false, error: 'bookingId and 4-digit enteredPin are required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let booking: any = null;
      if (idToken) {
        booking = await fsRestGetDoc('/tutorBookings', bookingId, idToken).catch(() => null);
      }

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found.' });
      }

      const cleanEntered = String(enteredPin).trim();
      const expectedPin = String(booking.homeCheckInPin || '').trim();

      if (cleanEntered !== expectedPin) {
        return res.status(403).json({ success: false, error: 'Invalid 4-digit Check-In PIN. Please check with parent.' });
      }

      const now = new Date();
      const autoReleaseAt = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString();

      const updated = {
        ...booking,
        checkInVerifiedAt: now.toISOString(),
        autoReleaseAt,
        status: 'confirmed'
      };

      if (idToken) {
        await fsRestSetDoc('/tutorBookings', bookingId, updated, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        message: 'Check-In verified successfully! 24-hour auto-release escrow countdown started.',
        checkInVerifiedAt: updated.checkInVerifiedAt,
        autoReleaseAt
      });
    } catch (err: any) {
      console.error('[Check-In Verification Error]', err);
      return res.status(500).json({ success: false, error: 'Could not verify check-in PIN.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 8. Parent Flags Dispute / "Report Issue" (Escrow Pause)
  // ---------------------------------------------------------------------------
  app.post('/api/bookings/report-issue', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const { bookingId, issueReason } = req.body || {};
      if (!bookingId || !issueReason) {
        return res.status(400).json({ success: false, error: 'bookingId and issueReason are required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let booking: any = null;
      if (idToken) {
        booking = await fsRestGetDoc('/tutorBookings', bookingId, idToken).catch(() => null);
      }

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found.' });
      }

      const updated = {
        ...booking,
        disputeStatus: 'reported',
        disputeReason: String(issueReason).slice(0, 500),
        disputeReportedAt: new Date().toISOString()
      };

      if (idToken) {
        await fsRestSetDoc('/tutorBookings', bookingId, updated, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        message: 'Issue reported. Escrow auto-release is paused pending Super Admin mediation.',
        disputeStatus: 'reported'
      });
    } catch (err: any) {
      console.error('[Report Issue Error]', err);
      return res.status(500).json({ success: false, error: 'Could not report booking issue.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 9. Fair Cancellation & No-Show Protection Engine
  // ---------------------------------------------------------------------------
  app.post('/api/bookings/cancel', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }

      const { bookingId, cancelledBy, reason } = req.body || {};
      if (!bookingId) {
        return res.status(400).json({ success: false, error: 'bookingId is required.' });
      }

      const idToken = extractFirebaseBearerToken(req);
      let booking: any = null;
      if (idToken) {
        booking = await fsRestGetDoc('/tutorBookings', bookingId, idToken).catch(() => null);
      }

      if (!booking) {
        return res.status(404).json({ success: false, error: 'Booking not found.' });
      }

      const now = new Date();
      const scheduledStart = booking.scheduledStartIso ? new Date(booking.scheduledStartIso) : now;
      const hoursUntilStart = (scheduledStart.getTime() - now.getTime()) / (1000 * 60 * 60);

      const tuitionGross = Number(booking.amountNaira || 0) - Number(booking.transportFeeNaira || 0);
      const transportFee = Number(booking.transportFeeNaira || 0);

      let refundToParentNaira = 0;
      let payoutToTutorNaira = 0;
      let outcomeLabel = '';

      if (cancelledBy === 'tutor') {
        refundToParentNaira = Number(booking.amountNaira || 0);
        payoutToTutorNaira = 0;
        outcomeLabel = 'Tutor cancelled: 100% full refund to parent wallet + tutor reliability strike recorded.';
      } else if (hoursUntilStart >= 2.0) {
        refundToParentNaira = Number(booking.amountNaira || 0);
        payoutToTutorNaira = 0;
        outcomeLabel = 'Free cancellation (>2 hours notice): 100% refunded to parent wallet.';
      } else {
        payoutToTutorNaira = transportFee + Math.round(tuitionGross * 0.5);
        refundToParentNaira = Math.max(0, Number(booking.amountNaira || 0) - payoutToTutorNaira);
        outcomeLabel = 'Late cancellation (<2 hours notice): 100% transport fee + 50% tuition paid to tutor.';
      }

      const updatedBooking = {
        ...booking,
        status: 'cancelled',
        escrowStatus: payoutToTutorNaira > 0 ? 'released' : 'refunded',
        cancellationPolicyOutcome: outcomeLabel,
        cancelledAt: now.toISOString()
      };

      if (idToken) {
        await fsRestSetDoc('/tutorBookings', bookingId, updatedBooking, idToken).catch(() => null);
      }

      return res.json({
        success: true,
        bookingId,
        cancelledBy: cancelledBy || 'parent',
        hoursUntilStart: Math.round(hoursUntilStart * 10) / 10,
        refundToParentNaira,
        payoutToTutorNaira,
        outcome: outcomeLabel
      });
    } catch (err: any) {
      console.error('[Cancellation Error]', err);
      return res.status(500).json({ success: false, error: 'Could not process booking cancellation.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 10. Benin City Micro-Zones & Rate Card Static Metadata
  // ---------------------------------------------------------------------------
  app.get('/api/zones/benin-city', (_req: Request, res: Response) => {
    return res.json({
      success: true,
      corridors: beninZonesData.corridor_groups,
      zones: beninZonesData.zones,
      transportBands: rateCardData.transport_bands_km,
      rateCard: rateCardData
    });
  });

  // ---------------------------------------------------------------------------
  // 11. Dispatch Status & Active Waves (Live Real-Time Radar Polling)
  // ---------------------------------------------------------------------------
  app.get('/api/dispatch/status/:id', async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const dispatch = activeDispatches.get(id);
      if (dispatch) {
        return res.json({
          success: true,
          status: dispatch.status,
          dispatch
        });
      }

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        const doc = await fsRestGetDoc('/tutor_dispatch_requests', id, idToken);
        if (doc) {
          return res.json({
            success: true,
            status: (doc as any).status || 'BROADCASTING',
            dispatch: doc
          });
        }
      }

      return res.status(404).json({ success: false, error: 'Dispatch request not found.' });
    } catch {
      return res.status(500).json({ success: false, error: 'Status check failed.' });
    }
  });

  app.get('/api/dispatch/active-waves', async (req: Request, res: Response) => {
    try {
      const now = Date.now();
      const idToken = extractFirebaseBearerToken(req);
      if (activeDispatches.size === 0 && idToken) {
        const fsWaves = await fsRestListDocs<InMemoryDispatch>('/tutor_dispatch_requests', idToken, 60).catch(() => []);
        for (const w of fsWaves) {
          const { _docId, ...rest } = w as any;
          const id = rest.id || _docId;
          if (id) activeDispatches.set(id, { ...rest, id });
        }
      }

      const tutorId = String(req.query.tutorId || '').trim();
      const tutorZoneId = normalizeZoneId(String(req.query.zoneId || ''));
      const tutorCorridor = String(req.query.corridor || '').trim().toLowerCase();
      const tutorGender = String(req.query.gender || '').trim().toLowerCase();
      const tutorIsNinVerified = String(req.query.isNinVerified || '') === 'true';
      const tutorSubjects = String(req.query.subjects || '')
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

      const active: InMemoryDispatch[] = [];
      for (const d of activeDispatches.values()) {
        if (d.status !== 'BROADCASTING' || new Date(d.expiresAt).getTime() <= now) continue;
        if (d.targetTutorId && tutorId && d.targetTutorId !== tutorId) continue;
        if (d.ninVerifiedOnly && req.query.isNinVerified !== undefined && !tutorIsNinVerified) continue;
        if (d.genderPreference === 'female_only' && tutorGender && tutorGender !== 'female') continue;

        const matchesCandidate =
          !tutorId ||
          d.candidateTutorIds.length === 0 ||
          d.candidateTutorIds.includes(tutorId) ||
          (tutorZoneId && normalizeZoneId(d.zoneId) === tutorZoneId) ||
          (tutorCorridor && String(d.corridor || '').toLowerCase() === tutorCorridor) ||
          (tutorSubjects.length > 0 &&
            tutorSubjects.some((ts) => d.subject.toLowerCase().includes(ts) || ts.includes(d.subject.toLowerCase())));

        if (matchesCandidate) {
          active.push(d);
        }
      }

      active.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      return res.json({ success: true, dispatches: active });
    } catch {
      return res.status(500).json({ success: false, error: 'Failed to list active waves.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 12. Live Parent Children Directory (Firestore + In-Memory Fallback)
  // ---------------------------------------------------------------------------
  app.get('/api/parent/children', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }
      const parentId = verifiedUser.uid;
      let children = parentChildrenStore.get(parentId) || [];

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        const userDoc = await fsRestGetDoc('/users', verifiedUser.uid, idToken).catch(() => null);
        const fsChildren =
          (userDoc as any)?.parentData?.children ||
          (userDoc as any)?.parentData?.kgPrimaryChildren;
        if (Array.isArray(fsChildren) && fsChildren.length > 0) {
          children = fsChildren;
          parentChildrenStore.set(parentId, fsChildren);
        }
      }

      return res.json({ success: true, children });
    } catch {
      return res.status(500).json({ success: false, error: 'Could not fetch children list.' });
    }
  });

  app.post('/api/parent/children', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }
      const parentId = verifiedUser.uid;
      const { name, classLevel, zoneId, city, state, focusSubjects = ['Mathematics', 'Phonics'], age, school } = req.body || {};

      if (!name || !classLevel || !zoneId) {
        return res.status(400).json({ success: false, error: 'name, classLevel, and zoneId are required.' });
      }

      const normZoneId = normalizeZoneId(zoneId);
      const classified = classifyNigerianZoneAndTier({ zoneId: normZoneId, city, state, school });
      const newChild = {
        id: `child_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        parentId,
        name: String(name).slice(0, 100),
        classLevel: String(classLevel).slice(0, 50),
        age: age ? Number(age) : undefined,
        school: school ? String(school).slice(0, 150) : undefined,
        focusSubjects: Array.isArray(focusSubjects) ? focusSubjects.map(s => String(s).slice(0, 50)) : ['Mathematics', 'Phonics'],
        zoneTier: classified.zoneTier,
        zoneId: classified.zoneId,
        zoneName: classified.zoneName,
        corridor: classified.corridor,
        city: city || classified.city,
        state: state || classified.state,
        createdAt: new Date().toISOString()
      };

      const existing = parentChildrenStore.get(parentId) || [];
      const updated = [...existing, newChild];
      parentChildrenStore.set(parentId, updated);

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        const userDoc = await fsRestGetDoc('/users', verifiedUser.uid, idToken).catch(() => null);
        const existingParentData = (userDoc as any)?.parentData || {};
        await fsRestSetDoc(
          '/users',
          verifiedUser.uid,
          {
            parentData: {
              ...existingParentData,
              children: updated
            }
          },
          idToken,
          { merge: true }
        ).catch(() => null);
      }

      return res.json({ success: true, child: newChild, children: updated });
    } catch {
      return res.status(500).json({ success: false, error: 'Could not create child profile.' });
    }
  });

  // ---------------------------------------------------------------------------
  // 13. Live 10-Second Post-Lesson Reports & LMS Notes
  // ---------------------------------------------------------------------------
  app.get('/api/parent/lms-reports', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }
      const parentId = verifiedUser.uid;
      const childId = String(req.query.childId || '');

      let reports = tutorLessonReportsStore.get(parentId) || [];
      const idToken = extractFirebaseBearerToken(req);
      if (reports.length === 0 && idToken) {
        const fsReports = await fsRestListDocs<Record<string, any>>('/tutorLessonReports', idToken, 80).catch(() => []);
        const matching = fsReports.filter((r) => r.parentId === parentId);
        if (matching.length > 0) {
          reports = matching;
          tutorLessonReportsStore.set(parentId, matching);
        }
      }
      if (childId) {
        reports = reports.filter(r => r.childId === childId);
      }

      return res.json({ success: true, reports });
    } catch {
      return res.status(500).json({ success: false, error: 'Could not fetch LMS reports.' });
    }
  });

  app.post('/api/tutors/submit-report', async (req: Request, res: Response) => {
    try {
      const verifiedUser = await verifyDispatchActor(req);
      if (!verifiedUser) {
        return res.status(401).json({ success: false, error: 'Authentication required.' });
      }
      const {
        bookingId,
        childId,
        childName,
        parentId,
        tutorName,
        topicCovered,
        engagementRating = 5,
        homeworkNote
      } = req.body || {};

      if (!topicCovered) {
        return res.status(400).json({ success: false, error: 'topicCovered is required.' });
      }

      const reportId = `report_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
      const targetParentId = String(parentId || verifiedUser.uid);

      const reportDoc = {
        id: reportId,
        bookingId: String(bookingId || `booking_live_${Date.now()}`),
        childId: String(childId || 'child_default'),
        childName: String(childName || 'Student'),
        parentId: targetParentId,
        tutorId: verifiedUser.uid,
        tutorName: String(tutorName || (verifiedUser.email ? verifiedUser.email.split('@')[0] : 'Verified Tutor')),
        sessionDate: new Date().toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' }),
        topicCovered: String(topicCovered).slice(0, 200),
        engagementRating: Math.min(5, Math.max(1, Number(engagementRating) || 5)),
        homeworkNote: homeworkNote ? String(homeworkNote).slice(0, 300) : undefined,
        isHomeworkCompleted: false,
        createdAt: new Date().toISOString()
      };

      const existing = tutorLessonReportsStore.get(targetParentId) || [];
      tutorLessonReportsStore.set(targetParentId, [reportDoc, ...existing]);

      const idToken = extractFirebaseBearerToken(req);
      if (idToken) {
        await fsRestSetDoc('/tutorLessonReports', reportId, reportDoc, idToken).catch(() => null);
      }

      return res.json({ success: true, report: reportDoc });
    } catch {
      return res.status(500).json({ success: false, error: 'Could not save lesson report.' });
    }
  });
}
