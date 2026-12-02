import { PracticeQA } from '../data/practiceQuestionsData';
import {
  PAYROLL_2026_W2_UPDATES,
  PAYROLL_TOPICS,
} from '../data/payroll2026Data';
import {
  CHEFS_MISTAKES,
  SCHEDULE_1_LINES,
} from '../data/schedule1Part1Data';
import { SESSION_04_TOPICS } from '../data/session04Data';
import { SESSION_05_SECTIONS } from '../data/session05Data';
import {
  GeneratorFn,
  SessionScope,
  getAllGeneratorPools,
} from './scenarioGenerator';

type ConcreteSession = Exclude<SessionScope, 'All'>;

export interface KnowledgeCard {
  id: string;
  session: ConcreteSession;
  refLabel: string; // e.g., "Before Line 1", "Line 1a", "Section 8", "Topic 7"
  titleEn: string;
  titleBn: string;
  ruleEn: string;
  ruleBn: string;
  extraFactsEn: string[];
  extraFactsBn: string[];
  exampleEn?: string;
  exampleBn?: string;
  reviewEn?: string;
  reviewBn?: string;
  softwareTipEn?: string;
  softwareTipBn?: string;
  searchBlob: string;
}

export interface CustomKeywordReport {
  query: string;
  matchedSessions: ConcreteSession[];
  cardCount: number;
  parameterizedSingleCount: number;
  parameterizedMultiCount: number;
  totalPatternCount: number;
}

export const QUICK_MICRO_TOPICS: { label: string; query: string }[] = [
  { label: 'Before Line 1 (1099-K)', query: 'Before Line 1' },
  { label: 'FUTA (Form 940)', query: 'FUTA' },
  { label: 'W-2 (All 4 Sheets)', query: 'W-2' },
  { label: '1099-G', query: '1099-G' },
  { label: '1099-C (Debt)', query: '1099-C' },
  { label: 'Gambling (W-2G)', query: 'Gambling' },
  { label: 'Crypto (1099-DA)', query: 'Crypto' },
  { label: 'Alimony', query: 'Alimony' },
  { label: 'Overtime / Code TT', query: 'Overtime' },
  { label: 'EFTPS', query: 'EFTPS' },
  { label: 'HSA / MSA', query: 'HSA' },
  { label: 'ITIN / PTIN', query: 'ITIN' },
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildKnowledgeCards(): KnowledgeCard[] {
  const cards: KnowledgeCard[] = [];

  // 1. Session 05 Sub-lines & Sections
  for (const sec of SESSION_05_SECTIONS) {
    for (const sub of sec.subLines) {
      const factsEn = [
        sub.explanationEn,
        `${sec.lineNumber} sub-line ${sub.line}: ${sub.whatToReport} (flows to: ${sub.flowsInto}).`,
        ...(sec.additionalInfoPoints?.slice(0, 2).map((p) => p.en) ?? []),
      ];
      const factsBn = [
        sub.explanationBn,
        `${sec.lineNumber} সাব-লাইন ${sub.line} (${sub.flowsInto}): ${sub.whatToReport}`,
        ...(sec.additionalInfoPoints?.slice(0, 2).map((p) => p.bn) ?? []),
      ];
      cards.push({
        id: `s05-${sec.id}-${sub.id}`,
        session: 'Session 05',
        refLabel: `Form 1040 Line ${sub.line} (${sub.flowsInto})`,
        titleEn: `${sub.line} — ${sub.whatToReport}`,
        titleBn: `লাইন ${sub.line} — ${sub.whatToReport}`,
        ruleEn: sub.explanationEn,
        ruleBn: sub.explanationBn,
        extraFactsEn: factsEn,
        extraFactsBn: factsBn,
        exampleEn: sub.exampleEn,
        exampleBn: sub.exampleBn,
        reviewEn: sec.chefsInsight?.en,
        reviewBn: sec.chefsInsight?.bn,
        softwareTipEn: `In ProSeries Form 1040 ${sec.lineNumber}, verify sub-line ${sub.line} (${sub.flowsInto}) so amounts aren't double-counted or dropped from Line 9.`,
        softwareTipBn: `ProSeries Form 1040 ${sec.lineNumber}-এ সাব-লাইন ${sub.line} (${sub.flowsInto}) ঠিকমতো চেক করুন।`,
        searchBlob: [
          sec.lineNumber,
          sec.titleEn,
          sec.introEn ?? '',
          sub.line,
          sub.whatToReport,
          sub.explanationEn,
          sub.exampleEn,
          sec.chefsInsight?.en ?? '',
          sub.flowsInto,
        ]
          .join(' | ')
          .toLowerCase(),
      });
    }
  }

  // 2. Session 04 Topics
  for (const topic of SESSION_04_TOPICS) {
    const allBulletsEn = topic.blocks.flatMap((b) => b.bulletsEn);
    const allBulletsBn = topic.blocks.flatMap((b) => b.bulletsBn);
    const firstBlock = topic.blocks[0];
    cards.push({
      id: `s04-${topic.id}`,
      session: 'Session 04',
      refLabel: `${topic.topicNumber} · ${topic.legalRefs[0] ?? 'Form 1040 Rules'}`,
      titleEn: topic.titleEn,
      titleBn: topic.titleBn,
      ruleEn: firstBlock?.bulletsEn[0] ?? topic.summaryEn,
      ruleBn: firstBlock?.bulletsBn[0] ?? topic.summaryBn,
      extraFactsEn: allBulletsEn,
      extraFactsBn: allBulletsBn,
      exampleEn: topic.exampleEn,
      exampleBn: topic.exampleBn,
      reviewEn: topic.legalRefs.join(' · '),
      reviewBn: `${topic.titleBn} (${topic.legalRefs.join(', ')})`,
      softwareTipEn: `Verify ${topic.titleEn} in ProSeries client info & filing status worksheet (${topic.legalRefs[0] ?? 'IRS Form 1040'}).`,
      softwareTipBn: `ProSeries ক্লায়েন্ট ইনফো ও ফাইলিং স্ট্যাটাসে "${topic.titleBn}" যাচাই করুন।`,
      searchBlob: [
        topic.topicNumber,
        topic.titleEn,
        topic.summaryEn,
        ...allBulletsEn,
        topic.exampleEn ?? '',
        ...topic.legalRefs,
        topic.table ? topic.table.rows.flat().join(' ') : '',
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 3. Schedule 1 Part I Lines & Mistakes
  for (const item of SCHEDULE_1_LINES) {
    const factsEn = [...item.whatThisMeansEn, ...(item.updates2026En ?? [])];
    const factsBn = [item.whatThisMeansBn, ...(item.updates2026Bn ? [item.updates2026Bn] : [])];
    cards.push({
      id: `sch1-${item.id}`,
      session: 'Schedule 1',
      refLabel: `Schedule 1 ${item.lineNumber}`,
      titleEn: `${item.lineNumber} — ${item.titleEn}`,
      titleBn: `${item.lineNumber} — ${item.titleBn}`,
      ruleEn: item.whatThisMeansEn[0] ?? item.shortHookEn,
      ruleBn: item.whatThisMeansBn,
      extraFactsEn: factsEn,
      extraFactsBn: factsBn,
      exampleEn: item.exampleEn,
      exampleBn: item.exampleBn,
      reviewEn: item.preparerReviewEn.join(' '),
      reviewBn: item.preparerReviewBn,
      softwareTipEn: item.proSeriesTipEn,
      softwareTipBn: item.proSeriesTipBn,
      searchBlob: [
        item.lineNumber,
        item.titleEn,
        item.shortHookEn,
        ...factsEn,
        ...(item.commonSources ?? []),
        item.exampleEn ?? '',
        ...item.preparerReviewEn,
        item.proSeriesTipEn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const m of CHEFS_MISTAKES) {
    cards.push({
      id: `sch1-mistake-${m.number}`,
      session: 'Schedule 1',
      refLabel: `Schedule 1 ${m.number} (Avoid Trap)`,
      titleEn: `${m.number}: ${m.titleEn}`,
      titleBn: `${m.number}: ${m.titleBn}`,
      ruleEn: m.ruleEn,
      ruleBn: m.ruleBn,
      extraFactsEn: [m.ruleEn, m.proSeriesFixEn],
      extraFactsBn: [m.ruleBn, m.proSeriesFixBn],
      exampleEn: m.exampleEn,
      reviewEn: m.ruleEn,
      reviewBn: m.ruleBn,
      softwareTipEn: m.proSeriesFixEn,
      softwareTipBn: m.proSeriesFixBn,
      searchBlob: [m.number, m.titleEn, m.ruleEn, m.exampleEn ?? '', m.proSeriesFixEn]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 4. Payroll 2026 Sections & W-2 Updates
  for (const p of PAYROLL_TOPICS) {
    cards.push({
      id: `pay-${p.id}`,
      session: 'Payroll',
      refLabel: `Payroll 2026 · ${p.sectionNumber}`,
      titleEn: `${p.sectionNumber} — ${p.titleEn}`,
      titleBn: `${p.sectionNumber} — ${p.titleBn}`,
      ruleEn: p.keyPointsEn[0] ?? p.summaryEn,
      ruleBn: p.keyPointsBn[0] ?? p.summaryBn,
      extraFactsEn: [p.summaryEn, ...p.keyPointsEn],
      extraFactsBn: [p.summaryBn, ...p.keyPointsBn],
      exampleEn: p.exampleEn?.join(' '),
      exampleBn: p.exampleBn?.join(' '),
      reviewEn: p.keyPointsEn[p.keyPointsEn.length - 1] ?? p.summaryEn,
      reviewBn: p.keyPointsBn[p.keyPointsBn.length - 1] ?? p.summaryBn,
      softwareTipEn: p.softwareTipEn,
      softwareTipBn: p.softwareTipBn,
      searchBlob: [
        p.sectionNumber,
        p.titleEn,
        p.shortHookEn,
        p.summaryEn,
        ...p.keyPointsEn,
        ...(p.exampleEn ?? []),
        p.softwareTipEn,
        p.table ? p.table.rows.flat().join(' ') : '',
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const w of PAYROLL_2026_W2_UPDATES) {
    cards.push({
      id: `pay-w2-${w.code}`,
      session: 'Payroll',
      refLabel: `2026 W-2 · ${w.code}`,
      titleEn: `2026 Form W-2 ${w.code} — ${w.titleEn}`,
      titleBn: `২০২৬ Form W-2 ${w.code} — ${w.titleEn}`,
      ruleEn: w.ruleEn,
      ruleBn: w.ruleBn,
      extraFactsEn: [w.ruleEn],
      extraFactsBn: [w.ruleBn],
      softwareTipEn: `Track ${w.code} (${w.titleEn}) separately in 2026 payroll setup for year-end W-2 reporting.`,
      softwareTipBn: `২০২৬ পেরোল সেটআপে ${w.code} আলাদাভাবে ট্র্যাক করুন।`,
      searchBlob: `w-2 w2 2026 ${w.code} ${w.titleEn} ${w.ruleEn}`.toLowerCase(),
    });
  }

  return cards;
}

const KNOWLEDGE_CARDS = buildKnowledgeCards();

interface ProbedGenerator {
  session: ConcreteSession;
  isMulti: boolean;
  gen: GeneratorFn;
  searchBlob: string;
}

let cachedProbedGenerators: ProbedGenerator[] | null = null;

function getProbedGenerators(): ProbedGenerator[] {
  if (cachedProbedGenerators) return cachedProbedGenerators;
  const { singles, multis } = getAllGeneratorPools();
  const probed: ProbedGenerator[] = [];

  const probe = (
    list: { session: SessionScope; gen: GeneratorFn }[],
    isMulti: boolean
  ) => {
    for (const item of list) {
      // Sample 4 times so multi-branch generators expose their sub-branches in searchBlob
      const samples: PracticeQA[] = [];
      for (let i = 0; i < 4; i++) {
        samples.push(item.gen(`probe-${i}`));
      }
      const resolvedSession: ConcreteSession =
        item.session === 'All'
          ? (samples[0].session as ConcreteSession)
          : item.session;

      const blob = samples
        .map((s) =>
          [
            s.session,
            s.topicTag,
            s.questionEn,
            s.answerEn,
            s.proSeriesTipEn,
            ...s.options.map((o) => o.textEn),
          ].join(' ')
        )
        .join(' | ')
        .toLowerCase();

      probed.push({
        session: resolvedSession,
        isMulti,
        gen: item.gen,
        searchBlob: blob,
      });
    }
  };

  probe(singles, false);
  probe(multis, true);
  cachedProbedGenerators = probed;
  return probed;
}

function matchesQuery(blob: string, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return false;

  // Special smart expansion for cross-sheet queries
  if (q === 'w-2' || q === 'w2' || q === 'form w-2' || q === 'w2 / w-2') {
    return /\bw-?2\b|\bw-?3\b|4852|8919|code tt|code tp|code ta|box 14b|stock option/.test(blob);
  }
  if (q === 'before line 1' || q === 'before line1') {
    return /before line 1|1099-k|form 1099-k/.test(blob);
  }
  if (q === 'futa') {
    return /\bfuta\b|form 940|federal unemployment tax act/.test(blob);
  }
  if (q === 'suta') {
    return /\bsuta\b|state unemployment tax act|\btexas\b/.test(blob);
  }

  // Handle "Line X" queries accurately so "Line 1" doesn't match "Line 10" or "Line 11"
  const lineMatch = q.match(/^(?:sch(?:edule)?\s*1\s*)?line\s*([0-9]+[a-z]?)$/i);
  if (lineMatch) {
    const lineCode = escapeRegex(lineMatch[1].toLowerCase());
    const re = new RegExp(`\\bline\\s*${lineCode}\\b|\\b${lineCode}\\b`, 'i');
    return re.test(blob);
  }

  // Exact phrase match first
  if (blob.includes(q)) return true;

  // Multi-word AND match (all meaningful words >= 2 chars appear)
  const words = q
    .split(/[\s,/]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2);
  if (words.length > 1) {
    return words.every((w) => blob.includes(w));
  }
  return false;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistinctDistractors(
  matchedIds: Set<string>,
  allCards: KnowledgeCard[],
  extractor: (c: KnowledgeCard) => { en?: string; bn?: string },
  excludeTexts: string[],
  count: number
): { en: string; bn: string }[] {
  const out: { en: string; bn: string }[] = [];
  const used = new Set(excludeTexts.map((t) => t.toLowerCase()));
  const pool = shuffle(allCards.filter((c) => !matchedIds.has(c.id)));
  for (const c of pool) {
    const picked = extractor(c);
    const en = picked.en;
    if (!en || en.length < 6 || en.length > 220) continue;
    if (used.has(en.toLowerCase())) continue;
    used.add(en.toLowerCase());
    out.push({ en, bn: picked.bn || en });
    if (out.length >= count) break;
  }
  return out;
}

function synthesizeCardGenerators(matchedCards: KnowledgeCard[]): {
  singles: GeneratorFn[];
  multis: GeneratorFn[];
} {
  const singles: GeneratorFn[] = [];
  const multis: GeneratorFn[] = [];
  const labels = ['A', 'B', 'C', 'D'];
  const matchedIds = new Set(matchedCards.map((c) => c.id));

  for (const card of matchedCards) {
    // Pattern A: Line / Form / Section Placement
    singles.push((uid) => {
      const wrongs = pickDistinctDistractors(
        matchedIds,
        KNOWLEDGE_CARDS,
        (c) => ({ en: c.refLabel, bn: c.refLabel }),
        [card.refLabel],
        3
      );
      const opts = shuffle([
        { textEn: card.refLabel, textBn: card.refLabel, correct: true },
        ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
      ]);
      return {
        id: uid,
        session: card.session,
        topicTag: `${card.refLabel} · Routing`,
        questionEn: `Where in the Tax Year 2026 rules/forms does "${card.titleEn}" belong?`,
        questionBn: `২০২৬ ট্যাক্স/পেরোল নিয়ম অনুযায়ী "${card.titleBn}" কোন অংশে বা ফর্মে পড়ে?`,
        options: opts.map((o, idx) => ({
          label: labels[idx],
          textEn: o.textEn,
          textBn: o.textBn,
        })),
        correctIndex: opts.findIndex((o) => o.correct),
        isMultiSelect: false,
        answerEn: `Answer: ${card.refLabel}. ${card.ruleEn}`,
        answerBn: `উত্তর: ${card.refLabel}। ${card.ruleBn}`,
        proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
        proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
      };
    });

    // Pattern B: Core Rule / Key Principle (test multiple facts if card has them)
    const ruleVariants = card.extraFactsEn.slice(0, 3);
    ruleVariants.forEach((factEn, vIdx) => {
      const factBn = card.extraFactsBn[vIdx] ?? card.ruleBn;
      if (!factEn || factEn.length < 15) return;
      singles.push((uid) => {
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({ en: c.ruleEn, bn: c.ruleBn }),
          [factEn],
          3
        );
        const opts = shuffle([
          { textEn: factEn, textBn: factBn, correct: true },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Core Rule ${vIdx + 1}`,
          questionEn: `Which 2026 rule is ACCURATE regarding "${card.titleEn}"?`,
          questionBn: `"${card.titleBn}" সম্পর্কে ২০২৬ সালের কোন নিয়মটি সঠিক?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${factEn}`,
          answerBn: `উত্তর: ${factBn}`,
          proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
          proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
        };
      });
    });

    // Pattern C: Example / Practical Case
    if (card.exampleEn && card.exampleEn.length > 20) {
      singles.push((uid) => {
        const correctTextEn = `${card.refLabel}: ${card.ruleEn}`;
        const correctTextBn = `${card.refLabel}: ${card.ruleBn}`;
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({
            en: `${c.refLabel}: ${c.ruleEn}`,
            bn: `${c.refLabel}: ${c.ruleBn}`,
          }),
          [correctTextEn],
          3
        );
        const opts = shuffle([
          {
            textEn: correctTextEn,
            textBn: correctTextBn,
            correct: true,
          },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Case Application`,
          questionEn: `Consider this case: "${card.exampleEn}" Which rule & placement applies?`,
          questionBn: `এই উদাহরণটি দেখুন: "${card.exampleBn ?? card.exampleEn}" — এখানে কোন নিয়ম ও লাইন প্রযোজ্য?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${card.refLabel}. ${card.exampleEn}`,
          answerBn: `উত্তর: ${card.refLabel}। ${card.exampleBn ?? card.ruleBn}`,
          proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
          proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
        };
      });
    }

    // Pattern D: Preparer Review / ProSeries Trap
    const tipOrReviewEn = card.softwareTipEn || card.reviewEn;
    const tipOrReviewBn = card.softwareTipBn || card.reviewBn || card.ruleBn;
    if (tipOrReviewEn && tipOrReviewEn.length > 15) {
      singles.push((uid) => {
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({
            en: c.softwareTipEn || c.reviewEn,
            bn: c.softwareTipBn || c.reviewBn || c.ruleBn,
          }),
          [tipOrReviewEn],
          3
        );
        const opts = shuffle([
          { textEn: tipOrReviewEn, textBn: tipOrReviewBn, correct: true },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Preparer & Software`,
          questionEn: `When preparing or reviewing "${card.titleEn}" in tax/payroll software, what should you do?`,
          questionBn: `সফটওয়্যারে "${card.titleBn}" এন্ট্রি বা রিভিউ করার সময় প্রিপেয়ারারের কী করা উচিত?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${tipOrReviewEn}`,
          answerBn: `উত্তর: ${tipOrReviewBn}`,
          proSeriesTipEn: tipOrReviewEn,
          proSeriesTipBn: tipOrReviewBn,
        };
      });
    }
  }

  // Pattern F: Dynamic Multi-Select Questions synthesized from matched cards
  const allTrueFacts: { session: ConcreteSession; en: string; bn: string }[] = [];
  for (const c of matchedCards) {
    c.extraFactsEn.forEach((en, idx) => {
      if (en && en.length >= 16 && en.length <= 220) {
        allTrueFacts.push({
          session: c.session,
          en,
          bn: c.extraFactsBn[idx] ?? c.ruleBn,
        });
      }
    });
  }

  if (allTrueFacts.length >= 2) {
    const matchedIds = new Set(matchedCards.map((c) => c.id));
    const unrelatedCards = KNOWLEDGE_CARDS.filter((c) => !matchedIds.has(c.id));

    for (let mVariant = 0; mVariant < 3; mVariant++) {
      multis.push((uid) => {
        const numCorrect = Math.min(allTrueFacts.length, Math.random() > 0.5 ? 3 : 2);
        const pickedTrue = shuffle(allTrueFacts).slice(0, numCorrect);
        const pickedWrong: { en: string; bn: string }[] = [];
        const used = new Set(pickedTrue.map((t) => t.en.toLowerCase()));
        for (const uc of shuffle(unrelatedCards)) {
          if (used.has(uc.ruleEn.toLowerCase())) continue;
          if (uc.ruleEn.length < 16 || uc.ruleEn.length > 220) continue;
          used.add(uc.ruleEn.toLowerCase());
          pickedWrong.push({ en: uc.ruleEn, bn: uc.ruleBn });
          if (pickedWrong.length >= 4 - numCorrect) break;
        }
        const combined = shuffle([
          ...pickedTrue.map((t) => ({ textEn: t.en, textBn: t.bn, correct: true })),
          ...pickedWrong.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        const correctIndices: number[] = [];
        combined.forEach((c, idx) => {
          if (c.correct) correctIndices.push(idx);
        });
        return {
          id: uid,
          session: pickedTrue[0]?.session ?? matchedCards[0].session,
          topicTag: `Multi-Select · Cross-Check ${mVariant + 1}`,
          questionEn: `Reviewing the matched Tax Year 2026 rules for your topic filter, which statements apply CORRECTLY? Select all that apply.`,
          questionBn: `আপনার সিলেক্ট করা টপিকের ২০২৬ সালের নিচের কোন নিয়মগুলো সঠিকভাবে প্রযোজ্য? সঠিক সবগুলো সিলেক্ট করুন।`,
          options: combined.map((c, idx) => ({
            label: labels[idx],
            textEn: c.textEn,
            textBn: c.textBn,
          })),
          correctIndex: correctIndices[0] ?? 0,
          correctIndices,
          isMultiSelect: true,
          answerEn: `Answer: ${pickedTrue.map((t) => t.en).join(' | ')}`,
          answerBn: `উত্তর: ${pickedTrue.map((t) => t.bn).join(' | ')}`,
          proSeriesTipEn: matchedCards[0].softwareTipEn ?? matchedCards[0].ruleEn,
          proSeriesTipBn: matchedCards[0].softwareTipBn ?? matchedCards[0].ruleBn,
        };
      });
    }
  }

  return { singles, multis };
}

export function inspectCustomKeyword(query: string): CustomKeywordReport {
  const q = query.trim();
  if (!q) {
    return {
      query: '',
      matchedSessions: [],
      cardCount: 0,
      parameterizedSingleCount: 0,
      parameterizedMultiCount: 0,
      totalPatternCount: 0,
    };
  }
  const matchedCards = KNOWLEDGE_CARDS.filter((c) => matchesQuery(c.searchBlob, q));
  const probed = getProbedGenerators().filter((g) => matchesQuery(g.searchBlob, q));
  const paramSingles = probed.filter((g) => !g.isMulti);
  const paramMultis = probed.filter((g) => g.isMulti);
  const synth = synthesizeCardGenerators(matchedCards);

  const sessionSet = new Set<ConcreteSession>([
    ...matchedCards.map((c) => c.session),
    ...probed.map((p) => p.session),
  ]);

  return {
    query: q,
    matchedSessions: Array.from(sessionSet),
    cardCount: matchedCards.length,
    parameterizedSingleCount: paramSingles.length,
    parameterizedMultiCount: paramMultis.length,
    totalPatternCount:
      paramSingles.length + paramMultis.length + synth.singles.length + synth.multis.length,
  };
}

export function generateCustomKeywordTest(
  query: string,
  count: 15 | 20,
  seenSignatures: Set<string>
): { questions: PracticeQA[]; report: CustomKeywordReport } {
  const q = query.trim();
  const matchedCards = KNOWLEDGE_CARDS.filter((c) => matchesQuery(c.searchBlob, q));
  const probed = getProbedGenerators().filter((g) => matchesQuery(g.searchBlob, q));
  const paramSingles = probed.filter((g) => !g.isMulti).map((g) => g.gen);
  const paramMultis = probed.filter((g) => g.isMulti).map((g) => g.gen);
  const synth = synthesizeCardGenerators(matchedCards);

  const report = inspectCustomKeyword(q);

  const allSinglePool = [...paramSingles, ...synth.singles];
  const allMultiPool = [...paramMultis, ...synth.multis];

  if (allSinglePool.length === 0 && allMultiPool.length === 0) {
    return { questions: [], report };
  }

  const results: PracticeQA[] = [];
  const usedTags = new Map<string, number>();

  const targetMultiCount =
    allMultiPool.length === 0
      ? 0
      : count === 20
      ? Math.random() < 0.35
        ? 5
        : 4
      : Math.random() < 0.35
      ? 4
      : 3;

  // Phase 1: Multi-select questions (prefer parameterized multis first, then synthesized multis)
  const orderedMultis = [...shuffle(paramMultis), ...shuffle(synth.multis)];
  let multiAdded = 0;
  let multiAttempts = 0;
  while (multiAdded < targetMultiCount && multiAttempts < 140 && orderedMultis.length > 0) {
    const gen = orderedMultis[multiAttempts % orderedMultis.length];
    multiAttempts++;
    const candidate = gen(
      `kw-m-${Date.now()}-${multiAttempts}-${Math.random().toString(36).slice(2, 7)}`
    );
    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && multiAttempts < 95) {
      continue;
    }
    seenSignatures.add(sig);
    usedTags.set(candidate.topicTag, (usedTags.get(candidate.topicTag) || 0) + 1);
    results.push(candidate);
    multiAdded++;
  }

  // Phase 2: Single-choice questions (prioritize randomized parameterized generators first, then synthesized patterns)
  const combinedSingles = [...shuffle(paramSingles), ...shuffle(synth.singles)];
  const remainingTarget = count - results.length;
  let singleAttempts = 0;
  let cursor = 0;
  while (results.length < count && singleAttempts < 500 && combinedSingles.length > 0) {
    const gen = combinedSingles[cursor % combinedSingles.length];
    cursor++;
    singleAttempts++;
    const candidate = gen(
      `kw-s-${Date.now()}-${singleAttempts}-${Math.random().toString(36).slice(2, 7)}`
    );
    const tagCount = usedTags.get(candidate.topicTag) || 0;
    const maxPerTag =
      combinedSingles.length < remainingTarget
        ? Math.ceil(remainingTarget / combinedSingles.length) + 1
        : 1;
    if (tagCount >= maxPerTag && singleAttempts < 300) {
      continue;
    }
    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && singleAttempts < 380) {
      continue;
    }
    seenSignatures.add(sig);
    usedTags.set(candidate.topicTag, tagCount + 1);
    results.push(candidate);
  }

  // Phase 3: Shuffle final order
  return { questions: shuffle(results), report };
}
