import {
  AUDIT_CORRECTIONS,
  CRITICAL_CASES,
  MASTER_MATRIX_ROWS,
} from '../data/taxatlas/auditAndCases';
import { TAX_NODES } from '../data/taxatlas/taxKnowledgeGraph';
import { GeneratorFn } from './topicGenerators';

const LABELS = ['A', 'B', 'C', 'D'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const CASE_GENERATORS: GeneratorFn[] = CRITICAL_CASES.map((c) => (uid) => {
  const tagged = c.options.map((opt, idx) => ({
    text: opt,
    isCorrect: idx === c.correctIndex,
  }));
  const shuffled = shuffle(tagged);
  const correctIdx = shuffled.findIndex((o) => o.isCorrect);
  const factsJoined = c.clientFactsBn.join(' ');
  const formsStr = c.formsRequired.join(', ');

  return {
    id: uid,
    session: 'TaxAtlas 1040',
    topicTag: `TaxAtlas · ${c.difficulty} · ${c.formsRequired[0] ?? 'Form 1040'}`,
    questionEn: `${c.titleEn} [${c.difficulty} · Forms: ${formsStr}] — Facts: ${factsJoined} | Question: ${c.questionBn}`,
    questionBn: `${c.titleBn} — তথ্য: ${factsJoined} — ${c.questionBn}`,
    options: shuffled.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.text,
      textBn: o.text,
    })),
    correctIndex: correctIdx,
    isMultiSelect: false,
    answerEn: `Answer: ${c.options[c.correctIndex]}. ${c.deepExplanationBn} (Forms: ${formsStr})`,
    answerBn: `উত্তর: ${c.options[c.correctIndex]}। ${c.deepExplanationBn}`,
    proSeriesTipEn: `Forms & Domains (${c.connectedDomains.join(', ')}): ${formsStr}. Verify linked node (${c.linkedNodeId}).`,
    proSeriesTipBn: `প্রয়োজনীয় ফর্ম (${formsStr}): ${c.connectedDomains.join(', ')} চেক করুন।`,
  };
});

type StatusKey = 'single' | 'mfj' | 'mfs' | 'hoh' | 'qss';

const STATUS_META: { key: StatusKey; labelEn: string; labelBn: string }[] = [
  { key: 'single', labelEn: 'Single', labelBn: 'Single' },
  { key: 'mfj', labelEn: 'Married Filing Jointly (MFJ)', labelBn: 'MFJ (Married Filing Jointly)' },
  { key: 'mfs', labelEn: 'Married Filing Separately (MFS)', labelBn: 'MFS (Married Filing Separately)' },
  { key: 'hoh', labelEn: 'Head of Household (HOH)', labelBn: 'HOH (Head of Household)' },
  { key: 'qss', labelEn: 'Qualifying Surviving Spouse (QSS)', labelBn: 'QSS (Qualifying Surviving Spouse)' },
];

const MATRIX_GENERATORS: GeneratorFn[] = MASTER_MATRIX_ROWS.map((row) => (uid) => {
  const chosenStatus = pick(STATUS_META);
  const correctValue = row[chosenStatus.key];

  const wrongValues: string[] = [];
  const usedLower = new Set([correctValue.toLowerCase()]);

  // First prefer contrasting values from other filing statuses in the SAME row
  for (const st of shuffle(STATUS_META)) {
    const val = row[st.key];
    if (!usedLower.has(val.toLowerCase())) {
      usedLower.add(val.toLowerCase());
      wrongValues.push(val);
      if (wrongValues.length >= 3) break;
    }
  }

  // Fallback to values from other matrix rows if fewer than 3 distinct values in same row
  if (wrongValues.length < 3) {
    for (const otherRow of shuffle(MASTER_MATRIX_ROWS)) {
      if (otherRow.id === row.id) continue;
      const val = otherRow[chosenStatus.key];
      if (!usedLower.has(val.toLowerCase())) {
        usedLower.add(val.toLowerCase());
        wrongValues.push(val);
        if (wrongValues.length >= 3) break;
      }
    }
  }

  const opts = shuffle([
    { text: correctValue, isCorrect: true },
    ...wrongValues.slice(0, 3).map((v) => ({ text: v, isCorrect: false })),
  ]);

  return {
    id: uid,
    session: 'TaxAtlas 1040',
    topicTag: `Decision Matrix · ${row.domain} · ${row.dimension}`,
    questionEn: `In the TaxAtlas 1040 Decision Matrix (${row.domain}), what rule or limit applies for ${chosenStatus.labelEn} under "${row.dimension}"?`,
    questionBn: `TaxAtlas 1040 ডিসিশন ম্যাট্রিক্স (${row.domain}) অনুযায়ী ${chosenStatus.labelBn}-এর জন্য "${row.dimensionBn}"-এ কোন নিয়ম/সীমা প্রযোজ্য?`,
    options: opts.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.text,
      textBn: o.text,
    })),
    correctIndex: opts.findIndex((o) => o.isCorrect),
    isMultiSelect: false,
    answerEn: `Answer for ${chosenStatus.labelEn} (${row.dimension}): ${correctValue}. ${row.preparerNoteBn}`,
    answerBn: `${chosenStatus.labelBn}-এর উত্তর (${row.dimensionBn}): ${correctValue}। ${row.preparerNoteBn}`,
    proSeriesTipEn: `Compare all 5 statuses for ${row.dimension}: Single=${row.single} | MFJ=${row.mfj} | MFS=${row.mfs} | HOH=${row.hoh} | QSS=${row.qss}.`,
    proSeriesTipBn: `সবগুলো স্ট্যাটাসে "${row.dimensionBn}": ${row.preparerNoteBn}`,
  };
});

const AUDIT_GENERATORS: GeneratorFn[] = AUDIT_CORRECTIONS.map((audit) => (uid) => {
  const distractors: string[] = [];
  const used = new Set([audit.irsCorrectionBn.toLowerCase()]);
  for (const other of shuffle(AUDIT_CORRECTIONS)) {
    if (other.id === audit.id) continue;
    if (!used.has(other.irsCorrectionBn.toLowerCase())) {
      used.add(other.irsCorrectionBn.toLowerCase());
      distractors.push(other.irsCorrectionBn);
      if (distractors.length >= 3) break;
    }
  }

  const opts = shuffle([
    { text: audit.irsCorrectionBn, isCorrect: true },
    ...distractors.map((d) => ({ text: d, isCorrect: false })),
  ]);

  return {
    id: uid,
    session: 'TaxAtlas 1040',
    topicTag: `IRS Audit Fix · ${audit.irsRef}`,
    questionEn: `TaxAtlas IRS Rule Audit [${audit.severity} · ${audit.irsRef}] — ${audit.topicBn}. Preparer pitfall: "${audit.userNoteQuote}" Which IRS correction is accurate?`,
    questionBn: `IRS অডিট সতর্কতা (${audit.irsRef}) — ${audit.topicBn}। সাধারণ ভুল: "${audit.userNoteQuote}" — সঠিক IRS নিয়ম কোনটি?`,
    options: opts.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.text,
      textBn: o.text,
    })),
    correctIndex: opts.findIndex((o) => o.isCorrect),
    isMultiSelect: false,
    answerEn: `IRS Correction (${audit.irsRef}): ${audit.irsCorrectionBn} | Why it matters: ${audit.whyItMattersBn}`,
    answerBn: `সঠিক IRS নিয়ম (${audit.irsRef}): ${audit.irsCorrectionBn} | গুরুত্ব: ${audit.whyItMattersBn}`,
    proSeriesTipEn: `${audit.whyItMattersBn} (Ref: ${audit.irsRef})`,
    proSeriesTipBn: `${audit.whyItMattersBn} (সূত্র: ${audit.irsRef})`,
  };
});

const ALL_TAX_NODES = Object.values(TAX_NODES);

function buildNodeMultiGenerator(
  categoryTitleEn: string,
  categoryTitleBn: string,
  categories: string[]
): GeneratorFn {
  return (uid) => {
    const matchingNodes = ALL_TAX_NODES.filter((n) => categories.includes(n.category));
    const otherNodes = ALL_TAX_NODES.filter((n) => !categories.includes(n.category));

    const truePool: { text: string; ref: string }[] = [];
    for (const n of matchingNodes) {
      for (const r of n.keyRules) {
        if (r.length >= 20 && r.length <= 220) {
          truePool.push({ text: `${n.titleEn}: ${r}`, ref: n.irsRef });
        }
      }
    }

    const falsePool: string[] = [];
    for (const n of otherNodes) {
      for (const r of n.keyRules) {
        if (r.length >= 20 && r.length <= 200) {
          falsePool.push(r);
        }
      }
    }

    const numCorrect = Math.random() > 0.5 ? 3 : 2;
    const pickedTrue = shuffle(truePool).slice(0, numCorrect);
    const pickedFalse = shuffle(falsePool).slice(0, 4 - numCorrect);

    const combined = shuffle([
      ...pickedTrue.map((t) => ({ text: t.text, isCorrect: true })),
      ...pickedFalse.map((f) => ({ text: f, isCorrect: false })),
    ]);

    const correctIndices: number[] = [];
    combined.forEach((o, idx) => {
      if (o.isCorrect) correctIndices.push(idx);
    });

    return {
      id: uid,
      session: 'TaxAtlas 1040',
      topicTag: `TaxAtlas Multi-Select · ${categoryTitleEn}`,
      questionEn: `TaxAtlas 1040 Multi-Select (${categoryTitleEn}): Select ALL IRS rules below that accurately apply to ${categoryTitleEn}.`,
      questionBn: `TaxAtlas 1040 মাল্টি-সিলেক্ট (${categoryTitleBn}): নিচের কোন IRS নিয়মগুলো ${categoryTitleBn}-এর জন্য সঠিকভাবে প্রযোজ্য?`,
      options: combined.map((o, idx) => ({
        label: LABELS[idx],
        textEn: o.text,
        textBn: o.text,
      })),
      correctIndex: correctIndices[0] ?? 0,
      correctIndices,
      isMultiSelect: true,
      answerEn: `Correct rules: ${pickedTrue.map((t) => t.text).join(' | ')}`,
      answerBn: `সঠিক নিয়মগুলো: ${pickedTrue.map((t) => t.text).join(' | ')}`,
      proSeriesTipEn: `Cross-check IRS references (${pickedTrue.map((t) => t.ref).slice(0, 2).join(', ')}) before finalizing return.`,
      proSeriesTipBn: `রিটার্ন ফাইনাল করার আগে সংশ্লিষ্ট IRS রেফারেন্স (${pickedTrue.map((t) => t.ref).slice(0, 2).join(', ')}) যাচাই করুন।`,
    };
  };
}

export const TAXATLAS_SINGLES: GeneratorFn[] = [
  ...CASE_GENERATORS,
  ...MATRIX_GENERATORS,
  ...AUDIT_GENERATORS,
];

export const TAXATLAS_MULTIS: GeneratorFn[] = [
  buildNodeMultiGenerator(
    'Filing Status (Single, MFJ, MFS, HOH, QSS)',
    'ফাইলিং স্ট্যাটাস',
    ['filing_status']
  ),
  buildNodeMultiGenerator(
    'Dependents, Form 8332 & Kiddie Tax',
    'ডিপেন্ডেন্ট, Form 8332 ও কিডি ট্যাক্স',
    ['dependents']
  ),
  buildNodeMultiGenerator(
    'Deductions, Credits, IRA & HSA',
    'ডিডাকশন, ক্রেডিট, IRA ও HSA',
    ['deductions_credits']
  ),
  buildNodeMultiGenerator(
    'Payments, International FBAR & Form 8867 Compliance',
    'পেমেন্ট, FBAR ও Form 8867 কমপ্লায়েন্স',
    ['compliance', 'income']
  ),
];
