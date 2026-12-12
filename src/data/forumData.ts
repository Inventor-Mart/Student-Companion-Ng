import { ForumChannel, ForumMessage, ForumReport } from '../types';
import { safeGetItem, safeSetItem } from '../lib/storage';

const SEED_BASE_MS = Date.UTC(2026, 2, 1, 9, 0, 0);

export const INITIAL_FORUM_CHANNELS: ForumChannel[] = [
  // ==========================================
  // JUNIOR SECONDARY (JSS 1 - JSS 3) CHANNELS
  // ==========================================
  {
    id: 'jss-academics',
    title: 'JSS 1–3 Academics & Homework',
    description: 'Basic Science, JSS Mathematics, Business Studies, Basic Tech, and BECE/Junior WAEC prep.',
    audience: 'student',
    category: 'academics',
    tierScope: 'jss',
    iconName: 'GraduationCap',
    messageCount: 3,
    lastActivityAt: '14 mins ago'
  },
  {
    id: 'jss-general',
    title: 'JSS 1–3 Scholar Hangout',
    description: 'Junior secondary study timetables, reading habits, school clubs, and encouragement.',
    audience: 'student',
    category: 'general',
    tierScope: 'jss',
    iconName: 'Users',
    messageCount: 2,
    lastActivityAt: '45 mins ago'
  },

  // ==========================================
  // SENIOR SECONDARY (SS 1 - SS 3) CHANNELS
  // ==========================================
  {
    id: 'ss-academics',
    title: 'SS 1–3 Academics & Subject Help',
    description: 'Physics, Chemistry, Biology, Further Maths, Literature, Accounting, and WAEC/NECO revision.',
    audience: 'student',
    category: 'academics',
    tierScope: 'ss',
    iconName: 'GraduationCap',
    messageCount: 3,
    lastActivityAt: '10 mins ago'
  },
  {
    id: 'ss-general',
    title: 'SS 1–3 Scholar Hangout',
    description: 'Senior secondary school life, exam balance, subject streams, and university course goals.',
    audience: 'student',
    category: 'general',
    tierScope: 'ss',
    iconName: 'Users',
    messageCount: 2,
    lastActivityAt: '1 hour ago'
  },

  // ==========================================
  // SHARED SECONDARY COMPETITIONS CHANNEL (JSS 1 - SS 3)
  // ==========================================
  {
    id: 'student-competitions',
    title: 'Competitions & Leaderboards',
    description: 'Shared across JSS 1–SS 3: Cowbellpedia prep, weekly XP races, and Olympiad tips.',
    audience: 'student',
    category: 'competitions',
    tierScope: 'all',
    iconName: 'Trophy',
    messageCount: 2,
    lastActivityAt: '25 mins ago'
  },

  // ==========================================
  // UNIVERSITY ASPIRANT FORUM CHANNELS (ISOLATED FROM JSS/SS SECONDARY STUDENTS)
  // ==========================================
  {
    id: 'aspirant-jamb-utme',
    title: 'JAMB UTME Prep Hall',
    description: 'UTME 4-subject drills, CBT speed strategy, syllabus breakdown, and 300+ score targets.',
    audience: 'aspirant',
    category: 'aspirant_jamb',
    iconName: 'Target',
    messageCount: 2,
    lastActivityAt: '12 mins ago'
  },
  {
    id: 'aspirant-waec-neco',
    title: 'WAEC & NECO Study Room',
    description: 'WASSCE and NECO SSCE objective/theory tactics, practical tips, and past-paper solutions.',
    audience: 'aspirant',
    category: 'aspirant_waec_neco',
    iconName: 'BookOpen',
    messageCount: 1,
    lastActivityAt: '28 mins ago'
  },
  {
    id: 'aspirant-admissions',
    title: 'Post-UTME & Admissions Desk',
    description: 'UNILAG, UI, OAU, UNN, ABU, LASU cut-off marks, CAPS status updates, and screening alerts.',
    audience: 'aspirant',
    category: 'aspirant_admissions',
    iconName: 'GraduationCap',
    messageCount: 1,
    lastActivityAt: '45 mins ago'
  },
  {
    id: 'aspirant-lounge',
    title: 'Aspirant Motivation & Gist',
    description: 'Accountability check-ins, daily study targets, weekly National Mock banter, and encouragement.',
    audience: 'aspirant',
    category: 'aspirant_general',
    iconName: 'Flame',
    messageCount: 1,
    lastActivityAt: '1 hour ago'
  },

  // ==========================================
  // PARENT FORUM CHANNELS
  // ==========================================
  {
    id: 'parent-progress',
    title: 'Child Progress & Study Habits',
    description: 'Encouraging consistent study habits, overcoming exam fear, and tracking performance.',
    audience: 'parent',
    category: 'parenting',
    iconName: 'HeartHandshake',
    messageCount: 2,
    lastActivityAt: '15 mins ago'
  },
  {
    id: 'parent-exams-admissions',
    title: 'WAEC, JAMB & University Admissions',
    description: 'Registration timelines, subject combinations, cut-off marks, and scholarship opportunities.',
    audience: 'parent',
    category: 'exams',
    iconName: 'Award',
    messageCount: 1,
    lastActivityAt: '40 mins ago'
  },
  {
    id: 'parent-general',
    title: 'General Parenting Lounge',
    description: 'Peer support, school choices, balancing screen time with offline reading, and guidance.',
    audience: 'parent',
    category: 'general',
    iconName: 'Coffee',
    messageCount: 1,
    lastActivityAt: '2 hours ago'
  }
];

export function getStudentForumTier(classLevel?: string): 'jss' | 'ss' | 'aspirant' {
  const normalized = String(classLevel || '').trim().toLowerCase();
  if (normalized === 'university aspirant' || normalized.includes('aspirant') || normalized.includes('utme')) {
    return 'aspirant';
  }
  if (normalized.startsWith('jss') || normalized.includes('junior')) {
    return 'jss';
  }
  return 'ss';
}

export function normalizeForumChannelId(channelId: string): string {
  const trimmed = String(channelId || '').trim();
  if (trimmed === 'student-academics') return 'ss-academics';
  if (trimmed === 'student-general') return 'ss-general';
  return trimmed;
}

export function mergeForumMessages(existing: ForumMessage[], incoming: ForumMessage[]): ForumMessage[] {
  const byId = new Map<string, ForumMessage>();
  for (const msg of existing) {
    if (!msg || !msg.id) continue;
    byId.set(msg.id, { ...msg, channelId: normalizeForumChannelId(msg.channelId) });
  }
  for (const msg of incoming) {
    if (!msg || !msg.id) continue;
    const prev = byId.get(msg.id);
    byId.set(msg.id, {
      ...(prev || {}),
      ...msg,
      channelId: normalizeForumChannelId(msg.channelId),
      reactions: {
        thumbsUp: Array.isArray(msg.reactions?.thumbsUp) ? msg.reactions.thumbsUp : (prev?.reactions?.thumbsUp || []),
        lightbulb: Array.isArray(msg.reactions?.lightbulb) ? msg.reactions.lightbulb : (prev?.reactions?.lightbulb || []),
        fire: Array.isArray(msg.reactions?.fire) ? msg.reactions.fire : (prev?.reactions?.fire || []),
        clap: Array.isArray(msg.reactions?.clap) ? msg.reactions.clap : (prev?.reactions?.clap || [])
      }
    });
  }
  return Array.from(byId.values()).sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
}

export const INITIAL_FORUM_MESSAGES: ForumMessage[] = [
  // ==========================================
  // JSS 1 - JSS 3 ACADEMICS
  // ==========================================
  {
    id: 'msg-jss-acad-1',
    channelId: 'jss-academics',
    senderId: 'std-jss-seed-1',
    senderName: 'Osasere Igbinovia',
    senderRole: 'student',
    senderClassLevel: 'JSS 3',
    senderRank: 'Prefect',
    senderSchool: 'Edo Boys High School, Benin City',
    text: 'Anyone preparing for Junior WAEC (BECE) Basic Science? Remember that physical changes are reversible while chemical changes form a new substance.',
    reactions: {
      thumbsUp: ['std-jss-seed-2', 'std-jss-seed-3'],
      lightbulb: ['std-jss-seed-2'],
      fire: [],
      clap: ['std-jss-seed-3']
    },
    createdAt: '32 mins ago',
    createdAtMs: SEED_BASE_MS + 1000
  },
  {
    id: 'msg-jss-acad-2',
    channelId: 'jss-academics',
    senderId: 'std-jss-seed-2',
    senderName: 'Adaeze Nwosu',
    senderRole: 'student',
    senderClassLevel: 'JSS 2',
    senderRank: 'Scholar',
    senderSchool: 'Federal Government Girls College, Benin',
    text: 'Thank you! Also in JSS 2 Maths, how do I find the exterior angle of a regular polygon quickly? Is it 360° divided by number of sides?',
    reactions: {
      thumbsUp: ['std-jss-seed-1'],
      lightbulb: ['std-jss-seed-3'],
      fire: [],
      clap: []
    },
    replyToId: 'msg-jss-acad-1',
    replyToText: 'Anyone preparing for Junior WAEC (BECE) Basic Science?...',
    createdAt: '22 mins ago',
    createdAtMs: SEED_BASE_MS + 2000
  },
  {
    id: 'msg-jss-acad-3',
    channelId: 'jss-academics',
    senderId: 'std-jss-seed-3',
    senderName: 'Kolawole Balogun',
    senderRole: 'student',
    senderClassLevel: 'JSS 3',
    senderRank: 'Scholar',
    senderSchool: 'Igbobi College, Yaba',
    text: 'Yes Adaeze! 360° / n always gives each exterior angle, and interior + exterior = 180°. The Geometry practice drills here explain it nicely.',
    reactions: {
      thumbsUp: ['std-jss-seed-2'],
      lightbulb: ['std-jss-seed-2'],
      fire: ['std-jss-seed-1'],
      clap: ['std-jss-seed-2']
    },
    replyToId: 'msg-jss-acad-2',
    replyToText: 'Thank you! Also in JSS 2 Maths, how do I find the exterior angle...',
    createdAt: '14 mins ago',
    createdAtMs: SEED_BASE_MS + 3000
  },

  // ==========================================
  // JSS 1 - JSS 3 GENERAL HANGOUT
  // ==========================================
  {
    id: 'msg-jss-gen-1',
    channelId: 'jss-general',
    senderId: 'std-jss-seed-2',
    senderName: 'Adaeze Nwosu',
    senderRole: 'student',
    senderClassLevel: 'JSS 2',
    senderRank: 'Scholar',
    senderSchool: 'Federal Government Girls College, Benin',
    text: 'What subject club are you joining this term? I just joined Jets Club because we are building a simple electric circuit project.',
    reactions: {
      thumbsUp: ['std-jss-seed-1'],
      lightbulb: [],
      fire: ['std-jss-seed-3'],
      clap: ['std-jss-seed-1']
    },
    createdAt: '45 mins ago',
    createdAtMs: SEED_BASE_MS + 4000
  },
  {
    id: 'msg-jss-gen-2',
    channelId: 'jss-general',
    senderId: 'std-jss-seed-4',
    senderName: 'Nnamdi Okafor',
    senderRole: 'student',
    senderClassLevel: 'JSS 1',
    senderRank: 'Scholar',
    senderSchool: 'Air Force Secondary School, Ikeja',
    text: 'Welcome to JSS! I do 30 minutes of English comprehension and 30 minutes of Civic Education after school before resting.',
    reactions: {
      thumbsUp: ['std-jss-seed-2'],
      lightbulb: ['std-jss-seed-2'],
      fire: [],
      clap: ['std-jss-seed-3']
    },
    createdAt: '30 mins ago',
    createdAtMs: SEED_BASE_MS + 5000
  },

  // ==========================================
  // SS 1 - SS 3 ACADEMICS
  // ==========================================
  {
    id: 'msg-acad-1',
    channelId: 'ss-academics',
    senderId: 'std-seed-1',
    senderName: 'Chiamaka N.',
    senderRole: 'student',
    senderClassLevel: 'SS 2',
    senderRank: 'Senior Prefect',
    senderSchool: 'Federal Government Girls College, Owerri',
    text: 'Can someone explain how to handle the sign change in Further Maths when finding the roots of a quadratic with a negative discriminant? Working on complex conjugates.',
    reactions: {
      thumbsUp: ['std-seed-2', 'std-seed-3'],
      lightbulb: ['std-seed-2'],
      fire: [],
      clap: []
    },
    createdAt: '15 mins ago',
    createdAtMs: SEED_BASE_MS + 6000
  },
  {
    id: 'msg-acad-2',
    channelId: 'ss-academics',
    senderId: 'std-seed-2',
    senderName: 'Tunde Adeleke',
    senderRole: 'student',
    senderClassLevel: 'SS 2',
    senderRank: 'Scholar',
    senderSchool: 'King’s College, Lagos',
    text: 'When b² - 4ac < 0, remember √(-k) = i√k. So for x² + 4x + 13 = 0, discriminant is 16 - 52 = -36. That gives ±6i! The lesson notes in the Formulas section have the step-by-step breakdown.',
    reactions: {
      thumbsUp: ['std-seed-1', 'std-seed-4'],
      lightbulb: ['std-seed-1', 'std-seed-3'],
      fire: ['std-seed-1'],
      clap: ['std-seed-4']
    },
    replyToId: 'msg-acad-1',
    replyToText: 'Can someone explain how to handle the sign change in Further Maths...',
    createdAt: '10 mins ago',
    createdAtMs: SEED_BASE_MS + 7000
  },
  {
    id: 'msg-acad-3',
    channelId: 'ss-academics',
    senderId: 'std-seed-3',
    senderName: 'Fatima Bello',
    senderRole: 'student',
    senderClassLevel: 'SS 1',
    senderRank: 'Prefect',
    senderSchool: 'Barewa College, Zaria',
    text: 'The 2nd Term Physics note on simple machines just saved my life for our upcoming continuous assessment test! The pulley block and tackle diagram is so clear.',
    reactions: {
      thumbsUp: ['std-seed-1'],
      lightbulb: [],
      fire: ['std-seed-1', 'std-seed-2'],
      clap: ['std-seed-2']
    },
    createdAt: '8 mins ago',
    createdAtMs: SEED_BASE_MS + 8000
  },

  // ==========================================
  // SHARED COMPETITIONS (JSS 1 - SS 3)
  // ==========================================
  {
    id: 'msg-comp-1',
    channelId: 'student-competitions',
    senderId: 'std-seed-4',
    senderName: 'Emeka Eze',
    senderRole: 'student',
    senderClassLevel: 'SS 3',
    senderRank: 'Senior Boy',
    senderSchool: 'Dennis Memorial Grammar School, Onitsha',
    text: 'Who is ready for the Friday National Math & Science Speed Challenge? I have been drilling 40-second calculations all week. Target is 400 XP!',
    reactions: {
      thumbsUp: ['std-seed-1', 'std-seed-2'],
      lightbulb: [],
      fire: ['std-seed-1', 'std-seed-2', 'std-seed-3'],
      clap: []
    },
    createdAt: '25 mins ago',
    createdAtMs: SEED_BASE_MS + 9000
  },
  {
    id: 'msg-comp-2',
    channelId: 'student-competitions',
    senderId: 'std-seed-1',
    senderName: 'Chiamaka N.',
    senderRole: 'student',
    senderClassLevel: 'SS 2',
    senderRank: 'Senior Prefect',
    senderSchool: 'Federal Government Girls College, Owerri',
    text: 'Bring it on Emeka! Both JSS Junior and SS Senior champions are pushing for the top of the national leaderboard this week. Don’t forget the accuracy bonus!',
    reactions: {
      thumbsUp: ['std-seed-4'],
      lightbulb: [],
      fire: ['std-seed-4'],
      clap: ['std-seed-3']
    },
    replyToId: 'msg-comp-1',
    replyToText: 'Who is ready for the Friday National Math & Science Speed Challenge?...',
    createdAt: '20 mins ago',
    createdAtMs: SEED_BASE_MS + 10000
  },

  // ==========================================
  // SS 1 - SS 3 GENERAL HANGOUT
  // ==========================================
  {
    id: 'msg-gen-1',
    channelId: 'ss-general',
    senderId: 'std-seed-5',
    senderName: 'Zainab Danjuma',
    senderRole: 'student',
    senderClassLevel: 'SS 1',
    senderRank: 'Scholar',
    senderSchool: 'Queen’s College, Yaba',
    text: 'How do you guys organize your study timetable between school homework and WAEC revision? I do 1 hour right after school, then 2 hours after dinner.',
    reactions: {
      thumbsUp: ['std-seed-1', 'std-seed-2'],
      lightbulb: ['std-seed-1'],
      fire: [],
      clap: []
    },
    createdAt: '1 hour ago',
    createdAtMs: SEED_BASE_MS + 11000
  },

  // ==========================================
  // PARENT FORUMS
  // ==========================================
  {
    id: 'msg-par-1',
    channelId: 'parent-progress',
    senderId: 'par-seed-1',
    senderName: 'Mrs. Folake Adebayo',
    senderRole: 'parent',
    text: 'Good day fellow parents. My son in SS 2 was previously struggling with Chemistry stoichiometry, but doing 10 practice questions every day on the app has boosted his confidence tremendously.',
    reactions: {
      thumbsUp: ['par-seed-2', 'par-seed-3'],
      lightbulb: ['par-seed-2'],
      fire: [],
      clap: ['par-seed-2', 'par-seed-3']
    },
    createdAt: '25 mins ago',
    createdAtMs: SEED_BASE_MS + 12000
  },
  {
    id: 'msg-par-2',
    channelId: 'parent-progress',
    senderId: 'par-seed-2',
    senderName: 'Engr. Chukwudi Okafor',
    senderRole: 'parent',
    text: 'That is encouraging Mrs. Adebayo. We set a family rule that screen time must start with 30 minutes of CBT practice before any games. It creates discipline without making it feel like a chore.',
    reactions: {
      thumbsUp: ['par-seed-1'],
      lightbulb: ['par-seed-1', 'par-seed-3'],
      fire: [],
      clap: ['par-seed-1']
    },
    replyToId: 'msg-par-1',
    replyToText: 'Good day fellow parents. My son in SS 2 was previously struggling...',
    createdAt: '15 mins ago',
    createdAtMs: SEED_BASE_MS + 13000
  },
  {
    id: 'msg-par-3',
    channelId: 'parent-exams-admissions',
    senderId: 'par-seed-3',
    senderName: 'Dr. (Mrs.) Halima Usman',
    senderRole: 'parent',
    text: 'Reminder to parents with children in SS 3: please double-check your child’s WAEC subject combinations early, especially English and Math requirements for intended university courses.',
    reactions: {
      thumbsUp: ['par-seed-1', 'par-seed-2'],
      lightbulb: ['par-seed-1', 'par-seed-2'],
      fire: [],
      clap: ['par-seed-1']
    },
    createdAt: '40 mins ago',
    createdAtMs: SEED_BASE_MS + 14000
  },
  {
    id: 'msg-par-4',
    channelId: 'parent-general',
    senderId: 'par-seed-1',
    senderName: 'Mrs. Folake Adebayo',
    senderRole: 'parent',
    text: 'How are other parents coordinating afternoon home lessons? Using neighborhood study pods cut our transport stress in half this term.',
    reactions: {
      thumbsUp: ['par-seed-2'],
      lightbulb: ['par-seed-3'],
      fire: [],
      clap: []
    },
    createdAt: '2 hours ago',
    createdAtMs: SEED_BASE_MS + 15000
  },

  // ==========================================
  // UNIVERSITY ASPIRANT ROOM MESSAGES (ISOLATED FROM SECONDARY STUDENTS)
  // ==========================================
  {
    id: 'msg-asp-jamb-1',
    channelId: 'aspirant-jamb-utme',
    senderId: 'asp-seed-1',
    senderName: 'Ibrahim Musa',
    senderRole: 'student',
    senderClassLevel: 'University Aspirant',
    senderRank: 'Scholar',
    senderSchool: 'Target: UNILAG · Medicine & Surgery',
    text: 'Tip for anyone gunning for 310+ in JAMB UTME: practice using keyboard shortcuts (A, B, C, D, N, P, R) on the Authentic CBT Mock Simulator. It saved me nearly 18 minutes on Use of English and Physics!',
    reactions: {
      thumbsUp: ['asp-seed-2', 'asp-seed-3'],
      lightbulb: ['asp-seed-2'],
      fire: ['asp-seed-3'],
      clap: []
    },
    createdAt: '18 mins ago',
    createdAtMs: SEED_BASE_MS + 16000
  },
  {
    id: 'msg-asp-jamb-2',
    channelId: 'aspirant-jamb-utme',
    senderId: 'asp-seed-2',
    senderName: 'Chidinma Okafor',
    senderRole: 'student',
    senderClassLevel: 'University Aspirant',
    senderRank: 'Senior Prefect',
    senderSchool: 'Target: UI · Pharmacy',
    text: 'Just finished JAMB Complete Mock #1 with 304/400! Zero repeated questions made it feel like the real exam hall. Reviewing my Organic Chemistry misses before the weekend National Mock.',
    reactions: {
      thumbsUp: ['asp-seed-1'],
      lightbulb: [],
      fire: ['asp-seed-1', 'asp-seed-3'],
      clap: ['asp-seed-1']
    },
    createdAt: '12 mins ago',
    createdAtMs: SEED_BASE_MS + 17000
  },
  {
    id: 'msg-asp-waec-1',
    channelId: 'aspirant-waec-neco',
    senderId: 'asp-seed-3',
    senderName: 'Oluwaseun Balogun',
    senderRole: 'student',
    senderClassLevel: 'University Aspirant',
    senderRank: 'Prefect',
    senderSchool: 'Target: OAU · Computer Science',
    text: 'For WAEC and NECO candidates combining with UTME, remember to balance your objective speed with theory diagrams—especially in Biology osmosis and Physics ray optics.',
    reactions: {
      thumbsUp: ['asp-seed-1'],
      lightbulb: ['asp-seed-1', 'asp-seed-2'],
      fire: [],
      clap: []
    },
    createdAt: '28 mins ago',
    createdAtMs: SEED_BASE_MS + 18000
  },
  {
    id: 'msg-asp-adm-1',
    channelId: 'aspirant-admissions',
    senderId: 'asp-seed-2',
    senderName: 'Chidinma Okafor',
    senderRole: 'student',
    senderClassLevel: 'University Aspirant',
    senderRank: 'Senior Prefect',
    senderSchool: 'Target: UI · Pharmacy',
    text: 'Please double-check that your O-Level results are uploaded cleanly to JAMB CAPS before Post-UTME screening begins. Use the University Admission Guide here to verify your 4-subject combination too.',
    reactions: {
      thumbsUp: ['asp-seed-1', 'asp-seed-3'],
      lightbulb: ['asp-seed-3'],
      fire: [],
      clap: ['asp-seed-1']
    },
    createdAt: '45 mins ago',
    createdAtMs: SEED_BASE_MS + 19000
  },
  {
    id: 'msg-asp-lounge-1',
    channelId: 'aspirant-lounge',
    senderId: 'asp-seed-4',
    senderName: 'Amina Abdullahi',
    senderRole: 'student',
    senderClassLevel: 'University Aspirant',
    senderRank: 'Scholar',
    senderSchool: 'Target: ABU Zaria · Law',
    text: 'Accountability check-in! Who else is registering for this weekend’s ₦500 National Mock Tournament? Let’s push each other to hit our target scores before exam day!',
    reactions: {
      thumbsUp: ['asp-seed-1', 'asp-seed-2'],
      lightbulb: [],
      fire: ['asp-seed-1', 'asp-seed-2', 'asp-seed-3'],
      clap: ['asp-seed-3']
    },
    createdAt: '1 hour ago',
    createdAtMs: SEED_BASE_MS + 20000
  }
];

export const INITIAL_FORUM_REPORTS: ForumReport[] = [
  {
    id: 'rep-seed-1',
    messageId: 'msg-flagged-demo',
    channelId: 'ss-general',
    reportedUserId: 'usr-spammer-9',
    reportedUserName: 'Lucky Bettor 99',
    reporterUserId: 'std-seed-1',
    messageText: 'Bet 9ja sure odds fixed match contact WhatsApp 08023456789 for VIP slips',
    reason: 'contact_sharing',
    status: 'pending',
    createdAt: '2 hours ago'
  }
];

export function getStoredForumMessages(): ForumMessage[] {
  const saved = safeGetItem('sc_forum_messages');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return mergeForumMessages(INITIAL_FORUM_MESSAGES, parsed as ForumMessage[]);
      }
    } catch {}
  }
  return INITIAL_FORUM_MESSAGES;
}

export function saveStoredForumMessages(messages: ForumMessage[]): void {
  safeSetItem('sc_forum_messages', JSON.stringify(messages));
}

export function getStoredForumReports(): ForumReport[] {
  const saved = safeGetItem('sc_forum_reports');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return (parsed as ForumReport[]).map((r) => ({
          ...r,
          channelId: normalizeForumChannelId(r.channelId),
        }));
      }
    } catch {}
  }
  return INITIAL_FORUM_REPORTS;
}

export function saveStoredForumReports(reports: ForumReport[]): void {
  safeSetItem('sc_forum_reports', JSON.stringify(reports));
}
