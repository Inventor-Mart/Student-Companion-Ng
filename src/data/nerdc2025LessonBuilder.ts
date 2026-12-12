import { AcademicStream, CurriculumTopic } from '../types';
import { Nerdc2025DiagramType } from '../components/student/Nerdc2025Diagram';

export type SecondaryClassLevel = 'JSS 1' | 'JSS 2' | 'JSS 3' | 'SS 1' | 'SS 2' | 'SS 3';
export type TermName = '1st Term' | '2nd Term' | '3rd Term';

export interface CheckpointQuestionSpec {
  q: string;
  opts: [string, string, string, string];
  ans: 0 | 1 | 2 | 3;
  exp: string;
}

export interface NerdcWeekSpec {
  w: number;
  title: string;
  subs: [string, string, string] | [string, string, string, string];
  sum: string;
  sec1: string;
  tblHeaders: [string, string, string];
  tblRows: Array<[string, string, string]>;
  sec2: string;
  diagram?: Nerdc2025DiagramType;
  codeBlock?: string;
  takeaways: [string, string];
  qs: CheckpointQuestionSpec[];
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export function getNerdcStream(classLevel: SecondaryClassLevel): AcademicStream {
  return classLevel.startsWith('JSS') ? 'Junior' : 'Science';
}

export function getNerdcQuizId(subject: string, classLevel: SecondaryClassLevel): string {
  const tag = classLevel.toLowerCase().replace(/\s+/g, '');
  if (subject === 'Livestock Farming') return `livestock-${tag}-drill`;
  if (subject === 'Citizenship and Heritage Studies (CHS)') return `chs-${tag}-drill`;
  if (subject === 'Digital Technologies') return `digital-tech-${tag}-drill`;
  if (subject === 'Social and Citizenship Studies') return `social-citizenship-${tag}-drill`;
  return `nerdc-trade-${tag}-drill`;
}

function buildMarkdown(spec: NerdcWeekSpec, subject: string, classLevel: SecondaryClassLevel, term: TermName): string {
  const parts: string[] = [];

  parts.push(
    term === '2nd Term'
      ? `### 1. Core Principles: ${spec.title}\n${spec.sec1}`
      : `### 1. ${term} Syllabus Focus (${classLevel} · Week ${spec.w})\n${spec.sec1}`
  );

  if (spec.diagram) {
    parts.push(`[Diagram: ${spec.diagram}]`);
  }

  const headerLine = `| ${spec.tblHeaders.join(' | ')} |`;
  const sepLine = `|---|---|---|`;
  const rowLines = spec.tblRows.map(r => `| **${r[0]}** | ${r[1]} | ${r[2]} |`);
  parts.push(
    [
      term === '2nd Term'
        ? '### 2. Structured Reference & Comparison Table'
        : '### 2. Key Syllabus Concepts & Standards',
      headerLine,
      sepLine,
      ...rowLines
    ].join('\n')
  );

  if (spec.codeBlock) {
    parts.push(`### 3. Practical Implementation & Nigerian Application\n${spec.sec2}\n\n${spec.codeBlock}`);
  } else {
    parts.push(`### 3. Practical Application & Exam Context (${subject})\n${spec.sec2}`);
  }

  if (spec.qs.length > 0) {
    const qBlocks = spec.qs.map((item, idx) => {
      const optLines = item.opts.map((opt, oIdx) => {
        const mark = oIdx === item.ans ? ` (*Correct — ${item.exp}*)` : '';
        return `  - ${LETTERS[oIdx]}) ${opt}${mark}`;
      });
      return [`- **Question ${idx + 1}**: ${item.q}`, ...optLines].join('\n');
    });
    parts.push(['### Practice Checkpoint Questions', ...qBlocks].join('\n'));
  }

  return parts.join('\n\n');
}

export function buildTermTopics(
  idPrefix: string,
  subject: string,
  classLevel: SecondaryClassLevel,
  term: TermName,
  specs: NerdcWeekSpec[]
): CurriculumTopic[] {
  const stream = getNerdcStream(classLevel);
  const quizId = getNerdcQuizId(subject, classLevel);
  const clsTag = classLevel.toLowerCase().replace(/\s+/g, '');
  const termTag = term === '1st Term' ? 't1' : term === '2nd Term' ? 't2' : 't3';

  return specs.map(spec => ({
    id: `${idPrefix}-${clsTag}-${termTag}-w${spec.w}`,
    classLevel,
    stream,
    subject,
    term,
    weekNumber: spec.w,
    topicTitle: spec.title,
    subtopics: [...spec.subs],
    readingTimeMinutes: term === '2nd Term' ? 8 : 6,
    summary: spec.sum,
    contentMarkdown: buildMarkdown(spec, subject, classLevel, term),
    keyTakeaways: [...spec.takeaways],
    associatedQuizId: quizId
  }));
}

// Compact tuple for authentic 1st Term & 3rd Term 12-week syllabus outlines:
// [weekNumber, topicTitle, [sub1, sub2, sub3], summaryAndFocus, [termA, descA, termB, descB], takeaway, question, [oA, oB, oC, oD], ansIdx, explanation]
export type OutlineWeekTuple = [
  number,
  string,
  [string, string, string],
  string,
  [string, string, string, string],
  string,
  string,
  [string, string, string, string],
  0 | 1 | 2 | 3,
  string
];

export function buildTermOutlineTopics(
  idPrefix: string,
  subject: string,
  classLevel: SecondaryClassLevel,
  term: '1st Term' | '3rd Term',
  rows: OutlineWeekTuple[]
): CurriculumTopic[] {
  const specs: NerdcWeekSpec[] = rows.map(r => ({
    w: r[0],
    title: r[1],
    subs: r[2],
    sum: `${term} Week ${r[0]} (${classLevel} ${subject}): ${r[3]}`,
    sec1: `In **${term} · Week ${r[0]}** of **${classLevel} ${subject}**, students focus on **${r[1]}**. ${r[3]}`,
    tblHeaders: ['Core Concept', 'Syllabus Standard', 'Practical Application'],
    tblRows: [
      [r[4][0], r[4][1], `Applied in ${classLevel} ${subject} drills`],
      [r[4][2], r[4][3], `Evaluated in ${term} school & national exams`]
    ],
    sec2: `Review each subtopic—**${r[2].join('**, **')}**—and link core principles directly to Nigerian practical scenarios before taking the checkpoint quiz.`,
    takeaways: [
      r[5],
      `${term} Week ${r[0]} builds cumulative mastery across ${r[2][0]} and ${r[2][1]}.`
    ],
    qs: [
      {
        q: r[6],
        opts: r[7],
        ans: r[8],
        exp: r[9]
      }
    ]
  }));

  return buildTermTopics(idPrefix, subject, classLevel, term, specs);
}

