import { PracticeQA } from '../data/practiceQuestionsData';

export type SessionScope =
  | 'All'
  | 'Sessions 01–03'
  | 'Session 05'
  | 'Session 04'
  | 'Schedule 1'
  | 'Payroll'
  | 'Form 1040 & IRS';

export type TopicFocus =
  | 'all'
  | '1099-g'
  | 'w2-earned'
  | 'int-div-cap'
  | 'retirement-ssa'
  | 'filing-dependents'
  | 'forms-deadlines-tins'
  | 'business-1099nec-k'
  | 'sch1-other'
  | 'payroll-paycheck'
  | 'payroll-eftps'
  | 'acronyms'
  | 'line8-sch1'
  | 'sch1-part2'
  | 'adj-ded-cred-amend'
  | 'business-entities'
  | 'irs-representation'
  | 'taxatlas-cases'
  | 'foreign-income';

export interface TopicFocusOption {
  id: TopicFocus;
  session: SessionScope;
  labelEn: string;
  labelBn: string;
}

export const TOPIC_FOCUS_OPTIONS: TopicFocusOption[] = [
  {
    id: 'all',
    session: 'All',
    labelEn: 'All Topics in Scope (Mixed)',
    labelBn: 'স্কোপের সব টপিক (মিক্সড)',
  },
  {
    id: '1099-g',
    session: 'Schedule 1',
    labelEn: 'Form 1099-G (State Refund & Unemployment)',
    labelBn: 'Form 1099-G (স্টেট রিফান্ড ও বেকার ভাতা)',
  },
  {
    id: 'w2-earned',
    session: 'Session 05',
    labelEn: 'W-2 & Earned Income (1040 Lines 1a–1z)',
    labelBn: 'W-2 ও কর্মসংস্থান আয় (Lines 1a–1z)',
  },
  {
    id: 'int-div-cap',
    session: 'Session 05',
    labelEn: '1099-INT, 1099-DIV & Cap Gains (Sch B/D)',
    labelBn: 'সুদ, লভ্যাংশ ও মূলধনী লাভ (1099-INT/DIV, Sch B/D)',
  },
  {
    id: 'retirement-ssa',
    session: 'Session 05',
    labelEn: 'Retirement & Social Security (1099-R / SSA-1099)',
    labelBn: 'অবসর ও সোশ্যাল সিকিউরিটি (Lines 4–6)',
  },
  {
    id: 'filing-dependents',
    session: 'Session 04',
    labelEn: 'Filing Status, Std Deduction & Dependents',
    labelBn: 'ফাইলিং স্ট্যাটাস, স্ট্যান্ডার্ড ডিডাকশন ও ডিপেন্ডেন্ট',
  },
  {
    id: 'forms-deadlines-tins',
    session: 'Session 04',
    labelEn: 'Forms (1040/NR/X), Deadlines, Authority & TINs',
    labelBn: 'ফর্ম, ডেডলাইন, ট্যাক্স অথরিটি ও TINs',
  },
  {
    id: 'business-1099nec-k',
    session: 'Schedule 1',
    labelEn: '1099-NEC, 1099-K, Sch C, Form 4797 & Rental/K-1',
    labelBn: '1099-NEC, 1099-K, Sch C, 4797 ও রেন্টাল/K-1',
  },
  {
    id: 'sch1-other',
    session: 'Schedule 1',
    labelEn: 'Sch 1 Special (Alimony, NOL, Gambling, 1099-C, Crypto, HSA)',
    labelBn: 'Sch 1 বিশেষ আইটেম (NOL, জুয়া, 1099-C, ক্রিপ্টো, HSA)',
  },
  {
    id: 'payroll-paycheck',
    session: 'Payroll',
    labelEn: 'Payroll 2026: Paycheck, Overtime (TT), W-2 Codes & FICA',
    labelBn: 'Payroll 2026: পে-চেক, ওভারটাইম (TT), W-2 কোড ও FICA',
  },
  {
    id: 'payroll-eftps',
    session: 'Payroll',
    labelEn: 'Payroll 2026: EFTPS, Lookback, FUTA/SUTA & Deadlines',
    labelBn: 'Payroll 2026: EFTPS, লুকব্যাক, FUTA/SUTA ও ডেডলাইন',
  },
  {
    id: 'acronyms',
    session: 'All',
    labelEn: 'Full Forms & Acronyms Mastery (All Sheets)',
    labelBn: 'পূর্ণরূপ ও সংক্ষিপ্ত রূপ (সব শিট মিলিয়ে)',
  },
  {
    id: 'line8-sch1',
    session: 'Schedule 1',
    labelEn: 'Tricky 1040 Line 8: Schedule 1 Part I Mastery (Lines 1–10 & 8a–8z)',
    labelBn: 'Form 1040 Line 8 ও Schedule 1 Part I (Lines 1–10 ও 8a–8z)',
  },
  {
    id: 'sch1-part2',
    session: 'Schedule 1',
    labelEn: 'Schedule 1 Part II: Adjustments to Income (Lines 11–26 → 1040 Line 10)',
    labelBn: 'Schedule 1 Part II: Adjustments to Income (Lines 11–26 → 1040 Line 10)',
  },
  {
    id: 'adj-ded-cred-amend',
    session: 'Form 1040 & IRS',
    labelEn: 'Adjustments (Line 10), Deductions, Credits & Amendments (1040-X)',
    labelBn: 'Adjustments (Line 10), Deductions, Credits ও Amendments (1040-X)',
  },
  {
    id: 'business-entities',
    session: 'Sessions 01–03',
    labelEn: 'Session 02: Business Entities (1065/1120/1120-S, 8832/2553, Hobby & Deadlines)',
    labelBn: 'Session 02: বিজনেস এনটিটি (1065/1120/1120-S, 8832/2553 ও ডেডলাইন)',
  },
  {
    id: 'irs-representation',
    session: 'Sessions 01–03',
    labelEn: 'Session 03: IRS Representation (EA Part 3, 2848/8821/9465/656/843/911)',
    labelBn: 'Session 03: IRS রিপ্রেজেন্টেশন (EA Part 3, 2848/8821 ও CP2000)',
  },
  {
    id: 'taxatlas-cases',
    session: 'Form 1040 & IRS',
    labelEn: 'Form 1040 Critical Cases, IRS Audits & Decision Matrix',
    labelBn: 'Form 1040 ক্রিটিক্যাল কেস, IRS অডিট ও ডিসিশন ম্যাট্রিক্স',
  },
  {
    id: 'foreign-income',
    session: 'Form 1040 & IRS',
    labelEn: 'Foreign Income: FEIE (2555), Housing, FTC (1116) & FBAR/8938',
    labelBn: 'বিদেশি আয়: FEIE (2555), হাউজিং, FTC (1116) ও FBAR/8938',
  },
];

export type GeneratorFn = (uid: string) => PracticeQA;

export interface TaggedGenerator {
  topic: Exclude<TopicFocus, 'all'>;
  session: Exclude<SessionScope, 'All'>;
  gen: GeneratorFn;
}

const NAMES = [
  'Michael',
  'Sarah',
  'David',
  'Emily',
  'Robert',
  'Jennifer',
  'Christopher',
  'Amanda',
  'Daniel',
  'Jessica',
  'Matthew',
  'Ashley',
  'James',
  'Lauren',
  'Andrew',
  'Rachel',
  'Mrs. Miller',
  'Mr. Carter',
  'Megan',
  'Brandon',
];

function randInt(min: number, max: number, step = 1): number {
  const count = Math.floor((max - min) / step) + 1;
  return min + Math.floor(Math.random() * count) * step;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fmt(n: number): string {
  if (n < 0) return `-$${Math.abs(n).toLocaleString()}`;
  return `$${n.toLocaleString()}`;
}

interface RawChoice {
  textEn: string;
  textBn: string;
  isCorrect: boolean;
}

function buildQuestion(
  id: string,
  session: Exclude<SessionScope, 'All'>,
  topicTag: string,
  questionEn: string,
  questionBn: string,
  choices: RawChoice[],
  answerEn: string,
  answerBn: string,
  proSeriesTipEn: string,
  proSeriesTipBn: string
): PracticeQA {
  const unique: RawChoice[] = [];
  const seen = new Set<string>();
  for (const c of choices) {
    if (!seen.has(c.textEn)) {
      seen.add(c.textEn);
      unique.push(c);
    }
  }
  const shuffled = [...unique].sort(() => Math.random() - 0.5);
  const labels = ['A', 'B', 'C', 'D'];
  const correctIndex = shuffled.findIndex((c) => c.isCorrect);

  return {
    id,
    session,
    topicTag,
    questionEn,
    questionBn,
    options: shuffled.slice(0, 4).map((c, idx) => ({
      label: labels[idx],
      textEn: c.textEn,
      textBn: c.textBn,
    })),
    correctIndex: correctIndex >= 0 ? correctIndex : 0,
    isMultiSelect: false,
    answerEn,
    answerBn,
    proSeriesTipEn,
    proSeriesTipBn,
  };
}

function sampleN<T>(arr: T[], n: number): T[] {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

function buildMultiQuestion(
  id: string,
  session: Exclude<SessionScope, 'All'>,
  topicTag: string,
  questionEn: string,
  questionBn: string,
  correctPool: { textEn: string; textBn: string }[],
  distractorPool: { textEn: string; textBn: string }[],
  numCorrect: 2 | 3,
  answerEn: string,
  answerBn: string,
  proSeriesTipEn: string,
  proSeriesTipBn: string
): PracticeQA {
  const pickedCorrect: RawChoice[] = sampleN(correctPool, numCorrect).map((c) => ({
    ...c,
    isCorrect: true,
  }));
  const pickedWrong: RawChoice[] = sampleN(distractorPool, 4 - numCorrect).map((d) => ({
    ...d,
    isCorrect: false,
  }));
  const combined = [...pickedCorrect, ...pickedWrong].sort(() => Math.random() - 0.5);
  const labels = ['A', 'B', 'C', 'D'];
  const correctIndices: number[] = [];
  combined.forEach((c, idx) => {
    if (c.isCorrect) correctIndices.push(idx);
  });

  return {
    id,
    session,
    topicTag,
    questionEn,
    questionBn,
    options: combined.map((c, idx) => ({
      label: labels[idx],
      textEn: c.textEn,
      textBn: c.textBn,
    })),
    correctIndex: correctIndices[0] ?? 0,
    correctIndices,
    isMultiSelect: true,
    answerEn,
    answerBn,
    proSeriesTipEn,
    proSeriesTipBn,
  };
}

export const EXTRA_TOPIC_SINGLES: TaggedGenerator[] = [
  // =========================================================
  // 1099-G DEDICATED PATTERNS (9 new + S1-2 = 10 distinct single patterns)
  // =========================================================

  // G2: Two-Client Side-by-Side Comparison (Standard vs Itemized)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const nameA = pick(NAMES.slice(0, 10));
      const nameB = pick(NAMES.slice(10));
      const refundA = randInt(500, 1600, 100);
      const refundB = randInt(700, 2100, 100);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · Client Comparison (Line 1)',
        `Both ${nameA} and ${nameB} received Form 1099-G in 2026 for a 2025 state income tax refund. ${nameA} took the 2025 Standard Deduction (refund ${fmt(refundA)}). ${nameB} itemized on 2025 Schedule A and got a federal tax benefit from deducting state taxes (refund ${fmt(refundB)}). Who reports taxable refund income on Schedule 1 Line 1?`,
        `${nameA} ও ${nameB} উভয়েই ২০২৬ সালে ২০২৫-এর স্টেট ট্যাক্স রিফান্ড হিসেবে Form 1099-G পেয়েছেন। ${nameA} ২০২৫-এ Standard Deduction নিয়েছিলেন (${fmt(refundA)}), আর ${nameB} Schedule A-তে Itemize করে ট্যাক্স সুবিধা পেয়েছিলেন (${fmt(refundB)})। Schedule 1 Line 1-এ কার রিফান্ড করযোগ্য হতে পারে?`,
        [
          {
            textEn: `Only ${nameB} (${nameA} had no prior federal deduction benefit, so $0 for ${nameA})`,
            textBn: `শুধু ${nameB}-এর (${nameA} আগের বছর কোনো ফেডারেল ছাড় না পাওয়ায় ${nameA}-এর $0)`,
            isCorrect: true,
          },
          {
            textEn: `Both ${nameA} and ${nameB} because every Form 1099-G issued is automatically taxable`,
            textBn: `${nameA} ও ${nameB} উভয়েরই, কারণ 1099-G থাকলে অটো করযোগ্য হয়`,
            isCorrect: false,
          },
          {
            textEn: `Only ${nameA} (Standard deduction filers must add back state refunds)`,
            textBn: `শুধু ${nameA}-এর (Standard deduction নিলে রিফান্ড যোগ করতে হয়)`,
            isCorrect: false,
          },
          {
            textEn: `Neither — state tax refunds go on Form 1040 Line 2b as interest`,
            textBn: `কারোরই নয় — স্টেট রিফান্ড Form 1040 Line 2b-তে সুদ হিসেবে বসে`,
            isCorrect: false,
          },
        ],
        `Answer: Only ${nameB}. State tax refunds on Form 1099-G are taxable on Schedule 1 Line 1 ONLY to the extent the prior-year deduction produced a federal income tax benefit.`,
        `উত্তর: শুধু ${nameB}-এর রিফান্ড করযোগ্য হতে পারে। ${nameA} Standard Deduction নেওয়ায় কোনো ফেডারেল ছাড় পাননি—তাই তাঁর জন্য $0।`,
        'Check prior-year return filing method first before entering any 1099-G state refund into Line 1.',
        'Line 1-এ বসানোর আগে গত বছরের রিটার্নে Standard নাকি Itemized ছিল তা মিলিয়ে নিন।'
      );
    },
  },

  // G3: Same-Year 2026 Unemployment Repayment Net Calculation (Line 7)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const box1 = randInt(4500, 11500, 500);
      const repaidSameYear = randInt(500, 2000, 250);
      const net = box1 - repaidSameYear;
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G Box 1 · Same-Year Repayment',
        `Client ${name} received ${fmt(box1)} of unemployment compensation during 2026 (shown on Form 1099-G, Box 1) and repaid ${fmt(repaidSameYear)} of that 2026 overpayment before December 31, 2026. How much goes on Schedule 1 Line 7?`,
        `ক্লায়েন্ট ${name} ২০২৬ সালে Form 1099-G Box 1-এ ${fmt(box1)} বেকার ভাতা পেয়েছেন এবং ২০২৬ সালের ভেতরেই ওই ২০২৬ সালের অতিরিক্ত ভাতা থেকে ${fmt(repaidSameYear)} ফেরত দিয়েছেন। Schedule 1 Line 7-এ কত বসবে?`,
        [
          {
            textEn: `${fmt(net)} (net amount after subtracting the same-year 2026 repayment, with the repayment entry completed)`,
            textBn: `${fmt(net)} (একই বছরের ফেরত টাকা বাদ দিয়ে নিট অঙ্ক, repayment এন্ট্রিসহ)`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(box1)} — repayments can never reduce Box 1 on Line 7`,
            textBn: `${fmt(box1)} — ফেরত দিলে কখনোই Box 1 কমানো যায় না`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(net)} reported on Schedule 1 Line 1`,
            textBn: `${fmt(net)} বসবে Schedule 1 Line 1-এ`,
            isCorrect: false,
          },
          {
            textEn: `$0 — unemployment compensation is exempt up to $10,200 in 2026`,
            textBn: `$0 — ২০২৬-এ বেকার ভাতা $10,200 পর্যন্ত সম্পূর্ণ করমুক্ত`,
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(net)} on Schedule 1 Line 7. When an unemployment overpayment is BOTH received and repaid during 2026, report the net taxable amount (${fmt(box1)} − ${fmt(repaidSameYear)} = ${fmt(net)}) per Line 7 instructions.`,
        `উত্তর: Schedule 1 Line 7-এ নিট ${fmt(net)} বসবে। ২০২৬-এর অতিরিক্ত ভাতা ২০২৬-এই ফেরত দিলে নিট অঙ্ক রিপোর্ট করতে হয়।`,
        'Distinguish same-year 2026 repayments (net on Line 7) from prior-year repayments (separate analysis).',
        'একই বছরের ফেরত (Line 7-এ নেট) আর আগের বছরের ফেরত (আলাদা বিশ্লেষণ) কখনোই গুলিয়ে ফেলবেন না।'
      );
    },
  },

  // G4: Prior-Year Unemployment Repayment Trap (Line 7)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const box1 = randInt(5000, 12000, 500);
      const priorRepaid = randInt(800, 2400, 200);
      const priorYr = pick([2023, 2024, 2025]);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · Prior-Year Repayment Trap',
        `Client ${name} received ${fmt(box1)} unemployment in 2026 (Form 1099-G Box 1) and also repaid ${fmt(priorRepaid)} in 2026 for ${priorYr} unemployment benefits previously included in ${priorYr} income. Can you simply subtract ${fmt(priorRepaid)} from ${fmt(box1)} on Schedule 1 Line 7?`,
        `ক্লায়েন্ট ${name} ২০২৬-এ ${fmt(box1)} বেকার ভাতা পেয়েছেন (1099-G Box 1) এবং ${priorYr} সালের আয়ে অন্তর্ভুক্ত হয়েছিল এমন ${fmt(priorRepaid)} ভাতা ২০২৬-এ ফেরত দিয়েছেন। Line 7-এ কি সরাসরি ${fmt(box1)} থেকে ${fmt(priorRepaid)} বিয়োগ করা যাবে?`,
        [
          {
            textEn: 'No — prior-year repayments require separate analysis; do NOT automatically subtract them from 2026 unemployment',
            textBn: 'না — আগের বছরের ভাতা ফেরত দিলে আলাদা বিশ্লেষণ লাগে; চলতি বছরের আয় থেকে অটো বাদ দেবেন না',
            isCorrect: true,
          },
          {
            textEn: `Yes — automatically enter ${fmt(box1 - priorRepaid)} on Line 7`,
            textBn: `হ্যাঁ — সরাসরি ${fmt(box1 - priorRepaid)} Line 7-এ লিখবেন`,
            isCorrect: false,
          },
          {
            textEn: `Yes — enter -${fmt(priorRepaid)} on Schedule 1 Line 1`,
            textBn: `হ্যাঁ — Schedule 1 Line 1-এ -${fmt(priorRepaid)} দেবেন`,
            isCorrect: false,
          },
          {
            textEn: 'Report 1099-G Box 1 unemployment on Form 1040 Line 1a as wages',
            textBn: '1099-G Box 1-এর বেকার ভাতা Form 1040 Line 1a-তে বেতন হিসেবে বসবে',
            isCorrect: false,
          },
        ],
        `Answer: No. Repayment in 2026 of benefits included in an earlier year (${priorYr}) requires separate analysis—never automatically subtract prior-year repayments from current-year Line 7 income.`,
        `উত্তর: না। আগের বছরের (${priorYr}) আয়ে ধরা বেকার ভাতা ২০২৬-এ ফেরত দিলে তা এ বছরের আয় থেকে অটো বিয়োগ করা যাবে না।`,
        'Verify which tax year the repaid unemployment belonged to before adjusting Line 7.',
        'ফেরত দেওয়া বেকার ভাতাটি কোন ট্যাক্স ইয়ারের ছিল, তা আগে যাচাই করুন।'
      );
    },
  },

  // G5: Form 1099-G Dual-Purpose Box Routing (Box 1 vs State Refund)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const unemp = randInt(3200, 8800, 400);
      const stateRef = randInt(550, 1550, 100);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · Line 1 vs Line 7 Routing',
        `Client ${name} hands you two Form 1099-G slips in 2026: one shows ${fmt(unemp)} in Box 1 (unemployment compensation), and the second shows a ${fmt(stateRef)} taxable state income tax refund (client itemized and got full benefit in 2025). Which Schedule 1 lines do they go on?`,
        `ক্লায়েন্ট ${name} ২০২৬-এ দুটি Form 1099-G আনলেন: একটিতে Box 1-এ ${fmt(unemp)} বেকার ভাতা, আর অন্যটিতে করযোগ্য স্টেট ট্যাক্স রিফান্ড ${fmt(stateRef)} (২০২৫-এ Itemize করে সুবিধা পেয়েছিলেন)। কোনটা Schedule 1-এর কোন লাইনে যাবে?`,
        [
          {
            textEn: `Taxable State Refund (${fmt(stateRef)}) -> Schedule 1 Line 1; Unemployment (${fmt(unemp)}) -> Schedule 1 Line 7`,
            textBn: `করযোগ্য স্টেট রিফান্ড (${fmt(stateRef)}) -> Schedule 1 Line 1; বেকার ভাতা (${fmt(unemp)}) -> Schedule 1 Line 7`,
            isCorrect: true,
          },
          {
            textEn: `Both ${fmt(unemp)} and ${fmt(stateRef)} go together on Schedule 1 Line 1`,
            textBn: `${fmt(unemp)} ও ${fmt(stateRef)} দুটোই Schedule 1 Line 1-এ বসবে`,
            isCorrect: false,
          },
          {
            textEn: `Unemployment (${fmt(unemp)}) -> Line 1; State Refund (${fmt(stateRef)}) -> Line 7`,
            textBn: `বেকার ভাতা (${fmt(unemp)}) -> Line 1; স্টেট রিফান্ড (${fmt(stateRef)}) -> Line 7`,
            isCorrect: false,
          },
          {
            textEn: `Both belong on Form 1040 Line 1z as earned income`,
            textBn: `দুটোই Earned Income হিসেবে Form 1040 Line 1z-এ বসবে`,
            isCorrect: false,
          },
        ],
        `Answer: Form 1099-G serves two distinct Schedule 1 lines—taxable state/local income tax refunds go on Schedule 1 Line 1, while Box 1 unemployment compensation goes on Schedule 1 Line 7.`,
        `উত্তর: Form 1099-G-এর করযোগ্য স্টেট ট্যাক্স রিফান্ড যায় Schedule 1 Line 1-এ, আর Box 1 বেকার ভাতা যায় Schedule 1 Line 7-এ।`,
        'Always check which box on Form 1099-G has amounts in ProSeries so Line 1 and Line 7 never mix.',
        'ProSeries-এ 1099-G তোলার সময় কোন বক্সে অঙ্ক আছে তা দেখে Line 1 ও Line 7 আলাদা রাখুন।'
      );
    },
  },

  // G6: Combined 1099-G -> Schedule 1 Line 10 -> Form 1040 Line 8 & Line 9 Flow Math
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const w2 = randInt(38000, 62000, 2000);
      const unemp = randInt(2500, 7500, 500);
      const stdRefund = randInt(600, 1400, 100);
      const line8 = unemp;
      const line9 = w2 + line8;
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · 1040 Line 8 & 9 Flow',
        `${name} has Form W-2 wages of ${fmt(w2)}, Form 1099-G Box 1 unemployment of ${fmt(unemp)} (no repayments), and Form 1099-G for a ${fmt(stdRefund)} 2025 state tax refund (took Standard Deduction in 2025). Assuming no other income, what are Form 1040 Line 8 and Line 9?`,
        `${name}-এর W-2 আয় ${fmt(w2)}, Form 1099-G Box 1 বেকার ভাতা ${fmt(unemp)} (কোনো ফেরত নেই), এবং ২০২৫-এ Standard Deduction নেওয়া সত্ত্বেও ২০২৫ স্টেট ট্যাক্স রিফান্ড হিসেবে ${fmt(stdRefund)}-এর Form 1099-G রয়েছে। Form 1040 Line 8 ও Line 9 কত হবে?`,
        [
          {
            textEn: `1040 Line 8 = ${fmt(line8)}; Line 9 = ${fmt(line9)} (only unemployment is taxable; refund = $0)`,
            textBn: `1040 Line 8 = ${fmt(line8)}; Line 9 = ${fmt(line9)} (শুধু বেকার ভাতা করযোগ্য; রিফান্ড $0)`,
            isCorrect: true,
          },
          {
            textEn: `1040 Line 8 = ${fmt(unemp + stdRefund)}; Line 9 = ${fmt(w2 + unemp + stdRefund)}`,
            textBn: `1040 Line 8 = ${fmt(unemp + stdRefund)}; Line 9 = ${fmt(w2 + unemp + stdRefund)}`,
            isCorrect: false,
          },
          {
            textEn: `1040 Line 8 = $0; Line 9 = ${fmt(w2)} (both 1099-G items are tax-free)`,
            textBn: `1040 Line 8 = $0; Line 9 = ${fmt(w2)} (দুটো 1099-G-ই করমুক্ত)`,
            isCorrect: false,
          },
          {
            textEn: `1040 Line 8 = ${fmt(stdRefund)}; Line 9 = ${fmt(w2 + stdRefund)}`,
            textBn: `1040 Line 8 = ${fmt(stdRefund)}; Line 9 = ${fmt(w2 + stdRefund)}`,
            isCorrect: false,
          },
        ],
        `Answer: Schedule 1 Line 1 = $0 (Standard Deduction in 2025) + Line 7 = ${fmt(unemp)} -> Schedule 1 Line 10 = ${fmt(line8)}, which flows to Form 1040 Line 8. Total Income Line 9 = ${fmt(w2)} + ${fmt(line8)} = ${fmt(line9)}.`,
        `উত্তর: ২০২৫-এ Standard Deduction নেওয়ায় Line 1 = $0; আর Line 7 = ${fmt(unemp)}। তাই Schedule 1 Line 10 ও 1040 Line 8 = ${fmt(line8)} এবং মোট আয় Line 9 = ${fmt(line9)}।`,
        'Trace Form 1099-G carefully: Schedule 1 Line 1 + Line 7 -> Schedule 1 Line 10 -> Form 1040 Line 8 -> Line 9.',
        '1099-G প্রবাহ মনে রাখুন: Sch 1 Line 1 + Line 7 -> Sch 1 Line 10 -> Form 1040 Line 8 -> Line 9।'
      );
    },
  },

  // G7: Required Source Documents Before Entering 1099-G State Refund
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const refund = randInt(800, 2600, 200);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · Required Source Records',
        `New client ${name} brings a 2026 Form 1099-G showing a ${fmt(refund)} state income tax refund from 2025, but did not bring any prior-year records. What additional documents must you review before determining if Schedule 1 Line 1 is taxable?`,
        `নতুন ক্লায়েন্ট ${name} ২০২৫ সালের ${fmt(refund)} স্টেট ট্যাক্স রিফান্ডের Form 1099-G আনলেও আগের বছরের কোনো কাগজ আনেননি। Schedule 1 Line 1 করযোগ্য কি না বুঝতে কোন কাগজগুলো অবশ্যই দেখতে হবে?`,
        [
          {
            textEn: 'The 2025 tax return (year refunded tax was deducted), 2025 Schedule A, and the state-tax refund worksheet',
            textBn: '২০২৫ সালের ট্যাক্স রিটার্ন, ২০২৫ Schedule A এবং স্টেট ট্যাক্স রিফান্ড ওয়ার্কশিট',
            isCorrect: true,
          },
          {
            textEn: 'Only Form 1099-G is needed — enter 100% directly on Line 1 without prior-year documents',
            textBn: 'আগের কাগজ লাগে না — শুধু Form 1099-G দেখে পুরোটা Line 1-এ বসিয়ে দিন',
            isCorrect: false,
          },
          {
            textEn: 'Form W-4 and Form I-9 from the client’s employer',
            textBn: 'নিয়োগকর্তার কাছ থেকে নেওয়া Form W-4 ও Form I-9',
            isCorrect: false,
          },
          {
            textEn: 'Only Form 1099-INT and Schedule B',
            textBn: 'শুধুমাত্র Form 1099-INT এবং Schedule B',
            isCorrect: false,
          },
        ],
        `Answer: Form 1099-G alone is never enough for Line 1. You must review the prior-year return (2025), Schedule A, and the state-tax refund worksheet to see whether a federal tax benefit actually occurred.`,
        `উত্তর: শুধু 1099-G দেখে Line 1 নির্ধারণ করা যায় না; ২০২৫ সালের রিটার্ন, Schedule A এবং state-tax refund worksheet অবশ্যই যাচাই করতে হয়।`,
        'Request the prior-year Form 1040 & Schedule A during intake whenever a client presents a state refund 1099-G.',
        'ক্লায়েন্ট স্টেট রিফান্ডের 1099-G আনলেই ইনটেকে আগের বছরের 1040 ও Schedule A চেয়ে নিন।'
      );
    },
  },

  // G8: SALT Limitation & Federal Tax Benefit Rule (Itemized Nuance)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const refund = randInt(900, 3000, 300);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · SALT Cap & Tax Benefit Rule',
        `Client ${name} itemized deductions on 2025 Schedule A and received a ${fmt(refund)} state income tax refund in 2026 (Form 1099-G). Why might LESS than ${fmt(refund)} (or even $0) be taxable on 2026 Schedule 1 Line 1?`,
        `ক্লায়েন্ট ${name} ২০২৫-এ Schedule A-তে Itemize করেছিলেন এবং ২০২৬-এ ${fmt(refund)} স্টেট রিফান্ড পেলেন (1099-G)। তবুও কেন ${fmt(refund)}-এর পুরোটা (বা কিছুই) করযোগ্য না-ও হতে পারে?`,
        [
          {
            textEn: 'Because Line 1 includes ONLY the actual federal tax benefit received, which can be limited by the SALT cap on 2025 Schedule A',
            textBn: 'কারণ Line 1-এ শুধুই প্রকৃত ফেডারেল ট্যাক্স সুবিধাটুকু আসে, যা ২০২৫ Schedule A-এর SALT সীমার কারণে কম বা শূন্য হতে পারে',
            isCorrect: true,
          },
          {
            textEn: 'Because Schedule 1 Line 1 is capped at $500 per year for all taxpayers',
            textBn: 'কারণ সব করদাতার জন্য Schedule 1 Line 1-এ সর্বোচ্চ সীমা $500',
            isCorrect: false,
          },
          {
            textEn: 'Because state refunds over $600 move to Schedule B',
            textBn: 'কারণ $600-এর বেশি স্টেট রিফান্ড Schedule B-তে চলে যায়',
            isCorrect: false,
          },
          {
            textEn: 'Because itemized filers never pay tax on 1099-G refunds; only standard deduction filers do',
            textBn: 'কারণ Itemize করলে রিফান্ড করযোগ্য হয় না; শুধু Standard deduction নিলেই হয়',
            isCorrect: false,
          },
        ],
        `Answer: Even when a client itemized, the SALT limitation or deduction threshold may have prevented the full ${fmt(refund)} from reducing 2025 federal tax. Only the actual tax benefit computed on the refund worksheet goes on Line 1.`,
        `উত্তর: Itemize করলেও SALT সীমার কারণে পুরো স্টেট ট্যাক্স থেকে ফেডারেল ছাড় না-ও মিলতে পারে—তাই ওয়ার্কশিটে হিসাব করা প্রকৃত সুবিধাই শুধু Line 1-এ বসে।`,
        'Never blindly copy Box 2 of Form 1099-G to Line 1—run the ProSeries State Tax Refund Worksheet using 2025 Schedule A.',
        'কখনোই 1099-G-এর অঙ্ক চোখ বন্ধ করে Line 1-এ বসাবেন না; ProSeries State Tax Refund Worksheet ব্যবহার করুন।'
      );
    },
  },

  // G9: ProSeries Entry & Preparer Misconception Check (1099-G)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const box1 = randInt(3000, 9000, 500);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G · ProSeries & Preparer Check',
        `During final preparer review of a 2026 return with Form 1099-G (${fmt(box1)} in Box 1 and a state tax refund on a second 1099-G), which preparer action is CORRECT?`,
        `Form 1099-G থাকা একটি ২০২৬ রিটার্ন রিভিউ করার সময় (একটিতে Box 1-এ ${fmt(box1)} এবং অন্যটিতে স্টেট ট্যাক্স রিফান্ড) প্রিপেয়ারারের কোন কাজটি সঠিক?`,
        [
          {
            textEn: 'Verify which box on each 1099-G has figures so Box 1 unemployment goes to Line 7 and taxable state refund (after prior Schedule A check) goes to Line 1',
            textBn: 'প্রতিটি 1099-G-এর বক্স যাচাই করে Box 1 বেকার ভাতা Line 7-এ এবং আগের Schedule A দেখে করযোগ্য স্টেট রিফান্ড Line 1-এ বসানো',
            isCorrect: true,
          },
          {
            textEn: 'Combine both Form 1099-G amounts automatically into Schedule 1 Line 1 without checking 2025 Schedule A',
            textBn: '২০২৫ Schedule A না দেখেই দুটো 1099-G-এর যোগফল অটোমেটিক Schedule 1 Line 1-এ বসানো',
            isCorrect: false,
          },
          {
            textEn: 'Skip reporting Box 1 unemployment on Line 7 if the client repaid benefits from 2024—just enter net $0',
            textBn: '২০২৪ সালের ভাতা ফেরত দিলে Box 1-ও বাদ দিয়ে সরাসরি $0 বসানো',
            isCorrect: false,
          },
          {
            textEn: 'Enter Form 1099-G Box 1 on Schedule C as self-employment income',
            textBn: 'Form 1099-G Box 1-কে স্বনির্ভর আয় হিসেবে Schedule C-তে বসানো',
            isCorrect: false,
          },
        ],
        `Answer: Always verify the box on Form 1099-G (Unemployment Box 1 -> Line 7; State Refund -> Line 1 after prior-year tax benefit review) and never treat prior-year repayments as an automatic subtraction.`,
        `উত্তর: প্রতিটি 1099-G-এর বক্স দেখে Unemployment (Line 7) ও State Refund (আগের Schedule A যাচাই করে Line 1) আলাদাভাবে এন্ট্রি করতে হয়।`,
        'In ProSeries, double-check Form 1099-G routing so unemployment never lands on Line 1 or Schedule C.',
        'ProSeries-এ যাচাই করুন যেন 1099-G-এর বেকার ভাতা ভুল করে Line 1 বা Schedule C-তে না যায়।'
      );
    },
  },

  // G10: No-Repayment Simple Box 1 + Refund Exclusion Mix
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const unemp = randInt(4200, 9600, 600);
      const scenario = pick(['no-repay', 'full-same-year-repay'] as const);
      if (scenario === 'no-repay') {
        return buildQuestion(
          uid,
          'Schedule 1',
          '1099-G Box 1 · Full Unemployment',
          `Client ${name} received ${fmt(unemp)} of unemployment compensation in 2026 (Form 1099-G Box 1) and made NO repayments during 2026. How much is reported on Schedule 1, and on which line?`,
          `ক্লায়েন্ট ${name} ২০২৬ সালে Form 1099-G Box 1-এ ${fmt(unemp)} বেকার ভাতা পেয়েছেন এবং ২০২৬-এ কোনো টাকা ফেরত দেননি। Schedule 1-এর কোন লাইনে কত বসবে?`,
          [
            {
              textEn: `${fmt(unemp)} on Schedule 1 Line 7`,
              textBn: `Schedule 1 Line 7-এ ${fmt(unemp)}`,
              isCorrect: true,
            },
            {
              textEn: `${fmt(unemp)} on Schedule 1 Line 1`,
              textBn: `Schedule 1 Line 1-এ ${fmt(unemp)}`,
              isCorrect: false,
            },
            {
              textEn: `${fmt(unemp)} on Form 1040 Line 1a`,
              textBn: `Form 1040 Line 1a-তে ${fmt(unemp)}`,
              isCorrect: false,
            },
            {
              textEn: `$0 — unemployment compensation is excluded from Schedule 1`,
              textBn: `$0 — বেকার ভাতা Schedule 1-এ বসে না`,
              isCorrect: false,
            },
          ],
          `Answer: ${fmt(unemp)} on Schedule 1 Line 7. Taxable unemployment received in 2026 without repayments goes in full on Line 7 and flows via Line 10 to Form 1040 Line 8.`,
          `উত্তর: Schedule 1 Line 7-এ পুরো ${fmt(unemp)} বসবে এবং Line 10 হয়ে Form 1040 Line 8-এ যাবে।`,
          'Verify whether any repayment occurred in 2026; if none, report full Box 1 on Line 7.',
          '২০২৬-এ কোনো ফেরত না থাকলে Box 1-এর পুরো অঙ্কটিই Line 7-এ বসবে।'
        );
      }
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-G Box 1 · 100% Same-Year Repaid',
        `Client ${name} received a ${fmt(unemp)} unemployment overpayment in February 2026 (shown on 2026 Form 1099-G Box 1) and repaid the entire ${fmt(unemp)} back to the state agency in November 2026. What is the net amount on Schedule 1 Line 7?`,
        `ক্লায়েন্ট ${name} ২০২৬-এর ফেব্রুয়ারিতে ${fmt(unemp)} অতিরিক্ত বেকার ভাতা পান (যা 1099-G Box 1-এ আছে) এবং ২০২৬-এর নভেম্বরেই পুরো ${fmt(unemp)} ফেরত দেন। Schedule 1 Line 7-এ নিট কত বসবে?`,
        [
          {
            textEn: '$0 net on Line 7 (with the same-year repayment entry completed per Line 7 instructions)',
            textBn: 'Line 7-এ নিট $0 (Line 7 নির্দেশনা অনুযায়ী একই বছরের repayment এন্ট্রিসহ)',
            isCorrect: true,
          },
          {
            textEn: `${fmt(unemp)} on Line 7 (cannot offset same-year repayments)`,
            textBn: `Line 7-এ ${fmt(unemp)} (একই বছরের ফেরত বাদ দেওয়া যায় না)`,
            isCorrect: false,
          },
          {
            textEn: `-${fmt(unemp)} on Line 8a as an NOL`,
            textBn: `Line 8a-তে NOL হিসেবে -${fmt(unemp)}`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(unemp)} on Line 1`,
            textBn: `Line 1-এ ${fmt(unemp)}`,
            isCorrect: false,
          },
        ],
        `Answer: $0 net on Schedule 1 Line 7 (complete the Line 7 repayment entry). When received and repaid in full during the same tax year (2026), report the net amount.`,
        `উত্তর: একই বছর (২০২৬) পুরো ${fmt(unemp)} পেয়ে ওই বছরেই ফেরত দিলে Line 7-এ নিট $0 হবে (repayment এন্ট্রিসহ)।`,
        'Keep proof of the November 2026 repayment and complete the repayment entry in ProSeries Line 7.',
        'নভেম্বর ২০২৬-এ টাকা ফেরতের রসিদ রাখুন এবং ProSeries Line 7 repayment ঘরে এন্ট্রি দিন।'
      );
    },
  },

  // =========================================================
  // W-2 & EARNED INCOME EXTRA PATTERNS (Lines 1a–1z)
  // =========================================================
  {
    topic: 'w2-earned',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const w2 = randInt(32000, 56000, 2000);
      const hh = randInt(1200, 3600, 400);
      const tips = randInt(400, 1600, 200);
      const combat = randInt(3000, 7000, 1000);
      const line1z = w2 + hh + tips;
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Lines 1a–1z Rollup',
        `${name} has Form W-2 Box 1 = ${fmt(w2)} (Line 1a), Household wages without W-2 = ${fmt(hh)} (Line 1b), Unreported tip income = ${fmt(tips)} (Line 1c), and Nontaxable combat pay = ${fmt(combat)} (Line 1i). What is Line 1z Total Wages?`,
        `${name}-এর W-2 Box 1 = ${fmt(w2)} (Line 1a), W-2 ছাড়া গৃহস্থালি আয় = ${fmt(hh)} (Line 1b), অপ্রদর্শিত টিপস = ${fmt(tips)} (Line 1c), এবং Nontaxable combat pay = ${fmt(combat)} (Line 1i)। Form 1040 Line 1z মোট কত হবে?`,
        [
          {
            textEn: `${fmt(line1z)} (add 1a + 1b + 1c; Line 1i Nontaxable combat pay is NOT added into Line 1z)`,
            textBn: `${fmt(line1z)} (1a + 1b + 1c যোগ হবে; Line 1i করমুক্ত কমব্যাট পে Line 1z-এ যোগ হয় না)`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(line1z + combat)} (include Line 1i combat pay in Line 1z)`,
            textBn: `${fmt(line1z + combat)} (Line 1i কমব্যাট পে-ও Line 1z-এ যোগ হবে)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(w2)} (only Line 1a counts in Line 1z)`,
            textBn: `${fmt(w2)} (শুধু Line 1a গণনা হয়)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(w2 + tips)} (household wages go on Schedule C instead)`,
            textBn: `${fmt(w2 + tips)} (গৃহস্থালি আয় Schedule C-তে যায়)`,
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(line1z)}. Line 1z sums lines 1a through 1h (including 1b household wages and 1c unreported tips), while Line 1i (nontaxable combat pay) is informational/for credits and NOT added into Line 1z.`,
        `উত্তর: ${fmt(line1z)}। Line 1z-এ 1a থেকে 1h যোগ হয়, কিন্তু Line 1i (Nontaxable combat pay) যোগ হয় না।`,
        'Remember: Line 1z = sum of 1a–1h ONLY; never add Line 1i into taxable wages.',
        'মনে রাখবেন: Line 1z = শুধু 1a থেকে 1h-এর যোগফল; Line 1i কখনোই যোগ করবেন না।'
      );
    },
  },
  {
    topic: 'w2-earned',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 05',
        'Form 4852 vs W-2 Protocol',
        `It is late March and ${name}'s former employer refuses to send a Form W-2. You already asked the employer and contacted the IRS. Which form do you attach using paystubs, and which line on Form 1040 receives the wages?`,
        `মার্চ মাসের শেষ দিকেও ${name}-এর পুরনো নিয়োগকর্তা W-2 দিচ্ছেন না (কোম্পানি ও IRS-এ যোগাযোগের পরও)। পে-স্লিপ দেখে কোন ফর্ম ব্যবহার করবেন এবং আয়টি Form 1040-এর কোন লাইনে বসবে?`,
        [
          {
            textEn: 'Attach Form 4852 (Substitute for Form W-2) and report the wages on Form 1040 Line 1a',
            textBn: 'Form 4852 (Substitute W-2) সংযুক্ত করবেন এবং বেতন বসবে Form 1040 Line 1a-তে',
            isCorrect: true,
          },
          {
            textEn: 'Report wages on Schedule C and attach Form 1099-NEC',
            textBn: 'Schedule C-তে বসিয়ে Form 1099-NEC দেবেন',
            isCorrect: false,
          },
          {
            textEn: 'File Form 8919 and report on Line 1g',
            textBn: 'Form 8919 দিয়ে Line 1g-তে বসাবেন',
            isCorrect: false,
          },
          {
            textEn: 'Report on Form 1040 Line 1h without attaching any form',
            textBn: 'কোনো ফর্ম ছাড়াই Line 1h-তে বসাবেন',
            isCorrect: false,
          },
        ],
        `Answer: Form 4852 substitutes for a missing/incorrect W-2 after attempting employer/IRS resolution, and the wages still go on Form 1040 Line 1a.`,
        `উত্তর: নিয়োগকর্তা ও IRS-এ চেষ্টা করার পরও W-2 না পেলে Form 4852 দিয়ে পে-স্লিপ অনুযায়ী Form 1040 Line 1a-তে বসাবেন।`,
        'Do not jump straight to Form 4852 without documenting employer & IRS outreach; if an official W-2 arrives later with different figures, file Form 1040-X.',
        'আগে নিয়োগকর্তা ও IRS-এ যোগাযোগ করে তবেই Form 4852 নেবেন; পরে আসল W-2 আলাদা হলে 1040-X দেবেন।'
      );
    },
  },

  // =========================================================
  // INT / DIV / CAP GAINS EXTRA PATTERNS
  // =========================================================
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const taxFree = randInt(1200, 3600, 400);
      const taxableInt = randInt(600, 2400, 300);
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Lines 2a & 2b · Municipal Interest',
        `${name} received ${fmt(taxFree)} in municipal bond tax-exempt interest (1099-INT Box 8) and ${fmt(taxableInt)} in bank taxable interest (Box 1). How much is added into Form 1040 Line 9 Total Income?`,
        `${name} মিউনিসিপ্যাল বন্ড থেকে ${fmt(taxFree)} করমুক্ত সুদ (Box 8) এবং ব্যাংক থেকে ${fmt(taxableInt)} করযোগ্য সুদ (Box 1) পেয়েছেন। Form 1040 Line 9 Total Income-এ কত যোগ হবে?`,
        [
          {
            textEn: `Only ${fmt(taxableInt)} (Line 2b); the ${fmt(taxFree)} goes on Line 2a and is NOT added to Line 9`,
            textBn: `শুধু ${fmt(taxableInt)} (Line 2b); ${fmt(taxFree)} বসবে Line 2a-তে কিন্তু Line 9-এ যোগ হবে না`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(taxableInt + taxFree)} (both 2a and 2b are added into Line 9)`,
            textBn: `${fmt(taxableInt + taxFree)} (2a ও 2b দুটোই Line 9-এ যোগ হয়)`,
            isCorrect: false,
          },
          {
            textEn: `$0 — all interest under $1,500 is exempt`,
            textBn: `$0 — $1,500-এর নিচের সব সুদ করমুক্ত`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(taxFree)} goes on Schedule 1 Line 8z`,
            textBn: `${fmt(taxFree)} যাবে Schedule 1 Line 8z-এ`,
            isCorrect: false,
          },
        ],
        `Answer: Only ${fmt(taxableInt)} (Line 2b) enters Form 1040 Line 9 Total Income. Tax-exempt interest (${fmt(taxFree)}) is reported on Line 2a for information (and Social Security provisional income) without increasing Line 9.`,
        `উত্তর: শুধু করযোগ্য সুদ ${fmt(taxableInt)} (Line 2b) Line 9-এ যোগ হয়। করমুক্ত সুদ Line 2a-তে বসে কিন্তু Line 9 বাড়ায় না।`,
        'Always enter Line 2a tax-exempt interest accurately—it affects Social Security taxability (Line 6b)!',
        'Line 2a-এর করমুক্ত সুদ ঠিকমতো বসাবেন—কারণ এটি Social Security করযোগ্যতা (Line 6b) হিসাবে প্রভাব ফেলে।'
      );
    },
  },
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const netLoss = randInt(4500, 12500, 1000);
      const isMFS = Math.random() > 0.5;
      const limit = isMFS ? 1500 : 3000;
      const carry = netLoss - limit;
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 7 · Capital Loss Carryforward',
        `${name} (${isMFS ? 'Married Filing Separately' : 'Single'}) has a net capital loss of -${fmt(netLoss)} on Schedule D for 2026 and no capital gains. What goes on Form 1040 Line 7, and how much carries forward to 2027?`,
        `${name} (${isMFS ? 'MFS' : 'Single'})-এর ২০২৬-এ নিট ক্যাপিটাল লস -${fmt(netLoss)}। Form 1040 Line 7-এ কত বসবে এবং পরের বছরে কত Carryforward হবে?`,
        [
          {
            textEn: `Line 7 = -${fmt(limit)}; Carryforward to 2027 = ${fmt(carry)}`,
            textBn: `Line 7 = -${fmt(limit)}; ২০২৭-এ Carryforward = ${fmt(carry)}`,
            isCorrect: true,
          },
          {
            textEn: `Line 7 = -${fmt(netLoss)}; Carryforward = $0`,
            textBn: `Line 7 = -${fmt(netLoss)}; Carryforward = $0`,
            isCorrect: false,
          },
          {
            textEn: `Line 7 = -${fmt(isMFS ? 3000 : 1500)}; Carryforward = ${fmt(netLoss - (isMFS ? 3000 : 1500))}`,
            textBn: `Line 7 = -${fmt(isMFS ? 3000 : 1500)}; Carryforward = ${fmt(netLoss - (isMFS ? 3000 : 1500))}`,
            isCorrect: false,
          },
          {
            textEn: `Line 7 = $0 (capital losses cannot reduce ordinary income)`,
            textBn: `Line 7 = $0 (ক্যাপিটাল লস সাধারণ আয় কমাতে পারে না)`,
            isCorrect: false,
          },
        ],
        `Answer: Annual net capital loss deduction against ordinary income is capped at -$3,000 ($1,500 if MFS). So Line 7 = -${fmt(limit)} and ${fmt(carry)} carries forward indefinitely.`,
        `উত্তর: সাধারণ আয় থেকে বছরে সর্বোচ্চ -$3,000 (MFS হলে -$1,500) কাটা যায়; তাই Line 7-এ -${fmt(limit)} এবং বাকি ${fmt(carry)} পরের বছরে Carryforward হবে।`,
        'Check filing status on MFS returns: capital loss limit drops from $3,000 to $1,500.',
        'MFS ফাইলিংয়ে ক্যাপিটাল লস সীমা $3,000 থেকে কমে $1,500 হয়।'
      );
    },
  },
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const ordDiv = randInt(2400, 6800, 400);
      const qualDiv = Math.round(ordDiv * 0.75);
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Lines 3a & 3b · Dividends',
        `${name}'s Form 1099-DIV shows Box 1a Ordinary Dividends = ${fmt(ordDiv)} and Box 1b Qualified Dividends = ${fmt(qualDiv)}. When computing Form 1040 Line 9 Total Income, how much is included?`,
        `${name}-এর 1099-DIV-এ Box 1a Ordinary Dividends = ${fmt(ordDiv)} এবং Box 1b Qualified Dividends = ${fmt(qualDiv)}। Form 1040 Line 9 Total Income-এ কত যোগ হবে?`,
        [
          {
            textEn: `Only ${fmt(ordDiv)} (Line 3b) — Line 3a Qualified Dividends are already a subset inside Line 3b`,
            textBn: `শুধু ${fmt(ordDiv)} (Line 3b) — কারণ Line 3a হলো Line 3b-এরই অংশ`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(ordDiv + qualDiv)} (add 3a + 3b together)`,
            textBn: `${fmt(ordDiv + qualDiv)} (3a + 3b দুটোই যোগ হবে)`,
            isCorrect: false,
          },
          {
            textEn: `Only ${fmt(qualDiv)} (Line 3a)`,
            textBn: `শুধু ${fmt(qualDiv)} (Line 3a)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(ordDiv - qualDiv)} (subtract 3a from 3b)`,
            textBn: `${fmt(ordDiv - qualDiv)} (3b থেকে 3a বাদ যাবে)`,
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(ordDiv)} (Line 3b only). Qualified dividends (Line 3a) are already included inside Ordinary dividends (Line 3b) and are shown separately only for lower capital-gain tax rates.`,
        `উত্তর: শুধু ${fmt(ordDiv)} (Line 3b)। Qualified Dividends আগে থেকেই Ordinary Dividends-এর ভেতর থাকায় ৩a ও ৩b কখনোই যোগ করবেন না।`,
        'Remember the Line 9 rule: include 2b, 3b, 4b, 5b, 6b — NEVER add the "a" lines (2a, 3a, 4a, 5a, 6a).',
        'Line 9 নিয়ম: সবসময় "b" লাইন (2b, 3b, 4b, 5b, 6b) যোগ করবেন, "a" লাইন নয়।'
      );
    },
  },
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const capDist = randInt(800, 3200, 400);
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 7 · Capital Gain Distributions',
        `A Single client has ONLY mutual fund Capital Gain Distributions of ${fmt(capDist)} (Form 1099-DIV Box 2a) and no stock sales on Form 8949. How can this be reported on Form 1040 Line 7?`,
        `একজন ক্লায়েন্টের কোনো শেয়ার বিক্রি (Form 8949) নেই—শুধু মিউচুয়াল ফান্ড থেকে ${fmt(capDist)} Capital Gain Distribution (1099-DIV Box 2a) আছে। এটি Form 1040 Line 7-এ কীভাবে বসতে পারে?`,
        [
          {
            textEn: 'If no Schedule D is otherwise required, check the Schedule D not required box on Line 7 and enter directly',
            textBn: 'Schedule D লাগার অন্য কোনো কারণ না থাকলে Line 7-এ "Schedule D not required" চেকবক্স দিয়ে সরাসরি বসানো যায়',
            isCorrect: true,
          },
          {
            textEn: 'Must report it on Form 1040 Line 3b Ordinary Dividends instead',
            textBn: 'এটি Line 3b Ordinary Dividends-এ বসাতে হবে',
            isCorrect: false,
          },
          {
            textEn: 'Must report it on Schedule 1 Line 8z',
            textBn: 'এটি Schedule 1 Line 8z-এ বসাতে হবে',
            isCorrect: false,
          },
          {
            textEn: 'Capital gain distributions are exempt from federal income tax',
            textBn: 'Capital gain distribution ফেডারেল ট্যাক্সমুক্ত',
            isCorrect: false,
          },
        ],
        `Answer: Capital gain distributions go on Form 1040 Line 7 (either via Schedule D, or directly on Line 7 with the "Schedule D not required" box checked when no other Schedule D activity exists).`,
        `উত্তর: অন্য কোনো Schedule D লেনদেন না থাকলে Line 7-এ "Schedule D not required" বক্সে টিক দিয়ে সরাসরি ${fmt(capDist)} বসানো যায়।`,
        'Verify 1099-DIV Box 2a isn’t left out when no 1099-B brokerage statement exists.',
        '1099-B না থাকলেও 1099-DIV Box 2a থাকলে অবশ্যই Line 7-এ নিতে ভুলবেন না।'
      );
    },
  },

  // =========================================================
  // RETIREMENT & SOCIAL SECURITY EXTRA PATTERNS (Lines 4–6)
  // =========================================================
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const agiOther = randInt(16000, 26000, 2000);
      const muni = pick([0, 2000]);
      const ssTotal = randInt(14000, 20000, 2000);
      const prov = agiOther + muni + ssTotal * 0.5;
      const bracket = prov <= 25000 ? '0%' : prov <= 34000 ? 'Up to 50%' : 'Up to 85%';
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 6 · Provisional Income Formula',
        `Single taxpayer ${name} has other taxable income of ${fmt(agiOther)}, tax-exempt interest (Line 2a) of ${fmt(muni)}, and Social Security benefits (Line 6a) of ${fmt(ssTotal)}. What is ${name}'s Provisional Income and maximum taxable tier?`,
        `Single করদাতা ${name}-এর অন্যান্য করযোগ্য আয় ${fmt(agiOther)}, করমুক্ত সুদ (Line 2a) ${fmt(muni)} এবং সোশ্যাল সিকিউরিটি (Line 6a) ${fmt(ssTotal)}। তাঁর Provisional Income ও সর্বোচ্চ করযোগ্য স্তর কোনটি?`,
        [
          {
            textEn: `Provisional Income = ${fmt(prov)} (${fmt(agiOther)} + ${fmt(muni)} + 50% of ${fmt(ssTotal)}) -> ${bracket} tier`,
            textBn: `Provisional Income = ${fmt(prov)} (${fmt(agiOther)} + ${fmt(muni)} + SS-এর ৫০%) -> ${bracket} স্তর`,
            isCorrect: true,
          },
          {
            textEn: `Provisional Income = ${fmt(agiOther + ssTotal)} (uses 100% of SS and ignores Line 2a)`,
            textBn: `Provisional Income = ${fmt(agiOther + ssTotal)} (১০০% SS ধরে)`,
            isCorrect: false,
          },
          {
            textEn: `Provisional Income = ${fmt(agiOther)} (Social Security and Line 2a are excluded)`,
            textBn: `Provisional Income = ${fmt(agiOther)} (SS ও Line 2a ধরা হয় না)`,
            isCorrect: false,
          },
          {
            textEn: `Always 85% taxable regardless of Provisional Income`,
            textBn: `আয় যা-ই হোক সবসময় ৮৫% করযোগ্য`,
            isCorrect: false,
          },
        ],
        `Answer: Provisional Income = Other AGI (${fmt(agiOther)}) + Tax-Exempt Interest (${fmt(muni)}) + 50% of SS (${fmt(ssTotal * 0.5)}) = ${fmt(prov)}. For Single filers: <=$25k = 0%, $25k–$34k = up to 50%, >$34k = up to 85%.`,
        `উত্তর: Provisional Income = অন্যান্য আয় + করমুক্ত সুদ (Line 2a) + SS-এর ৫০% = ${fmt(prov)}। Single সীমা: ≤$25k (0%), $25k–$34k (৫০%), >$34k (৮৫%)।`,
        'Remember: Provisional Income ALWAYS adds Line 2a tax-exempt interest and half (50%) of SSA-1099 Box 5!',
        'Provisional Income-এ অবশ্যই Line 2a করমুক্ত সুদ এবং SSA-1099-এর ৫০% যোগ করবেন!'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 6c · Lump-Sum Election',
        `In 2026, ${name} received a lump-sum Social Security back payment on SSA-1099 covering benefits from 2024 and 2025, and elects the lump-sum method to lower taxable Line 6b. Which checkbox on Form 1040 must be marked?`,
        `${name} ২০২৬ সালে ২০২৪ ও ২০২৫ সালের বকেয়া সোশ্যাল সিকিউরিটি একসাথে (Lump-sum) পেয়েছেন এবং কর কমাতে Lump-sum election নিলেন। Form 1040-এর কোন চেকবক্সে টিক দিতে হবে?`,
        [
          {
            textEn: 'Form 1040 Line 6c (Lump-sum election method checkbox)',
            textBn: 'Form 1040 Line 6c (Lump-sum election পদ্ধতি চেকবক্স)',
            isCorrect: true,
          },
          {
            textEn: 'Form 1040 Line 2a checkbox',
            textBn: 'Form 1040 Line 2a চেকবক্স',
            isCorrect: false,
          },
          {
            textEn: 'Schedule 1 Line 2b checkbox',
            textBn: 'Schedule 1 Line 2b চেকবক্স',
            isCorrect: false,
          },
          {
            textEn: 'Schedule B Part III foreign account box',
            textBn: 'Schedule B Part III চেকবক্স',
            isCorrect: false,
          },
        ],
        `Answer: Form 1040 Line 6c is the checkbox used when electing the Social Security lump-sum method for prior-year back benefits received in 2026.`,
        `উত্তর: আগের বছরের বকেয়া SS একসাথে পাওয়ায় Lump-sum election নিলে Form 1040 Line 6c চেকবক্সে টিক দিতে হয়।`,
        'Check SSA-1099 description for prior-year lump-sum amounts—Line 6c can often cut Line 6b tax significantly.',
        'SSA-1099-এ আগের বছরের বকেয়া থাকলে Line 6c ইলেকশন ব্যবহার করলে ট্যাক্স অনেক কমতে পারে।'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const rollover = randInt(18000, 65000, 5000);
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 4a/4b · Direct Rollover',
        `${name} did a direct trustee-to-trustee rollover of ${fmt(rollover)} from a Traditional IRA to another Traditional IRA (1099-R Box 7 Code G, Box 2a = $0). What goes on Form 1040 Line 4a and Line 4b?`,
        `${name} এক Traditional IRA থেকে আরেক Traditional IRA-তে ${fmt(rollover)} সরাসরি রোলওভার করেছেন (1099-R Box 7 Code G, Box 2a = $0)। Form 1040 Line 4a এবং Line 4b-তে কী বসবে?`,
        [
          {
            textEn: `Line 4a = ${fmt(rollover)}; Line 4b = $0 (check Rollover indicator; $0 enters Line 9)`,
            textBn: `Line 4a = ${fmt(rollover)}; Line 4b = $0 (Rollover টিক; Line 9-এ $0 যাবে)`,
            isCorrect: true,
          },
          {
            textEn: `Line 4a = ${fmt(rollover)}; Line 4b = ${fmt(rollover)} (fully taxable)`,
            textBn: `Line 4a = ${fmt(rollover)}; Line 4b = ${fmt(rollover)} (পুরোটা করযোগ্য)`,
            isCorrect: false,
          },
          {
            textEn: `Skip reporting the 1099-R completely since tax is $0`,
            textBn: `ট্যাক্স $0 হওয়ায় 1099-R রিটার্নে দেখানোর দরকার নেই`,
            isCorrect: false,
          },
          {
            textEn: `Report ${fmt(rollover)} on Schedule 1 Line 8z`,
            textBn: `${fmt(rollover)} বসবে Schedule 1 Line 8z-এ`,
            isCorrect: false,
          },
        ],
        `Answer: Line 4a = ${fmt(rollover)} (gross distribution) and Line 4b = $0 (taxable amount) with the Rollover checkbox/notation. Never omit a Form 1099-R just because taxable amount is $0.`,
        `উত্তর: Line 4a-তে ${fmt(rollover)} এবং Line 4b-তে $0 লিখে Rollover দেখাবেন। $0 ট্যাক্স হলেও 1099-R বাদ দেওয়া যাবে না।`,
        'IRS computers match 1099-R gross Box 1 against Line 4a/5a; omitting a Code G rollover triggers an IRS notice.',
        'Code G রোলওভার বাদ দিলে IRS নোটিশ পাঠায়—তাই Line 4a-তে অঙ্ক ও 4b-তে $0 অবশ্যই দেবেন।'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const dist = randInt(6000, 18000, 2000);
      const penalty = Math.round(dist * 0.1);
      return buildQuestion(
        uid,
        'Session 05',
        '1099-R · Early Withdrawal 10% Penalty',
        `At age 42, ${name} took an early non-qualified distribution of ${fmt(dist)} from a Traditional IRA (no exception applies). In addition to ordinary income tax on Line 4b, what extra penalty and form apply?`,
        `৪২ বছর বয়সে ${name} Traditional IRA থেকে ${fmt(dist)} সময়ের আগে তুলেছেন (কোনো ছাড় নেই)। Line 4b-এর সাধারণ ইনকাম ট্যাক্স ছাড়াও কী জরিমানা ও ফর্ম প্রযোজ্য হবে?`,
        [
          {
            textEn: `10% additional early distribution tax (${fmt(penalty)}) calculated on Form 5329`,
            textBn: `Form 5329-এর মাধ্যমে ১০% অতিরিক্ত জরিমানা (${fmt(penalty)})`,
            isCorrect: true,
          },
          {
            textEn: '20% flat penalty on Schedule C',
            textBn: 'Schedule C-তে ২০% ফ্ল্যাট জরিমানা',
            isCorrect: false,
          },
          {
            textEn: 'No penalty — only ordinary income tax applies at any age',
            textBn: 'কোনো জরিমানা নেই — শুধু সাধারণ ট্যাক্স বসে',
            isCorrect: false,
          },
          {
            textEn: '2% penalty reported on Schedule B',
            textBn: 'Schedule B-তে ২% জরিমানা',
            isCorrect: false,
          },
        ],
        `Answer: Early distributions before age 59½ generally incur a 10% additional tax (${fmt(penalty)}) via Form 5329 unless an exception applies, plus regular income tax on Line 4b.`,
        `উত্তর: ৫৯.৫ বছর বয়সের আগে ছাড় ছাড়া টাকা তুললে নিয়মিত ট্যাক্সের পাশাপাশি Form 5329 দিয়ে ১০% (${fmt(penalty)}) অতিরিক্ত ট্যাক্স বসে।`,
        'Check 1099-R Box 7 Code 1 (early distribution, no known exception) and verify any Form 5329 exceptions.',
        '1099-R Box 7-এ Code 1 থাকলে Form 5329-এ ১০% জরিমানা বা কোনো ছাড় (Exception) আছে কি না দেখুন।'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const pension = randInt(32000, 52000, 2000);
      const ins = randInt(1800, 4200, 400);
      const excl = Math.min(ins, 3000);
      const taxable = pension - excl;
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 5 · PSO Health Exclusion ($3,000)',
        `Retired police officer ${name} received ${fmt(pension)} government pension (Line 5a) and had ${fmt(ins)} of eligible health/LTC insurance premiums paid from the pension under the Public Safety Officer (PSO) rule. What goes on Line 5b?`,
        `অবসরপ্রাপ্ত পুলিশ অফিসার ${name} সরকারি পেনশন পেয়েছেন ${fmt(pension)} (Line 5a) এবং পেনশন থেকে যোগ্য হেলথ প্রিমিয়াম বাবদ ${fmt(ins)} কাটা হয়েছে (PSO নিয়ম)। Line 5b-তে কত বসবে?`,
        [
          {
            textEn: `${fmt(taxable)} (maximum PSO exclusion is $3,000/year, so exclude ${fmt(excl)})`,
            textBn: `${fmt(taxable)} (PSO নিয়মে বছরে সর্বোচ্চ $3,000 বাদ যায়, তাই ${fmt(excl)} বাদ যাবে)`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(pension)} (health insurance never lowers Line 5b)`,
            textBn: `${fmt(pension)} (হেলথ প্রিমিয়ামে Line 5b কমে না)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(pension - ins)} even if premiums exceed $3,000`,
            textBn: `${fmt(pension - ins)} ($3,000-এর বেশি হলেও পুরোটা বাদ যায়)`,
            isCorrect: false,
          },
          {
            textEn: '$0 — retired police pensions are 100% federal tax-exempt',
            textBn: '$0 — পুলিশ পেনশন সম্পূর্ণ করমুক্ত',
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(taxable)} on Line 5b. Eligible retired Public Safety Officers (PSO) can exclude up to $3,000 per year of qualifying health/LTC insurance premiums from Line 5b with the "PSO" notation.`,
        `উত্তর: Line 5b = ${fmt(taxable)}। যোগ্য Public Safety Officer-রা বছরে সর্বোচ্চ $3,000 পর্যন্ত হেলথ প্রিমিয়াম পেনশন থেকে বাদ দিয়ে PSO লিখতে পারেন।`,
        'Check the PSO checkbox/notation in ProSeries Line 5 and cap the exclusion at $3,000.',
        'ProSeries Line 5-এ PSO অপশন দিন এবং বাদ দেওয়ার সীমা সর্বোচ্চ $3,000 রাখুন।'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(NAMES);
      const iraDist = randInt(12000, 28000, 2000);
      const qcd = randInt(3000, 8000, 1000);
      const taxable = iraDist - qcd;
      return buildQuestion(
        uid,
        'Session 05',
        '1040 Line 4 · QCD (Age 70½+) Trap',
        `${name} (age 73) took ${fmt(iraDist)} out of a Traditional IRA (Line 4a), of which ${fmt(qcd)} was sent directly from the IRA custodian to a qualified charity as a QCD. What goes on Form 1040 Line 4a and Line 4b?`,
        `${name} (বয়স ৭৩) Traditional IRA থেকে ${fmt(iraDist)} তুলেছেন, যার মধ্যে ${fmt(qcd)} সরাসরি IRA থেকে চ্যারিটিতে গেছে (QCD)। Form 1040 Line 4a ও Line 4b-তে কী বসবে?`,
        [
          {
            textEn: `Line 4a = ${fmt(iraDist)}; Line 4b = ${fmt(taxable)} (mark QCD indicator; QCD is excluded from Line 4b)`,
            textBn: `Line 4a = ${fmt(iraDist)}; Line 4b = ${fmt(taxable)} (QCD টিক দিন; QCD অংশ Line 4b থেকে বাদ যাবে)`,
            isCorrect: true,
          },
          {
            textEn: `Line 4a = ${fmt(iraDist)}; Line 4b = ${fmt(iraDist)} (must deduct QCD on Schedule A instead)`,
            textBn: `Line 4a = ${fmt(iraDist)}; Line 4b = ${fmt(iraDist)} (QCD কেবল Schedule A-তে বাদ দেওয়া যায়)`,
            isCorrect: false,
          },
          {
            textEn: `Line 4a = ${fmt(taxable)}; Line 4b = ${fmt(taxable)}`,
            textBn: `Line 4a = ${fmt(taxable)}; Line 4b = ${fmt(taxable)}`,
            isCorrect: false,
          },
          {
            textEn: `Line 4a = ${fmt(iraDist)}; Line 4b = $0`,
            textBn: `Line 4a = ${fmt(iraDist)}; Line 4b = $0`,
            isCorrect: false,
          },
        ],
        `Answer: Line 4a shows total distribution (${fmt(iraDist)}), while Line 4b excludes the ${fmt(qcd)} QCD (${fmt(taxable)} taxable) and marks "QCD"—note 1099-R does NOT automatically subtract QCDs for you.`,
        `উত্তর: Line 4a = ${fmt(iraDist)} এবং Line 4b = ${fmt(taxable)} (QCD চিহ্নসহ)। কারণ 1099-R নিজে QCD আলাদা করে দেখায় না, আপনাকেই বাদ দিতে হয়।`,
        '1099-R Box 2a typically shows the full amount as taxable even for QCDs—ask clients 70½+ if any IRA went to charity!',
        '১০৯৯-R সাধারণত QCD বাদ দেয় না—৭০.৫+ বয়সী ক্লায়েন্টকে চ্যারিটিতে সরাসরি পাঠিয়েছেন কি না জিজ্ঞাসা করুন!'
      );
    },
  },

  // =========================================================
  // FILING STATUS & DEPENDENTS EXTRA PATTERNS (Session 04)
  // =========================================================
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      const isMFJ = Math.random() > 0.5;
      const base = isMFJ ? 32200 : 16100;
      const add = isMFJ ? 1650 : 2050;
      const count65 = isMFJ ? pick([1, 2]) : 1;
      const total = base + add * count65;
      return buildQuestion(
        uid,
        'Session 04',
        '2026 Std Deduction · Age 65+',
        `For Tax Year 2026, ${name} files ${
          isMFJ ? `Married Filing Jointly (${count65} spouse${count65 === 2 ? 's' : ''} age 65+)` : 'Single (age 67)'
        } and is not blind. What is the 2026 Standard Deduction?`,
        `২০২৬ ট্যাক্স বছরে ${name} ${
          isMFJ ? `MFJ হিসেবে ফাইল করছেন (${count65} জন ৬৫+ বয়সী)` : 'Single (বয়স ৬৭)'
        }। তাঁর ২০২৬ Standard Deduction কত হবে?`,
        [
          {
            textEn: `${fmt(total)} (${fmt(base)} base + ${count65} × ${fmt(add)} for age 65+)`,
            textBn: `${fmt(total)} (মূল ${fmt(base)} + ৬৫+ বয়সের জন্য ${count65} × ${fmt(add)})`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(base)} (age 65+ adds nothing in 2026)`,
            textBn: `${fmt(base)} (৬৫+ বয়সে বাড়তি কিছু যোগ হয় না)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(base + (isMFJ ? 2050 : 1650) * count65)}`,
            textBn: `${fmt(base + (isMFJ ? 2050 : 1650) * count65)}`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(24150 + add)}`,
            textBn: `${fmt(24150 + add)}`,
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(total)}. For 2026, base Standard Deduction is $16,100 (Single/MFS), $24,150 (HOH), $32,200 (MFJ/QSS), plus $2,050 per condition for unmarried (Single/HOH) or $1,650 per spouse condition for MFJ/MFS/QSS.`,
        `উত্তর: ${fmt(total)}। ২০২৬-এ মূল Standard Deduction ($16,100 Single / $24,150 HOH / $32,200 MFJ)-এর সাথে Unmarried হলে $2,050 এবং Married হলে প্রতি শর্তে $1,650 যোগ হয়।`,
        'Verify birthdate for age 65+ (born before Jan 2, 1962 for 2026) and blindness boxes on Form 1040.',
        '২০২৬ রিটার্নে ৬৫+ বয়স ও অন্ধত্বের চেকবক্স ঠিকমতো দেওয়া হয়েছে কি না যাচাই করুন।'
      );
    },
  },
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 04',
        'Filing Status · MFS Itemizing Trap',
        `${name} is married, lived with their spouse all year, and insists on filing Married Filing Separately (MFS). You learn the spouse already filed MFS and ITEMIZED deductions on Schedule A. Can ${name} claim the 2026 $16,100 Standard Deduction?`,
        `${name} বিবাহিত এবং আলাদা (MFS) ফাইল করছেন। তাঁর স্বামী/স্ত্রী ইতিমধ্যেই MFS ফাইলে Schedule A-তে Itemize করেছেন। ${name} কি ২০২৬-এর $16,100 Standard Deduction নিতে পারবেন?`,
        [
          {
            textEn: 'No — if one MFS spouse itemizes, the other MFS spouse CANNOT take the Standard Deduction ($0 standard deduction)',
            textBn: 'না — MFS-এ একজন Itemize করলে অন্যজন Standard Deduction নিতে পারেন না ($0)',
            isCorrect: true,
          },
          {
            textEn: 'Yes — each separate return independently chooses Standard vs Itemized',
            textBn: 'হ্যাঁ — প্রতিজন আলাদাভাবে Standard বা Itemized নিতে পারেন',
            isCorrect: false,
          },
          {
            textEn: `Yes — ${name} can switch to Head of Household instead`,
            textBn: 'হ্যাঁ — তিনি Head of Household হিসেবে ফাইল করতে পারবেন',
            isCorrect: false,
          },
          {
            textEn: 'Yes, but limited to half ($8,050)',
            textBn: 'হ্যাঁ, তবে অর্ধেক ($8,050) পাবেন',
            isCorrect: false,
          },
        ],
        `Answer: No. Under MFS rules, if one spouse itemizes deductions, the other spouse is required to itemize too (Standard Deduction becomes $0). Also, living with spouse all year disqualifies Head of Household.`,
        `উত্তর: না। MFS নিয়মে এক স্বামী/স্ত্রী Itemize করলে অন্যজন Standard Deduction ($16,100) নিতে পারেন না।`,
        'Always check how the spouse filed before preparing an MFS return.',
        'MFS রিটার্ন করার আগে অবশ্যই জীবনসঙ্গীর ফাইলিং পদ্ধতি যাচাই করবেন।'
      );
    },
  },
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      const childAge = pick([14, 16, 18, 20]);
      const parentIncome = randInt(3200, 6400, 800);
      const parentPassesQR = parentIncome < 5300;
      return buildQuestion(
        uid,
        'Session 04',
        '2026 Dependents · QR $5,300 & CTC/ODC',
        `${name} supports two people in 2026: (1) a ${childAge}-year-old child living with ${name} all year (with valid SSN), and (2) ${name}'s elderly mother (valid SSN) whose gross income is ${fmt(parentIncome)} and receives >50% support from ${name}. What credits apply?`,
        `${name} ২০২৬-এ দুজনকে সহায়তা করেন: (১) সাথে থাকা ${childAge} বছরের সন্তান (বৈধ SSN সহ), এবং (২) মা (বৈধ SSN সহ) যাঁর মোট আয় ${fmt(parentIncome)} এবং >৫০% খরচ ${name} দেন। কোন ক্রেডিটগুলো পাওয়া যাবে?`,
        [
          {
            textEn: `${childAge < 17 ? 'Child Tax Credit ($2,200) for the child' : '$500 ODC for the child (age 17+)'} AND ${
              parentPassesQR ? '$500 ODC for the mother (gross income < $5,300)' : '$0 for mother (exceeds 2026 $5,300 QR income limit)'
            }`,
            textBn: `${childAge < 17 ? 'সন্তানের জন্য $2,200 CTC' : 'সন্তানের জন্য $500 ODC (বয়স ১৭+)'} এবং ${
              parentPassesQR ? 'মায়ের জন্য $500 ODC (আয় < $5,300)' : 'মায়ের জন্য $0 ($5,300 আয় সীমার বেশি)'
            }`,
            isCorrect: true,
          },
          {
            textEn: `$2,200 Child Tax Credit for BOTH the child and the mother`,
            textBn: `সন্তান ও মা উভয়ের জন্যই $2,200 CTC`,
            isCorrect: false,
          },
          {
            textEn: `${childAge < 17 ? '$2,200 CTC' : '$500 ODC'} for child, and ALWAYS $500 ODC for mother regardless of income`,
            textBn: `মায়ের আয় যা-ই হোক সবসময়ই $500 ODC`,
            isCorrect: false,
          },
          {
            textEn: '$0 credits because only children under age 13 qualify',
            textBn: 'কোনো ক্রেডিট নেই কারণ বয়স ১৩-এর নিচে হতে হয়',
            isCorrect: false,
          },
        ],
        `Answer: In 2026, Child Tax Credit is $2,200 for a Qualifying Child UNDER age 17 with valid SSN ($500 ODC if 17+). A Qualifying Relative (mother) must have gross income under $5,300 in 2026 to qualify for the $500 ODC.`,
        `উত্তর: ২০২৬-এ ১৭ বছরের নিচের সন্তানের জন্য $2,200 CTC (১৭+ হলে $500 ODC)। আর মা Qualifying Relative হতে গেলে ২০২৬-এ তাঁর আয় $5,300-এর কম হতে হবে ($500 ODC)।`,
        'Check both age (<17 vs 17+ for CTC vs ODC) and the 2026 $5,300 gross income limit for Qualifying Relatives.',
        'CTC-র জন্য বয়স (<১৭) ও Qualifying Relative-এর জন্য $5,300 আয় সীমা যাচাই করুন।'
      );
    },
  },
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      const isStudent = Math.random() > 0.45;
      const age = isStudent ? 21 : 20;
      return buildQuestion(
        uid,
        'Session 04',
        'Qualifying Child · Student Age 24 Rule',
        `${name}'s ${age}-year-old son lived at home (or at college) and did NOT provide over half of his own support in 2026, while earning $7,500 part-time. He ${
          isStudent ? 'was a FULL-TIME college student for 5+ months' : 'was NOT a student at all'
        }. Can he qualify as ${name}'s Qualifying Child?`,
        `${name}-এর ${age} বছর বয়সী ছেলে ২০২৬-এ $7,500 আয় করেছে এবং নিজের অর্ধেক খরচ নিজে দেয়নি। সে ${
          isStudent ? '৫+ মাস ফুল-টাইম কলেজ ছাত্র ছিল' : 'ছাত্র ছিল না'
        }। সে কি Qualifying Child হিসেবে গণ্য হবে?`,
        [
          {
            textEn: isStudent
              ? 'Yes — Qualifying Child allows under age 24 if a full-time student (no $5,300 gross income test for QC)'
              : 'No — fails QC age test (19+ and not a student) AND fails QR ($7,500 >= $5,300 limit)',
            textBn: isStudent
              ? 'হ্যাঁ — ফুল-টাইম ছাত্র হলে ২৪ বছরের নিচে QC হয় এবং QC-তে $5,300 আয় সীমা নেই'
              : 'না — ছাত্র না হওয়ায় QC-র বয়স সীমা (<১৯) এবং QR-এর আয় সীমা ($5,300) দুটোই ফেল করেছে',
            isCorrect: true,
          },
          {
            textEn: isStudent
              ? 'No — earning $7,500 disqualifies any dependent over $5,300'
              : 'Yes — Qualifying Child goes up to age 24 for everyone',
            textBn: isStudent
              ? 'না — $5,300-এর বেশি আয় করলে কেউই ডিপেন্ডেন্ট হয় না'
              : 'হ্যাঁ — সবার জন্যই QC বয়স সীমা ২৪',
            isCorrect: false,
          },
          {
            textEn: 'Qualifies for the $2,200 Child Tax Credit either way',
            textBn: 'দুই ক্ষেত্রেই $2,200 CTC পাবে',
            isCorrect: false,
          },
          {
            textEn: 'Qualifies as Qualifying Surviving Spouse',
            textBn: 'Qualifying Surviving Spouse হিসেবে গণ্য হবে',
            isCorrect: false,
          },
        ],
        isStudent
          ? `Answer: Yes (Qualifying Child -> $500 ODC since age 17+). Qualifying Child has NO $5,300 gross income cap and allows under age 24 for full-time students (5+ months).`
          : `Answer: No. At age ${age} and NOT a student, he fails QC (must be <19) AND fails Qualifying Relative ($7,500 exceeds 2026 $5,300 gross income limit).`,
        isStudent
          ? `উত্তর: হ্যাঁ (Qualifying Child -> ১৭+ হওয়ায় $500 ODC)। ফুল-টাইম ছাত্র হলে ২৪ বছরের নিচে QC হয় এবং $5,300 আয় সীমা লাগে না।`
          : `উত্তর: না। ছাত্র না হলে ১৯+ বয়সে QC হয় না, আবার $7,500 আয় থাকায় QR ($5,300 সীমা)-ও হয় না।`,
        'The $5,300 gross income test applies ONLY to Qualifying Relatives—never to Qualifying Children.',
        '$5,300 আয় সীমা শুধু Qualifying Relative-এর ক্ষেত্রে, Qualifying Child-এর জন্য নয়।'
      );
    },
  },
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 04',
        'Head of Household Requirements',
        `Unmarried taxpayer ${name} paid 65% of the cost of keeping up a home for their dependent child who lived there over half the year. Which filing status yields a higher 2026 Standard Deduction than Single?`,
        `অবিবাহিত করদাতা ${name} বছরের অর্ধেকের বেশি সময় সাথে থাকা ডিপেন্ডেন্ট সন্তানের জন্য বাড়ির ৬৫% খরচ বহন করেছেন। Single-এর চেয়ে বেশি স্ট্যান্ডার্ড ডিডাকশন পেতে কোন ফাইলিং স্ট্যাটাস নেবেন?`,
        [
          {
            textEn: 'Head of Household (HOH) — 2026 Standard Deduction = $24,150',
            textBn: 'Head of Household (HOH) — ২০২৬ Standard Deduction = $24,150',
            isCorrect: true,
          },
          {
            textEn: 'Married Filing Jointly — $32,200',
            textBn: 'Married Filing Jointly — $32,200',
            isCorrect: false,
          },
          {
            textEn: 'Single — $24,150',
            textBn: 'Single — $24,150',
            isCorrect: false,
          },
          {
            textEn: 'Qualifying Surviving Spouse — $16,100',
            textBn: 'Qualifying Surviving Spouse — $16,100',
            isCorrect: false,
          },
        ],
        `Answer: Head of Household (HOH) gives a $24,150 2026 Standard Deduction (vs. $16,100 Single) when unmarried/considered unmarried, paying >50% home upkeep, with a qualifying person.`,
        `উত্তর: Head of Household (HOH)-এ ২০২৬ Standard Deduction হলো $24,150 (Single $16,100-এর চেয়ে বেশি)।`,
        'Check HOH Form 8867 Due Diligence requirements—verify >50% household cost and residency.',
        'HOH-এর জন্য >৫০% বাড়ির খরচ ও সন্তানের বসবাসের প্রমাণ Form 8867 অনুযায়ী রাখুন।'
      );
    },
  },
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 04',
        'QSS 2-Year Widow/Widower Rule',
        `${name}'s spouse passed away in 2024 (remained unmarried in 2026) and ${name} maintains a home for a dependent child. What filing status applies for 2026, and what is the 2026 Standard Deduction?`,
        `${name}-এর জীবনসঙ্গী ২০২৪ সালে মারা গেছেন (২০২৬-এও পুনর্বিবাহ করেননি) এবং তিনি একটি ডিপেন্ডেন্ট সন্তানের সাথে থাকেন। ২০২৬ সালে কোন ফাইলিং স্ট্যাটাস ও Standard Deduction প্রযোজ্য হবে?`,
        [
          {
            textEn: 'Qualifying Surviving Spouse (QSS) — $32,200 Standard Deduction (for up to 2 years after year of death)',
            textBn: 'Qualifying Surviving Spouse (QSS) — $32,200 Standard Deduction (মৃত্যুর পর ২ বছর পর্যন্ত)',
            isCorrect: true,
          },
          {
            textEn: 'Married Filing Jointly — $32,200 (forever until remarried)',
            textBn: 'Married Filing Jointly — $32,200 (বিয়ে না করা পর্যন্ত আজীবন)',
            isCorrect: false,
          },
          {
            textEn: 'Single — $16,100',
            textBn: 'Single — $16,100',
            isCorrect: false,
          },
          {
            textEn: 'Married Filing Separately — $16,100',
            textBn: 'Married Filing Separately — $16,100',
            isCorrect: false,
          },
        ],
        `Answer: Qualifying Surviving Spouse (QSS) applies for the 2 tax years following the spouse's year of death (2025 & 2026 after a 2024 death) if unmarried with a dependent child, granting the $32,200 Standard Deduction.`,
        `উত্তর: মৃত্যুর বছরের পরের ২ বছর (২০২৪-এ মৃত্যু হলে ২০২৫ ও ২০২৬) ডিপেন্ডেন্ট সন্তান থাকলে QSS পাওয়া যায় এবং Standard Deduction হয় $32,200।`,
        'Year of death = MFJ; next 2 years with qualifying child = QSS ($32,200 in 2026); year 3+ = HOH or Single.',
        'মৃত্যুর বছর MFJ; পরের ২ বছর সন্তান থাকলে QSS ($32,200); ৩য় বছর থেকে HOH বা Single।'
      );
    },
  },

  // =========================================================
  // FORMS, DEADLINES & TINS EXTRA PATTERNS (Session 04)
  // =========================================================
  {
    topic: 'forms-deadlines-tins',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      const taxOwed = randInt(2500, 8000, 500);
      return buildQuestion(
        uid,
        'Session 04',
        'Form 4868 · Filing vs Payment Extension',
        `${name} files Form 4868 on April 15, 2027 to get an automatic 6-month extension until October 15, 2027, and owes ${fmt(taxOwed)} in federal tax. Does Form 4868 extend the deadline to PAY the ${fmt(taxOwed)} without interest/penalties?`,
        `${name} April 15, 2027-এ Form 4868 দিয়ে October 15, 2027 পর্যন্ত ৬ মাসের এক্সটেনশন নিয়েছেন, কিন্তু তাঁর ${fmt(taxOwed)} ট্যাক্স বকেয়া আছে। Form 4868 কি ট্যাক্স পরিশোধের সময়ও সুদ/জরিমানা ছাড়া বাড়ায়?`,
        [
          {
            textEn: `No — Form 4868 extends the time to FILE (to Oct 15), NOT the time to PAY; ${fmt(taxOwed)} is still due April 15`,
            textBn: `না — Form 4868 শুধু রিটার্ন জমা (FILE) করার সময় বাড়ায়, ট্যাক্স দেওয়ার (PAY) সময় নয়; ${fmt(taxOwed)} ১৫ এপ্রিলেই দিতে হবে`,
            isCorrect: true,
          },
          {
            textEn: 'Yes — Form 4868 pauses all tax payment, penalties, and interest until October 15',
            textBn: 'হ্যাঁ — ১৫ অক্টোবর পর্যন্ত পেমেন্ট ও জরিমানা সব স্থগিত থাকে',
            isCorrect: false,
          },
          {
            textEn: 'Form 4868 gives a 12-month extension for both filing and payment',
            textBn: 'Form 4868-এ ফাইল ও পেমেন্টের জন্য ১২ মাস সময় পাওয়া যায়',
            isCorrect: false,
          },
          {
            textEn: 'Form 4868 applies only to Nonresident Aliens filing Form 1040-NR',
            textBn: 'Form 4868 শুধু Nonresident Alien (1040-NR)-এর জন্য',
            isCorrect: false,
          },
        ],
        `Answer: No! Form 4868 extends time to FILE only (until Oct 15), NOT time to PAY. Estimated tax due (${fmt(taxOwed)}) should be paid by April 15 to avoid failure-to-pay penalty & interest.`,
        `উত্তর: না! Form 4868 কেবল রিটার্ন দাখিলের সময় বাড়ায় (১৫ অক্টোবর), ট্যাক্স পরিশোধের নয়—১৫ এপ্রিলের মধ্যেই বকেয়া পরিশোধ করতে হয়।`,
        'Always estimate balance due and send an extension payment with Form 4868 before April 15.',
        'Form 4868 পাঠানোর সময় সম্ভাব্য বকেয়া ট্যাক্স হিসাব করে ১৫ এপ্রিলের আগেই জমা দেবেন।'
      );
    },
  },
  {
    topic: 'forms-deadlines-tins',
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Session 04',
        'Form 1040-X · Amendment Window',
        `${name} discovered an omitted Form W-2 or credit on a filed return and wants a refund via Form 1040-X. What is the general statutory deadline to claim a refund on Form 1040-X?`,
        `দাখিল করা রিটার্নে ভুল বা বাদ পড়া ক্রেডিট ঠিক করে রিফান্ড নিতে ${name} Form 1040-X জমা দেবেন। রিফান্ড দাবি করার সাধারণ সময়সীমা কত?`,
        [
          {
            textEn: 'Within 3 years from the original return filing date OR 2 years from the date the tax was paid, whichever is later',
            textBn: 'মূল রিটার্ন জমার তারিখ থেকে ৩ বছর অথবা ট্যাক্স পরিশোধের তারিখ থেকে ২ বছর—যেটি পরে আসে',
            isCorrect: true,
          },
          {
            textEn: 'Within 6 months of filing (by October 15 only)',
            textBn: 'ফাইল করার ৬ মাসের মধ্যে (শুধু ১৫ অক্টোবর পর্যন্ত)',
            isCorrect: false,
          },
          {
            textEn: 'Within 180 days using Form 4868',
            textBn: 'Form 4868 দিয়ে ১৮০ দিনের মধ্যে',
            isCorrect: false,
          },
          {
            textEn: 'Amended returns can never claim additional refunds',
            textBn: 'Amended রিটার্নে কখনোই বাড়তি রিফান্ড নেওয়া যায় না',
            isCorrect: false,
          },
        ],
        `Answer: Generally within 3 years after filing the original return or 2 years after paying the tax, whichever is later (Form 1040-X).`,
        `উত্তর: Form 1040-X দিয়ে সাধারণত মূল রিটার্ন জমার ৩ বছর অথবা ট্যাক্স দেওয়ার ২ বছরের মধ্যে (যেটি পরে হয়) রিফান্ড দাবি করা যায়।`,
        'Use Form 1040-X to correct a return AFTER it has already been filed and accepted—do not file a second original Form 1040.',
        'রিটার্ন অ্যাকসেপ্ট হওয়ার পর ভুল পেলে নতুন করে 1040 না দিয়ে Form 1040-X দেবেন।'
      );
    },
  },
  {
    topic: 'forms-deadlines-tins',
    session: 'Session 04',
    gen: (uid) => {
      const caseType = pick(['nr', 'dual', 'sr'] as const);
      if (caseType === 'sr') {
        return buildQuestion(
          uid,
          'Session 04',
          'Form 1040-SR · Age 65+ Form',
          `A U.S. resident taxpayer is age 68 and wants larger print and a built-in Standard Deduction chart. Which return form is specifically designed for taxpayers age 65 or older?`,
          `৬৮ বছর বয়সী একজন আমেরিকান করদাতার জন্য বড় ফন্ট ও Standard Deduction চার্টসহ কোন ইনকাম ট্যাক্স ফর্মটি তৈরি করা হয়েছে?`,
          [
            {
              textEn: 'Form 1040-SR (U.S. Tax Return for Seniors — age 65+)',
              textBn: 'Form 1040-SR (৬৫+ বয়সী সিনিয়র নাগরিকদের জন্য)',
              isCorrect: true,
            },
            {
              textEn: 'Form 1040-NR (Nonresident Alien)',
              textBn: 'Form 1040-NR (অনাবাসীদের জন্য)',
              isCorrect: false,
            },
            {
              textEn: 'Form 1040-X (Amended Return)',
              textBn: 'Form 1040-X (সংশোধিত রিটার্ন)',
              isCorrect: false,
            },
            {
              textEn: 'Form 4852 (Substitute W-2)',
              textBn: 'Form 4852 (বিকল্প W-2)',
              isCorrect: false,
            },
          ],
          `Answer: Form 1040-SR is the senior version of Form 1040 for taxpayers age 65 or older.`,
          `উত্তর: ৬৫ বছর বা তার বেশি বয়সীদের জন্য হলো Form 1040-SR।`,
          'In ProSeries, Form 1040-SR activates automatically or via senior form option when age 65+ is met.',
          'বয়স ৬৫+ হলে ProSeries-এ সিনিয়র অপশন থেকে Form 1040-SR পাওয়া যায়।'
        );
      }
      if (caseType === 'dual') {
        return buildQuestion(
          uid,
          'Session 04',
          'Dual-Status Alien Filing Rule',
          `A taxpayer was a Nonresident Alien from January to July 2026 and became a U.S. Resident Alien in August 2026. What is their filing classification for 2026?`,
          `একজন করদাতা জানুয়ারি থেকে জুলাই ২০২৬ পর্যন্ত Nonresident Alien ছিলেন এবং আগস্ট ২০২৬ থেকে U.S. Resident Alien হয়েছেন। ২০২৬ সালে তাঁর ফাইলিং স্ট্যাটাস শ্রেণি কোনটি?`,
          [
            {
              textEn: 'Dual-Status Alien (taxed under nonresident rules for part 1 and resident rules for part 2)',
              textBn: 'Dual-Status Alien (একই বছরে আংশিক অনাবাসী ও আংশিক আবাসী করদাতা)',
              isCorrect: true,
            },
            {
              textEn: 'Qualifying Surviving Spouse',
              textBn: 'Qualifying Surviving Spouse',
              isCorrect: false,
            },
            {
              textEn: 'Always exempt from filing any Form 1040 or 1040-NR',
              textBn: 'কোনো রিটার্নই ফাইল করতে হয় না',
              isCorrect: false,
            },
            {
              textEn: 'Must file Form 940 FUTA instead of Form 1040',
              textBn: 'Form 1040-এর বদলে Form 940 দিতে হবে',
              isCorrect: false,
            },
          ],
          `Answer: Dual-Status Alien—when residency status changes during the same tax year (e.g., Nonresident to Resident), dual-status rules apply.`,
          `উত্তর: একই বছরে আবাসী ও অনাবাসী উভয় স্ট্যাটাস থাকলে Dual-Status Alien নিয়ম প্রযোজ্য হয়।`,
          'Verify arrival/departure dates and visa days before choosing Form 1040 vs Form 1040-NR vs Dual-Status.',
          'আগমন-নির্গমন ও রেসিডেন্সি তারিখ যাচাই করে তবেই 1040 / 1040-NR / Dual-Status ঠিক করুন।'
        );
      }
      return buildQuestion(
        uid,
        'Session 04',
        'Form 1040-NR · U.S.-Source Income',
        `A Nonresident Alien living abroad earns U.S.-source Effectively Connected Income (ECI) in 2026. Which tax return form must they file?`,
        `বিদেশে বসবাসকারী একজন Nonresident Alien ২০২৬ সালে U.S.-source ECI আয় করেছেন। তাঁকে কোন ফর্মে রিটার্ন জমা দিতে হবে?`,
        [
          {
            textEn: 'Form 1040-NR (U.S. Nonresident Alien Income Tax Return)',
            textBn: 'Form 1040-NR (Nonresident Alien ইনকাম ট্যাক্স রিটার্ন)',
            isCorrect: true,
          },
          {
            textEn: 'Form 1040-SR',
            textBn: 'Form 1040-SR',
            isCorrect: false,
          },
          {
            textEn: 'Form W-3',
            textBn: 'Form W-3',
            isCorrect: false,
          },
          {
            textEn: 'Form 1040-X only',
            textBn: 'শুধু Form 1040-X',
            isCorrect: false,
          },
        ],
        `Answer: Form 1040-NR is used by Nonresident Aliens with U.S.-source income / ECI.`,
        `উত্তর: Nonresident Alien-দের U.S.-source আয়ের জন্য Form 1040-NR ব্যবহার হয়।`,
        'Nonresident Aliens generally cannot file MFJ or take the standard deduction unless specific treaty exceptions apply.',
        '1040-NR-এ সাধারণত স্ট্যান্ডার্ড ডিডাকশন বা MFJ প্রযোজ্য হয় না।'
      );
    },
  },

  // =========================================================
  // BUSINESS / 1099-NEC / 1099-K / 4797 / SCH E / FARM EXTRA PATTERNS
  // =========================================================
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const cost = randInt(1200, 2400, 200);
      const soldLoss = cost - randInt(300, 600, 100);
      const isGain = Math.random() > 0.5;
      const proceeds = isGain ? cost + randInt(300, 700, 100) : soldLoss;
      return buildQuestion(
        uid,
        'Schedule 1',
        '1099-K · Personal Item Gain vs Loss',
        `${name} received a Form 1099-K showing ${fmt(proceeds)} from selling a personal used item online that originally cost ${fmt(cost)}. How is this treated?`,
        `${name} নিজের ব্যবহৃত একটি ব্যক্তিগত জিনিস (যার কেনা দাম ছিল ${fmt(cost)}) অনলাইনে ${fmt(proceeds)}-এ বিক্রি করে Form 1099-K পেয়েছেন। এর ট্যাক্স হিসাব কী হবে?`,
        [
          {
            textEn: isGain
              ? `Personal item sold at a GAIN (${fmt(proceeds - cost)}): taxable gain reported via Form 8949 / Schedule D`
              : `Personal item sold at a LOSS: loss is NOT deductible; zero out gross ${fmt(proceeds)} on Schedule 1 top 1099-K line`,
            textBn: isGain
              ? `লাভে বিক্রি (${fmt(proceeds - cost)}): লাভটুকু Form 8949 / Schedule D-তে করযোগ্য`
              : `লসে বিক্রি: ব্যক্তিগত লস বাদযোগ্য নয়; Schedule 1-এর শুরুর 1099-K ঘরে ${fmt(proceeds)} দিয়ে শূন্য (offset) করবেন`,
            isCorrect: true,
          },
          {
            textEn: `Report full ${fmt(proceeds)} on Schedule C as business income`,
            textBn: `পুরো ${fmt(proceeds)} ব্যবসায়িক আয় হিসেবে Schedule C-তে বসাবেন`,
            isCorrect: false,
          },
          {
            textEn: isGain
              ? 'Exclude personal gain because used items are never taxable'
              : `Deduct the -${fmt(cost - proceeds)} personal loss on Schedule 1 Line 8a`,
            textBn: isGain
              ? 'ব্যক্তিগত জিনিসের লাভ কখনোই করযোগ্য নয়'
              : `-${fmt(cost - proceeds)} ব্যক্তিগত লস Schedule 1 Line 8a-তে বাদ দেবেন`,
            isCorrect: false,
          },
          {
            textEn: 'Report on Schedule 1 Line 7 as unemployment',
            textBn: 'Schedule 1 Line 7-এ বসাবেন',
            isCorrect: false,
          },
        ],
        isGain
          ? `Answer: A personal item sold at a GAIN (${fmt(proceeds - cost)}) produces taxable capital gain (Form 8949/Sch D), never a tax-free sale.`
          : `Answer: A personal item sold at a LOSS is a nondeductible personal loss—use Schedule 1's top 1099-K adjustment field to report & offset the ${fmt(proceeds)} so it isn't taxed.`,
        isGain
          ? `উত্তর: ব্যক্তিগত জিনিস লাভে বিক্রি করলে লাভটুকু (${fmt(proceeds - cost)}) করযোগ্য হয় (Form 8949 / Sch D)।`
          : `উত্তর: ব্যক্তিগত জিনিস লসে বিক্রি করলে সেই লস বাদ যায় না; Schedule 1-এর উপরের 1099-K সমন্বয় ঘরে ${fmt(proceeds)} বসিয়ে শূন্য করবেন।`,
        'Check basis of any personal-use items shown on Form 1099-K—never dump gross 1099-K blindly onto Schedule C.',
        '1099-K-তে ব্যক্তিগত জিনিস বিক্রির টাকা থাকলে কেনা দাম মিলিয়ে তবেই এন্ট্রি দিন।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const rev = randInt(18000, 36000, 2000);
      const hasServices = Math.random() > 0.45;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Airbnb / Short-Term Rental · Sch E vs C',
        `${name} earned ${fmt(rev)} from a short-term rental (Airbnb/VRBO) in 2026 and ${
          hasServices
            ? 'provided daily maid service, breakfast, and concierge tours (substantial services)'
            : 'only provided standard utilities, internet, and turnover cleaning between stays (NO substantial services)'
        }. Where does it belong?`,
        `${name} ২০২৬ সালে Airbnb/VRBO থেকে ${fmt(rev)} আয় করেছেন এবং ${
          hasServices
            ? 'প্রতিদিন রুম পরিষ্কার, নাশতা ও গাইড সার্ভিস (Substantial services) দিয়েছেন'
            : 'শুধু সাধারণ ইউটিলিটি ও গেস্ট বদলের সময় পরিষ্কার করেছেন (কোনো অতিরিক্ত সেবা দেননি)'
        }। এটি কোন শিডিউলে বসবে?`,
        [
          {
            textEn: hasServices
              ? 'Schedule C (Line 3) + Self-Employment (SE) Tax because substantial services were provided'
              : 'Schedule E (Line 5) passive rental income — NO SE Tax',
            textBn: hasServices
              ? 'Schedule C (Line 3) + SE ট্যাক্স, কারণ Substantial services দেওয়া হয়েছে'
              : 'Schedule E (Line 5) প্যাসিভ রেন্টাল আয় — কোনো SE ট্যাক্স নেই',
            isCorrect: true,
          },
          {
            textEn: hasServices
              ? 'Schedule E (Line 5) — all rentals always go on Schedule E'
              : 'Schedule C (Line 3) + SE Tax — all Airbnb always requires SE Tax',
            textBn: hasServices
              ? 'Schedule E (Line 5) — সব রেন্টালই Schedule E-তে যায়'
              : 'Schedule C + SE ট্যাক্স — সব Airbnb-তেই SE ট্যাক্স দিতে হয়',
            isCorrect: false,
          },
          {
            textEn: 'Schedule 1 Line 8l (Personal Property Rental)',
            textBn: 'Schedule 1 Line 8l (ব্যক্তিগত সম্পত্তি ভাড়া)',
            isCorrect: false,
          },
          {
            textEn: 'Form 1040 Line 1b (Household Employee)',
            textBn: 'Form 1040 Line 1b',
            isCorrect: false,
          },
        ],
        hasServices
          ? `Answer: Schedule C + SE Tax. Short-term rentals with substantial hotel-like services (daily cleaning, meals, tours) are active business income on Schedule C (Schedule 1 Line 3).`
          : `Answer: Schedule E (Schedule 1 Line 5) with NO Self-Employment tax because only normal maintenance/turnover cleaning was provided.`,
        hasServices
          ? `উত্তর: হোটেলের মতো অতিরিক্ত সেবা দিলে তা Schedule C (Line 3) ও SE ট্যাক্সের আওতায় পড়ে।`
          : `উত্তর: শুধু সাধারণ ভাড়া ও গেস্ট বদলের সময় পরিষ্কার করলে তা Schedule E (Line 5)-এ বসে এবং SE ট্যাক্স হয় না।`,
        'Ask Airbnb/VRBO hosts about daily housekeeping/meals—substantial services move income from Schedule E to Schedule C!',
        'Airbnb ক্লায়েন্টকে জিজ্ঞেস করুন দৈনিক সেবা বা খাবার দেন কি না—তাহলে Schedule E বদলে Schedule C হবে।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 5 · 4-Step Loss Ordering',
        `${name} receives a Schedule K-1 showing a large partnership/S-corp business loss. In what exact order must loss limitations be applied before deducting on Schedule 1 Line 5?`,
        `${name}-এর পার্টনারশিপ/S-corp Schedule K-1-এ বড় লস এসেছে। Schedule 1 Line 5-এ বসানোর আগে কোন সঠিক ক্রমে (Order) লস লিমিটগুলো চেক করতে হয়?`,
        [
          {
            textEn: '1. Basis -> 2. At-Risk (Form 6198) -> 3. Passive Activity (Form 8582) -> 4. Excess Business Loss (Form 461)',
            textBn: '১. Basis -> ২. At-Risk (Form 6198) -> ৩. Passive Activity (Form 8582) -> ৪. Excess Business Loss (Form 461)',
            isCorrect: true,
          },
          {
            textEn: '1. Form 461 -> 2. Passive Activity -> 3. At-Risk -> 4. Basis',
            textBn: '১. Form 461 -> ২. Passive -> ৩. At-Risk -> ৪. Basis',
            isCorrect: false,
          },
          {
            textEn: '1. Passive Activity -> 2. Basis -> 3. Form 461 -> 4. At-Risk',
            textBn: '১. Passive -> ২. Basis -> ৩. Form 461 -> ৪. At-Risk',
            isCorrect: false,
          },
          {
            textEn: 'K-1 losses have no limitations and enter Schedule 1 Line 5 in full',
            textBn: 'K-1 লসে কোনো সীমা নেই—পুরোটাই Line 5-এ বসে',
            isCorrect: false,
          },
        ],
        `Answer: Strict 4-step loss ordering: (1) Basis -> (2) At-Risk (Form 6198) -> (3) Passive Activity (Form 8582) -> (4) Section 461(l) Excess Business Loss (Form 461 -> carried to Line 8p).`,
        `উত্তর: সঠিক ৪ ধাপের ক্রম: Basis -> At-Risk (6198) -> Passive (8582) -> Excess Business Loss (461)।`,
        'Enter K-1 basis tracking in ProSeries first; skipping basis lets disallowed losses slip onto Line 5.',
        'ProSeries-এ K-1 লস নেওয়ার আগে অবশ্যই Basis যাচাই করে নেবেন।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 6 · Pure Farm vs Livestock',
        `${name} runs a farm in 2026: sells corn/wheat crops ($55,000), resale feeder calves ($18,000), and older dairy cows used on the farm ($14,000). Which items go on Schedule F (Line 6) vs Form 4797 (Line 4)?`,
        `${name} ২০২৬-এ খামার থেকে ফসল ($55,000), বিক্রির জন্য কেনা বাছুর ($18,000) ও দুগ্ধ উৎপাদনে ব্যবহৃত পুরনো গাভী ($14,000) বিক্রি করেছেন। কোনটি Schedule F (Line 6) এবং কোনটি Form 4797 (Line 4)-এ যাবে?`,
        [
          {
            textEn: 'Crops & resale feeder calves -> Schedule F (Line 6); dairy cows held for farm use -> Form 4797 (Line 4)',
            textBn: 'ফসল ও বিক্রির বাছুর -> Schedule F (Line 6); খামারে ব্যবহৃত দুগ্ধ গাভী -> Form 4797 (Line 4)',
            isCorrect: true,
          },
          {
            textEn: 'All three items go on Schedule F (Line 6)',
            textBn: 'তিনটিই Schedule F (Line 6)-এ যাবে',
            isCorrect: false,
          },
          {
            textEn: 'All three items go on Form 4797 (Line 4)',
            textBn: 'তিনটিই Form 4797 (Line 4)-এ যাবে',
            isCorrect: false,
          },
          {
            textEn: 'Dairy cows go on Schedule 1 Line 8j as hobby income',
            textBn: 'দুগ্ধ গাভী Schedule 1 Line 8j-তে বসবে',
            isCorrect: false,
          },
        ],
        `Answer: Farm crops & livestock held for resale go on Schedule F (Schedule 1 Line 6); breeding, dairy, or work livestock used in the farm business may belong on Form 4797 (Schedule 1 Line 4).`,
        `উত্তর: ফসল ও বিক্রির পশু যায় Schedule F (Line 6)-এ; আর খামারে ব্যবহৃত Breeding/Dairy পশু যায় Form 4797 (Line 4)-এ।`,
        'Separate Schedule F resale livestock from Form 4797 business breeding/dairy livestock in ProSeries.',
        'ProSeries-এ বিক্রির পশু (Schedule F) ও খামারের দুগ্ধ/প্রজনন পশু (Form 4797) আলাদা করুন।'
      );
    },
  },

  // =========================================================
  // PAYROLL PAYCHECK EXTRA PATTERNS (Payroll)
  // =========================================================
  {
    topic: 'payroll-paycheck',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      const gross = randInt(1200, 2600, 200);
      const sec125 = randInt(100, 300, 50);
      const ficaBase = gross - sec125;
      return buildQuestion(
        uid,
        'Payroll',
        'Section 125 Pre-Tax vs FICA Math',
        `Employee ${name} earns ${fmt(gross)} gross this pay period and pays ${fmt(sec125)} toward a pre-tax Section 125 cafeteria health insurance plan (no 401(k)). What taxable wage base applies for FIT AND for FICA (Social Security/Medicare)?`,
        `কর্মচারী ${name}-এর Gross Pay ${fmt(gross)} এবং Section 125 প্রি-ট্যাক্স হেলথ প্রিমিয়াম কাটা হয়েছে ${fmt(sec125)} (কোনো 401(k) নেই)। তাঁর FIT এবং FICA (SS/Medicare) কোন বেতনের ওপর হিসাব হবে?`,
        [
          {
            textEn: `BOTH FIT and FICA are taxed on ${fmt(ficaBase)} (Section 125 lowers BOTH income tax and FICA wages)`,
            textBn: `FIT ও FICA উভয়ই ${fmt(ficaBase)}-এর ওপর (Section 125 ইনকাম ট্যাক্স ও FICA দুইটাই কমায়)`,
            isCorrect: true,
          },
          {
            textEn: `FIT is taxed on ${fmt(ficaBase)}, while FICA is still taxed on ${fmt(gross)}`,
            textBn: `FIT ${fmt(ficaBase)}-এ কিন্তু FICA পুরো ${fmt(gross)}-এ`,
            isCorrect: false,
          },
          {
            textEn: `Both FIT and FICA are taxed on ${fmt(gross)}`,
            textBn: `উভয়ই পুরো ${fmt(gross)}-এর ওপর`,
            isCorrect: false,
          },
          {
            textEn: `FICA is taxed on ${fmt(ficaBase)}, while FIT is taxed on ${fmt(gross)}`,
            textBn: `FICA ${fmt(ficaBase)}-এ কিন্তু FIT ${fmt(gross)}-এ`,
            isCorrect: false,
          },
        ],
        `Answer: Both FIT and FICA use ${fmt(ficaBase)}. Unlike Traditional 401(k) (which lowers FIT only), Section 125 cafeteria health premiums lower BOTH FIT and FICA taxable wages.`,
        `উত্তর: FIT ও FICA দুইটাই ${fmt(ficaBase)}-এর ওপর হবে। Traditional 401(k) শুধু FIT কমায়, কিন্তু Section 125 হেলথ প্রিমিয়াম FIT ও FICA উভয়ই কমায়।`,
        'Check payroll deduction codes: Section 125 medical must reduce W-2 Boxes 1, 3, and 5.',
        'Section 125 হেলথ প্রিমিয়াম W-2 Box 1, 3 এবং 5—তিনটিই কমায় কি না যাচাই করুন।'
      );
    },
  },
  {
    topic: 'payroll-paycheck',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      const cashTips = randInt(3200, 7400, 600);
      return buildQuestion(
        uid,
        'Payroll',
        '2026 W-2 Codes · TP & Box 14b (Tips)',
        `Restaurant server ${name} earned ${fmt(cashTips)} in qualified cash tips in 2026. Under the 2026 W-2 (OBBBA) reporting updates, where are qualified cash tips and the tipped occupation code shown?`,
        `রেস্তোরাঁ ওয়েটার ${name} ২০২৬ সালে ${fmt(cashTips)} যোগ্য নগদ টিপস (Qualified cash tips) পেয়েছেন। ২০২৬ W-2 (OBBBA) আপডেট অনুযায়ী নগদ টিপস ও পেশার কোড কোথায় বসবে?`,
        [
          {
            textEn: 'Box 12 Code TP (Qualified Cash Tips) and Box 14b (Tipped Occupation Code)',
            textBn: 'Box 12 Code TP (নগদ টিপস) এবং Box 14b (টিপড পেশার কোড)',
            isCorrect: true,
          },
          {
            textEn: 'Box 12 Code TT (Overtime) and Box 14a',
            textBn: 'Box 12 Code TT ও Box 14a',
            isCorrect: false,
          },
          {
            textEn: 'Box 12 Code TA and Form 1099-NEC',
            textBn: 'Box 12 Code TA এবং Form 1099-NEC',
            isCorrect: false,
          },
          {
            textEn: 'Box 12 Code DD and Schedule C',
            textBn: 'Box 12 Code DD এবং Schedule C',
            isCorrect: false,
          },
        ],
        `Answer: 2026 Form W-2 uses Box 12 Code TP for qualified cash tips and Box 14b for the employee's tipped occupation code.`,
        `উত্তর: ২০২৬ W-2-তে Box 12 Code TP হলো নগদ টিপস এবং Box 14b হলো পেশার কোড (Tipped occupation code)।`,
        'Compare all 2026 OBBBA W-2 codes: TT = 0.5× Overtime, TP = Cash Tips, 14b = Occupation Code, TA = Trump Account.',
        '২০২৬ W-2 কোডগুলো মনে রাখুন: TT = ০.৫× ওভারটাইম, TP = নগদ টিপস, 14b = পেশার কোড, TA = Trump account।'
      );
    },
  },
  {
    topic: 'payroll-paycheck',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      const contrib = pick([1500, 2000, 2500]);
      return buildQuestion(
        uid,
        'Payroll',
        '2026 W-2 Code TA · Trump Account',
        `In 2026, an employer contributes ${fmt(contrib)} to employee ${name}'s new Trump Account (yearly limit $2,500). Which 2026 Form W-2 Box 12 code reports this employer contribution?`,
        `২০২৬ সালে নিয়োগকর্তা কর্মচারী ${name}-এর Trump Account-এ ${fmt(contrib)} জমা দিয়েছেন (সর্বোচ্চ বার্ষিক সীমা $2,500)। এটি ২০২৬ Form W-2-এর Box 12-এ কোন কোডে বসবে?`,
        [
          {
            textEn: 'Box 12 Code TA (Employer Trump Account contribution, up to $2,500/year)',
            textBn: 'Box 12 Code TA (Trump Account অনুদান, সর্বোচ্চ $2,500/বছর)',
            isCorrect: true,
          },
          {
            textEn: 'Box 12 Code TT',
            textBn: 'Box 12 Code TT',
            isCorrect: false,
          },
          {
            textEn: 'Box 12 Code TP',
            textBn: 'Box 12 Code TP',
            isCorrect: false,
          },
          {
            textEn: 'Box 14b',
            textBn: 'Box 14b',
            isCorrect: false,
          },
        ],
        `Answer: Box 12 Code TA reports 2026 employer Trump Account contributions (subject to the $2,500 annual limit).`,
        `উত্তর: Box 12 Code TA (২০২৬-এ নিয়োগকর্তার Trump Account অনুদান, বার্ষিক সীমা $2,500)।`,
        'Track Code TA employer contributions separately from 401(k) deferrals in payroll setup.',
        'পেরোলে Code TA অনুদান 401(k) থেকে আলাদাভাবে ট্র্যাক করুন।'
      );
    },
  },
  {
    topic: 'payroll-paycheck',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      const salary = randInt(220000, 300000, 20000);
      const regMed = Math.round(salary * 0.0145);
      return buildQuestion(
        uid,
        'Payroll',
        '2026 Medicare · 1.45% No Wage Cap',
        `Executive ${name} earns ${fmt(salary)} in 2026. Unlike Social Security (capped at $184,500), how much REGULAR 1.45% Medicare tax is withheld from ${name} AND matched by the employer?`,
        `কর্মচারী ${name} ২০২৬ সালে ${fmt(salary)} আয় করেন। Social Security ($184,500 সীমা)-এর মতো না হয়ে, নিয়মিত ১.৪৫% Medicare ট্যাক্স কর্মচারী ও নিয়োগকর্তার পক্ষে কত হবে?`,
        [
          {
            textEn: `${fmt(regMed)} employee + ${fmt(regMed)} employer (1.45% on ALL ${fmt(salary)} — NO wage cap)`,
            textBn: `কর্মচারী ${fmt(regMed)} + নিয়োগকর্তা ${fmt(regMed)} (পুরো ${fmt(salary)}-এ ১.৪৫%, কোনো সীমা নেই)`,
            isCorrect: true,
          },
          {
            textEn: '$2,675.25 each (capped at $184,500 like Social Security)',
            textBn: 'উভয় পক্ষে $2,675.25 (SS-এর মতো $184,500-এ সীমাবদ্ধ)',
            isCorrect: false,
          },
          {
            textEn: `${fmt(regMed)} employee only; employer does not match regular Medicare`,
            textBn: `শুধু কর্মচারী ${fmt(regMed)}; নিয়োগকর্তা ম্যাচ করেন না`,
            isCorrect: false,
          },
          {
            textEn: '$0 — regular Medicare stops once 0.9% Additional Medicare begins at $200,000',
            textBn: '$0 — $200,000-এর পর নিয়মিত Medicare বন্ধ হয়ে যায়',
            isCorrect: false,
          },
        ],
        `Answer: ${fmt(regMed)} each side (1.45% × ${fmt(salary)}). Regular Medicare has NO wage cap and IS matched 1.45% by the employer (whereas the extra 0.9% over $200,000 is employee-only).`,
        `উত্তর: কর্মচারী ও নিয়োগকর্তা উভয় পক্ষেই ${fmt(regMed)} (১.৪৫%)। নিয়মিত Medicare-এ কোনো আয় সীমা নেই এবং নিয়োগকর্তা তা ম্যাচ করেন।`,
        'Remember: Regular Medicare = 1.45% each, NO cap. Additional Medicare = 0.9% > $200k, employee-only.',
        'নিয়মিত ১.৪৫% Medicare-এ কোনো সীমা নেই এবং উভয়েই দেয়; শুধু ০.৯% (>$200k) কেবল কর্মচারীর।'
      );
    },
  },

  // =========================================================
  // PAYROLL EFTPS / FUTA / DEADLINES EXTRA PATTERNS (Payroll)
  // =========================================================
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const taxDay = randInt(105000, 145000, 10000);
      return buildQuestion(
        uid,
        'Payroll',
        'EFTPS · $100,000 Next-Day Rule',
        `A Monthly depositor normally sends taxes by the 15th of the next month, but accumulates ${fmt(taxDay)} of federal payroll tax liability on a single Wednesday payday. When is the EFTPS deposit due?`,
        `একজন Monthly ডিপোজিটর সাধারণত পরের মাসের ১৫ তারিখে ট্যাক্স দেন, কিন্তু বুধবারের এক পে-ডেতেই তাঁর ${fmt(taxDay)} পেরোল ট্যাক্স জমে যায়। এখন EFTPS-এ কবে জমা দিতে হবে?`,
        [
          {
            textEn: 'By the NEXT business day (Thursday) — triggering Semiweekly schedule for the rest of 2026 & all of 2027',
            textBn: 'পরের বিজনেস দিনেই (বৃহস্পতিবার) — এবং বছরের বাকি অংশ ও পরের পুরো বছর Semiweekly হয়ে যাবে',
            isCorrect: true,
          },
          {
            textEn: 'By the 15th of the following month (Monthly rule still applies)',
            textBn: 'পরের মাসের ১৫ তারিখের মধ্যে',
            isCorrect: false,
          },
          {
            textEn: 'Wait until the Form 941 quarterly due date',
            textBn: 'কোয়ার্টারলি Form 941-এর ডেডলাইন পর্যন্ত অপেক্ষা করতে পারবেন',
            isCorrect: false,
          },
          {
            textEn: 'Within 16 business days with a 2% surcharge',
            textBn: '১৬ বিজনেস দিনের মধ্যে ২% ফি দিয়ে',
            isCorrect: false,
          },
        ],
        `Answer: Next business day! Accumulating $100,000 or more on any single day immediately requires a next-business-day EFTPS deposit AND converts a Monthly depositor to Semiweekly for the rest of the current year and all of the next year.`,
        `উত্তর: যেকোনো একদিনে $100,000+ বকেয়া হলে পরের বিজনেস দিনেই জমা দিতে হয় এবং এরপর থেকে ওই বছর ও পরের বছর Semiweekly নিয়ম চালু হয়ে যায়।`,
        'Watch big bonus/commission payroll runs carefully so $100k+ next-day deposits are never missed (10% late penalty risk!).',
        'বড় বোনাস বা কমিশন পে-রোলে $100,000 ছাড়ালে পরের বিজনেস দিনেই জমা দিতে ভুলবেন না!'
      );
    },
  },
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const q = pick([
        { qName: 'Q1 (Jan–Mar 2026)', due: 'April 30, 2026', wrong1: 'April 15, 2026', wrong2: 'May 15, 2026' },
        { qName: 'Q2 (Apr–Jun 2026)', due: 'July 31, 2026', wrong1: 'July 15, 2026', wrong2: 'August 31, 2026' },
        { qName: 'Q3 (Jul–Sep 2026)', due: 'October 31, 2026', wrong1: 'October 15, 2026', wrong2: 'November 15, 2026' },
        { qName: 'Q4 (Oct–Dec 2026)', due: 'February 1, 2027 (Jan 31 falls on Sunday)', wrong1: 'April 15, 2027', wrong2: 'March 31, 2027' },
      ]);
      return buildQuestion(
        uid,
        'Payroll',
        'Form 941 Quarterly Deadlines',
        `What is the filing deadline for 2026 Form 941 covering ${q.qName}?`,
        `${q.qName}-এর জন্য ২০২৬ Form 941 জমা দেওয়ার শেষ তারিখ কবে?`,
        [
          { textEn: q.due, textBn: q.due, isCorrect: true },
          { textEn: q.wrong1, textBn: q.wrong1, isCorrect: false },
          { textEn: q.wrong2, textBn: q.wrong2, isCorrect: false },
          { textEn: 'May 31, 2027', textBn: 'May 31, 2027', isCorrect: false },
        ],
        `Answer: ${q.due}. Form 941 is due the last day of the month following the end of each quarter (Apr 30, Jul 31, Oct 31, and Jan 31 -> Feb 1, 2027).`,
        `উত্তর: ${q.due}। Form 941 প্রতি কোয়ার্টার শেষের পরের মাসের শেষ দিনে জমা দিতে হয় (Apr 30, Jul 31, Oct 31, Feb 1, 2027)।`,
        'Remember all four 941 quarter-end dates: Apr 30, Jul 31, Oct 31, and Feb 1, 2027 (plus keep records 4 years!).',
        'Form 941-এর ৪টি ডেডলাইন মুখস্থ রাখুন ও কাগজপত্র কমপক্ষে ৪ বছর সংরক্ষণ করুন।'
      );
    },
  },
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Payroll',
        'IRS 3 Worker Control Tests',
        `An employer sets ${name}'s exact 9-to-5 schedule, provides the laptop and software, pays an hourly wage with benefits, and wants to issue a Form 1099-NEC instead of W-2. Under the IRS 3-factor test, how should ${name} be classified?`,
        `একটি প্রতিষ্ঠান ${name}-এর কাজের সময় (৯–৫টা), ল্যাপটপ ও সফটওয়্যার সব নিয়ন্ত্রণ করে এবং ঘণ্টা হিসেবে বেতন দেয়, কিন্তু W-2 না দিয়ে 1099-NEC দিতে চায়। IRS-এর ৩টি নিয়ন্ত্রণ পরীক্ষা অনুযায়ী ${name} কী হিসেবে গণ্য হবেন?`,
        [
          {
            textEn: 'W-2 Employee — fails Behavioral, Financial, and Relationship tests for contractor status; misclassifying triggers back taxes & penalties',
            textBn: 'W-2 কর্মচারী — Behavioral, Financial ও Relationship নিয়ন্ত্রণ থাকায় তিনি কন্ট্রাক্টর নন; ভুল করলে বকেয়া ট্যাক্স ও জরিমানা হবে',
            isCorrect: true,
          },
          {
            textEn: 'Independent Contractor (1099-NEC) as long as a written agreement calls them one',
            textBn: 'কাগজে কন্ট্রাক্টর লিখলেই 1099-NEC দেওয়া যাবে',
            isCorrect: false,
          },
          {
            textEn: 'Independent Contractor because the 2026 threshold is $2,000',
            textBn: '২০২৬-এ $2,000 সীমা থাকায় কন্ট্রাক্টর হিসেবে গণ্য হবেন',
            isCorrect: false,
          },
          {
            textEn: 'Household employee reported on Schedule 1 Line 8j',
            textBn: 'Schedule 1 Line 8j-তে গৃহস্থালি কর্মচারী হিসেবে',
            isCorrect: false,
          },
        ],
        `Answer: W-2 Employee. The IRS evaluates Behavioral control, Financial control, and Relationship of the parties—control over hours, tools, and ongoing benefits makes ${name} an employee regardless of contract labels.`,
        `উত্তর: W-2 কর্মচারী। কাজের সময়, যন্ত্রপাতি ও সম্পর্ক নিয়ন্ত্রণ করলে চুক্তির নাম যাই হোক IRS তাঁকে কর্মচারী ধরবে।`,
        'Never classify an employee as 1099-NEC just to save FICA/FUTA—misclassification carries back payroll taxes, penalties, and interest.',
        'FICA/FUTA বাঁচাতে কর্মচারীকে কখনোই 1099-NEC দেখাবেন না—এতে বড় জরিমানা হয়।'
      );
    },
  },

  // =========================================================
  // ACRONYMS EXTRA PATTERNS (Reverse Lookup + Application Context)
  // =========================================================
  {
    topic: 'acronyms',
    session: 'All' as unknown as Exclude<SessionScope, 'All'>, // handled safely below via explicit 'Schedule 1' / 'Payroll' / 'Session 04' / 'Session 05'
    gen: (uid) => {
      const item = pick([
        {
          session: 'Payroll' as const,
          full: 'Federal Unemployment Tax Act',
          abbr: 'FUTA',
          wrong1: 'SUTA',
          wrong2: 'FICA',
          wrong3: 'EFTPS',
          descBn: 'শুধু নিয়োগকর্তার দেওয়া ফেডারেল বেকারত্ব ট্যাক্স (Form 940, প্রথম $7,000-এ ০.৬%)',
        },
        {
          session: 'Payroll' as const,
          full: 'State Unemployment Tax Act',
          abbr: 'SUTA',
          wrong1: 'FUTA',
          wrong2: 'FIT',
          wrong3: 'OBBBA',
          descBn: 'স্টেট বেকারত্ব ট্যাক্স (প্রতিটি স্টেটে আছে; যেমন Texas-এ $9,000 সীমা)',
        },
        {
          session: 'Payroll' as const,
          full: 'Electronic Federal Tax Payment System',
          abbr: 'EFTPS',
          wrong1: 'FICA',
          wrong2: 'FUTA',
          wrong3: 'YTD',
          descBn: 'অনলাইনে ফেডারেল পেরোল ট্যাক্স জমা দেওয়ার সিস্টেম',
        },
        {
          session: 'Schedule 1' as const,
          full: 'Qualified Business Asset Investment',
          abbr: 'QBAI',
          wrong1: 'NCTI',
          wrong2: 'NOL',
          wrong3: 'PFD',
          descBn: 'পুরনো GILTI হিসাবে ১০% রিটার্ন হিসেবে ব্যবহৃত সম্পদ (২০২৬ NCTI নিয়মে বাদ দেওয়া হয়েছে)',
        },
        {
          session: 'Schedule 1' as const,
          full: 'Net CFC Tested Income',
          abbr: 'NCTI',
          wrong1: 'QBAI',
          wrong2: 'SALT',
          wrong3: 'EBL',
          descBn: 'আগের GILTI-র ২০২৬ সালের নতুন নাম (Schedule 1 Line 8o)',
        },
        {
          session: 'Session 05' as const,
          full: 'Qualified Charitable Distribution',
          abbr: 'QCD',
          wrong1: 'RMD',
          wrong2: 'PSO',
          wrong3: 'QSS',
          descBn: '৭০.৫+ বয়সীর IRA থেকে সরাসরি চ্যারিটিতে পাঠানো করমুক্ত অনুদান (Line 4b)',
        },
        {
          session: 'Session 04' as const,
          full: 'Individual Taxpayer Identification Number',
          abbr: 'ITIN',
          wrong1: 'ATIN',
          wrong2: 'PTIN',
          wrong3: 'SSN',
          descBn: 'SSN না পাওয়া করদাতাদের জন্য IRS-প্রদত্ত ৯-ডিজিট নম্বর (Form W-7)',
        },
        {
          session: 'Session 04' as const,
          full: 'Preparer Tax Identification Number',
          abbr: 'PTIN',
          wrong1: 'ITIN',
          wrong2: 'ATIN',
          wrong3: 'QSS',
          descBn: 'পেইড ট্যাক্স প্রিপেয়ারারদের বাধ্যতামূলক রেজিস্ট্রেশন নম্বর',
        },
      ]);
      return buildQuestion(
        uid,
        item.session,
        `Reverse Acronym · ${item.abbr}`,
        `Which tax/payroll acronym stands for "${item.full}"?`,
        `"${item.full}"—এর সংক্ষিপ্ত রূপ (Acronym) নিচের কোনটি?`,
        [
          { textEn: item.abbr, textBn: `${item.abbr} — ${item.descBn}`, isCorrect: true },
          { textEn: item.wrong1, textBn: item.wrong1, isCorrect: false },
          { textEn: item.wrong2, textBn: item.wrong2, isCorrect: false },
          { textEn: item.wrong3, textBn: item.wrong3, isCorrect: false },
        ],
        `Answer: ${item.abbr} stands for ${item.full}.`,
        `উত্তর: "${item.full}"-এর সংক্ষিপ্ত রূপ হলো ${item.abbr} (${item.descBn})।`,
        'Check the A–Z Acronyms Glossary in Tricks & Tables for every abbreviation across all 5 sheets.',
        '৫টি শিটের সব পূর্ণরূপ একসাথে দেখতে Tricks & Tables-এর A–Z Acronyms গ্লসারি দেখুন।'
      );
    },
  },

  // =========================================================
  // BEFORE LINE 1 (FORM 1099-K) MICRO-TOPIC GENERATORS
  // =========================================================
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const bizSales = randInt(4000, 14000, 1000);
      const txnCount = randInt(35, 110, 15);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Before Line 1 · 1099-K Threshold vs Taxable Income',
        `In 2026, ${name} sold handmade items online for ${fmt(bizSales)} across ${txnCount} transactions through a payment app (so NO Form 1099-K was issued under the 2026 >$20,000 AND >200 transactions rule). How is the ${fmt(bizSales)} treated?`,
        `২০২৬ সালে ${name} পেমেন্ট অ্যাপের মাধ্যমে ${txnCount}টি লেনদেনে ${fmt(bizSales)}-এর পণ্য বিক্রি করেছেন (> $20,000 ও > ২০০ লেনদেন সীমার নিচে থাকায় Form 1099-K ইস্যু হয়নি)। এই ${fmt(bizSales)} কীভাবে রিপোর্ট হবে?`,
        [
          {
            textEn: 'Still fully taxable business income on Schedule C (Schedule 1 Line 3) — no Form 1099-K does NOT make income tax-free',
            textBn: 'Schedule C (Schedule 1 Line 3)-এ সম্পূর্ণ করযোগ্য ব্যবসার আয় — Form 1099-K না আসলেও আয় করমুক্ত হয় না',
            isCorrect: true,
          },
          {
            textEn: 'Tax-free because 2026 sales under $20,000 do not require reporting',
            textBn: '২০২৬-এ $20,000-এর নিচে হওয়ায় সম্পূর্ণ করমুক্ত',
            isCorrect: false,
          },
          {
            textEn: 'Enter in Schedule 1 Before Line 1 adjustment box to subtract all $0 tax',
            textBn: 'Schedule 1 Before Line 1 ঘরে বসিয়ে $0 করে দেবেন',
            isCorrect: false,
          },
          {
            textEn: 'Report on Form 1040 Line 1b',
            textBn: 'Form 1040 Line 1b-তে বসবে',
            isCorrect: false,
          },
        ],
        `Answer: Even when no Form 1099-K is issued (under the restored 2026 >$20,000 AND >200 transactions reporting threshold), business sales of ${fmt(bizSales)} remain taxable on Schedule C (Line 3).`,
        `উত্তর: ২০২৬-এ 1099-K সীমা ($20,000+ ও ২০০+ লেনদেন)-এর নিচে থাকলে ফর্ম না আসলেও ব্যবসার ${fmt(bizSales)} আয় Schedule C-তে করযোগ্য।`,
        'Remind clients that reporting thresholds (1099-K / 1099-NEC) determine form issuance, NOT whether income is taxable.',
        'ক্লায়েন্টকে বুঝিয়ে বলুন: 1099-K না আসা মানেই আয় করমুক্ত হওয়া নয়।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const errAmt = randInt(800, 3200, 400);
      const personalLossSale = randInt(600, 1800, 200);
      const adjustTotal = errAmt + personalLossSale;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Before Line 1 · Adjustment Purpose',
        `${name} received a Form 1099-K containing ${fmt(errAmt)} included in error (friend split rent) and ${fmt(personalLossSale)} from selling a personal couch bought for $2,600. Where do you enter ${fmt(adjustTotal)}, and is it a tax loss deduction?`,
        `${name}-এর Form 1099-K-তে বন্ধুর ভাড়ার ভুল টাকা ${fmt(errAmt)} এবং $2,600-এ কেনা ব্যক্তিগত সোফা লসে ${fmt(personalLossSale)}-এ বিক্রির টাকা এসেছে। এই ${fmt(adjustTotal)} কোথায় বসবে এবং এটি কি কোনো লস ডিডাকশন?`,
        [
          {
            textEn: 'Enter in Schedule 1 "Before Line 1" Form 1099-K adjustment area; it is an offset only, NOT a deduction for personal losses',
            textBn: 'Schedule 1 "Before Line 1" 1099-K সমন্বয় ঘরে বসবে; এটি শুধু অফসেট, কোনো লস ডিডাকশন নয়',
            isCorrect: true,
          },
          {
            textEn: 'Enter on Schedule 1 Line 8a as a negative Net Operating Loss deduction',
            textBn: 'Schedule 1 Line 8a-তে NOL লস ডিডাকশন হিসেবে বসবে',
            isCorrect: false,
          },
          {
            textEn: 'Enter on Schedule C and claim the personal furniture loss as cost of goods sold',
            textBn: 'Schedule C-তে দিয়ে সোফার লস ব্যবসার খরচ দেখাবেন',
            isCorrect: false,
          },
          {
            textEn: 'Ignore Form 1099-K completely on the return when any part is erroneous',
            textBn: 'ভুল টাকা থাকলে পুরো 1099-K রিটার্ন থেকেই বাদ দেবেন',
            isCorrect: false,
          },
        ],
        `Answer: Enter ${fmt(adjustTotal)} in the Schedule 1 Before Line 1 adjustment area (for erroneous 1099-K amounts and proceeds from personal items sold at a loss). It offsets the 1099-K so it isn't taxed, and is NOT a deductible personal loss.`,
        `উত্তর: ভুল টাকা ও লসে বিক্রি হওয়া ব্যক্তিগত জিনিসের মূল্য Schedule 1-এর Before Line 1 ঘরে সমন্বয় হিসেবে বসবে; এটি কোনো লস ডিডাকশন নয়।`,
        'Use ProSeries Schedule 1 top Form 1099-K adjustment line only for errors and personal-loss sales.',
        'ProSeries-এ Schedule 1-এর উপরের Before Line 1 ঘরে শুধু ভুল বা ব্যক্তিগত লসের 1099-K অঙ্ক দেবেন।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const nec = randInt(5000, 12000, 1000);
      const kOverlap = nec;
      const extraPersonal = randInt(900, 2100, 300);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Before Line 1 · 1099-K + 1099-NEC Double-Count',
        `Freelancer ${name} billed a client ${fmt(nec)} (paid via PayPal/Stripe), so ${name} got BOTH a Form 1099-NEC for ${fmt(nec)} AND a Form 1099-K for ${fmt(kOverlap + extraPersonal)} (including ${fmt(extraPersonal)} error). If you enter ${fmt(nec)} on Schedule C, how do you handle the overlapping ${fmt(kOverlap)}?`,
        `ফ্রিল্যান্সার ${name} পেমেন্ট অ্যাপের মাধ্যমে ${fmt(nec)} নেওয়ায় একই কাজের জন্য Form 1099-NEC (${fmt(nec)}) ও Form 1099-K (${fmt(kOverlap + extraPersonal)}, যার ${fmt(extraPersonal)} ভুল) দুটোই পেয়েছেন। Schedule C-তে ${fmt(nec)} দিলে ওভারল্যাপ করা ${fmt(kOverlap)} কীভাবে সামলাবেন?`,
        [
          {
            textEn: `Do NOT double-count ${fmt(kOverlap)} into Schedule C; reconcile bookkeeping and adjust the ${fmt(extraPersonal)} error in Before Line 1`,
            textBn: `Schedule C-তে ${fmt(kOverlap)} দুবার নেবেন না; বুককিপিং মিলিয়ে শুধু ভুল ${fmt(extraPersonal)} Before Line 1-এ সমন্বয় করবেন`,
            isCorrect: true,
          },
          {
            textEn: `Report BOTH ${fmt(nec)} + ${fmt(kOverlap)} = ${fmt(nec * 2)} on Schedule C so IRS forms match`,
            textBn: `ফর্ম মেলাতে Schedule C-তে ${fmt(nec * 2)} দুবারই যোগ করুন`,
            isCorrect: false,
          },
          {
            textEn: `Ignore Form 1099-NEC and report only on Schedule 1 Line 8z`,
            textBn: `1099-NEC বাদ দিয়ে Schedule 1 Line 8z-এ দিন`,
            isCorrect: false,
          },
          {
            textEn: `Report the entire ${fmt(kOverlap + extraPersonal)} on Schedule 1 Line 1`,
            textBn: `পুরোটা Schedule 1 Line 1-এ বসান`,
            isCorrect: false,
          },
        ],
        `Answer: Never double-count income reported on both 1099-NEC and 1099-K. Reconcile gross receipts to true ${fmt(nec)} business income on Schedule C and use Before Line 1 for the ${fmt(extraPersonal)} erroneous amount.`,
        `উত্তর: একই আয় 1099-NEC ও 1099-K দুটোতেই থাকলে কখনোই দুবার গণনা করবেন না; প্রকৃত আয় Schedule C-তে ও ভুল অংশ Before Line 1-এ দেবেন।`,
        'Always reconcile 1099-K + 1099-NEC against accounting records before filing Schedule C.',
        'Schedule C চূড়ান্ত করার আগে বুককিপিংয়ের সাথে 1099-K ও 1099-NEC অবশ্যই মিলিয়ে নেবেন।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const kTotal = randInt(21000, 32000, 1000);
      const errSplit = randInt(2000, 5000, 1000);
      const personalLoss = randInt(1000, 3000, 500);
      const bizPart = kTotal - errSplit - personalLoss;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Before Line 1 · Mixed 1099-K Breakdown Math',
        `${name} received a ${fmt(kTotal)} Form 1099-K composed of: ${fmt(errSplit)} roommate utility splits (error), ${fmt(personalLoss)} selling personal furniture at a loss, and ${fmt(bizPart)} side-hustle sales. How much goes into Schedule 1 Before Line 1 adjustment vs Schedule C gross receipts?`,
        `${name}-এর ${fmt(kTotal)}-এর Form 1099-K-তে রয়েছে: রুমমেটের ইউটিলিটি শেয়ার ${fmt(errSplit)} (ভুল), লোকসানে ব্যক্তিগত আসবাব বিক্রি ${fmt(personalLoss)} এবং সাইড-ব্যবসা বিক্রি ${fmt(bizPart)}। Before Line 1 সমন্বয়ে কত আর Schedule C-তে কত যাবে?`,
        [
          {
            textEn: `Before Line 1 Adjustment = ${fmt(errSplit + personalLoss)}; Schedule C Gross = ${fmt(bizPart)}`,
            textBn: `Before Line 1 সমন্বয় = ${fmt(errSplit + personalLoss)}; Schedule C আয় = ${fmt(bizPart)}`,
            isCorrect: true,
          },
          {
            textEn: `Before Line 1 Adjustment = $0; Schedule C Gross = ${fmt(kTotal)}`,
            textBn: `Before Line 1 = $0; Schedule C = ${fmt(kTotal)}`,
            isCorrect: false,
          },
          {
            textEn: `Before Line 1 Adjustment = ${fmt(errSplit)}; Schedule C Gross = ${fmt(bizPart + personalLoss)}`,
            textBn: `Before Line 1 = ${fmt(errSplit)}; Schedule C = ${fmt(bizPart + personalLoss)}`,
            isCorrect: false,
          },
          {
            textEn: `Before Line 1 Adjustment = ${fmt(kTotal)}; Schedule C Gross = $0`,
            textBn: `Before Line 1 = ${fmt(kTotal)}; Schedule C = $0`,
            isCorrect: false,
          },
        ],
        `Answer: Before Line 1 = ${fmt(errSplit)} (error) + ${fmt(personalLoss)} (personal item sold at loss) = ${fmt(errSplit + personalLoss)}. Remaining ${fmt(bizPart)} side-hustle sales go on Schedule C (Line 3).`,
        `উত্তর: ভুল ${fmt(errSplit)} + ব্যক্তিগত লসে বিক্রি ${fmt(personalLoss)} = ${fmt(errSplit + personalLoss)} যাবে Before Line 1-এ; আর প্রকৃত ব্যবসার ${fmt(bizPart)} যাবে Schedule C-তে।`,
        'Break every mixed Form 1099-K into 3 buckets: (1) Error/Personal Loss -> Before Line 1; (2) Personal Gain -> Form 8949; (3) Business -> Schedule C.',
        'মিশ্র 1099-K-কে ৩ ভাগে ভাগ করুন: ভুল/লস -> Before Line 1; ব্যক্তিগত লাভ -> 8949; ব্যবসা -> Schedule C।'
      );
    },
  },

  // =========================================================
  // FUTA / SUTA / FORM 940 MICRO-TOPIC GENERATORS
  // =========================================================
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const empCount = randInt(2, 8, 1);
      const salary = randInt(28000, 52000, 4000);
      const totalFuta = empCount * 42;
      return buildQuestion(
        uid,
        'Payroll',
        'FUTA · Multi-Employee Annual Max Math',
        `A business has ${empCount} full-time employees who each earn ${fmt(salary)} in 2026 (no SUTA credit reduction). How much total annual FUTA tax (0.6% on first $7,000 per employee) must the EMPLOYER pay on Form 940, and how much is withheld from employees?`,
        `একটি কোম্পানিতে ${empCount} জন ফুল-টাইম কর্মচারী আছেন, প্রত্যেকে ২০২৬-এ ${fmt(salary)} বেতন পান। নিয়োগকর্তাকে মোট কত FUTA (প্রথম $7,000-এ ০.৬%) Form 940-তে দিতে হবে এবং কর্মচারীর বেতন থেকে কত কাটা হবে?`,
        [
          {
            textEn: `Employer pays ${fmt(totalFuta)} (${empCount} × $42 max); Employee pays $0 (FUTA is employer-only)`,
            textBn: `নিয়োগকর্তা দেবেন ${fmt(totalFuta)} (${empCount} × $42 সর্বোচ্চ); কর্মচারী $0 (FUTA শুধু নিয়োগকর্তার)`,
            isCorrect: true,
          },
          {
            textEn: `Employer pays ${fmt(totalFuta)} AND employees also have ${fmt(totalFuta)} withheld`,
            textBn: `নিয়োগকর্তা ${fmt(totalFuta)} দেবেন এবং কর্মচারীর থেকেও ${fmt(totalFuta)} কাটা হবে`,
            isCorrect: false,
          },
          {
            textEn: `Employer pays ${fmt(Math.round(empCount * salary * 0.006))} (0.6% on full wages with no cap)`,
            textBn: `কোনো সীমা ছাড়া পুরো বেতনের ০.৬% হিসেবে ${fmt(Math.round(empCount * salary * 0.006))}`,
            isCorrect: false,
          },
          {
            textEn: `Employer pays ${fmt(empCount * 54)} ($9,000 wage base)`,
            textBn: `নিয়োগকর্তা দেবেন ${fmt(empCount * 54)} ($9,000 সীমায়)`,
            isCorrect: false,
          },
        ],
        `Answer: Employer pays ${fmt(totalFuta)} (${empCount} × $7,000 × 0.6% = ${empCount} × $42). Employees pay $0 toward FUTA.`,
        `উত্তর: নিয়োগকর্তা দেবেন ${fmt(totalFuta)} (${empCount} × $42); কর্মচারীর কাছ থেকে FUTA কাটা যায় না ($0)।`,
        'FUTA caps at $7,000 per employee ($42/year at 0.6%) and is NEVER withheld from employee paychecks.',
        'প্রতি কর্মচারীর প্রথম $7,000 বেতনেই FUTA ($42 সর্বোচ্চ) শেষ হয়ে যায় এবং কর্মচারী থেকে কাটা হয় না।'
      );
    },
  },
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const name = pick(NAMES);
      const q1Wages = randInt(3500, 5500, 500);
      const q2Wages = randInt(3500, 5500, 500);
      const remFutaBase = 7000 - q1Wages;
      const q2Futa = Number((remFutaBase * 0.006).toFixed(2));
      return buildQuestion(
        uid,
        'Payroll',
        'FUTA · Mid-Year $7,000 Wage Base Cutoff',
        `New hire ${name} earned ${fmt(q1Wages)} in Q1 2026 and ${fmt(q2Wages)} in Q2 2026. Remember FUTA (0.6%) applies only to the first $7,000 of annual wages per employee. How much FUTA tax does the employer owe specifically on ${name}'s Q2 wages?`,
        `নতুন কর্মী ${name} Q1-এ ${fmt(q1Wages)} এবং Q2-তে ${fmt(q2Wages)} আয় করেছেন। FUTA (০.৬%) শুধু প্রথম $7,000-এর ওপর বসে। শুধু Q2 বেতনের ওপর নিয়োগকর্তার FUTA ট্যাক্স কত হবে?`,
        [
          {
            textEn: `$${q2Futa.toFixed(2)} (only the remaining ${fmt(remFutaBase)} in Q2 reaches the $7,000 FUTA cap)`,
            textBn: `$${q2Futa.toFixed(2)} (Q2-র শুধু বাকি ${fmt(remFutaBase)}-এ $7,000 FUTA সীমা পূর্ণ হয়)`,
            isCorrect: true,
          },
          {
            textEn: `$${(q2Wages * 0.006).toFixed(2)} (0.6% on full Q2 wages ${fmt(q2Wages)})`,
            textBn: `$${(q2Wages * 0.006).toFixed(2)} (পুরো Q2 বেতনের ০.৬%)`,
            isCorrect: false,
          },
          {
            textEn: '$42.00 again in Q2',
            textBn: 'Q2-তেও আবার $42.00',
            isCorrect: false,
          },
          {
            textEn: '$0 — FUTA only applies to Q1 wages',
            textBn: '$0 — FUTA শুধু Q1-এ হয়',
            isCorrect: false,
          },
        ],
        `Answer: $${q2Futa.toFixed(2)}. After ${fmt(q1Wages)} in Q1, only $7,000 − ${fmt(q1Wages)} = ${fmt(remFutaBase)} of Q2 wages remains under the $7,000 FUTA cap (${fmt(remFutaBase)} × 0.6% = $${q2Futa.toFixed(2)}). Once YTD hits $7,000, FUTA stops for the rest of 2026.`,
        `উত্তর: $${q2Futa.toFixed(2)}। Q1-এ ${fmt(q1Wages)} যাওয়ার পর Q2-তে আর শুধু ${fmt(remFutaBase)} পর্যন্ত ০.৬% FUTA হবে ($7,000 পূর্ণ হলে বাকি বছর $0)।`,
        'Track YTD wages per employee: FUTA stops at $7,000 (while SUTA stops at the state base, e.g., $9,000 in Texas).',
        'প্রতি কর্মীর YTD আয় দেখুন: $7,000 হলে FUTA বন্ধ, আর Texas-এ $9,000 হলে SUTA বন্ধ হয়।'
      );
    },
  },
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const contractorPay = randInt(5000, 15000, 2500);
      return buildQuestion(
        uid,
        'Payroll',
        'FUTA · Form 940 Deadline & Contractor Rule',
        `A business has W-2 employees plus an independent contractor paid ${fmt(contractorPay)} in 2026. Which form reports annual FUTA tax, when is the 2026 return due, and are contractor payments included in FUTA wages?`,
        `একটি প্রতিষ্ঠানে W-2 কর্মীর পাশাপাশি এক কন্ট্রাক্টরকে ২০২৬-এ ${fmt(contractorPay)} দেওয়া হয়েছে। বাৎসরিক FUTA কোন ফর্মে জমা হয়, এর ২০২৬ ডেডলাইন কবে এবং কন্ট্রাক্টরের টাকা কি FUTA-তে যুক্ত হবে?`,
        [
          {
            textEn: 'Form 940, due February 1, 2027 (Jan 31 is Sunday); contractor 1099-NEC payments have $0 FUTA',
            textBn: 'Form 940, ডেডলাইন February 1, 2027 (৩১ জানু রোববার হওয়ায়); কন্ট্রাক্টরের টাকায় $0 FUTA',
            isCorrect: true,
          },
          {
            textEn: 'Form 941 quarterly, due April 15, 2027; include contractor payments in FUTA',
            textBn: 'Form 941, ডেডলাইন April 15, 2027; কন্ট্রাক্টরের টাকাও FUTA-তে ধরতে হয়',
            isCorrect: false,
          },
          {
            textEn: 'Form W-3, due March 31, 2027; contractors pay 0.6% FUTA themselves',
            textBn: 'Form W-3, ডেডলাইন March 31, 2027',
            isCorrect: false,
          },
          {
            textEn: 'Schedule C, due October 15, 2027',
            textBn: 'Schedule C, ডেডলাইন October 15, 2027',
            isCorrect: false,
          },
        ],
        `Answer: Report annual FUTA on Form 940 (2026 return due Feb 1, 2027 since Jan 31, 2027 falls on Sunday). True 1099-NEC independent contractors are NOT subject to FUTA or SUTA.`,
        `উত্তর: বাৎসরিক FUTA জমার ফর্ম হলো Form 940 (ডেডলাইন Feb 1, 2027) এবং কন্ট্রাক্টরের পেমেন্টে কোনো FUTA/SUTA নেই।`,
        'Remember all Form 940 vs Form 941 vs W-3 distinctions before year-end payroll close.',
        'বছর শেষে Form 940 (FUTA), Form 941 (FIT+FICA) ও W-3 (SSA) আলাদা রাখুন।'
      );
    },
  },
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      return buildQuestion(
        uid,
        'Payroll',
        'FUTA · 6.0% Statutory vs 0.6% After SUTA Credit',
        `Why does the 2026 Payroll sheet show FUTA as "0.6% after credit" ($42 max per employee on $7,000), and how does that relate to SUTA?`,
        `২০২৬ পেরোল শিটে কেন FUTA হারকে "0.6% after credit" (প্রতি কর্মচারী $7,000-এ সর্বোচ্চ $42) বলা হয়েছে এবং SUTA-র সাথে এর সম্পর্ক কী?`,
        [
          {
            textEn: 'Paying state unemployment tax (SUTA) on time grants up to a 5.4% credit against the 6.0% FUTA rate, lowering net FUTA to 0.6%',
            textBn: 'সময়মতো স্টেট SUTA দিলে ৬.০% FUTA থেকে ৫.৪% ক্রেডিট পাওয়া যায়, ফলে প্রকৃত FUTA হার দাঁড়ায় ০.৬%',
            isCorrect: true,
          },
          {
            textEn: 'FUTA is 0.6% because employees pay the other 5.4%',
            textBn: 'কর্মচারীরা বাকি ৫.৪% দেয় বলে নিয়োগকর্তার জন্য ০.৬%',
            isCorrect: false,
          },
          {
            textEn: 'States like Texas have 0% SUTA so FUTA is 0% there too',
            textBn: 'Texas-এ SUTA না থাকায় FUTA-ও ০%',
            isCorrect: false,
          },
          {
            textEn: 'SUTA replaces FUTA completely after Q1',
            textBn: 'প্রথম কোয়ার্টারের পর SUTA-ই FUTA-কে বাদ করে দেয়',
            isCorrect: false,
          },
        ],
        `Answer: Timely SUTA payments earn the standard 5.4% FUTA tax credit, dropping statutory 6.0% down to the net 0.6% rate ($7,000 × 0.6% = $42 max). Both FUTA (Form 940) and SUTA exist in every state (e.g., Texas SUTA wage base is $9,000).`,
        `উত্তর: সময়মতো SUTA পরিশোধ করলে ৬.০% FUTA থেকে ৫.৪% ছাড় পাওয়া যায়, তাই প্রকৃত FUTA হার হয় ০.৬% ($42)। আর প্রতিটি স্টেটেই SUTA থাকে।`,
        'Verify SUTA filings are paid on time so the client keeps the full 5.4% FUTA credit on Form 940.',
        'Form 940-এ ০.৬% হার বজায় রাখতে স্টেট SUTA সময়মতো জমা নিশ্চিত করুন।'
      );
    },
  },
  // =========================================================================
  // TRICKY FORM 1040 LINE 8 + ADJUSTMENTS, DEDUCTIONS, CREDITS & AMENDMENTS
  // =========================================================================
  {
    topic: 'line8-sch1',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const item = pick([
        {
          desc: 'Gambling winnings on Form W-2G ($4,200)',
          descBn: 'Form W-2G-তে জুয়া জয়ের টাকা ($4,200)',
          right: 'Schedule 1 Line 8b → totals to Line 10 → Form 1040 Line 8',
          wrongs: [
            'Form 1040 Line 1a (W-2 wages)',
            'Schedule 1 Line 1 (State tax refund)',
            'Form 1040 Line 7a (Capital gains)',
          ],
        },
        {
          desc: 'Canceled credit card debt on Form 1099-C ($6,500) where client is solvent',
          descBn: 'সচ্ছল অবস্থায় মওকুফ হওয়া ক্রেডিট কার্ড ঋণ (Form 1099-C $6,500)',
          right: 'Schedule 1 Line 8c → totals to Line 10 → Form 1040 Line 8',
          wrongs: [
            'Schedule 1 Before Line 1 (1099-K adjustment)',
            'Form 1040 Line 2b (Taxable interest)',
            'Schedule 1 Line 8b (Gambling income)',
          ],
        },
        {
          desc: 'Nonqualified stock option wages included in Form W-2 Box 1 but not separately entered earlier ($3,800)',
          descBn: 'W-2 Box 1-এ থাকা কিন্তু আলাদাভাবে নেওয়া Nonqualified Stock Options ($3,800)',
          right: 'Schedule 1 Line 8k → totals to Line 10 → Form 1040 Line 8 (watch W-2 double-count)',
          wrongs: [
            'Schedule 1 Line 8z (Jury duty & prizes)',
            'Form 1040 Line 4b (IRA distributions)',
            'Schedule 1 Line 7 (Unemployment compensation)',
          ],
        },
        {
          desc: 'Jury duty pay ($280) and sweepstakes prize ($1,500) not reported on Schedule C',
          descBn: 'জুড়ি ডিউটি পে ($280) ও লটারি/পুরস্কার ($1,500)',
          right: 'Schedule 1 Line 8z → totals to Line 10 → Form 1040 Line 8',
          wrongs: [
            'Form 1040 Line 1h (Other earned income)',
            'Schedule 1 Line 8a (Net Operating Loss)',
            'Form 1040 Line 6b (Social Security benefits)',
          ],
        },
        {
          desc: 'Income from an activity NOT engaged in for profit (Hobby income $2,400)',
          descBn: 'মুনাফার উদ্দেশ্য ছাড়া করা শখের কাজের আয় (Hobby income $2,400)',
          right: 'Schedule 1 Line 8j → totals to Line 10 → Form 1040 Line 8',
          wrongs: [
            'Schedule C Line 1 with full hobby expense deduction',
            'Form 1040 Line 3b (Ordinary dividends)',
            'Schedule 1 Line 8c (Cancellation of debt)',
          ],
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1040 Line 8 · Schedule 1 Part I',
        `Client ${name} has ${item.desc}. Which EXACT Form 1040 / Schedule 1 sub-line does it enter and how does it reach Form 1040?`,
        `ক্লায়েন্ট ${name}-এর ${item.descBn} আছে। এটি Schedule 1 ও Form 1040-এর ঠিক কোন লাইনে বসবে?`,
        [
          { textEn: item.right, textBn: item.right, isCorrect: true },
          ...item.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${item.right}. All Schedule 1 Part I Lines 1–8z sum into Line 9/10 and flow onto Form 1040 Line 8.`,
        `উত্তর: ${item.right}। Schedule 1 Part I-এর সব লাইন Line 10 হয়ে Form 1040 Line 8-এ যায়।`,
        'Check Form 1040 Line 8 vs Lines 1–7 carefully so Schedule 1 items are neither placed on Line 1h nor double-counted.',
        'Form 1040 Line 8 ও Line 1h গুলিয়ে ফেলবেন না; Schedule 1 Part I-এর সব আয় Line 8-এ আসে।'
      );
    },
  },
  {
    topic: 'line8-sch1',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const q = pick([
        {
          qEn: `Which line on Schedule 1 sums Lines 8a through 8z (NOL, Gambling, 1099-C, Hobby 8j, Stock Options 8k, Crypto/Prizes 8z) before combining with Lines 1–7 on Line 10 → Form 1040 Line 8?`,
          qBn: `Schedule 1-এ Lines 8a থেকে 8z পর্যন্ত সব অন্যান্য আয় প্রথমে কোন লাইনে যোগ হয়ে তারপর Line 10 → Form 1040 Line 8-এ যায়?`,
          right: 'Schedule 1 Line 9 (Total Other Income) → adds Lines 1–7 into Line 10 → Form 1040 Line 8',
          wrongs: [
            'Schedule 1 Line 1 (State refunds) → Form 1040 Line 1z',
            'Schedule 1 Line 26 → Form 1040 Line 10',
            'Schedule 1 Before Line 1 → Form 1040 Line 1a',
          ],
        },
        {
          qEn: `Client ${name} had a prior-year Net Operating Loss (NOL) carryover of -$12,000 reducing taxable other income. Which Schedule 1 line under Form 1040 Line 8 reports NOL?`,
          qBn: `ক্লায়েন্ট ${name}-এর পূর্ববর্তী বছরের Net Operating Loss (NOL) ক্যারিওভার -$12,000 আছে। Schedule 1-এর কোন লাইনে এটি বসে?`,
          right: 'Schedule 1 Line 8a (entered as negative amount) → flows through Line 9 & Line 10 to Form 1040 Line 8',
          wrongs: [
            'Form 1040 Line 7a (Capital loss limited to -$3,000)',
            'Schedule 1 Line 8c (Cancellation of debt)',
            'Form 1040 Line 10 (Adjustments from Schedule 1 Part II)',
          ],
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        '1040 Line 8 · Flow & NOL',
        q.qEn,
        q.qBn,
        [
          { textEn: q.right, textBn: q.right, isCorrect: true },
          ...q.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${q.right}.`,
        `উত্তর: ${q.right}।`,
        'Map Schedule 1 Part I mentally: Lines 1–7 (Specific Income) + Line 9 (Sum of 8a–8z) = Line 10 → Form 1040 Line 8.',
        'Lines 1–7 ও Line 9 (8a–8z এর যোগফল) মিলে Line 10 হয়ে Form 1040 Line 8-এ যায়।'
      );
    },
  },
  {
    topic: 'adj-ded-cred-amend',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'Which Adjustments to Income (Schedule 1 Part II → Form 1040 Line 10) reduce Total Income to AGI, and what is the MFS trap for Student Loan Interest & IRA?',
          qBn: 'Form 1040 Line 10 (Adjustments) কোন কোন খাতে আসে এবং Student Loan Interest ও IRA-তে MFS-এর কী ফাঁদ আছে?',
          right: 'Student Loan Interest (max $2,500, Form 1098-E) & HSA (Form 8889 / Code W) & IRA; Filing MFS forces $0 Student Loan Interest & $10k Roth/Trad IRA cap (if living together 1+ day)',
          wrongs: [
            'Adjustments increase Taxable Income after Line 15 and allow $5,000 Student Loan Interest in MFS',
            'Form 8889 HSA Employer Code W can be deducted twice on Line 10 even if already excluded on W-2',
            'MFS taxpayers who live with their spouse get double the $2,500 Student Loan Interest deduction',
          ],
          tip: 'Never double-deduct W-2 Box 12 Code W (HSA) on Form 8889! Also MFS = $0 Student Loan Interest.',
        },
        {
          qEn: 'What are the 2026 Standard Deduction amounts (Single, HOH, MFJ) AND the extra add-on for Age 65+ or Blindness?',
          qBn: '২০২৬ সালের Standard Deduction কত এবং বয়স ৬৫+ বা Blind হলে অতিরিক্ত কত যোগ হয়?',
          right: 'Single/MFS $16,100 · HOH $24,150 · MFJ/QSS $32,200; Extra 65+/Blind = +$2,050 (Single/HOH) or +$1,650 (Married per condition)',
          wrongs: [
            'Single $12,000 · HOH $18,000 · MFJ $24,000; Extra 65+ = +$500',
            'Dependents get full $16,100 regardless of unearned income',
            'Single $16,100 · HOH $24,150 · MFJ $32,200; no extra add-on allowed for 65+ or Blind in 2026',
          ],
          tip: 'Dependent Trap: If claimed by someone else, Standard Deduction = Greater of ($1,350 or Earned Income + $450), capped at normal Standard Deduction.',
        },
      ]);
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        'Adjustments (Line 10) & Std Deduction',
        q.qEn,
        q.qBn,
        [
          { textEn: q.right, textBn: q.right, isCorrect: true },
          ...q.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${q.right}.`,
        `উত্তর: ${q.right}।`,
        q.tip,
        q.tip
      );
    },
  },
  {
    topic: 'adj-ded-cred-amend',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'Comparing 2026 Child Tax Credit (CTC), Other Dependents Credit (ODC), Child Care Credit (Form 2441), and EITC — which rule distinction is ACCURATE?',
          qBn: '২০২৬ CTC, ODC, Child Care Credit (2441) এবং EITC-এর মধ্যে কোন পার্থক্যটি সঠিক?',
          right: 'CTC ($2,200) requires age ≤16 & valid SSN; age 17+ or ITIN gets $500 nonrefundable ODC; Form 2441 requires age <13; EITC requires valid SSN for everyone (banned with ITIN)',
          wrongs: [
            'CTC is $2,200 up to age 24 and accepts ITIN children; ODC is refundable up to $1,400',
            'Child Care Credit (Form 2441) applies up to age 17 and is allowed in standard MFS returns',
            'EITC allows claiming a nonrefundable credit even with $50,000 of investment income',
          ],
          tip: 'Memorize age cutoffs: Form 2441 < 13 | CTC ≤ 16 | Age 17+ or ITIN dependent → $500 ODC | EITC investment cap ~$12,200.',
        },
        {
          qEn: 'What are the CRITICAL Form 1040-X Amendment (MFS vs. MFJ Switch) and Form 4868 Extension / Form 2210 Safe Harbor rules?',
          qBn: 'Form 1040-X Amendment (MFJ ও MFS পরিবর্তন), Form 4868 Extension এবং Form 2210 Safe Harbor-এর মূল নিয়ম কী?',
          right: 'MFS → MFJ allowed within 3 yrs via 1040-X; MFJ → MFS is LOCKED after due date (Superseding return only before due date); 4868 extends filing NOT payment; 2210 high-income Safe Harbor = 110% at AGI >$150k (>$75k MFS)',
          wrongs: [
            'MFJ → MFS can be amended freely on Form 1040-X for up to 5 years after April 15',
            'Form 4868 automatically gives 6 more months to pay taxes owed with zero interest or penalties',
            'Form 2210 110% Safe Harbor threshold stays at $150,000 even when filing MFS',
          ],
          tip: 'MFS halves the 110% Safe Harbor trigger from $150,000 down to $75,000! And Form 4868 extends TIME TO FILE only.',
        },
      ]);
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        'Credits, Amendments (1040-X) & 2210',
        q.qEn,
        q.qBn,
        [
          { textEn: q.right, textBn: q.right, isCorrect: true },
          ...q.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${q.right}.`,
        `উত্তর: ${q.right}।`,
        q.tip,
        q.tip
      );
    },
  },

  // =========================================================
  // SCHEDULE 1 PART II (ADJUSTMENTS TO INCOME, LINES 11–26)
  // =========================================================
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const grossIncome = randInt(58000, 124000, 2000);
      const edu = pick([250, 350]);
      const hsa = randInt(900, 2400, 300);
      const studentLoan = randInt(800, 2200, 200);
      const totalAdj = edu + hsa + studentLoan;
      const agi = grossIncome - totalAdj;
      const wrongDouble = grossIncome + totalAdj;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · AGI & Line 26 Math',
        `${name} takes the Standard Deduction and has Form 1040 Line 9 Gross Income of ${fmt(grossIncome)}. Verified Schedule 1 Part II adjustments are: Educator Expenses (Line 11) = ${fmt(edu)}, Direct HSA (Line 13) = ${fmt(hsa)}, and Student Loan Interest (Line 21) = ${fmt(studentLoan)}. What flows to Schedule 1 Line 26 → Form 1040 Line 10, and what is Form 1040 Line 11 (AGI)?`,
        `${name} Standard Deduction নিয়েছেন এবং তাঁর Form 1040 Line 9 মোট আয় ${fmt(grossIncome)}। তাঁর Schedule 1 Part II-তে আছে: Educator ${fmt(edu)} (Line 11), নিজস্ব HSA ${fmt(hsa)} (Line 13) ও Student Loan Interest ${fmt(studentLoan)} (Line 21)। Schedule 1 Line 26 হয়ে 1040 Line 10-এ কত যাবে এবং Line 11 (AGI) কত হবে?`,
        [
          {
            textEn: `1040 Line 10 Adjustments = ${fmt(totalAdj)}; Form 1040 Line 11 AGI = ${fmt(agi)} (above-the-line even with Standard Deduction)`,
            textBn: `1040 Line 10 Adjustments = ${fmt(totalAdj)}; Form 1040 Line 11 AGI = ${fmt(agi)} (Standard Deduction নিলেও পাওয়া যায়)`,
            isCorrect: true,
          },
          {
            textEn: `1040 Line 10 Adjustments = $0 (must itemize on Schedule A to claim adjustments); AGI = ${fmt(grossIncome)}`,
            textBn: `1040 Line 10 = $0 (Standard Deduction নিলে কোনো Adjustment পাওয়া যায় না); AGI = ${fmt(grossIncome)}`,
            isCorrect: false,
          },
          {
            textEn: `1040 Line 8 Other Income = ${fmt(totalAdj)}; Form 1040 Line 11 AGI = ${fmt(wrongDouble)}`,
            textBn: `1040 Line 8-এ ${fmt(totalAdj)} যোগ হয়ে AGI = ${fmt(wrongDouble)} হবে`,
            isCorrect: false,
          },
          {
            textEn: `1040 Line 10 Adjustments = ${fmt(hsa + studentLoan)} (Line 11 Educator excluded); AGI = ${fmt(grossIncome - hsa - studentLoan)}`,
            textBn: `1040 Line 10 = ${fmt(hsa + studentLoan)} (Line 11 বাদ যাবে); AGI = ${fmt(grossIncome - hsa - studentLoan)}`,
            isCorrect: false,
          },
        ],
        `Answer: Schedule 1 Line 26 sums Lines 11–23 + 25 = ${fmt(totalAdj)}, flowing to Form 1040 Line 10. AGI (Line 11) = ${fmt(grossIncome)} − ${fmt(totalAdj)} = ${fmt(agi)} regardless of Standard vs Itemized Deduction.`,
        `উত্তর: Schedule 1 Line 26 = ${fmt(totalAdj)} যা Form 1040 Line 10-এ যায়; তাই Line 11 AGI = ${fmt(grossIncome)} − ${fmt(totalAdj)} = ${fmt(agi)} (Standard Deduction নিলেও এটি বাদ যায়)।`,
        'Above-the-Line Adjustments (Schedule 1 Line 26 -> 1040 Line 10) reduce Line 9 to AGI (Line 11), expanding room for Education Credits, IRA & CTC phase-outs.',
        'Schedule 1 Part II Line 26 যায় Form 1040 Line 10-এ এবং Line 9 থেকে বাদ হয়ে AGI (Line 11) কমায়—এমনকি Standard Deduction নিলেও।'
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const q = pick([
        {
          tag: 'Sch 1 Part II · Line 11 Educator Expenses (2026 Pre-K–12 & $350 Cap)',
          qEn: `${name} is a full-time Pre-K (early childhood) educator (900+ hrs) who spent $620 on classroom books and supplies, of which the school reimbursed $120 ($500 unreimbursed). Under 2026 rules, how are the $500 unreimbursed expenses deducted if ${name} itemizes on Schedule A?`,
          qBn: `${name} একজন ফুল-টাইম Pre-K (প্রি-কিন্ডারগার্টেন) শিক্ষক (৯০০+ ঘণ্টা), যিনি বই ও ক্লাসরুম সাপ্লাইয়ে $620 খরচ করেছেন এবং স্কুল $120 রিইমবার্স করেছে (নিজ পকেটের $500)। ২০২৬ নিয়মে Itemize করলে এই $500 কীভাবে বাদ যাবে?`,
          rightEn: '$350 above the line on Schedule 1 Line 11 + $150 excess uncapped on Schedule A (Pre-K educators qualify in 2026)',
          rightBn: 'Schedule 1 Line 11-এ $350 (Above-the-line) এবং বাড়তি $150 কোনো সীমা ছাড়াই Schedule A-তে বাদ যাবে (২০২৬-এ Pre-K শিক্ষকরাও যোগ্য)',
          wrongsEn: [
            '$0 anywhere (educator expenses still start strictly at Kindergarten and exclude all Pre-K programs)',
            '$300 max on Schedule 1 Line 11; the remaining $200 excess is permanently disallowed even when itemizing',
            '$500 deducted completely on Schedule 1 Line 11 (or $620 including the school reimbursement)',
          ],
          wrongsBn: [
            '$0 ডিডাকশন (শিক্ষক খরচ কেবল Kindergarten থেকে শুরু হয়, Pre-K শিক্ষকরা পান না)',
            'Schedule 1 Line 11-এ সর্বোচ্চ $300 পাবেন; বাড়তি $200 Itemize করলেও বাদ দেওয়া যায় না',
            'রিইমবার্সমেন্টসহ $620 অথবা পুরো $500 একসাথে Schedule 1 Line 11-এ বসবে',
          ],
          tipEn: '2026 Line 11 raises the cap to $350 ($700 MFJ), expands eligibility to Pre-K/early childhood educators & coaches (900+ hrs), and allows excess >$350 on Schedule A.',
          tipBn: '২০২৬-এ Line 11 সীমা $350 ($700 MFJ), Pre-K শিক্ষক ও স্কুল কোচরাও যোগ্য, আর $350-এর বাড়তি খরচ Itemize করলে Schedule A-তে যায়।',
        },
        {
          tag: 'Sch 1 Part II · 2026 K–12 vs. Pre-K Distinction (Educator vs. 529)',
          qEn: `Which pair of statements is 100% accurate for Tax Year 2026 regarding Pre-K vs. K–12 rules?`,
          qBn: `২০২৬ ট্যাক্স বছরে Pre-K বনাম K–12 নিয়ম নিয়ে নিচের কোন জোড়া তথ্যটি সম্পূর্ণ সঠিক?`,
          rightEn: 'Educator Expenses (Sch 1 L11) cover Pre-K–12 + coaches up to $350 ($700 MFJ, excess → Sch A); 529 K–12 (1099-Q) rises to $20,000/yr starting at Kindergarten (NO Pre-K)',
          rightBn: 'Educator খরচ (Sch 1 L11) Pre-K–12 ও কোচদের জন্য $350 ($700 MFJ, বাড়তি → Sch A); আর ৫২৯ K–12 (1099-Q) বেড়ে $20,000 হয়েছে তবে শুরু Kindergarten থেকেই (Pre-K নয়)',
          wrongsEn: [
            'Both Educator Expenses (Line 11) and 529 Plan K–12 tuition (1099-Q) start at Pre-K in 2026 with a $300 educator limit',
            '529 K–12 withdrawals remain capped at $10,000/yr and include standalone Pre-K tuition, while Pre-K teachers remain excluded from Line 11',
            'Educator expenses over $350 flow to Schedule C, and college professors also qualify for Schedule 1 Line 11',
          ],
          wrongsBn: [
            '২০২৬-এ Line 11 এবং ৫২৯ K–12 টিউশন দুটিই Pre-K থেকে শুরু হয় এবং শিক্ষকের সীমা $300',
            '৫২৯ K–12 এখনো $10,000-এ সীমাবদ্ধ এবং Pre-K টিউশন নেয়, আর Pre-K শিক্ষকরা Line 11 পান না',
            '$350-এর বাড়তি শিক্ষক খরচ Schedule C-তে যায় এবং বিশ্ববিদ্যালয়ের প্রফেসররাও Line 11 পান',
          ],
          tipEn: 'Never mix the two rules: 2026 SEED Act added Pre-K to Educator Expenses ($350 cap), while 529 K–12 ($20,000 cap) still begins at Kindergarten!',
          tipBn: 'দুই নিয়ম গুলিয়ে ফেলবেন না: Educator Expenses ২০২৬-এ Pre-K যুক্ত করেছে ($350 সীমা), কিন্তু ৫২৯ K–12 ($20,000 সীমা) এখনো Kindergarten থেকেই শুরু হয়!',
        },
        {
          tag: 'Sch 1 Part II · Line 12 (Form 2106)',
          qEn: `Which taxpayer can legitimately claim W-2 work expenses on Schedule 1 Line 12 using Form 2106?`,
          qBn: `নিচের কোন করদাতা Form 2106 ব্যবহার করে বৈধভাবে Schedule 1 Line 12-তে ব্যবসার খরচ ক্লেম করতে পারবেন?`,
          rightEn: 'An Armed Forces Reservist traveling >100 miles, a Qualified Performing Artist, or a Fee-Basis State/Local Government Official',
          rightBn: 'সশস্ত্র বাহিনীর রিজার্ভিস্ট (>১০০ মাইল ভ্রমণ), Qualified Performing Artist অথবা Fee-Basis স্টেট/লোকাল সরকারি কর্মকর্তা',
          wrongsEn: [
            'Any regular W-2 remote software engineer deducting home internet and office desk',
            'Any W-2 nurse or truck driver whose employer did not reimburse uniforms or meals',
            'Every Schedule C sole proprietor instead of using Schedule C Part II expenses',
          ],
          wrongsBn: [
            'যেকোনো সাধারণ W-2 রিমোট চাকরিজীবী যিনি বাসার ইন্টারনেট খরচ বাদ দিতে চান',
            'যেকোনো W-2 নার্স বা ড্রাইভার যাঁর ইউনিফর্ম অফিস রিইমবার্স করেনি',
            'প্রতিটি Schedule C ফ্রিল্যান্সার Schedule C-এর বদলে Form 2106 ব্যবহার করবেন',
          ],
          tipEn: 'Form 2106 on Schedule 1 Line 12 is strictly limited to Reservists, Qualified Performing Artists & Fee-Basis Govt Officials.',
          tipBn: 'সাধারণ W-2 কর্মচারীদের খরচ Line 12 (Form 2106)-এ যায় না—শুধু ৩টি বিশেষ পেশায় প্রযোজ্য।',
        },
        {
          tag: 'Sch 1 Part II · Line 14 (Form 3903 Military Moving)',
          qEn: `${name}, a civilian corporate accountant, paid $4,800 moving across states for a new employer. Also, what new 2026 checkbox appears on Schedule 1 Line 14?`,
          qBn: `বেসরকারি চাকরিজীবী ${name} নতুন চাকরির জন্য অন্য স্টেটে যেতে $4,800 মুভিং খরচ করেছেন। ফেডারেল Line 14-এ তিনি কত পাবেন এবং ২০২৬-এর Line 14-এ নতুন কোন চেকবক্স আছে?`,
          rightEn: '$0 deduction (civilian moves do NOT qualify); Line 14 is for Active-Duty Military/intelligence orders (Form 3903) and adds a "claiming only storage fees" checkbox',
          rightBn: '$0 ডিডাকশন (সাধারণ চাকরির মুভিং বাদ যায় না); Line 14 শুধু সামরিক আদেশে (Form 3903) প্রযোজ্য এবং "claiming only storage fees" চেকবক্স আছে',
          wrongsEn: [
            '$4,800 deduction on Line 14 using Form 3903 whenever moving >50 miles for any new W-2 job',
            '$4,800 deduction on Line 12 (Form 2106); Line 14 is reserved for educator classroom storage',
            '$2,400 (50% of civilian moving costs) on Schedule 1 Line 14',
          ],
          wrongsBn: [
            '৫০+ মাইল দূরে নতুন চাকরির জন্য Form 3903 দিয়ে $4,800 পুরোটা বাদ যাবে',
            'Line 12 (Form 2106)-এ $4,800 বাদ যাবে; Line 14 শিক্ষকদের স্টোরেজের জন্য',
            'বেসরকারি মুভিংয়ের ৫০% ($2,400) Line 14-এ বাদ দেওয়া যায়',
          ],
          tipEn: 'Check Military PCS Orders before opening Form 3903; use the 2026 Line 14 checkbox when military taxpayers claim ONLY storage fees.',
          tipBn: 'সামরিক আদেশ ছাড়া Form 3903 ব্যবহার করবেন না; শুধু স্টোরেজ ফি হলে Line 14 চেকবক্সে টিক দিন।',
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        q.tag,
        q.qEn,
        q.qBn,
        [
          { textEn: q.rightEn, textBn: q.rightBn, isCorrect: true },
          { textEn: q.wrongsEn[0], textBn: q.wrongsBn[0], isCorrect: false },
          { textEn: q.wrongsEn[1], textBn: q.wrongsBn[1], isCorrect: false },
          { textEn: q.wrongsEn[2], textBn: q.wrongsBn[2], isCorrect: false },
        ],
        `Answer: ${q.rightEn}.`,
        `উত্তর: ${q.rightBn}।`,
        q.tipEn,
        q.tipBn
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const codeW = randInt(1600, 2800, 200);
      const personalHsa = randInt(800, 1500, 100);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · Line 13 HSA & W-2 Code W',
        `${name} has HDHP coverage and brings W-2 Box 12 Code W = ${fmt(codeW)} (employer/cafeteria HSA contributions) PLUS Form 5498-SA showing an additional ${fmt(personalHsa)} contributed personally out of pocket (within annual limits). What goes on Schedule 1 Line 13 via Form 8889?`,
        `${name}-এর HDHP হেলথ প্ল্যান আছে। তাঁর W-2 Box 12 Code W = ${fmt(codeW)} (অফিস/পেরোল HSA) এবং Form 5498-SA অনুযায়ী তিনি নিজ পকেট থেকেও অতিরিক্ত ${fmt(personalHsa)} জমা দিয়েছেন (সীমার মধ্যে)। Form 8889 হয়ে Schedule 1 Line 13-এ কত ডিডাকশন বসবে?`,
        [
          {
            textEn: `${fmt(personalHsa)} ONLY (W-2 Code W ${fmt(codeW)} is already excluded from W-2 Box 1 — NEVER double-deduct Code W!)`,
            textBn: `শুধু ${fmt(personalHsa)} (W-2 Code W-এর ${fmt(codeW)} আগেই Box 1 থেকে বাদ আছে—কখনোই দুবার বাদ দেবেন না!)`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(codeW + personalHsa)} (combine W-2 Box 12 Code W and personal deposits on Line 13)`,
            textBn: `${fmt(codeW + personalHsa)} (W-2 Code W ও নিজস্ব জমা একসাথে যোগ করে Line 13-এ দিন)`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(codeW)} only (personal direct deposits do not qualify on Form 8889)`,
            textBn: `শুধু ${fmt(codeW)} (নিজের পকেট থেকে দেওয়া জমা Form 8889-এ গণ্য হয় না)`,
            isCorrect: false,
          },
          {
            textEn: `$0 — HSA contributions are reported on Schedule A Medical Expenses above 7.5% AGI`,
            textBn: `$0 — HSA অবদান Schedule A-তে ৭.৫% AGI-এর অতিরিক্ত মেডিকেল খরচে যায়`,
            isCorrect: false,
          },
        ],
        `Answer: Only ${fmt(personalHsa)} (the direct after-tax HSA contribution) deducts on Schedule 1 Line 13 via Form 8889 Line 2 (2026 caps: $4,400 Individual / $8,750 Family, +$1,000 age 55+, with NO income phase-out). W-2 Box 12 Code W (${fmt(codeW)}) was already pre-tax excluded from Box 1 wages, though Form 8889 still must be filed.`,
        `উত্তর: কেবল নিজ পকেটের After-tax ${fmt(personalHsa)} Form 8889 Line 2 দিয়ে Schedule 1 Line 13-এ বাদ যাবে (২০২৬ HSA সীমা: $4,400 Single / $8,750 Family, বয়স ৫৫+ হলে +$1,000 এবং কোনো Phase-out নেই)। W-2 Box 12 Code W আগেই করমুক্ত থাকায় দুবার বাদ দেওয়া নিষেধ।`,
        'ProSeries F6 -> "8889" -> Enter after-tax HSA contributions on Line 2 (2026 max $4,400 Ind / $8,750 Fam + $1,000 age 55+); never double-deduct W-2 Code W!',
        'ProSeries শর্টকাট F6 -> "8889" -> Line 2-তে শুধু নিজ পকেটের After-tax জমা দিন (২০২৬ সীমা $4,400 / $8,750 + $1,000); Code W পুনরায় বাদ দেবেন না।'
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const schCProfit = randInt(50000, 100000, 10000);
      const seTax = Math.round(schCProfit * 0.9235 * 0.153);
      const line15 = Math.round(seTax * 0.5);
      const adjNetSe = schCProfit - line15;
      const maxSep20 = Math.round(adjNetSe * 0.2);
      const variant = pick(['trio-chain', 'line16-solo401k', 'line17-cap-loop']);
      if (variant === 'line16-solo401k') {
        return buildQuestion(
          uid,
          'Schedule 1',
          'Sch 1 Part II · Line 16 SEP vs Solo 401(k) (2026)',
          `${name} (age 45, no W-2 job or staff) earned ${fmt(schCProfit)} Schedule C net profit with ${fmt(line15)} on Line 15 (50% SE tax), leaving ${fmt(adjNetSe)} adjusted net SE earnings. How do 2026 SEP IRA and Solo 401(k) limits compare on Schedule 1 Line 16?`,
          `${name} (বয়স ৪৫, কোনো W-2 বা কর্মচারী নেই)-এর Schedule C নিট লাভ ${fmt(schCProfit)} ও Line 15 (৫০% SE ট্যাক্স) ${fmt(line15)} বাদ দিলে বাকি থাকে ${fmt(adjNetSe)}। ২০২৬-এ SEP IRA ও Solo 401(k)-র Line 16 সীমা কেমন হবে?`,
          [
            {
              textEn: `SEP IRA caps at 20% of (${fmt(schCProfit)} − ${fmt(line15)}) = ${fmt(maxSep20)} (max $72,000); Solo 401(k) adds $24,500 employee deferral + ${fmt(maxSep20)} employer = ${fmt(Math.min(72000, 24500 + maxSep20))} (within $72,000 cap)`,
              textBn: `SEP IRA সর্বোচ্চ ২০% × ${fmt(adjNetSe)} = ${fmt(maxSep20)} (সীমা $72,000); Solo 401(k)-তে কর্মচারী অংশ $24,500 + ২০% মালিক অংশ ${fmt(maxSep20)} = ${fmt(Math.min(72000, 24500 + maxSep20))} পর্যন্ত ছাড় মেলে`,
              isCorrect: true,
            },
            {
              textEn: `SEP IRA takes 25% of gross ${fmt(schCProfit)} before subtracting Line 15; Solo 401(k) is capped at $7,500`,
              textBn: `SEP IRA Line 15 বাদ না দিয়েই সরাসরি ২৫% ধরা হয়, আর Solo 401(k)-র সীমা $7,500`,
              isCorrect: false,
            },
            {
              textEn: `SEP IRA must be established by Dec 31, 2026 even with a tax extension, whereas Solo 401(k) goes on Line 20`,
              textBn: `এক্সটেনশন নিলেও SEP IRA ৩১ ডিসেম্বরের আগেই খুলতে হয় এবং Solo 401(k) Line 20-তে বসে`,
              isCorrect: false,
            },
            {
              textEn: `S-Corporation >2% owners deduct their SEP/401(k) contributions on Schedule 1 Line 16 rather than Form 1120-S`,
              textBn: `S-Corp ২%-এর বেশি মালিকরাও তাঁদের ৪01(k) অবদান Form 1120-S-এর বদলে Schedule 1 Line 16-এ বসান`,
              isCorrect: false,
            },
          ],
          `Answer: For sole proprietors, employer retirement contributions calculate at an effective 20% AFTER subtracting Line 15 (${fmt(line15)}), making SEP = ${fmt(maxSep20)}. A Solo 401(k) stacks the $24,500 (2026) employee deferral on top up to $72,000 (<50) / $80,000 (50+) / $83,250 (60–63)!`,
          `উত্তর: মালিকের ২০% হার হিসাব হয় Line 15 (${fmt(line15)}) বাদ দেওয়ার পরের লাভের ওপর (${fmt(maxSep20)})। আর Solo 401(k) নিলে ২০২৬-এর $24,500 কর্মচারী অংশ যোগ হয়ে মোট $72,000 (বয়স ৫০+: $80,000, ৬০–৬৩: $83,250) পর্যন্ত ছাড় পাওয়া যায়!`,
          'Remember: 20% (NOT 25%) on Net Profit MINUS Line 15 for owners; SEP can open/fund up to Oct 15 extension!',
          'মনে রাখবেন: মালিকের ক্ষেত্রে (লাভ − Line 15)-এর ২০% (২৫% নয়); SEP এক্সটেনশন ডেট পর্যন্ত খোলা যায়!'
        );
      }
      if (variant === 'line17-cap-loop') {
        const netC = 14000;
        const l15C = Math.round(netC * 0.9235 * 0.153 * 0.5);
        const l16C = 2000;
        const remProfit = netC - l15C - l16C;
        return buildQuestion(
          uid,
          'Schedule 1',
          'Sch 1 Part II · Line 17 Form 7206 Cap & 1095-A Rule',
          `${name} has Schedule C net profit of ${fmt(netC)}, Line 15 (50% SE tax) of ${fmt(l15C)}, and Line 16 SEP IRA of ${fmt(l16C)}. They paid $14,500 for ACA Marketplace health insurance (Form 1095-A) and were NOT eligible for any employer/spouse plan. What is the maximum Line 17 (Form 7206) rule?`,
          `${name}-এর Schedule C নিট লাভ ${fmt(netC)}, Line 15 = ${fmt(l15C)} ও Line 16 = ${fmt(l16C)}। তিনি Form 1095-A-এর আওতায় $14,500 হেলথ ইনস্যুরেন্স প্রিমিয়াম দিয়েছেন (অফিস/স্পাউসের প্ল্যান ছিল না)। Form 7206 ও Line 17-এ সঠিক নিয়ম কোনটি?`,
          [
            {
              textEn: `Line 17 is capped at remaining profit after Lines 15 & 16 (${fmt(remProfit)}), runs an iterative loop with Form 8962 (if 1095-A exists), and sends any excess premiums to Schedule A`,
              textBn: `Line 17 সর্বোচ্চ Line 15 ও 16 বাদ দেওয়ার পরের লাভ (${fmt(remProfit)}) পর্যন্ত সীমিত; ১০৯৫-এ থাকলে Form 8962-র সাথে ইটারেটিভ লুপ চলে এবং বাড়তি অংশ Schedule A-তে যায়`,
              isCorrect: true,
            },
            {
              textEn: `Deduct all $14,500 on Line 17 to create a net business loss carrying forward as an NOL`,
              textBn: `পুরো $14,500 Line 17-এ বসিয়ে ব্যবসায়িক লোকসান (NOL) তৈরি করা যাবে`,
              isCorrect: false,
            },
            {
              textEn: `Line 17 reduces Schedule SE self-employment tax directly and is allowed even in months eligible for a spouse's employer plan`,
              textBn: `Line 17 সরাসরি Schedule SE ট্যাক্স কমায় এবং স্পাউসের অফিস প্ল্যানে যোগ্য থাকলেও নেওয়া যায়`,
              isCorrect: false,
            },
            {
              textEn: `Line 17 is calculated BEFORE subtracting Line 15 and Line 16, capping at the full gross ${fmt(netC)}`,
              textBn: `Line 15 ও 16 বাদ দেওয়ার আগেই পুরো ${fmt(netC)} লাভের ওপর Line 17 সীমা ধরা হয়`,
              isCorrect: false,
            },
          ],
          `Answer: Self-Employed Health Insurance (Form 7206 -> Schedule 1 Line 17) is capped at Net Business Profit minus Line 15 and Line 16 (${fmt(remProfit)}), iterates with Form 8962 when Form 1095-A is present, disallows months eligible for any subsidized employer/spouse plan, and pushes unused excess to Schedule A.`,
          `উত্তর: Form 7206 দিয়ে Line 17 হিসাবের সময় (নিট লাভ − Line 15 − Line 16) = ${fmt(remProfit)} হলো সর্বোচ্চ সীমা। ১০৯৫-এ থাকলে Form 8962-র সাথে লুপে চলে এবং অতিরিক্ত প্রিমিয়াম Schedule A-তে যায়।`,
          'Trio Order is strict: Line 15 (50% SE) -> Line 16 (Retirement) -> Line 17 (Form 7206 Health Ins, capped at remaining profit)!',
          'ধারাবাহিকতা মনে রাখুন: প্রথমে Line 15 -> পরে Line 16 -> শেষে বাকি লাভের মধ্যে Line 17 (Form 7206)!'
        );
      }
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · Self-Employed Trio Chain (Lines 15–17)',
        `${name} operates a sole proprietorship (Schedule C net profit = ${fmt(schCProfit)}, Schedule SE tax = ${fmt(seTax)}, also owes $600 of Form 8959 0.9% Addl Medicare tax), funds a SEP IRA, and pays self-employed health insurance. Which statement correctly applies the Self-Employed Trio (Lines 15 → 16 → 17)?`,
        `${name}-এর Schedule C নিট লাভ ${fmt(schCProfit)}, Schedule SE ট্যাক্স ${fmt(seTax)} (এবং Form 8959 ০.৯% অতিরিক্ত Medicare $600), SEP IRA ও নিজের হেলথ ইনস্যুরেন্স আছে। Schedule 1-এর Self-Employed Trio (Lines 15 → 16 → 17) সম্পর্কে কোনটি সঠিক?`,
        [
          {
            textEn: `Line 15 = ${fmt(line15)} (50% of Sch SE ONLY — excludes 0.9% Addl Medicare); Line 16 = SEP IRA (20% after L15); Line 17 = Form 7206 SE Health Ins (capped after L15 & L16)`,
            textBn: `Line 15 = ${fmt(line15)} (শুধু Sch SE-র ৫০% — ০.৯% Addl Medicare নয়); Line 16 = SEP IRA (L15 বাদ দিয়ে ২০%); Line 17 = Form 7206 (L15 ও L16 বাদ দেওয়ার পর সীমিত)`,
            isCorrect: true,
          },
          {
            textEn: `Line 15 = ${fmt(seTax)} (100% of Schedule SE tax) plus 50% of Form 8959 0.9% Additional Medicare tax`,
            textBn: `Line 15 = ${fmt(seTax)} (Schedule SE ট্যাক্সের ১০০%) এবং Form 8959 ০.৯% Addl Medicare-এর ৫০%`,
            isCorrect: false,
          },
          {
            textEn: `Line 15 deducts 50% SE tax on Schedule C directly, reducing Schedule SE tax itself`,
            textBn: `Line 15-এর বদলে Schedule C-তেই ৫০% SE ট্যাক্স বাদ দিয়ে Schedule SE ট্যাক্স কমানো যায়`,
            isCorrect: false,
          },
          {
            textEn: `Line 17 SE Health Insurance can exceed net Schedule C profit and reduce Schedule SE tax`,
            textBn: `Line 17 হেলথ ইনস্যুরেন্স ব্যবসার নিট লাভ ছাড়িয়ে Schedule SE ট্যাক্সও কমিয়ে দেয়`,
            isCorrect: false,
          },
        ],
        `Answer: Step 1 (Line 15) takes 50% of Schedule SE tax (${fmt(line15)}) excluding the 0.9% Form 8959 surtax; Step 2 (Line 16) calculates SEP/Solo 401(k) after subtracting Line 15; Step 3 (Line 17 / Form 7206) caps health insurance after subtracting both Lines 15 & 16!`,
        `উত্তর: ধাপ ১ (Line 15)-এ Schedule SE ট্যাক্সের ৫০% (${fmt(line15)}) অটো আসে (০.৯% Addl Medicare ছাড়া), ধাপ ২ (Line 16) তা বাদ দিয়ে SEP হিসাব করে এবং ধাপ ৩ (Line 17) বাকি লাভের মধ্যে সীমিত থাকে।`,
        'Remember the Trio chain: Line 15 (50% SE Tax) -> Line 16 (SEP/Solo 401k) -> Line 17 (Form 7206 Health Ins) -> Form 8995 QBI!',
        'Trio চেইন মনে রাখুন: Line 15 (৫০% SE ট্যাক্স) -> Line 16 (SEP/Solo 401k) -> Line 17 (Form 7206 হেলথ) -> QBI!'
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const box1Int = randInt(900, 2400, 150);
      const box2Penalty = randInt(150, 420, 30);
      const netInt = box1Int - box2Penalty;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · Line 18 Early Withdrawal (1099-INT)',
        `${name} cashed out a bank Certificate of Deposit (CD) early. Their Form 1099-INT shows Box 1 (Interest Income) = ${fmt(box1Int)} and Box 2 (Early Withdrawal Penalty) = ${fmt(box2Penalty)}. How must a preparer report this on Form 1040?`,
        `${name} মেয়াদের আগে ব্যাংকের CD ভাঙিয়েছেন। তাঁর Form 1099-INT-এ Box 1 (সুদ) = ${fmt(box1Int)} এবং Box 2 (Early Withdrawal Penalty) = ${fmt(box2Penalty)} আছে। প্রিপেয়ারার হিসেবে এটি কীভাবে রিপোর্ট করবেন?`,
        [
          {
            textEn: `Report FULL ${fmt(box1Int)} on Form 1040 Line 2b, and deduct ${fmt(box2Penalty)} separately on Schedule 1 Line 18 (do NOT net Box 2 inside Schedule B)`,
            textBn: `Form 1040 Line 2b-তে পুরো ${fmt(box1Int)} সুদ দেখিয়ে Schedule 1 Line 18-এ আলাদাভাবে ${fmt(box2Penalty)} বাদ দিন (কখনোই নেট করবেন না)`,
            isCorrect: true,
          },
          {
            textEn: `Subtract Box 2 and report only net ${fmt(netInt)} on Form 1040 Line 2b; leave Schedule 1 Line 18 blank`,
            textBn: `Box 1 থেকে Box 2 বিয়োগ করে নিট ${fmt(netInt)} Line 2b-তে লিখুন এবং Schedule 1 Line 18 খালি রাখুন`,
            isCorrect: false,
          },
          {
            textEn: `Ignore Box 2 entirely because bank CD forfeiture penalties are nondeductible personal expenses`,
            textBn: `Box 2 বাদ দিন, কারণ CD ভাঙানোর জরিমানা কখনোই করছাড়যোগ্য নয়`,
            isCorrect: false,
          },
          {
            textEn: `Report ${fmt(box1Int)} on Line 2b and deduct ${fmt(box2Penalty)} on Schedule A as a miscellaneous itemized deduction`,
            textBn: `Line 2b-তে ${fmt(box1Int)} দেখিয়ে Schedule A-তে ${fmt(box2Penalty)} Itemize করুন`,
            isCorrect: false,
          },
        ],
        `Answer: Always report gross Box 1 interest (${fmt(box1Int)}) on Form 1040 Line 2b so IRS AUR computer matching agrees, and deduct Box 2 (${fmt(box2Penalty)}) on Schedule 1 Line 18.`,
        `উত্তর: IRS ম্যাচিং ঠিক রাখতে Line 2b-তে পুরো ${fmt(box1Int)} সুদ বসান এবং Box 2-এর ${fmt(box2Penalty)} জরিমানা Schedule 1 Line 18-এ আলাদাভাবে ডিডাক্ট করুন।`,
        'ProSeries automatically pushes Form 1099-INT Box 2 from the Interest Worksheet directly to Schedule 1 Line 18!',
        'ProSeries-এ 1099-INT Box 2 এন্ট্রি করলে সফটওয়্যার অটো তা Schedule 1 Line 18-এ পাঠিয়ে দেয়।'
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(NAMES);
      const q = pick([
        {
          tag: 'Sch 1 Part II · Lines 19a–19c Alimony Paid',
          qEn: `${name} paid $12,000 in qualifying alimony under a divorce decree signed in 2016 (not modified after 2018). When entering Schedule 1 Lines 19a, 19b, and 19c, what is REQUIRED?`,
          qBn: `${name} ২০১৬ সালের ডিভোর্স চুক্তি অনুযায়ী (২০১৮-র পরে পরিবর্তিত নয়) $12,000 Alimony দিয়েছেন। Schedule 1 Line 19a, 19b এবং 19c পূরণে কোন নিয়মটি বাধ্যতামূলক?`,
          rightEn: '19a = $12,000 deduction (pre-Jan 1, 2019 rule); 19b = Recipient SSN (mandatory); 19c = Original Agreement Date (verification only, NEVER summed)',
          rightBn: '19a = $12,000 (Pre-2019 চুক্তি); 19b = প্রাপকের SSN (বাধ্যতামূলক); 19c = চুক্তির তারিখ (তথ্যের জন্য, যোগফলে বসে না)',
          wrongsEn: [
            'Alimony paid is deductible for ALL divorces regardless of year, and Recipient SSN (19b) is optional',
            'Even post-2019 divorces qualify on Line 19a, while 19c adds an extra inflation bonus into Line 26',
            'Child support paid under a 2016 decree also combines with alimony on Schedule 1 Line 19a',
          ],
          wrongsBn: [
            'যেকোনো বছরের ডিভোর্সের Alimony বাদ যায় এবং 19b-তে প্রাপকের SSN দেওয়া ঐচ্ছিক',
            '২০১৯-এর পরের ডিভোর্সও Line 19a-তে বাদ যায় এবং 19c Line 26-এ যোগ হয়',
            '২০১৬ চুক্তির Child Support-ও Line 19a-তে Alimony-র সাথে যোগ করে বাদ দেওয়া যায়',
          ],
          tipEn: 'Remember the cutoff: Divorce executed BEFORE Jan 1, 2019 -> 19a (Amount), 19b (SSN), 19c (Date). Post-2018 agreements = $0 deductible.',
          tipBn: '১ জানুয়ারি ২০১৯-এর আগের চুক্তি হলেই কেবল Alimony বাদ যায়; 19b-তে SSN না দিলে IRS রিটার্ন আটকে দেয়।',
        },
        {
          tag: 'Sch 1 Part II · Line 20 Traditional IRA & MFS Checkbox',
          qEn: `${name} is Married Filing Separately (MFS), is covered by a 401(k) (W-2 Box 13 checked), earned $55,000, and lived with their spouse for 2 months during 2026 before separating. They contributed $4,000 to a Traditional IRA (Form 5498). What happens on Schedule 1 Line 20?`,
          qBn: `${name} MFS স্ট্যাটাসে ফাইল করছেন, W-2 Box 13 Retirement Plan চেক আছে, আয় $55,000 এবং ২০২৬-এ ২ মাস স্পাউসের সাথে একসাথে ছিলেন। Traditional IRA-তে $4,000 দিলে Line 20-তে কী হবে?`,
          rightEn: '$0 deductible on Line 20 (lived together 1+ day triggers the strict $0–$10,000 MFS phase-out; leave the "lived apart entire year" checkbox UNCHECKED and track basis on Form 8606)',
          rightBn: 'Line 20-তে $0 ডিডাকশন (১ দিন একসাথে থাকলেই MFS-এ $10,000 সীমা বসে; "lived apart entire year" বক্স খালি থাকবে এবং Form 8606-এ Basis ট্র্যাক হবে)',
          wrongsEn: [
            'Full $4,000 deductible on Line 20 because they lived apart for 10 months of the year',
            'Check the 2026 Line 20 MFS lived-apart checkbox as long as they were separated on December 31',
            'Report Roth IRA contributions on Schedule 1 Line 20 instead of Traditional IRA',
          ],
          wrongsBn: [
            'বছরের ১০ মাস আলাদা থাকায় পুরো $4,000 Line 20-তে ডিডাকশন পাওয়া যাবে',
            '৩১ ডিসেম্বর আলাদা থাকলে সারা বছর আলাদা থাকার Line 20 বক্সে টিক দেওয়া যাবে',
            'Traditional IRA নয়, Roth IRA অবদান Schedule 1 Line 20-তে বসে',
          ],
          tipEn: '2026 Line 20 MFS Checkbox applies ONLY if spouses lived apart for the ENTIRE year. Living together even 1 day forces the $10,000 MAGI ceiling!',
          tipBn: 'MFS-এ ১ দিনও একসাথে থাকলে Traditional IRA সীমা মাত্র $10,000 হয়ে যায়; সারা বছর আলাদা থাকলে তবেই Line 20 বক্সে টিক দেবেন।',
        },
        {
          tag: 'Sch 1 Part II · Line 20 vs Roth IRA & Backdoor Roth (2026)',
          qEn: `${name} (age 38, Single, MAGI $215,000) asks to deduct a $7,500 Roth IRA contribution on 2026 Schedule 1 Line 20 and asks how a high earner legally funds a Roth IRA. What is the exact 2026 rule?`,
          qBn: `${name} (বয়স ৩৮, Single, MAGI $215,000) ২০২৬ Schedule 1 Line 20-তে $7,500 Roth IRA ডিডাক্ট করতে চান এবং জানতে চান বেশি আয়ে কীভাবে Roth ফান্ড করা যায়। ২০২৬-এর সঠিক নিয়ম কী?`,
          rightEn: 'Roth IRA ALWAYS gets $0 on Line 20, and direct Roth phases out at $153k–$168k Single ($242k–$252k MFJ). High earners use Backdoor Roth: $7,500 ($8,600 50+) Nondeductible Traditional IRA -> Form 8606 -> Convert to Roth (watch Dec 31 Pro-Rata rule!)',
          rightBn: 'Roth IRA-তে Line 20 সবসময় $0, এবং ২০২৬ সরাসরি Roth আয়সীমা Single $153k–$168k (MFJ $242k–$252k)। বেশি আয়ে Backdoor Roth করতে হয়: $7,500 ($8,600 বয়স ৫০+) Nondeductible Traditional IRA -> Form 8606 -> Roth Conversion (৩১ ডিসেম্বর Pro-Rata নিয়ম সতর্কতা!)',
          wrongsEn: [
            'Roth IRA contributions up to $7,500 deduct on Schedule 1 Line 20 just like Traditional IRA, and have no income phaseout',
            'High earners above $168,000 Single must wait until Oct 15 extended due date to fund a Backdoor Roth for 2026',
            'Existing SEP or SIMPLE IRA balances on Dec 31 are completely ignored during a Backdoor Roth conversion on Form 8606',
          ],
          wrongsBn: [
            'Roth IRA-র $7,500 Traditional IRA-র মতোই Schedule 1 Line 20-তে বাদ যায় ও আয়ের কোনো সীমা নেই',
            '$168,000-এর বেশি আয়ে ২০২৬ Roth অবদান ১৫ অক্টোবর এক্সটেনশন ডেট পর্যন্তও জমা দেওয়া যায়',
            'Backdoor Roth করার সময় ৩১ ডিসেম্বরের পুরনো SEP বা SIMPLE IRA ব্যালেন্স Form 8606-এ গণনা হয় না',
          ],
          tipEn: '2026 IRA cap = $7,500 ($8,600 age 50+), due Apr 15, 2027 (no extension!). Roth = $0 on Line 20; Backdoor Roth uses Form 8606 & triggers Pro-Rata tax if other Trad/SEP/SIMPLE IRAs exist on Dec 31.',
          tipBn: '২০২৬ IRA সীমা $7,500 (৫০+: $8,600), শেষ তারিখ ১৫ এপ্রিল ২০২৭। Roth Line 20-তে $0; Backdoor Roth-এ Form 8606 লাগে ও ৩১ ডিসেম্বর অন্য Pre-tax IRA থাকলে Pro-Rata ট্যাক্স আসে।',
        },
        {
          tag: 'Sch 1 Part II · Line 20 Case A/B/C & ProSeries Entry Rule',
          qEn: `In 2026, a couple (Married Filing Jointly) has combined MAGI of $210,000. Only the HUSBAND has a workplace 401(k); the WIFE has NO retirement plan at her job and contributed $7,500 to her Traditional IRA. When entering this in ProSeries (F6 -> "IRA"), what applies?`,
          qBn: `২০২৬-এ এক MFJ দম্পতির যৌথ MAGI $210,000। কেবল স্বামীর কর্মক্ষেত্রে 401(k) আছে; স্ত্রীর অফিসে কোনো প্ল্যান নেই এবং তিনি Traditional IRA-তে $7,500 জমা দিয়েছেন। ProSeries (F6 -> "IRA")-তে এন্ট্রি ও ডিডাকশন নিয়ম কী হবে?`,
          rightEn: 'Case B applies: MFJ phase-out shifts to $242,000–$252,000 for the uncovered spouse, so ALL $7,500 is deductible! Input the actual $7,500 on IRA Worksheet Line 1 (never reduce MAGI phase-outs manually in ProSeries)',
          rightBn: 'Case B প্রযোজ্য: অ-অন্তর্ভুক্ত স্পাউসের জন্য MFJ সীমা বেড়ে $242,000–$252,000 হওয়ায় পুরো $7,500 বাদ যাবে! ProSeries IRA Worksheet Line 1-এ সবসময় প্রকৃত পুরো জমা অংক বসান (হাতে কমাবেন না)',
          wrongsEn: [
            'Case A $129,000–$149,000 applies to BOTH spouses whenever either spouse checks W-2 Box 13, giving her $0 deduction',
            'If neither spouse had a workplace 401(k) (Case C), deduction would still phase out at $175,000',
            'Preparers must manually calculate partial phase-out reductions on paper and type only the net figure into ProSeries IRA Worksheet',
          ],
          wrongsBn: [
            'একজনের W-2 Box 13 চেক থাকলেই দুজনের জন্য Case A ($129k–$149k) বসে, তাই স্ত্রী $0 পাবেন',
            'কারো কর্মক্ষেত্রে 401(k) না থাকলেও (Case C) $175,000-এ ডিডাকশন বন্ধ হয়ে যায়',
            'প্রিপেয়ারারকে হাতে Phase-out বিয়োগ করে কেবল নিট অংক ProSeries-এ লিখতে হয়',
          ],
          tipEn: 'Case A (covered): $81k–$91k Single / $129k–$149k MFJ | Case B (spouse covered only): $242k–$252k MFJ | Case C (neither): NO phase-out! Always enter FULL actual amount in ProSeries.',
          tipBn: 'Case A (নিজে কভার্ড): Single $81k–$91k / MFJ $129k–$149k; Case B (শুধু স্পাউস কভার্ড): MFJ $242k–$252k; Case C (কেউ নয়): Phase-out নেই! ProSeries-এ সবসময় প্রকৃত পুরো অংক বসান।',
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        q.tag,
        q.qEn,
        q.qBn,
        [
          { textEn: q.rightEn, textBn: q.rightBn, isCorrect: true },
          { textEn: q.wrongsEn[0], textBn: q.wrongsBn[0], isCorrect: false },
          { textEn: q.wrongsEn[1], textBn: q.wrongsBn[1], isCorrect: false },
          { textEn: q.wrongsEn[2], textBn: q.wrongsBn[2], isCorrect: false },
        ],
        `Answer: ${q.rightEn}.`,
        `উত্তর: ${q.rightBn}।`,
        q.tipEn,
        q.tipBn
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const q = pick([
        {
          tag: 'Sch 1 Part II · Line 21 Student Loan MAGI Phase-Out (2026)',
          qEn: `What are the exact 2026 MAGI phase-out ranges for the Student Loan Interest Deduction (Schedule 1 Line 21, max $2,500 via Form 1098-E), and how should a preparer enter Form 1098-E in ProSeries (F6 -> "1040")?`,
          qBn: `২০২৬ সালে স্টুডেন্ট লোন সুদ ডিডাকশনের (Line 21, সর্বোচ্চ $2,500) সঠিক MAGI Phase-out সীমা কত এবং ProSeries-এ Form 1098-E কীভাবে ইনপুট দিতে হয়?`,
          rightEn: 'Single/HOH/QSS: $85,000–$100,000 ($0 at $100k+) | MFJ: $175,000–$205,000 ($0 at $205k+); Forbidden for MFS or dependents. Always enter ACTUAL interest paid and let ProSeries phase out automatically!',
          rightBn: 'Single/HOH/QSS: $85,000–$100,000 ($100k+ এ $0) | MFJ: $175,000–$205,000 ($205k+ এ $0); MFS বা ডিপেন্ডেন্ট হলে $0। ProSeries-এ সবসময় প্রকৃত সুদ পুরোটা বসাবেন, সফটওয়্যার অটো Phase-out করবে!',
          wrongsEn: [
            'Single $153,000–$168,000 and MFJ $242,000–$252,000; preparer must manually reduce Form 1098-E interest before typing into Line 21',
            'No MAGI phase-out at any income, and MFS taxpayers can claim up to $1,250 on Schedule 1 Line 21',
            'Single $81,000–$91,000 and MFJ $129,000–$149,000; students claimed as parents’ dependents can still deduct Line 21 on their own return',
          ],
          wrongsBn: [
            'Single $153k–$168k ও MFJ $242k–$252k এবং প্রিপেয়ারারকে হাতে Phase-out হিসাব করে বসাতে হয়',
            'এখানে কোনো MAGI Phase-out নেই এবং MFS ফাইলাররা $1,250 পর্যন্ত বাদ দিতে পারেন',
            'Single $81k–$91k ও MFJ $129k–$149k এবং মা-বাবার ডিপেন্ডেন্ট হলেও নিজের রিটার্নে Line 21 নেওয়া যায়',
          ],
          tipEn: 'Line 21 Student Loan 2026 Phase-Outs: Single $85k–$100k | MFJ $175k–$205k ($0 MFS / dependent). ProSeries F6 -> "1040" -> Line 21 -> Enter full Form 1098-E interest!',
          tipBn: 'Line 21 ২০২৬ Phase-out: Single $85k–$100k | MFJ $175k–$205k (MFS/ডিপেন্ডেন্ট $0)। ProSeries-এ পুরো 1098-E সুদ দিন, সফটওয়্যার নিজেই লিমিট করবে!',
        },
        {
          tag: 'Sch 1 Part II · Line 21 Student Loan (1098-E) & Line 22/23',
          qEn: `Which statement accurately contrasts Schedule 1 Lines 21, 22, and 23 on the 2026 form?`,
          qBn: `২০২৬ Schedule 1-এর Line 21, Line 22 এবং Line 23 সম্পর্কে নিচের কোন বক্তব্যটি সম্পূর্ণ সঠিক?`,
          rightEn: 'Line 21 = Student Loan Interest (Form 1098-E, up to $2,500, $0 for MFS); Line 22 = Reserved for future IRS use (no entry); Line 23 = Archer MSA Deduction (Form 8853)',
          rightBn: 'Line 21 = Student Loan Interest (1098-E, সর্বোচ্চ $2,500, MFS হলে $0); Line 22 = ভবিষ্যতের জন্য সংরক্ষিত (খালি থাকবে); Line 23 = Archer MSA (Form 8853)',
          wrongsEn: [
            'Line 21 allows MFS filers up to $2,500; Line 22 = Tuition & Fees Deduction; Line 23 = Educator Expenses',
            'Line 22 reports Jury Duty Pay Repaid; Line 23 reports Form 1098-E Student Loan Interest',
            'Line 21 includes loan principal repayments up to $5,000; Line 23 is reserved for future IRS use',
          ],
          wrongsBn: [
            'Line 21-এ MFS-ও $2,500 পায়; Line 22 = টিউশন ফি; Line 23 = Educator খরচ',
            'Line 22-তে জুরি ডিউটি ফেরত ও Line 23-তে Form 1098-E স্টুডেন্ট লোন সুদ বসে',
            'Line 21-এ ঋণের আসল টাকাও $5,000 পর্যন্ত বাদ যায়; Line 23 সংরক্ষিত থাকে',
          ],
          tipEn: 'Line 22 stays BLANK (Reserved), Line 23 handles grandfathered Archer MSA (Form 8853), and Line 21 uses Form 1098-E ($0 for MFS).',
          tipBn: 'Line 22 সবসময় খালি (Reserved), Line 23 হলো Archer MSA (8853), আর Line 21 হলো Form 1098-E (MFS-এ $0)।',
        },
        {
          tag: 'Sch 1 Part II · Lines 24a–24k Other Adjustments',
          qEn: `On 2026 Schedule 1 Part II, how are Jury Duty Pay Turned Over to Employer, Unlawful Discrimination / IRS Whistleblower Attorney Fees, Form 2555 Housing Deduction, and Form 1041 K-1 §67(e) Excess Deductions reported?`,
          qBn: `২০২৬ Schedule 1 Part II-তে নিয়োগকর্তাকে ফেরত দেওয়া জুরি ডিউটি, বৈষম্য/IRS হুইসেলব্লোয়ার উকিল ফি, Form 2555 হাউজিং ডিডাকশন ও 1041 K-1 §67(e) অতিরিক্ত ডিডাকশন কোন লাইনগুলোতে বসে?`,
          rightEn: 'Inside Lines 24a–24k (24a Jury duty repaid after reporting on 8h; 24h/24i Attorney fees; 24j Form 2555 housing; 24k 1041 K-1 §67(e)), all summed into Line 25 → Line 26',
          rightBn: 'Lines 24a–24k-তে (24a জুরি ডিউটি ফেরত [আগে 8h-এ আয়], 24h/24i উকিল ফি, 24j Form 2555 হাউজিং, 24k 1041 K-1 §67(e)), যা যোগ হয়ে Line 25 → Line 26-এ যায়',
          wrongsEn: [
            'All four go on Schedule A Miscellaneous Deductions (2% floor) instead of Schedule 1',
            'Jury duty repaid reduces W-2 Box 1 directly; Form 2555 housing deduction goes on Line 8d',
            'Schedule K-1 (Form 1041) §67(e) excess deductions go on Line 8z, while attorney fees go on Line 12 Form 2106',
          ],
          wrongsBn: [
            'এই চারটিই Schedule 1-এর বদলে Schedule A Miscellaneous Deductions-এ যায়',
            'জুরি ডিউটি ফেরত সরাসরি W-2 Box 1 কমায় এবং Form 2555 হাউজিং Line 8d-তে বসে',
            '1041 K-1 §67(e) ডিডাকশন Line 8z-এ এবং উকিল ফি Line 12 (Form 2106)-এ যায়',
          ],
          tipEn: 'Memorize key 24-lines: 24a Jury duty repaid, 24b Personal prop rental exp (8l), 24c Olympic medals (8m), 24h/24i Attorney fees, 24j 2555 Housing, 24k 1041 K-1 §67(e) -> summed on Line 25.',
          tipBn: 'মূল ২৪-সিরিজ: 24a জুরি ফেরত, 24b (8l খরচ), 24c অলিম্পিক (8m), 24h/24i উকিল ফি, 24j 2555 হাউজিং, 24k 1041 K-1 — সব যোগ হয়ে Line 25-এ বসে।',
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        q.tag,
        q.qEn,
        q.qBn,
        [
          { textEn: q.rightEn, textBn: q.rightBn, isCorrect: true },
          { textEn: q.wrongsEn[0], textBn: q.wrongsBn[0], isCorrect: false },
          { textEn: q.wrongsEn[1], textBn: q.wrongsBn[1], isCorrect: false },
          { textEn: q.wrongsEn[2], textBn: q.wrongsBn[2], isCorrect: false },
        ],
        `Answer: ${q.rightEn}.`,
        `উত্তর: ${q.rightBn}।`,
        q.tipEn,
        q.tipBn
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const q = pick([
        {
          doc: 'Form 1098-E',
          line: 'Schedule 1 Line 21 (Student Loan Interest Deduction)',
          w1: 'Schedule 1 Line 11 (Educator Expenses)',
          w2: 'Schedule 1 Line 20 (Traditional IRA Deduction)',
          w3: 'Schedule 1 Line 18 (Early Withdrawal Penalty)',
        },
        {
          doc: 'Form 5498-SA (+ Form 8889)',
          line: 'Schedule 1 Line 13 (HSA Deduction)',
          w1: 'Schedule 1 Line 17 (Self-Employed Health Insurance)',
          w2: 'Schedule 1 Line 15 (50% Self-Employment Tax)',
          w3: 'Schedule 1 Line 21 (Student Loan Interest)',
        },
        {
          doc: 'Form 1099-INT Box 2 (Early Withdrawal Penalty)',
          line: 'Schedule 1 Line 18 (Penalty on Early Withdrawal of Savings)',
          w1: 'Schedule 1 Line 13 (HSA Deduction)',
          w2: 'Form 1040 Line 2b directly subtracted from Box 1',
          w3: 'Schedule 1 Line 24z (Other Adjustments)',
        },
        {
          doc: 'Form 3903 + Active-Duty Military PCS Orders',
          line: 'Schedule 1 Line 14 (Moving Expenses for Armed Forces)',
          w1: 'Schedule 1 Line 12 (Reservists & Artists Form 2106)',
          w2: 'Schedule 1 Line 15 (50% Self-Employment Tax)',
          w3: 'Schedule 1 Line 19a (Alimony Paid)',
        },
        {
          doc: 'Form 2106 (Armed Forces Reservist / Performing Artist / Fee-Basis Official)',
          line: 'Schedule 1 Line 12 (Certain Business Expenses)',
          w1: 'Schedule 1 Line 14 (Military Moving Expenses)',
          w2: 'Schedule 1 Line 16 (SEP / SIMPLE Plans)',
          w3: 'Schedule 1 Line 23 (Archer MSA)',
        },
      ]);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · Document & Line Matching',
        `A client hands you "${q.doc}" during tax preparation. Which Schedule 1 Part II Adjustments line maps directly to this document?`,
        `ট্যাক্স প্রিপারেশনের সময় একজন ক্লায়েন্ট আপনাকে "${q.doc}" দিয়েছেন। এটি Schedule 1 Part II-এর কোন লাইনে ম্যাপ হয়?`,
        [
          { textEn: q.line, textBn: q.line, isCorrect: true },
          { textEn: q.w1, textBn: q.w1, isCorrect: false },
          { textEn: q.w2, textBn: q.w2, isCorrect: false },
          { textEn: q.w3, textBn: q.w3, isCorrect: false },
        ],
        `Answer: ${q.doc} maps to ${q.line}.`,
        `উত্তর: ${q.doc} সরাসরি ${q.line}-এ ম্যাপ হয়।`,
        'Master the Schedule 1 Part II Document Table (Lines 11–21) so every tax slip lands on the exact right line in seconds.',
        'ডকুমেন্ট দেখেই যেন সাথে সাথে Schedule 1 Part II-এর সঠিক লাইন চেনা যায়, সেজন্য ডকুমেন্ট ম্যাপ আয়ত্তে রাখুন।'
      );
    },
  },
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Part II · Schedule 1 Line 10 vs Line 26 Crosswalk',
        `Preparers often mix up the line numbers when transferring totals from Schedule 1 (Form 1040) onto Page 1 of Form 1040. Which transfer map is 100% ACCURATE?`,
        `Schedule 1 থেকে Form 1040 Page 1-এ মোট সংখ্যা বসানোর সময় অনেক সময় লাইন নম্বর গুলিয়ে যায়। নিচের কোন ট্রান্সফারটি ১০০% সঠিক?`,
        [
          {
            textEn: 'Schedule 1 Part I Line 10 (Additional Income) → Form 1040 Line 8 | Schedule 1 Part II Line 26 (Total Adjustments) → Form 1040 Line 10',
            textBn: 'Schedule 1 Part I Line 10 → Form 1040 Line 8 | Schedule 1 Part II Line 26 → Form 1040 Line 10',
            isCorrect: true,
          },
          {
            textEn: 'Schedule 1 Part I Line 10 → Form 1040 Line 10 | Schedule 1 Part II Line 26 → Form 1040 Line 8',
            textBn: 'Schedule 1 Part I Line 10 → Form 1040 Line 10 | Schedule 1 Part II Line 26 → Form 1040 Line 8',
            isCorrect: false,
          },
          {
            textEn: 'Schedule 1 Line 25 → Form 1040 Line 11 (AGI) | Schedule 1 Line 26 → Form 1040 Line 12 (Standard Deduction)',
            textBn: 'Schedule 1 Line 25 → Form 1040 Line 11 (AGI) | Schedule 1 Line 26 → Form 1040 Line 12',
            isCorrect: false,
          },
          {
            textEn: 'Schedule 1 Line 15 + Line 26 → Form 1040 Line 9 (Total Income)',
            textBn: 'Schedule 1 Line 15 + Line 26 সরাসরি Form 1040 Line 9-এ যায়',
            isCorrect: false,
          },
        ],
        'Answer: Schedule 1 Part I Line 10 flows to Form 1040 Line 8 (adding into Line 9 Total Income), while Schedule 1 Part II Line 26 flows to Form 1040 Line 10 (subtracted from Line 9 to equal Form 1040 Line 11 AGI).',
        'উত্তর: Schedule 1 Part I Line 10 যায় Form 1040 Line 8-এ (মোট আয় বাড়ায়), আর Schedule 1 Part II Line 26 যায় Form 1040 Line 10-এ (বাদ দিয়ে Line 11 AGI বের করে)।',
        'Mnemonic: Sch 1 Line 10 -> 1040 Line 8 (ADD Income); Sch 1 Line 26 -> 1040 Line 10 (SUBTRACT Adjustments).',
        'মনে রাখার কৌশল: Sch 1 Line 10 -> 1040 Line 8 (আয় যোগ); Sch 1 Line 26 -> 1040 Line 10 (অ্যাডজাস্টমেন্ট বিয়োগ)।'
      );
    },
  },
  // FOREIGN INCOME SINGLE 1: FEIE Limit ($132,900) & Texas Remote Sourcing Trap
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const name = pick(NAMES);
      const salary = pick([145000, 160000, 180000, 200000]);
      const rem = salary - 132900;
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        'FEIE (Form 2555) · 2026 Cap & Tax-Stacking',
        `${name} lives and physically works in Bangladesh throughout all of 2026 (meeting Physical Presence with 345 days abroad) earning a ${fmt(salary)} salary. What is the maximum 2026 Form 2555 FEIE exclusion on Schedule 1 Line 8d, and how is the remaining ${fmt(rem)} taxed?`,
        `${name} পুরো ২০২৬ সাল বাংলাদেশে অবস্থান ও কাজ করে (৩৪৫ দিন বিদেশে) ${fmt(salary)} বেতন পেয়েছেন। Schedule 1 Line 8d-তে ২০২৬ সালের সর্বোচ্চ Form 2555 FEIE ছাড় কত এবং অবশিষ্ট ${fmt(rem)}-এ কীভাবে ট্যাক্স বসবে?`,
        [
          {
            textEn: `-${fmt(132900)} on Schedule 1 Line 8d; the remaining ${fmt(rem)} is taxed at higher stacked brackets via the Foreign Earned Income Tax Worksheet`,
            textBn: `Schedule 1 Line 8d-তে -${fmt(132900)} বাদ যাবে; বাকি ${fmt(rem)} Tax-Stacking নিয়মে ওপরের উচ্চ হারে করযোগ্য হবে`,
            isCorrect: true,
          },
          {
            textEn: `-${fmt(132900)} on Schedule 1 Line 8d; the remaining ${fmt(rem)} starts fresh in the lowest 10%/12% tax brackets`,
            textBn: `Schedule 1 Line 8d-তে -${fmt(132900)} বাদ যাবে এবং বাকি ${fmt(rem)} সর্বনিম্ন ১০%/১২% স্তর থেকে শুরু হবে`,
            isCorrect: false,
          },
          {
            textEn: `-${fmt(salary)} full exclusion (unlimited for U.S. citizens abroad); $0 taxable income`,
            textBn: `পুরো ${fmt(salary)} বাদ যাবে (বিদেশি আয়ে কোনো সীমা নেই); $0 করযোগ্য আয়`,
            isCorrect: false,
          },
          {
            textEn: `$0 FEIE — Form 2555 only applies when working for a U.S.-incorporated company`,
            textBn: `$0 FEIE — কেবল আমেরিকান কোম্পানিতে চাকরি করলেই Form 2555 পাওয়া যায়`,
            isCorrect: false,
          },
        ],
        `Answer: Max 2026 FEIE = $132,900 per qualifying individual (reported as -$132,900 on Schedule 1 Line 8d), and the remaining ${fmt(rem)} uses the Foreign Earned Income Tax Worksheet (Tax-Stacking Rule).`,
        `উত্তর: ২০২৬ সর্বোচ্চ FEIE = $132,900 (-$132,900 হিসেবে Schedule 1 Line 8d-তে বসে), এবং অবশিষ্ট ${fmt(rem)} Tax-Stacking ওয়ার্কশিটে ওপরের ট্যাক্স স্তরে হিসাব হয়।`,
        'Report foreign salary on Form 1040 FIRST, apply -$132,900 on Sch 1 Line 8d, and run the Tax-Stacking Worksheet.',
        'আগে 1040-এ আয় বসিয়ে Schedule 1 Line 8d-তে -$132,900 দেখান এবং Tax-Stacking ওয়ার্কশিট চেক করুন।'
      );
    },
  },
  // FOREIGN INCOME SINGLE 2: Remote Work Sourcing Trap (Texas -> Bangladesh Bank)
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const name = pick(NAMES);
      const salary = pick([80000, 95000, 110000]);
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        'FEIE Sourcing · Physical Work Location',
        `${name} lives in Texas all of 2026 and works remotely from a home office in Dallas for a company headquartered in Dhaka, Bangladesh, which deposits ${fmt(salary)} directly into ${name}'s Bangladesh bank account. How much FEIE can ${name} claim on Form 2555?`,
        `${name} পুরো ২০২৬ সাল টেক্সাসে বসবাস করে ডালাস থেকে রিমোটলি ঢাকার একটি কোম্পানিতে কাজ করেছেন এবং কোম্পানি ${fmt(salary)} সরাসরি ${name}-এর বাংলাদেশি ব্যাংক অ্যাকাউন্টে দিয়েছে। Form 2555-এ কত FEIE পাবেন?`,
        [
          {
            textEn: `$0 FEIE — income is U.S.-source because ${name} physically performed the work in Texas (and check FBAR if BD account > $10,000!)`,
            textBn: `$0 FEIE — কাজটি টেক্সাসে বসে করায় এটি U.S.-source আয় (তবে বাংলাদেশ অ্যাকাউন্ট > $10,000 হলে FBAR চেক করতে হবে!)`,
            isCorrect: true,
          },
          {
            textEn: `-${fmt(salary)} full FEIE because the employer is foreign and funds landed in a Bangladesh bank account`,
            textBn: `পুরো ${fmt(salary)} FEIE পাবেন কারণ নিয়োগকর্তা বিদেশি এবং টাকা বাংলাদেশি ব্যাংকে এসেছে`,
            isCorrect: false,
          },
          {
            textEn: `-${fmt(salary)} FEIE only if a U.S. Form W-2 was NOT issued`,
            textBn: `U.S. W-2 না দিলে তবেই ${fmt(salary)} FEIE পাওয়া যাবে`,
            isCorrect: false,
          },
          {
            textEn: '50% of salary qualifies as foreign earned income',
            textBn: 'বেতনের ৫০% বিদেশি আয় হিসেবে ছাড় পাবে',
            isCorrect: false,
          },
        ],
        `Answer: $0 FEIE. Salary sourcing follows where the employee PHYSICALLY performs the services (Texas = U.S.-source), regardless of employer country or bank account location. Still check FBAR (FinCEN 114) if Bangladesh account balances exceeded $10,000!`,
        `উত্তর: $0 FEIE। কাজের ভৌত অবস্থান (টেক্সাস) অনুযায়ী আয় কোন দেশের তা নির্ধারিত হয়—ব্যাংক বা কোম্পানির দেশ অনুযায়ী নয়। তবে বিদেশি ব্যাংক অ্যাকাউন্ট >$10,000 হলে FBAR লাগবে।`,
        'Always verify physical work location and passport dates before opening Form 2555.',
        'Form 2555 করার আগে সবসময় ক্লায়েন্ট শারীরিকভাবে কোথায় কাজ করেছেন তা যাচাই করুন।'
      );
    },
  },
  // FOREIGN INCOME SINGLE 3: Foreign Housing Exclusion vs Deduction ($39,870 / $21,264)
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const rentPlusUtil = pick([30000, 35000, 38000, 42000]);
      const capped = Math.min(rentPlusUtil, 39870);
      const benefit = Math.max(0, capped - 21264);
      const isSe = Math.random() > 0.5;
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        '2026 Foreign Housing ($39,870 / $21,264)',
        `A qualifying 2026 expat (${isSe ? 'self-employed abroad on Schedule C' : 'employed abroad on wages'}) has ${fmt(rentPlusUtil)} of allowable foreign rent and utilities (excluding telephone & mortgage principal). Using the 2026 standard limit ($39,870) and base housing amount ($21,264), what is the potential housing benefit and where does it report?`,
        `বিদেশে বসবাসরত একজন যোগ্য করদাতার (${isSe ? 'স্ব-কর্মসংস্থিত / Schedule C' : 'চাকরিজীবী'}) ২০২৬-এ বাসাভাড়া ও ইউটিলিটি (টেলিফোন বাদে) খরচ হয়েছে ${fmt(rentPlusUtil)}। স্ট্যান্ডার্ড সীমা ($39,870) ও বেস ($21,264) ব্যবহার করলে কত হাউজিং বেনিফিট হবে এবং কোথায় বসবে?`,
        [
          {
            textEn: `${fmt(benefit)} (${isSe ? 'Foreign Housing Deduction → Schedule 1 Part II Line 24j' : 'Foreign Housing Exclusion → Schedule 1 Part I Line 8d'})`,
            textBn: `${fmt(benefit)} (${isSe ? 'Housing Deduction → Schedule 1 Line 24j' : 'Housing Exclusion → Schedule 1 Line 8d'})`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(benefit)} (${isSe ? 'Schedule 1 Part I Line 8d' : 'Schedule 1 Part II Line 24j'})`,
            textBn: `${fmt(benefit)} (${isSe ? 'Schedule 1 Line 8d' : 'Schedule 1 Line 24j'})`,
            isCorrect: false,
          },
          {
            textEn: `${fmt(rentPlusUtil)} full expenses deducted dollar-for-dollar with no $21,264 base subtraction`,
            textBn: `$21,264 বেস বাদ না দিয়েই পুরো ${fmt(rentPlusUtil)} বাদ যাবে`,
            isCorrect: false,
          },
          {
            textEn: '$0 — mortgage principal and foreign rent never qualify on Form 2555',
            textBn: '$0 — বিদেশে কোনো বাসাভাড়ার ওপরই ছাড় মেলে না',
            isCorrect: false,
          },
        ],
        `Answer: Cap actual housing at $39,870 (${fmt(capped)}), then subtract the 2026 base housing amount ($21,264) = ${fmt(benefit)}. Employees report the Housing Exclusion on Line 8d; self-employed taxpayers report the Housing Deduction on Schedule 1 Line 24j.`,
        `উত্তর: সর্বোচ্চ $39,870 সীমা ধরে (${fmt(capped)}) তার থেকে $21,264 বেস বাদ দিলে ${fmt(benefit)} পাওয়া যায়। চাকরিজীবীরা পান Line 8d-তে এবং স্ব-কর্মসংস্থিতরা পান Line 24j-তে।`,
        'Qualifying housing includes rent, utilities (NO telephone), residential parking, and furniture rental — NOT home purchase, mortgage principal, or domestic labor.',
        'ভাড়া, ইউটিলিটি (টেলিফোন নয়), পার্কিং ও আসবাব ভাড়া এতে আসে—বাড়ি কেনা বা মর্টগেজের আসল নয়।'
      );
    },
  },
  // FOREIGN INCOME SINGLE 4: FTC Limitation Formula & Carryover
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const ww = 100000;
      const fs = pick([20000, 30000, 40000]);
      const usTax = pick([15000, 18000, 20000]);
      const limit = Math.round(usTax * (fs / ww));
      const paid = limit + pick([1500, 2500, 3000]);
      const excess = paid - limit;
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        'Form 1116 · FTC Limit & Carryover',
        `A taxpayer has ${fmt(fs)} of foreign-source taxable income, ${fmt(ww)} of worldwide taxable income, ${fmt(usTax)} of U.S. income tax before FTC, and paid ${fmt(paid)} in qualifying foreign income taxes (single basket). What is the Allowed FTC on Schedule 3 Line 1 and the unused carryover?`,
        `একজন করদাতার বিদেশি করযোগ্য আয় ${fmt(fs)}, মোট বিশ্বব্যাপী করযোগ্য আয় ${fmt(ww)}, FTC-র আগে U.S. ইনকাম ট্যাক্স ${fmt(usTax)} এবং বিদেশে পরিশোধিত যোগ্য ইনকাম ট্যাক্স ${fmt(paid)}। Schedule 3 Line 1-এ কত FTC অনুমোদিত হবে ও কত ক্যারীওভার থাকবে?`,
        [
          {
            textEn: `Allowed FTC = ${fmt(limit)}; Unused ${fmt(excess)} carries BACK 1 year then FORWARD 10 years`,
            textBn: `অনুমোদিত FTC = ${fmt(limit)}; অব্যবহৃত ${fmt(excess)} ১ বছর ব্যাক এবং ১০ বছর ফরওয়ার্ড হবে`,
            isCorrect: true,
          },
          {
            textEn: `Allowed FTC = ${fmt(paid)} in full (dollar-for-dollar refund on Schedule 3); $0 carryover`,
            textBn: `পুরো ${fmt(paid)} অনুমোদিত হবে; কোনো ক্যারীওভার নেই`,
            isCorrect: false,
          },
          {
            textEn: `Allowed FTC = ${fmt(limit)}; Unused ${fmt(excess)} carries BACK 3 years then FORWARD 5 years`,
            textBn: `অনুমোদিত FTC = ${fmt(limit)}; অব্যবহৃত ${fmt(excess)} ৩ বছর ব্যাক ও ৫ বছর ফরওয়ার্ড`,
            isCorrect: false,
          },
          {
            textEn: `Allowed FTC = $0 unless the taxpayer lived outside the United States for at least 330 days`,
            textBn: `৩৩০ দিন বিদেশে না থাকলে FTC = $0`,
            isCorrect: false,
          },
        ],
        `Answer: FTC Limit = ${fmt(usTax)} × (${fmt(fs)} ÷ ${fmt(ww)}) = ${fmt(limit)}. Allowed FTC = lesser of ${fmt(paid)} paid or ${fmt(limit)} limit = ${fmt(limit)}. The excess ${fmt(excess)} carries back 1 year (to 2025) and forward up to 10 years within the same income category.`,
        `উত্তর: FTC সীমা = ${fmt(usTax)} × (${fmt(fs)} ÷ ${fmt(ww)}) = ${fmt(limit)}। এর চেয়ে বেশি দেওয়া ${fmt(excess)} ১ বছর পেছনে (২০২৫) ও ১০ বছর সামনে নেওয়া যাবে।`,
        'Always track Form 1116 carryovers SEPARATELY by category (Passive vs General vs Foreign Branch).',
        'Form 1116-এর অব্যবহৃত ক্রেডিট প্রতিটি ক্যাটাগরি অনুযায়ী আলাদাভাবে হিসাব রাখবেন।'
      );
    },
  },
  // FOREIGN INCOME SINGLE 5: Expat Deadlines (June 15 / Form 2350) & Direct Election / Texas BD Case
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const name = pick(NAMES);
      return buildQuestion(
        uid,
        'Form 1040 & IRS',
        '2026 Expat Deadlines & Direct FTC ($300/$600)',
        `Which statement accurately reflects 2026 international filing deadlines and Form 1116 rules for taxpayer ${name}?`,
        `${name}-এর ২০২৬ সালের আন্তর্জাতিক ডেডলাইন ও Form 1116 নিয়ম নিয়ে নিচের কোন বক্তব্যটি সঠিক?`,
        [
          {
            textEn: 'Living abroad grants an automatic extension to FILE until June 15, 2027 (but interest runs from April 15); Form 2350 grants extra time to meet FEIE tests; Form 1116 is waived only if passive tax <= $300 ($600 MFJ)',
            textBn: 'বিদেশে থাকলে অটোমেটিক ১৫ জুন পর্যন্ত ফাইলিং সময় মেলে (তবে সুদ ১৫ এপ্রিল থেকেই); ৩৩০ দিন পূর্ণ করতে Form 2350 লাগে; এবং কেবল <=$300/$600 Passive ট্যাক্সেই Form 1116 ছাড়া সরাসরি ক্রেডিট মেলে',
            isCorrect: true,
          },
          {
            textEn: 'Living abroad extends both filing AND tax payment interest-free until October 15, 2027 without filing any form',
            textBn: 'বিদেশে থাকলে কোনো ফর্ম ছাড়াই ১৫ অক্টোবর পর্যন্ত বিনা সুদে ট্যাক্স জমা দেওয়া যায়',
            isCorrect: false,
          },
          {
            textEn: 'Claiming FEIE on Form 2555 automatically satisfies FBAR (FinCEN 114) and Form 8938 reporting if total tax is $0',
            textBn: 'Form 2555-এ ট্যাক্স $0 হলে আলাদাভাবে FBAR বা Form 8938 দিতে হয় না',
            isCorrect: false,
          },
          {
            textEn: 'A taxpayer living in Texas with $1,500 Bangladesh bank tax withheld cannot claim FTC and can instead exclude the interest using Form 2555',
            textBn: 'টেক্সাসের বাসিন্দা বাংলাদেশ ব্যাংকের $1,500 ট্যাক্সে FTC পাবেন না বরং Form 2555 দিয়ে সুদ বাদ দেবেন',
            isCorrect: false,
          },
        ],
        'Answer: U.S. citizens abroad get an automatic 2-month filing extension to June 15, 2027 (payment interest still starts April 15), Form 4868 extends to Oct 15, and Form 2350 requests extra time to qualify for FEIE. Form 1116 is skipped only when all foreign income is passive on payee statements and tax <= $300 ($600 MFJ).',
        'উত্তর: বিদেশে থাকা নাগরিকদের ফাইলিং ১৫ জুন পর্যন্ত অটোমেটিক (কিন্তু সুদ ১৫ এপ্রিল থেকেই); ৩৩০ দিনের সময় পেতে Form 2350 লাগে; আর কেবল <=$300/$600 প্যাসিভ ট্যাক্সে Form 1116 লাগে না।',
        'Never skip FBAR ($10,000+ aggregate anytime) — Form 1040/FEIE does NOT cover FBAR or Form 8938.',
        'মোট বিদেশি অ্যাকাউন্ট >$10,000 হলেই FBAR আলাদাভাবে ফাইল করুন—FEIE দিলে তা মাফ হয় না।'
      );
    },
  },
];

export const EXTRA_TOPIC_MULTIS: TaggedGenerator[] = [
  // Form 1040 Line 8 Multi-Select
  {
    topic: 'line8-sch1',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Schedule 1 Part I (Lines 1–9 → Line 10) flows onto Form 1040 Line 8 (Additional Income)',
          textBn: 'Schedule 1 Part I-এর যোগফল Line 10 হয়ে Form 1040 Line 8-এ যায়',
        },
        {
          textEn: 'Line 8b = Gambling winnings (W-2G), Line 8c = Canceled debt (1099-C), Line 8j = Hobby income, Line 8k = Nonqualified stock options',
          textBn: 'Line 8b = জুয়া (W-2G), 8c = ঋণ মওকুফ (1099-C), 8j = Hobby আয়, 8k = Stock Options',
        },
        {
          textEn: 'Line 8z includes Sweepstakes/Prizes, Jury Duty pay, and Crypto/Digital Asset rewards not on Schedule C, summed into Line 9',
          textBn: 'Line 8z-তে পুরস্কার, জুড়ি ডিউটি ও ক্রিপ্টো রিওয়ার্ড বসে যা Line 9-এ যোগ হয়',
        },
      ];
      const distractorPool = [
        {
          textEn: 'All W-2 Box 1 regular salaries and 1099-INT bank interest must be entered on Form 1040 Line 8',
          textBn: 'সাধারণ W-2 বেতন ও 1099-INT ব্যাংকের সুদ Form 1040 Line 8-এ বসে',
        },
        {
          textEn: 'Schedule 1 Line 10 flows onto Form 1040 Line 10 (Adjustments to Income)',
          textBn: 'Schedule 1 Line 10 সরাসরি Form 1040 Line 10-এ যায়',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Form 1040 Line 8 Mastery',
        'Reviewing tricky Form 1040 Line 8 (Schedule 1 Part I) routing, which statements are TRUE? Select all that apply.',
        'জটিল Form 1040 Line 8 (Schedule 1 Part I) সম্পর্কে নিচের কোন তথ্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Schedule 1 Part I sums Lines 1–7 + Line 9 (Lines 8a–8z) into Line 10, which feeds Form 1040 Line 8. Regular W-2 goes on Line 1a and 1099-INT on Line 2a/2b; Adjustments (Line 26) go to Form 1040 Line 10.',
        'উত্তর: Schedule 1 Line 10 যায় Form 1040 Line 8-এ (Line 10-এ নয়)। 8b=জুয়া, 8c=1099-C, 8j=Hobby, 8k=Stock Options, 8z=পুরস্কার/জুড়ি ডিউটি।'
        ,
        'Always verify whether an item is Schedule 1 Line 10 (→ 1040 Line 8) vs Line 26 (→ 1040 Line 10).',
        'Schedule 1 Line 10 (→ 1040 Line 8) ও Line 26 (→ 1040 Line 10) আলাদা রাখুন।'
      );
    },
  },
  // Adjustments, Deductions, Credits & Amendments Multi-Select
  {
    topic: 'adj-ded-cred-amend',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Form 1040-X allows switching MFS → MFJ within 3 years, whereas switching MFJ → MFS is locked after the due date',
          textBn: 'Form 1040-X দিয়ে ৩ বছরে MFS → MFJ করা যায়, কিন্তু ডিউ ডেটের পর MFJ → MFS সাধারণত বন্ধ থাকে',
        },
        {
          textEn: 'Student Loan Interest (max $2,500) and Education Credits (Form 8863) are disallowed ($0) when filing MFS',
          textBn: 'MFS ফাইল করলে Student Loan Interest ($2,500) ও Education Credits (Form 8863) পাওয়া যায় না',
        },
        {
          textEn: 'Form 8867 Due Diligence penalty applies separately to each failed credit/status (HOH + EITC + CTC + AOTC = multiple $635+ penalties)',
          textBn: 'Form 8867 Due Diligence-এ প্রতিটি ভুল ক্রেডিট বা HOH-এর জন্য আলাদা আলাদা $635+ জরিমানা হয়',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Form 4868 extends both the deadline to file the return AND the deadline to pay taxes due without interest',
          textBn: 'Form 4868 রিটার্ন ফাইল ও ট্যাক্স পরিশোধ—উভয় সময়সীমাই ৬ মাস বাড়িয়ে দেয়',
        },
        {
          textEn: 'Medical expenses on Schedule A are 100% deductible starting from the first dollar with no AGI floor',
          textBn: 'Schedule A-তে কোনো AGI সীমা ছাড়াই পুরো মেডিকেল খরচ ১ ডলার থেকেই কাটা যায়',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Form 1040 & IRS',
        'Multi-Select · Adjustments, Deductions, Credits & 1040-X',
        'Which high-trap rules regarding Adjustments, Deductions, Credits, and Amendments (1040-X) are TRUE? Select all that apply.',
        'Adjustments, Deductions, Credits এবং Amendments (1040-X)-এর কোন নিয়মগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: MFS → MFJ allowed within 3 years (MFJ → MFS locked after due date); MFS disqualifies Student Loan Interest & Education Credits; Form 8867 stacks $635+ penalties per failed item. Form 4868 extends filing ONLY, and Schedule A medical deduction only counts amounts exceeding 7.5% of AGI.',
        'উত্তর: MFS থেকে MFJ যাওয়া যায়, MFS-এ Student Loan/Education Credit বন্ধ থাকে, Form 8867 প্রতি ভুল ক্রেডিটে জরিমানা করে; ৪৮৬৮ শুধু ফাইলিং সময় বাড়ায় এবং মেডিকেল খরচ AGI-এর ৭.৫%-এর অতিরিক্ত হলেই গণ্য হয়।',
        'Use the Quick Micro-Topics for Line 8, Adjustments, Deductions, Credits, and Amendments (1040-X) whenever reviewing a complex 1040 return.',
        'জটিল ১০৪০ রিটার্ন রিভিউয়ের আগে এই ৫টি মাইক্রো-টপিক টেস্ট দিয়ে ঝালাই করে নিন।'
      );
    },
  },
  // 1099-G Multi 1: Core Rules (Line 1 vs Line 7, Standard Deduction, Same-Year vs Prior-Year)
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Form 1099-G can report either Unemployment (Schedule 1 Line 7) or a State/Local Tax Refund (Schedule 1 Line 1)',
          textBn: 'Form 1099-G-তে বেকার ভাতা (Schedule 1 Line 7) অথবা স্টেট ট্যাক্স রিফান্ড (Schedule 1 Line 1) থাকতে পারে',
        },
        {
          textEn: 'A state tax refund on Form 1099-G is NOT automatically taxable—if the client took the prior-year Standard Deduction, it is generally $0',
          textBn: 'Form 1099-G থাকলেই স্টেট রিফান্ড অটো করযোগ্য নয়—আগের বছর Standard Deduction নিলে সাধারণত $0 হয়',
        },
        {
          textEn: 'Unemployment received AND repaid in 2026 is netted on Line 7, whereas prior-year repayments require separate analysis',
          textBn: '২০২৬-এ পাওয়া বেকার ভাতা ২০২৬-এই ফেরত দিলে Line 7-এ নেট হয়, কিন্তু আগের বছরের ফেরত অটো বাদ দেওয়া যায় না',
        },
        {
          textEn: 'Both Schedule 1 Line 1 and Line 7 roll into Schedule 1 Line 10 and flow to Form 1040 Line 8',
          textBn: 'Schedule 1 Line 1 ও Line 7 যোগ হয়ে Line 10 হয়ে Form 1040 Line 8-এ যায়',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Every Form 1099-G state tax refund is 100% taxable regardless of whether the client itemized or used Standard Deduction',
          textBn: 'Standard Deduction নিলেও সব Form 1099-G স্টেট রিফান্ড ১০০% করযোগ্য',
        },
        {
          textEn: 'Prior-year unemployment repaid in 2026 should always be subtracted directly from 2026 Box 1 on Line 7',
          textBn: 'আগের বছরের ভাতা ২০২৬-এ ফেরত দিলে সরাসরি চলতি বছরের Line 7 থেকে বিয়োগ করতে হয়',
        },
        {
          textEn: 'Form 1099-G Box 1 unemployment is reported on Form 1040 Line 1a as W-2 wages',
          textBn: 'Form 1099-G Box 1 বেকার ভাতা Form 1040 Line 1a-তে বসে',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Form 1099-G Core Rules',
        'Reviewing Form 1099-G (State Tax Refunds & Unemployment) for Tax Year 2026, which statements are TRUE? Select all that apply.',
        '২০২৬ সালের Form 1099-G (স্টেট রিফান্ড ও বেকার ভাতা) সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Form 1099-G maps unemployment (Box 1) to Line 7 and taxable state refunds to Line 1; refunds are only taxable if the prior-year deduction created a federal tax benefit; same-year repayments net on Line 7 while prior-year repayments require separate analysis; and Line 10 flows to 1040 Line 8.',
        'উত্তর: Box 1 বেকার ভাতা Line 7-এ, করযোগ্য স্টেট রিফান্ড Line 1-এ (Standard নিলে $0), একই বছরের ফেরত নেট হয় (আগের বছর নয়), এবং Line 10 থেকে 1040 Line 8-এ যায়।',
        'Always verify which box on Form 1099-G is populated before entering in ProSeries.',
        'ProSeries-এ তোলার আগে 1099-G-এর কোন বক্সে টাকা আছে তা অবশ্যই যাচাই করুন।'
      );
    },
  },

  // 1099-G Multi 2: Preparer Mistakes to AVOID
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Automatically including 100% of a Form 1099-G state tax refund on Line 1 without checking the prior-year return & Schedule A',
          textBn: 'আগের বছরের রিটার্ন ও Schedule A না দেখেই 1099-G স্টেট রিফান্ডের ১০০% অটো Line 1-এ বসানো',
        },
        {
          textEn: 'Automatically subtracting a prior-year (e.g., 2024) unemployment repayment directly from 2026 Form 1099-G Box 1 income',
          textBn: 'আগের বছরের (যেমন ২০২৪) ফেরত দেওয়া ভাতা সরাসরি ২০২৬-এর Box 1 থেকে অটো বিয়োগ করা',
        },
        {
          textEn: 'Mixing up Form 1099-G Unemployment (Line 7) with State Tax Refund (Line 1) in ProSeries',
          textBn: 'ProSeries-এ 1099-G বেকার ভাতা (Line 7) ও স্টেট রিফান্ড (Line 1) গুলিয়ে ফেলা',
        },
        {
          textEn: 'Ignoring the SALT limitation when computing how much of a prior-year itemized refund actually produced a tax benefit',
          textBn: 'আগের বছর Itemize করা রিফান্ডের ট্যাক্স সুবিধা হিসাবের সময় SALT সীমা হিসাব না করা',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Reviewing prior-year Schedule A and running the State Tax Refund Worksheet before reporting Line 1',
          textBn: 'Line 1 বসানোর আগে আগের বছরের Schedule A ও State Tax Refund Worksheet দেখা',
        },
        {
          textEn: 'Reporting net taxable unemployment on Line 7 when an overpayment was received and repaid in 2026',
          textBn: '২০২৬-এ পাওয়া অতিরিক্ত ভাতা ২০২৬-এই ফেরত দিলে Line 7-এ নিট অঙ্ক বসানো',
        },
        {
          textEn: 'Treating a state tax refund as $0 when the taxpayer claimed the Standard Deduction in 2025',
          textBn: '২০২৫-এ Standard Deduction নিয়ে থাকলে স্টেট রিফান্ড $0 ধরা',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · 1099-G Preparer Traps',
        'Which of the following are PREPARER MISTAKES to AVOID when handling Form 1099-G? Select all that apply.',
        'Form 1099-G হ্যান্ডেল করার সময় নিচের কোন ভুলগুলো প্রিপেয়ারারের এড়িয়ে চলা উচিত? প্রযোজ্য সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Preparers must avoid blindly taxing 100% of a 1099-G state refund without checking prior Schedule A & SALT limits, blindly subtracting prior-year unemployment repayments from current Line 7, or mixing Line 1 and Line 7.',
        'উত্তর: আগের Schedule A ও SALT সীমা না দেখে পুরো রিফান্ড করযোগ্য ধরা, আগের বছরের বেকার ভাতা ফেরত অটো বিয়োগ করা, এবং Line 1 ও Line 7 গুলিয়ে ফেলা—এগুলো বড় ভুল।',
        'Run a quick check: 1099-G State Refund = check prior return + worksheet; Unemployment = check repayment tax year.',
        'দুটি চেক মনে রাখুন: স্টেট রিফান্ড = আগের রিটার্ন + ওয়ার্কশিট; বেকার ভাতা = কোন বছরের টাকা ফেরত।'
      );
    },
  },

  // 1099-G Multi 3: Source Records, SALT Benefit & 1040 Integration
  {
    topic: '1099-g',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Prior-year tax return (year the refunded state/local tax was deducted) and prior-year Schedule A are required sources for Line 1',
          textBn: 'Line 1 যাচাইয়ের জন্য আগের বছরের ট্যাক্স রিটার্ন এবং Schedule A প্রয়োজনীয় কাগজ',
        },
        {
          textEn: 'The applicable state-tax refund worksheet determines actual federal tax benefit considering the SALT limitation',
          textBn: 'State-tax refund worksheet-এ SALT সীমা বিবেচনা করে প্রকৃত ফেডারেল ট্যাক্স সুবিধা বের করা হয়',
        },
        {
          textEn: 'A refund is NOT taxable merely because Form 1099-G was issued by the state',
          textBn: 'স্টেট থেকে Form 1099-G ইস্যু করলেই কোনো রিফান্ড অটোমেটিক করযোগ্য হয়ে যায় না',
        },
        {
          textEn: 'Taxable 1099-G unemployment on Line 7 adds positively into Schedule 1 Line 10 and Form 1040 Line 8',
          textBn: 'Line 7-এর করযোগ্য বেকার ভাতা পজিটিভ (+) হিসেবে Schedule 1 Line 10 ও Form 1040 Line 8-এ যোগ হয়',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Form 1099-G Box 1 unemployment is reported on Schedule B alongside bank interest',
          textBn: '1099-G Box 1 বেকার ভাতা ব্যাংক সুদের সাথে Schedule B-তে বসে',
        },
        {
          textEn: 'Taxable state tax refunds flow to Form 1040 Line 1z as earned income',
          textBn: 'করযোগ্য স্টেট রিফান্ড Earned Income হিসেবে Form 1040 Line 1z-এ যায়',
        },
        {
          textEn: 'You only need Form W-2 and never need prior-year Schedule A to check a 1099-G state refund',
          textBn: '1099-G স্টেট রিফান্ডের জন্য কখনোই আগের বছরের Schedule A লাগে না',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · 1099-G Records & Flow',
        'Concerning source documents, tax-benefit calculation, and Form 1040 flow for Form 1099-G, which statements are TRUE? Select all that apply.',
        'Form 1099-G-এর ডকুমেন্ট, ট্যাক্স-বেনিফিট হিসাব ও Form 1040 প্রবাহ সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Line 1 requires the 1099-G, prior-year return, Schedule A, and the state-tax refund worksheet (considering SALT cap). A 1099-G does not automatically make a refund taxable, and taxable Line 1 + Line 7 flow via Line 10 to 1040 Line 8.',
        'উত্তর: Line 1-এ 1099-G, আগের বছরের রিটার্ন, Schedule A ও রিফান্ড ওয়ার্কশিট লাগে; 1099-G ইস্যু হলেই অটো করযোগ্য হয় না; এবং Line 1 + Line 7 যোগ হয়ে 1040 Line 8-এ যায়।',
        'Never guess Line 1 without prior-year Schedule A in front of you.',
        'হাতে আগের বছরের Schedule A না নিয়ে কখনোই Line 1 অনুমান করে বসাবেন না।'
      );
    },
  },

  // W-2 & Earned Income Extra Multi (2 new)
  {
    topic: 'w2-earned',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 1i (Nontaxable combat pay) is NOT added into Line 1z Total Wages, though it can impact credits', textBn: 'Line 1i (Nontaxable combat pay) Line 1z-এ যোগ হয় না, তবে ক্রেডিটে প্রভাব ফেলতে পারে' },
        { textEn: 'Line 1d reports taxable Medicaid waiver payments from Form(s) W-2 or excludes eligible ones', textBn: 'Line 1d-তে Medicaid waiver পেমেন্ট বসে (যোগ্য হলে বাদ হতে পারে)' },
        { textEn: 'Line 1b captures household employee wages NOT reported on a Form W-2', textBn: 'Line 1b-তে W-2 ছাড়া পাওয়া গৃহস্থালি কাজের বেতন বসে' },
        { textEn: 'Line 1g uses Form 8919 when an employer misclassified a worker on 1099-NEC instead of W-2', textBn: 'নিয়োগকর্তা W-2-এর বদলে ভুল করে 1099-NEC দিলে Line 1g-তে Form 8919 ব্যবহার হয়' },
      ];
      const distractorPool = [
        { textEn: 'Line 1i Nontaxable combat pay is always added directly into Line 1z and Line 9', textBn: 'Line 1i কমব্যাট পে সবসময় Line 1z ও Line 9-এ যোগ হয়' },
        { textEn: 'Form 4852 substitutes for Form 1099-INT when a bank closes', textBn: 'ব্যাংক বন্ধ হলে Form 1099-INT-এর বদলে Form 4852 ব্যবহৃত হয়' },
        { textEn: 'Line 1e (Form 2441) and Line 1f (Form 8839) are reported on Schedule B', textBn: 'Line 1e ও Line 1f Schedule B-তে বসে' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · W-2 Special Lines & Traps',
        'Evaluating Form 1040 Lines 1a–1z special situations, which statements are TRUE? Select all that apply.',
        'Form 1040 Lines 1a–1z-এর বিশেষ নিয়মগুলো সম্পর্কে কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Line 1b = household wages without W-2; Line 1d = Medicaid waiver; Line 1g = Form 8919 uncollected SS/Medicare; and Line 1i (combat pay) is NOT summed into Line 1z.',
        'উত্তর: 1b গৃহস্থালি আয়, 1d Medicaid waiver, 1g Form 8919 এবং Line 1i Line 1z-এ যোগ হয় না।',
        'Check Line 1z math carefully whenever Line 1i has an amount.',
        'Line 1i-তে অঙ্ক থাকলে Line 1z-এ যেন তা যোগ না হয়, সেদিকে খেয়াল রাখুন।'
      );
    },
  },
  {
    topic: 'w2-earned',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Combine ALL Form W-2 Box 1 amounts from multiple employers onto Form 1040 Line 1a', textBn: 'একাধিক নিয়োগকর্তার সব W-2 Box 1 যোগ করে Form 1040 Line 1a-তে বসান' },
        { textEn: 'Use Form 4852 (Substitute W-2) only after contacting employer and IRS for a missing/wrong W-2', textBn: 'নিয়োগকর্তা ও IRS-এ চেষ্টা করার পরও W-2 না পেলে Form 4852 ব্যবহার করুন' },
        { textEn: 'Unreported cash tips under $20/month or not reported to employer go on Line 1c (Form 4137 if $20+)', textBn: 'অপ্রদর্শিত টিপস Line 1c-তে বসে ($20+ হলে Form 4137 লাগে)' },
        { textEn: 'Line 1e (Form 2441 dependent care) and Line 1f (Form 8839 adoption) sum into Line 1z', textBn: 'Line 1e (Form 2441) ও Line 1f (Form 8839) Line 1z-এ যোগ হয়' },
      ];
      const distractorPool = [
        { textEn: 'File separate Form 1040 returns when a client has more than one W-2', textBn: 'একাধিক W-2 থাকলে আলাদা আলাদা Form 1040 ফাইল করতে হয়' },
        { textEn: 'Household employee wages without W-2 go on Schedule 1 Line 8j (Hobby)', textBn: 'W-2 ছাড়া গৃহস্থালি বেতন Schedule 1 Line 8j-তে বসে' },
        { textEn: 'Unreported tips are tax-exempt if received in cash', textBn: 'নগদ টিপস কখনোই করযোগ্য নয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · W-2, Tips & Earned Forms',
        'Which of the following W-2 and Line 1a–1z procedures are CORRECT? Select all that apply.',
        'W-2 ও Lines 1a–1z-এর নিচের কোন পদ্ধতিগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Sum all W-2 Box 1 values on Line 1a; follow Form 4852 rules after employer/IRS outreach; report unreported tips on Line 1c; and include 1e/1f in Line 1z.',
        'উত্তর: সব W-2 Box 1 Line 1a-তে যোগ হয়, না পেলে Form 4852, অপ্রদর্শিত টিপস Line 1c ও 1e/1f Line 1z-এ যোগ হয়।',
        'Check W-2 count against prior-year jobs during client interview.',
        'ক্লায়েন্ট সাক্ষাৎকারে সব চাকরি থেকে W-2 এসেছে কি না মিলিয়ে নিন।'
      );
    },
  },

  // INT / DIV / CAP GAINS Extra Multi (2 new)
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 2a (tax-exempt interest) is NOT added into Form 1040 Line 9, though it impacts Social Security taxability', textBn: 'Line 2a (করমুক্ত সুদ) Line 9-এ যোগ হয় না, তবে Social Security হিসাবে কাজে লাগে' },
        { textEn: 'Line 3a (Qualified Dividends) is a subset already inside Line 3b (Ordinary Dividends)—never add 3a + 3b', textBn: 'Line 3a হলো Line 3b-এরই ভেতরের অংশ—কখনোই 3a + 3b যোগ করবেন না' },
        { textEn: 'A child’s unearned income can use Form 8814 on parents’ return OR the child’s own Form 1040', textBn: 'সন্তানের বিনিয়োগ আয় বাবা-মায়ের রিটার্নে Form 8814 দিয়ে বা সন্তানের নিজস্ব 1040-তে দেখানো যায়' },
        { textEn: 'Schedule B is required if taxable interest OR ordinary dividends exceed $1,500, or for foreign accounts', textBn: 'করযোগ্য সুদ বা Ordinary Dividends $1,500 ছাড়ালে বা বিদেশি অ্যাকাউন্ট থাকলে Schedule B লাগে' },
      ];
      const distractorPool = [
        { textEn: 'Include both Line 2a and Line 2b when adding up Form 1040 Line 9 Total Income', textBn: 'Line 9 হিসাব করার সময় 2a ও 2b দুটোই যোগ করবেন' },
        { textEn: 'Add Qualified Dividends (3a) on top of Ordinary Dividends (3b) in Line 9', textBn: 'Line 9-এ 3a ও 3b দুটোই যোগ করবেন' },
        { textEn: 'Schedule B Part III foreign account question is skipped unless interest > $10,000', textBn: 'সুদ $10,000 না ছাড়ালে Schedule B Part III পূরণ করতে হয় না' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Interest, Dividends & Sch B',
        'Reviewing Interest (2a/2b), Dividends (3a/3b), and Schedule B rules, which statements are TRUE? Select all that apply.',
        'সুদ (2a/2b), লভ্যাংশ (3a/3b) ও Schedule B-এর নিয়ম সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Include only 2b and 3b in Line 9 (2a and 3a are never added to Line 9); Schedule B triggers >$1,500 or foreign accounts; and child income uses Form 8814 or own 1040.',
        'উত্তর: Line 9-এ শুধু 2b ও 3b যোগ হয় (2a/3a নয়); $1,500+ বা বিদেশি অ্যাকাউন্টে Schedule B লাগে; সন্তানের আয়ে Form 8814 বা নিজস্ব 1040।',
        'Always verify "a" lines are excluded from Line 9 Total Income.',
        'Line 9-এ কোনো "a" লাইন (2a, 3a) যেন যোগ না হয় তা নিশ্চিত করুন।'
      );
    },
  },
  {
    topic: 'int-div-cap',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Net capital loss deduction against ordinary income on Line 7 is capped at -$3,000 (-$1,500 if MFS)', textBn: 'Line 7-এ সাধারণ আয়ের বিপরীতে ক্যাপিটাল লস কাটার সীমা -$3,000 (MFS হলে -$1,500)' },
        { textEn: 'Unused capital losses above the $3,000 ($1,500 MFS) limit carry forward to future tax years', textBn: 'সীমার বেশি থাকা অব্যবহৃত ক্যাপিটাল লস পরবর্তী বছরগুলোতে Carryforward হয়' },
        { textEn: 'Capital gain distributions (1099-DIV Box 2a) go on Form 1040 Line 7 (directly if no Schedule D is required)', textBn: 'Capital gain distribution (1099-DIV Box 2a) Form 1040 Line 7-এ বসে' },
        { textEn: 'Foreign financial accounts exceeding $10,000 aggregate value also trigger FinCEN Form 114 (FBAR) beyond Schedule B', textBn: 'বিদেশি অ্যাকাউন্ট $10,000 ছাড়ালে Schedule B-এর পাশাপাশি FBAR (FinCEN 114) লাগে' },
      ];
      const distractorPool = [
        { textEn: 'MFS filers get the same -$3,000 annual capital loss limit as Single and MFJ filers', textBn: 'MFS ফাইলিংয়েও Single/MFJ-এর মতো -$3,000 সীমা থাকে' },
        { textEn: 'Unused capital loss above $3,000 expires forever after one year', textBn: '$3,000-এর বেশি ক্যাপিটাল লস এক বছর পর বাতিল হয়ে যায়' },
        { textEn: 'Capital gain distributions from mutual funds go on Schedule 1 Line 8z', textBn: 'মিউচুয়াল ফান্ডের Capital gain distribution বসে Schedule 1 Line 8z-এ' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Cap Gains, Loss & FBAR',
        'Checking Form 1040 Line 7 (Capital Gain/Loss) and foreign account rules, which statements are TRUE? Select all that apply.',
        'Form 1040 Line 7 (ক্যাপিটাল গেইন/লস) ও বিদেশি অ্যাকাউন্টের নিয়ম সম্পর্কে কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Capital losses cap at -$3,000 (-$1,500 MFS) with excess carrying forward; capital gain distributions go on Line 7; and foreign accounts >$10,000 trigger FBAR (FinCEN 114) plus Schedule B Part III.',
        'উত্তর: ক্যাপিটাল লস সীমা -$3,000 (-$1,500 MFS) ও বাকি Carryforward; Cap gain distribution Line 7-এ; বিদেশি অ্যাকাউন্ট >$10,000 হলে FBAR ও Schedule B Part III।',
        'Always check MFS capital loss limits and foreign account checkboxes.',
        'MFS লস সীমা এবং Schedule B Part III-এর বিদেশি অ্যাকাউন্ট প্রশ্ন সবসময় দেখবেন।'
      );
    },
  },

  // RETIREMENT & SSA Extra Multi (2 new)
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Provisional Income = Other AGI + Tax-Exempt Interest (Line 2a) + 50% of Social Security benefits', textBn: 'Provisional Income = অন্যান্য AGI + করমুক্ত সুদ (Line 2a) + Social Security-র ৫০%' },
        { textEn: 'Single SS thresholds: <=$25k (0%), $25k–$34k (up to 50%), >$34k (up to 85%)', textBn: 'Single সীমা: ≤$25k (0%), $25k–$34k (৫০%), >$34k (৮৫%)' },
        { textEn: 'MFJ SS thresholds: <=$32k (0%), $32k–$44k (up to 50%), >$44k (up to 85%)', textBn: 'MFJ সীমা: ≤$32k (0%), $32k–$44k (৫০%), >$44k (৮৫%)' },
        { textEn: 'Check Form 1040 Line 6c when electing the lump-sum method for prior-year SS back benefits', textBn: 'আগের বছরের বকেয়া SS-এর Lump-sum ইলেকশন নিলে Line 6c চেকবক্সে টিক দিতে হয়' },
      ];
      const distractorPool = [
        { textEn: '100% of Social Security benefits can be taxed on Form 1040 Line 6b at high incomes', textBn: 'আয় বেশি হলে Social Security-র ১০০%-ই করযোগ্য হয়' },
        { textEn: 'Tax-exempt municipal interest (Line 2a) has zero effect on Social Security taxability', textBn: 'Line 2a করমুক্ত সুদের সাথে Social Security করযোগ্যতার কোনো সম্পর্ক নেই' },
        { textEn: 'Social Security is reported on Schedule 1 Line 7 instead of Form 1040 Line 6', textBn: 'Social Security Form 1040 Line 6-এর বদলে Schedule 1 Line 7-এ বসে' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Social Security & Provisional Income',
        'Reviewing Social Security (Form 1040 Lines 6a–6c) and Provisional Income, which statements are TRUE? Select all that apply.',
        'Social Security (Lines 6a–6c) ও Provisional Income সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Provisional income adds AGI + Line 2a tax-exempt interest + 50% SS; max taxable share is 85% (never 100%); Single thresholds are $25k/$34k and MFJ are $32k/$44k; and Line 6c marks Lump-Sum election.',
        'উত্তর: Provisional income = AGI + Line 2a + ৫০% SS; সর্বোচ্চ ৮৫% করযোগ্য; Single ($25k/$34k) ও MFJ ($32k/$44k) সীমা; এবং Line 6c Lump-sum।',
        'Watch Line 2a interest—municipal bonds often push retired clients from 0% to 50% or 85% SS taxability!',
        'Line 2a করমুক্ত সুদ থাকলে তা অনেক সময় পেনশনারের SS ট্যাক্সেবল অংশ বাড়িয়ে দেয়।'
      );
    },
  },
  {
    topic: 'retirement-ssa',
    session: 'Session 05',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Direct IRA/401(k) rollovers (Code G) go on Line 4a/5a with $0 taxable on Line 4b/5b and Rollover marked', textBn: 'সরাসরি রোলওভার (Code G) Line 4a/5a-তে বসলেও Line 4b/5b-তে $0 ও Rollover টিক হয়' },
        { textEn: 'Qualified Charitable Distribution (QCD, age 70½+) goes directly to charity and is excluded from Line 4b', textBn: 'QCD (৭০.৫+ বয়স) সরাসরি চ্যারিটিতে গেলে তা Line 4b-তে করযোগ্য আয় থেকে বাদ থাকে' },
        { textEn: 'Public Safety Officers (PSO) can exclude up to $3,000/year of eligible health/LTC premiums from Line 5b', textBn: 'Public Safety Officer (PSO) বছরে সর্বোচ্চ $3,000 হেলথ প্রিমিয়াম Line 5b থেকে বাদ দিতে পারেন' },
        { textEn: 'Early distributions under age 59½ generally face a 10% additional tax via Form 5329 unless exempt', textBn: '৫৯.৫ বছর বয়সের আগে টাকা তুললে ছাড় না থাকলে Form 5329 দিয়ে ১০% অতিরিক্ত জরিমানা হয়' },
      ];
      const distractorPool = [
        { textEn: 'Form 1099-R with $0 taxable (Code G rollover) should be omitted completely from Form 1040', textBn: 'ট্যাক্স $0 হলে Code G রোলওভার 1099-R রিটার্নে তোলার দরকার নেই' },
        { textEn: 'QCD distributions under Line 4b have no age requirement and apply starting at age 50', textBn: '৫০ বছর বয়স থেকেই QCD পাওয়া যায়' },
        { textEn: 'Public Safety Officers can exclude unlimited health premiums up to 100% of their pension', textBn: 'PSO নিয়মে পেনশনের ১০০% পর্যন্ত আনলিমিটেড হেলথ প্রিমিয়াম বাদ দেওয়া যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · IRA, Rollover, QCD, PSO & 5329',
        'Checking Form 1040 Lines 4 & 5 (Form 1099-R) rules, which statements are TRUE? Select all that apply.',
        'Form 1040 Lines 4 ও 5 (Form 1099-R)-এর নিচের কোন নিয়মগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Report Code G rollovers on 4a/5a ($0 on 4b/5b); exclude QCDs (70½+) on 4b; cap PSO health exclusion at $3,000 on 5b; and use Form 5329 for 10% early withdrawal penalty/exceptions.',
        'উত্তর: Code G রোলওভার 4a/5a-তে ($0 4b/5b), QCD (৭০.৫+) 4b থেকে বাদ, PSO সর্বোচ্চ $3,000 বাদ, এবং <৫৯.৫-এ Form 5329 জরিমানা।',
        'Never ignore 1099-R Box 7 codes (G, 1, 7)—they dictate rollover, penalty, and normal rules.',
        '1099-R Box 7-এর কোড (G, 1, 7) দেখে রোলওভার ও জরিমানা আলাদা করুন।'
      );
    },
  },

  // FILING STATUS & DEPENDENTS Extra Multi (1 new -> total 3)
  {
    topic: 'filing-dependents',
    session: 'Session 04',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 base Standard Deductions: Single/MFS $16,100 · HOH $24,150 · MFJ/QSS $32,200', textBn: '২০২৬ মূল Standard Deduction: Single/MFS $16,100 · HOH $24,150 · MFJ/QSS $32,200' },
        { textEn: '2026 Age 65+/Blind add-on: $2,050 (Single/HOH) or $1,650 per spouse condition (MFJ/MFS/QSS)', textBn: '২০২৬ ৬৫+/অন্ধত্ব বাড়তি ছাড়: $2,050 (Single/HOH) এবং $1,650 প্রতি শর্তে (MFJ/MFS/QSS)' },
        { textEn: 'On MFS returns, if one spouse itemizes on Schedule A, the other spouse’s Standard Deduction drops to $0', textBn: 'MFS-এ একজন Itemize করলে অন্যজনের Standard Deduction $0 হয়ে যায়' },
        { textEn: 'QSS applies for 2 tax years after spouse’s death when unmarried with a qualifying dependent child ($32,200)', textBn: 'জীবনসঙ্গী মৃত্যুর পর ২ বছর ডিপেন্ডেন্ট সন্তান থাকলে QSS ($32,200) প্রযোজ্য হয়' },
      ];
      const distractorPool = [
        { textEn: 'MFS spouses can freely pick Standard Deduction even when the other spouse itemized', textBn: 'অন্যজন Itemize করলেও MFS স্পাউজ Standard Deduction নিতে পারেন' },
        { textEn: 'In 2026, Single Standard Deduction is $24,150 and HOH is $16,100', textBn: '২০২৬-এ Single Standard Deduction $24,150 এবং HOH $16,100' },
        { textEn: 'Age 65+ add-on for Single filers in 2026 is $500', textBn: '২০২৬-এ Single ৬৫+ বাড়তি ছাড় হলো $500' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · 2026 Standard Deduction & Filing Status',
        'Verifying 2026 Standard Deductions and Filing Status rules, which statements are TRUE? Select all that apply.',
        '২০২৬ Standard Deduction ও ফাইলিং স্ট্যাটাস সম্পর্কে কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 2026 Standard Deductions are $16,100 (Single/MFS), $24,150 (HOH), $32,200 (MFJ/QSS) plus $2,050 (unmarried) / $1,650 (married) for 65+/blind; MFS itemizing binds the other spouse; and QSS lasts 2 years post-death year.',
        'উত্তর: ২০২৬ সীমা $16,100 / $24,150 / $32,200, ৬৫+ বাড়তি $2,050/$1,650, MFS-এ একজন Itemize করলে অন্যজন বাধ্য এবং QSS ২ বছর।',
        'Always verify age 65+, blindness, and spouse’s MFS method before finalizing deductions.',
        'ফাইনাল করার আগে বয়স ৬৫+, অন্ধত্ব ও MFS জীবনসঙ্গীর পদ্ধতি যাচাই করুন।'
      );
    },
  },

  // FORMS, DEADLINES & TINS Extra Multi (1 new -> total 3)
  {
    topic: 'forms-deadlines-tins',
    session: 'Session 04',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Form 4868 extends the time to FILE to October 15, NOT the time to PAY tax owed past April 15', textBn: 'Form 4868 রিটার্ন দাখিলের সময় ১৫ অক্টোবর পর্যন্ত বাড়ায়, কিন্তু ট্যাক্স পরিশোধের সময় বাড়ায় না' },
        { textEn: 'U.S. citizens/residents living abroad get an automatic 2-month extension to June 15 (still must pay interest on unpaid tax after Apr 15)', textBn: 'বিদেশে থাকা আমেরিকানরা অটোমেটিক ১৫ জুন পর্যন্ত ২ মাস সময় পান (তবে ১৫ এপ্রিলের পর সুদ প্রযোজ্য)' },
        { textEn: 'Combat zone taxpayers get 180 days after leaving the combat zone plus remaining time left in filing season', textBn: 'কমব্যাট জোনে থাকা করদাতারা এলাকা ছাড়ার পর ১৮০ দিন + অবশিষ্ট সময় পান' },
        { textEn: 'Form 1040-X amendments for refunds are generally due within 3 years of filing or 2 years of payment (whichever is later)', textBn: 'রিফান্ডের জন্য Form 1040-X সাধারণত দাখিলের ৩ বছর বা পরিশোধের ২ বছরের মধ্যে দিতে হয়' },
      ];
      const distractorPool = [
        { textEn: 'Form 4868 waives all late-payment penalties and interest until October 15', textBn: 'Form 4868 দিলে ১৫ অক্টোবর পর্যন্ত কোনো সুদ বা লেট-পেমেন্ট জরিমানা লাগে না' },
        { textEn: 'Form 1040-SR is required for Nonresident Aliens earning U.S. income', textBn: 'Nonresident Alien-দের জন্য Form 1040-SR ব্যবহৃত হয়' },
        { textEn: 'An ITIN (W-7) automatically qualifies a child for the $2,200 Child Tax Credit', textBn: 'সন্তানের ITIN থাকলেই $2,200 Child Tax Credit পাওয়া যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · Extensions, Combat Zone & Amendments',
        'Reviewing tax deadlines, extensions, and amendments in Session 04, which statements are TRUE? Select all that apply.',
        'Session 04 অনুযায়ী ডেডলাইন, এক্সটেনশন ও সংশোধিত রিটার্ন সম্পর্কে কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Form 4868 extends filing (not payment); living abroad extends to June 15; Combat zone grants 180+ days; and Form 1040-X refunds follow the 3-year/2-year rule.',
        'উত্তর: Form 4868 ফাইলিং বাড়ায় (পেমেন্ট নয়), বিদেশে ১৫ জুন, কমব্যাট জোন ১৮০+ দিন, এবং Form 1040-X-এ ৩/২ বছর নিয়ম।',
        'Check April 15 payment vouchers even when filing Form 4868 extensions.',
        'Form 4868 দিলেও ১৫ এপ্রিলের আগে বকেয়া ট্যাক্স জমা দেওয়ার ব্যবস্থা করুন।'
      );
    },
  },

  // BUSINESS / 1099-NEC / 1099-K / 4797 Extra Multi (2 new -> total 3)
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 Form 1099-K reporting threshold restored to >$20,000 AND >200 transactions (though taxable business income is always taxable)', textBn: '২০২৬-এ 1099-K রিপোর্টিং সীমা >$20,000 এবং >200 লেনদেন (তবে ব্যবসার আয় সবসময়ই করযোগ্য)' },
        { textEn: '2026 Form 1099-NEC reporting threshold increased from $600 to $2,000', textBn: '২০২৬-এ Form 1099-NEC সীমা $600 থেকে বেড়ে $2,000 হয়েছে' },
        { textEn: 'Never automatically enter 100% of Form 1099-K on Schedule C—separate personal reimbursements, personal losses, and avoid double-counting 1099-NEC', textBn: 'কখনোই পুরো 1099-K অটো Schedule C-তে দেবেন না—ব্যক্তিগত টাকা বাদ দিন ও 1099-NEC ডাবল এন্ট্রি এড়িয়ে চলুন' },
        { textEn: 'Personal items sold at a loss on 1099-K are nondeductible (offset on Schedule 1 top line); gains are taxable', textBn: 'ব্যক্তিগত জিনিস লসে বিক্রি করলে তা বাদ যায় না (Sch 1 শুরুর ঘরে অফসেট), কিন্তু লাভে বিক্রি করযোগ্য' },
      ];
      const distractorPool = [
        { textEn: 'If a client receives $1,500 on Form 1099-NEC, it is tax-free in 2026 because the threshold is $2,000', textBn: '২০২৬-এ সীমা $2,000 হওয়ায় $1,500 ফ্রিল্যান্স আয় সম্পূর্ণ করমুক্ত' },
        { textEn: 'Enter the full Form 1099-K total on Schedule C even if it overlaps with 1099-NEC income', textBn: '1099-NEC-এর সাথে মিল থাকলেও পুরো 1099-K আবার Schedule C-তে যোগ করুন' },
        { textEn: 'Personal-use items sold at a loss on 1099-K reduce Form 1040 Line 9 as negative ordinary loss', textBn: 'ব্যক্তিগত জিনিসের লস Form 1040 Line 9 কমিয়ে দেয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · 2026 1099-K & 1099-NEC Rules',
        'Auditing 2026 Form 1099-K and Form 1099-NEC business receipts, which statements are TRUE? Select all that apply.',
        '২০২৬ সালের Form 1099-K ও Form 1099-NEC আয় যাচাই সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 2026 thresholds are $20k/200+ for 1099-K and $2,000 for 1099-NEC (income under threshold is still taxable to recipient); separate personal items/reimbursements; and never double-count 1099-K with 1099-NEC.',
        'উত্তর: ২০২৬ সীমা 1099-K ($20k/200+) ও 1099-NEC ($2,000) হলেও আয় করযোগ্য থাকে; ব্যক্তিগত টাকা ও ডাবল কাউন্ট বাদ দিতে হবে।',
        'Reconcile gross bookkeeping receipts against 1099-K and 1099-NEC before finalizing Schedule C.',
        'Schedule C চূড়ান্ত করার আগে বুককিপিং, 1099-K ও 1099-NEC মিলিয়ে ডাবল কাউন্ট বাদ দিন।'
      );
    },
  },
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Schedule 1 Line 5 loss ordering: 1. Basis -> 2. At-Risk (6198) -> 3. Passive (8582) -> 4. EBL (461)', textBn: 'Schedule 1 Line 5 লস সীমা ক্রম: Basis -> At-Risk -> Passive -> EBL (Form 461)' },
        { textEn: 'Short-term rentals (Airbnb) with substantial hotel-like services move from Schedule E to Schedule C + SE Tax', textBn: 'Airbnb-তে হোটেলের মতো অতিরিক্ত সেবা (Substantial services) দিলে Schedule E নয়, Schedule C + SE ট্যাক্স হয়' },
        { textEn: 'Form 4797 (Line 4) reports business equipment sales, depreciation recapture, and farm breeding/dairy livestock', textBn: 'Form 4797 (Line 4)-এ ব্যবসার যন্ত্রপাতি বিক্রি, Depreciation recapture ও খামারের দুগ্ধ/প্রজনন পশু বসে' },
        { textEn: 'Farm crops and resale livestock belong on Schedule F (Schedule 1 Line 6)', textBn: 'খামারের ফসল ও বিক্রির জন্য কেনা পশু বসে Schedule F (Line 6)-এ' },
      ];
      const distractorPool = [
        { textEn: 'All short-term Airbnb rentals are strictly passive on Schedule E regardless of daily meals/maid service', textBn: 'দৈনিক নাশতা বা সার্ভিস দিলেও সব Airbnb সবসময় Schedule E-তে বসে' },
        { textEn: 'Passive losses are limited BEFORE checking Partnership/S-Corp Basis', textBn: 'Basis দেখার আগেই Passive লস সীমা প্রয়োগ করা হয়' },
        { textEn: 'Business equipment depreciation recapture goes on Schedule D instead of Form 4797', textBn: 'ব্যবসার যন্ত্রপাতির Depreciation recapture Form 4797-এর বদলে Schedule D-তে যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · 4797, Rental/K-1 & Farm',
        'Reviewing Schedule 1 Lines 3–6 (Schedule C, Form 4797, Schedule E/K-1, Schedule F), which statements are TRUE? Select all that apply.',
        'Schedule 1 Lines 3–6 (Sch C, 4797, Sch E/K-1, Sch F) সম্পর্কে কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Follow Basis -> At-Risk -> Passive -> EBL order; send Airbnb with substantial services to Schedule C + SE Tax; report equipment/breeding livestock on Form 4797; and farm crops/resale livestock on Schedule F.',
        'উত্তর: Basis -> At-Risk -> Passive -> EBL ক্রম; সেবাযুক্ত Airbnb Schedule C-তে; যন্ত্রপাতি ও প্রজনন পশু Form 4797-এ; ফসল Schedule F-এ।',
        'Separate Schedule E passive rentals from Schedule C active short-term rentals during client intake.',
        'রেন্টাল ক্লায়েন্টের ক্ষেত্রে সাধারণ ভাড়া বনাম সেবাযুক্ত স্বল্পমেয়াদী ভাড়া আলাদা করুন।'
      );
    },
  },

  // PAYROLL EFTPS / FUTA / DEADLINES Extra Multi (1 new -> total 3)
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'FUTA is employer-only at 0.6% (after credit) on the first $7,000 per employee ($42/year max, Form 940)', textBn: 'FUTA শুধু নিয়োগকর্তা দেয়: প্রথম $7,000-এ ০.৬% (সর্বোচ্চ $42/বছর, Form 940)' },
        { textEn: 'Every state has SUTA (Texas has $9,000 wage base even with $0 state personal income tax)', textBn: 'প্রতিটি স্টেটেই SUTA আছে (Texas-এ স্টেট ইনকাম ট্যাক্স $0 হলেও $9,000 SUTA সীমা আছে)' },
        { textEn: 'New hires require Form I-9 within 3 business days (kept by employer) and State New Hire report within 20 days', textBn: 'নতুন কর্মীর Form I-9 ৩ বিজনেস দিনে (প্রতিষ্ঠানে সংরক্ষিত) এবং স্টেট রিপোর্ট ২০ দিনে দিতে হয়' },
        { textEn: 'Keep all payroll tax records for at least 4 years; Q4 Form 941, Form 940, W-2/W-3 & 1099-NEC are due Feb 1, 2027', textBn: 'পেরোল কাগজ কমপক্ষে ৪ বছর রাখুন; Q4 941, 940, W-2/W-3 ও 1099-NEC ডেডলাইন Feb 1, 2027' },
      ];
      const distractorPool = [
        { textEn: 'Employees pay half of FUTA (0.3%) and employers pay the other half (0.3%)', textBn: 'কর্মচারীরা FUTA-র অর্ধেক (০.৩%) নিজের বেতন থেকে দেন' },
        { textEn: 'Texas has no SUTA unemployment tax because it has no state personal income tax', textBn: 'Texas-এ ইনকাম ট্যাক্স না থাকায় SUTA ট্যাক্সও নেই' },
        { textEn: 'Employers only need to keep payroll tax records for 1 year', textBn: 'পেরোল কাগজপত্র শুধু ১ বছর রাখলেই চলে' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · FUTA, SUTA, Onboarding & Records',
        'Verifying employer payroll taxes, new-hire rules, and recordkeeping for 2026, which statements are TRUE? Select all that apply.',
        '২০২৬ পেরোলের FUTA/SUTA, নতুন কর্মী নিয়োগ ও রেকর্ড সংরক্ষণ সম্পর্কে কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: FUTA is employer-only (0.6% on $7k = $42 max); SUTA applies in every state (TX $9k); I-9 within 3 days / State report 20 days; keep records 4 years; and 2026 annual forms are due Feb 1, 2027.',
        'উত্তর: FUTA শুধু নিয়োগকর্তার ($42 সর্বোচ্চ), সব স্টেটে SUTA (TX $9k), I-9 ৩ দিনে, স্টেট ২০ দিনে, রেকর্ড ৪ বছর এবং বার্ষিক ডেডলাইন Feb 1, 2027।',
        'Remember: "No state income tax" (like Texas/Florida) NEVER means "no SUTA".',
        'স্টেট ইনকাম ট্যাক্স না থাকলেও SUTA সব স্টেটেই প্রযোজ্য—এটা ভুলবেন না।'
      );
    },
  },

  // ACRONYMS Extra Multi (M20: Session 04 & 05 Acronyms -> total 3 multis)
  {
    topic: 'acronyms',
    session: 'Session 04',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'QCD = Qualified Charitable Distribution (age 70½+ IRA transfer excluded from Line 4b)', textBn: 'QCD = Qualified Charitable Distribution (৭০.৫+ বয়সীদের সরাসরি চ্যারিটি অনুদান)' },
        { textEn: 'RMD = Required Minimum Distribution · PSO = Public Safety Officer ($3,000 health exclusion)', textBn: 'RMD = Required Minimum Distribution · PSO = Public Safety Officer ($3,000 ছাড়)' },
        { textEn: 'ITIN = Individual Taxpayer Identification Number (Form W-7) · ATIN = Adoption TIN', textBn: 'ITIN = Individual Taxpayer Identification Number · ATIN = Adoption TIN' },
        { textEn: 'QSS = Qualifying Surviving Spouse · CTC = Child Tax Credit ($2,200) · ODC = Credit for Other Dependents ($500)', textBn: 'QSS = Qualifying Surviving Spouse · CTC = $2,200 · ODC = $500' },
        { textEn: 'PTIN = Preparer Tax Identification Number · ECI = Effectively Connected Income (1040-NR)', textBn: 'PTIN = Preparer TIN · ECI = Effectively Connected Income' },
      ];
      const distractorPool = [
        { textEn: 'QCD = Quarterly Credit Deduction for self-employed taxpayers', textBn: 'QCD = স্বনির্ভরদের ত্রৈমাসিক ক্রেডিট' },
        { textEn: 'ITIN = International Business Corporate Tax Number', textBn: 'ITIN = আন্তর্জাতিক ব্যবসার কর্পোরেট নম্বর' },
        { textEn: 'PSO = Private Savings Option for retirement rollovers', textBn: 'PSO = রোলওভারের ব্যক্তিগত সেভিংস অপশন' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · Session 04 & 05 Acronyms',
        'Which Form 1040 (Session 04 & Session 05) acronyms and full forms are matched CORRECTLY? Select all that apply.',
        'Form 1040 (Session 04 ও 05)-এর নিচের কোন সংক্ষিপ্ত রূপ ও পূর্ণরূপের জোড়াগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: QCD = Qualified Charitable Distribution; RMD = Required Minimum Distribution; PSO = Public Safety Officer; ITIN/ATIN/PTIN = Individual/Adoption/Preparer TIN; QSS = Qualifying Surviving Spouse; CTC/ODC = Child/Other Dependent Credit; ECI = Effectively Connected Income.',
        'উত্তর: QCD, RMD, PSO, ITIN, ATIN, PTIN, QSS, CTC, ODC এবং ECI—প্রতিটির পূর্ণরূপ ও ব্যবহার সঠিকভাবে মেলানো আছে।',
        'Review the A–Z Acronyms table whenever an unfamiliar tax abbreviation appears on a client slip.',
        'ক্লায়েন্টের কাগজে কোনো সংক্ষিপ্ত রূপ দেখলেই Tricks & Tables-এর A–Z Acronyms তালিকা থেকে মিলিয়ে নিন।'
      );
    },
  },

  // Before Line 1 (Form 1099-K) Multi-Select
  {
    topic: 'business-1099nec-k',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Schedule 1 Before Line 1 enters Form 1099-K amounts included in error OR proceeds from personal items sold at a loss',
          textBn: 'Schedule 1 Before Line 1-এ ভুলবশত আসা 1099-K অথবা লোকসানে ব্যক্তিগত জিনিস বিক্রির টাকা বসে',
        },
        {
          textEn: 'The Before Line 1 entry is an adjustment offset only—it is NOT a tax deduction for personal losses',
          textBn: 'Before Line 1 এন্ট্রিটি কোনো লস ডিডাকশন নয়—এটি কেবল ভুল/ব্যক্তিগত লস অফসেট করে',
        },
        {
          textEn: 'In 2026, federal Form 1099-K reporting threshold restored to >$20,000 AND >200 transactions (though business sales under it remain taxable)',
          textBn: '২০২৬-এ 1099-K সীমা >$20,000 ও >২০০ লেনদেন (তবে সীমার নিচের ব্যবসা আয়ও করযোগ্য)',
        },
        {
          textEn: 'Personal items sold at a GAIN on 1099-K produce taxable capital gain (Form 8949/Sch D), while business income goes to Schedule C',
          textBn: 'ব্যক্তিগত জিনিস লাভে বিক্রি করলে Form 8949/Sch D-তে করযোগ্য লাভ হয়, আর ব্যবসার আয় যায় Schedule C-তে',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Always dump 100% of Form 1099-K onto Schedule C even when it duplicates Form 1099-NEC or personal repayments',
          textBn: 'ব্যক্তিগত টাকা বা 1099-NEC থাকলেও পুরো 1099-K সবসময় Schedule C-তে দিতে হয়',
        },
        {
          textEn: 'Selling a personal sofa at a loss creates a deductible ordinary business loss on Schedule 1 Line 8a',
          textBn: 'ব্যক্তিগত সোফা লসে বিক্রি করলে Schedule 1 Line 8a-তে ব্যবসার লস কাটা যায়',
        },
        {
          textEn: 'Online business sales under the $20,000 1099-K threshold are completely tax-free in 2026',
          textBn: '$20,000 সীমার নিচে থাকা সব অনলাইন ব্যবসার আয় ২০২৬-এ করমুক্ত',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Before Line 1 (Form 1099-K)',
        'Reviewing Schedule 1 "Before Line 1" (Form 1099-K Adjustment Area), which statements are TRUE? Select all that apply.',
        'Schedule 1 "Before Line 1" (Form 1099-K সমন্বয় অংশ) সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Before Line 1 removes erroneous 1099-K amounts and personal items sold at a loss (not a personal-loss deduction); 2026 threshold is >$20,000 & >200 txns; personal gains go to Form 8949/Sch D; and business receipts go to Schedule C without double-counting 1099-NEC.',
        'উত্তর: Before Line 1 ভুল 1099-K ও ব্যক্তিগত লস অফসেট করে (ডিডাকশন নয়), ২০২৬ সীমা >$20,000 ও >২০০ লেনদেন, লাভ হলে Form 8949 এবং ব্যবসা হলে Schedule C।',
        'Keep receipts/basis notes in ProSeries whenever entering Before Line 1 adjustments.',
        'Before Line 1 সমন্বয় করার সময় কেনা দামের প্রমাণ সংরক্ষণে রাখুন।'
      );
    },
  },

  // FUTA / Form 940 Multi-Select
  {
    topic: 'payroll-eftps',
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'FUTA is strictly employer-only (NEVER withheld from employees) at 0.6% after credit on first $7,000 per employee ($42 max)',
          textBn: 'FUTA শুধু নিয়োগকর্তা দেয় (কর্মচারীর বেতন থেকে কাটা হয় না): প্রথম $7,000-এ ০.৬% (সর্বোচ্চ $42)',
        },
        {
          textEn: 'Annual FUTA is reported on Form 940 (2026 return due February 1, 2027 because Jan 31 falls on Sunday)',
          textBn: 'বাৎসরিক FUTA জমা হয় Form 940-তে (২০২৬-এর ডেডলাইন February 1, 2027)',
        },
        {
          textEn: 'Timely state SUTA payments provide the 5.4% credit reducing statutory 6.0% FUTA down to 0.6%',
          textBn: 'সময়মতো স্টেট SUTA দিলে ৬.০% FUTA থেকে ৫.৪% ক্রেডিট পেয়ে হার ০.৬% হয়',
        },
        {
          textEn: 'True 1099-NEC independent contractors incur $0 FUTA and $0 SUTA, while every state has SUTA (TX $9,000 wage base)',
          textBn: 'স্বাধীন কন্ট্রাক্টরে $0 FUTA/$0 SUTA, আর প্রতিটি স্টেটেই SUTA প্রযোজ্য (Texas-এ $9,000 সীমা)',
        },
      ];
      const distractorPool = [
        {
          textEn: 'FUTA is split 50/50 between employee and employer up to the $184,500 wage base',
          textBn: 'FUTA কর্মচারী ও নিয়োগকর্তা ৫০/৫০ ভাগ করে $184,500 পর্যন্ত দেন',
        },
        {
          textEn: 'FUTA tax is reported quarterly on Form 941 alongside employee federal income tax withholding',
          textBn: 'FUTA প্রতি কোয়ার্টারে Form 941-এর ভেতরেই রিপোর্ট করা হয়',
        },
        {
          textEn: 'States without personal income tax (such as Texas) are also exempt from SUTA unemployment tax',
          textBn: 'Texas-এর মতো স্টেটে ইনকাম ট্যাক্স না থাকায় SUTA-ও নেই',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · FUTA, Form 940 & SUTA',
        'Auditing 2026 FUTA (Federal Unemployment Tax Act) and SUTA compliance, which statements are TRUE? Select all that apply.',
        '২০২৬ FUTA ও SUTA নিয়ম সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: FUTA is employer-only at 0.6% after the 5.4% SUTA credit on the first $7,000/employee ($42/year max), filed annually on Form 940 (due Feb 1, 2027); contractors incur $0 FUTA; and every state has SUTA (Texas $9,000 base).',
        'উত্তর: FUTA শুধু নিয়োগকর্তার ($7,000-এ ০.৬% = $42), ফর্ম হলো Form 940 (Feb 1, 2027), SUTA সব স্টেটে আছে (Texas $9,000), এবং কন্ট্রাক্টরে FUTA নেই।',
        'Verify YTD wages stop computing FUTA at $7,000 per employee and SUTA at the state wage base.',
        'প্রতি কর্মীর $7,000 হলে FUTA এবং স্টেট সীমা (যেমন TX $9,000) হলে SUTA থামে কি না দেখুন।'
      );
    },
  },

  // Schedule 1 Part II Multi 1: Core Architecture, AGI & Self-Employed Trio
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Schedule 1 Line 26 (Lines 11–23 + Line 25) flows to Form 1040 Line 10 and subtracts from Line 9 Gross Income to yield Form 1040 Line 11 (AGI)',
          textBn: 'Schedule 1 Line 26 যায় Form 1040 Line 10-এ এবং Line 9 থেকে বাদ দিয়ে Line 11 (AGI) তৈরি করে',
        },
        {
          textEn: 'Adjustments to Income are Above-the-Line deductions — available even when the taxpayer takes the Standard Deduction',
          textBn: 'Adjustments to Income হলো Above-the-Line ডিডাকশন—Standard Deduction নিলেও পাওয়া যায়',
        },
        {
          textEn: 'The Self-Employed Trio spans Line 15 (50% SE tax auto from Schedule SE), Line 16 (SEP/SIMPLE), and Line 17 (SE Health Insurance)',
          textBn: 'Self-Employed Trio-তে থাকে Line 15 (৫০% SE ট্যাক্স), Line 16 (SEP/SIMPLE) এবং Line 17 (SE হেলথ ইনস্যুরেন্স)',
        },
        {
          textEn: 'Lower AGI expands room for Education Credits, Traditional IRA deductions, Child Tax Credit phase-outs, and Premium Tax Credit',
          textBn: 'AGI কমলে Education Credit, IRA Deduction, Child Tax Credit ও Premium Tax Credit-এর সুযোগ বাড়ে',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Schedule 1 Part II Line 26 flows onto Form 1040 Line 8, while Part I Line 10 flows to Form 1040 Line 10',
          textBn: 'Schedule 1 Part II Line 26 যায় Form 1040 Line 8-এ আর Part I Line 10 যায় Line 10-এ',
        },
        {
          textEn: 'Taxpayers who claim the Standard Deduction on Form 1040 Line 12 cannot deduct Student Loan Interest or HSA contributions on Schedule 1',
          textBn: 'Standard Deduction নিলে Schedule 1-এ Student Loan বা HSA বাদ দেওয়া যায় না',
        },
        {
          textEn: 'Line 15 (50% SE Tax) requires collecting a special Form 1099-SE from the IRS each January',
          textBn: 'Line 15-এর জন্য ক্লায়েন্টের কাছ থেকে আলাদা Form 1099-SE আনতে হয়',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Sch 1 Part II & AGI Mechanics',
        'Reviewing Form 1040 Schedule 1 Part II (Adjustments to Income, Lines 11–26), which statements are TRUE? Select all that apply.',
        'Form 1040 Schedule 1 Part II (Adjustments to Income, Lines 11–26) সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Schedule 1 Line 26 → Form 1040 Line 10 reduces Gross Income to AGI (above-the-line, available with Standard Deduction), boosts AGI-sensitive credits/deductions, and includes the Self-Employed Trio on Lines 15–17.',
        'উত্তর: Schedule 1 Line 26 → 1040 Line 10 হলো Above-the-Line ডিডাকশন যা Standard Deduction-সহ পাওয়া যায়, AGI-নির্ভর ক্রেডিটে সাহায্য করে এবং Lines 15–17-এ Self-Employed Trio থাকে।',
        'Check both directions: Part I Line 10 ADDS to 1040 Line 8, while Part II Line 26 SUBTRACTS at 1040 Line 10.',
        'দুই দিকই মিলিয়ে নিন: Part I Line 10 যায় 1040 Line 8-এ (যোগ), আর Part II Line 26 যায় 1040 Line 10-এ (বিয়োগ)।'
      );
    },
  },

  // Schedule 1 Part II Multi 2: Preparer Traps (Code W, Pre-2019 Alimony, 1099-INT Box 2, MFS, 24a-24k)
  {
    topic: 'sch1-part2',
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Never double-deduct employer/cafeteria HSA contributions (W-2 Box 12 Code W) on Schedule 1 Line 13',
          textBn: 'W-2 Box 12 Code W-এর HSA টাকা কখনোই Schedule 1 Line 13-এ পুনরায় ডিডাক্ট করা যাবে না',
        },
        {
          textEn: 'On Form 1099-INT with a CD penalty, report FULL Box 1 on Line 2b and deduct Box 2 on Schedule 1 Line 18 (do not net)',
          textBn: 'CD ভাঙানোর পেনাল্টি থাকলে 1099-INT Box 1 পুরোটা Line 2b-তে রেখে Box 2 আলাদাভাবে Schedule 1 Line 18-এ বাদ দিতে হবে',
        },
        {
          textEn: 'Alimony paid (Line 19a) applies ONLY to pre-2019 agreements and requires Recipient SSN (19b) & Agreement Date (19c — not summed)',
          textBn: 'Line 19a Alimony কেবল ২০১৯-পূর্ব চুক্তিতে প্রযোজ্য এবং 19b-তে প্রাপকের SSN ও 19c-তে তারিখ দেওয়া বাধ্যতামূলক',
        },
        {
          textEn: 'Line 22 stays blank (Reserved); Jury duty pay repaid (24a), Discrimination/Whistleblower legal fees (24h/24i), Form 2555 Housing (24j) & 1041 K-1 §67(e) (24k) sum into Line 25',
          textBn: 'Line 22 সংরক্ষিত (খালি); জুরি ডিউটি ফেরত (24a), উকিল ফি (24h/24i), Form 2555 হাউজিং (24j) ও 1041 K-1 §67(e) (24k) যোগ হয়ে Line 25-এ বসে',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Civilian taxpayers moving >50 miles for a new W-2 job can deduct moving expenses on Line 14 using Form 3903',
          textBn: 'সাধারণ চাকরিজীবীরা ৫০+ মাইল দূরে মুভ করলে Form 3903 দিয়ে Line 14-এ খরচ বাদ দিতে পারেন',
        },
        {
          textEn: 'Married Filing Separately (MFS) filers who lived with their spouse for part of the year still get the $2,500 Line 21 Student Loan Interest deduction',
          textBn: 'MFS ফাইলাররা বছরের কিছু সময় একসাথে থাকলেও Line 21-এ $2,500 স্টুডেন্ট লোন সুদ বাদ দিতে পারেন',
        },
        {
          textEn: 'Regular W-2 employees can deduct home office and work uniform costs on Schedule 1 Line 12 with Form 2106',
          textBn: 'সাধারণ W-2 কর্মচারীরা অফিস ইউনিফর্ম ও হোম অফিসের খরচ Form 2106 দিয়ে Line 12-এ বাদ দিতে পারেন',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Sch 1 Part II Preparer Traps',
        'Auditing Schedule 1 Part II entries (Lines 11–26) for preparer errors, which rules are ACCURATE? Select all that apply.',
        'Schedule 1 Part II (Lines 11–26) অডিট করার সময় নিচের কোন নিয়মগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Never double-deduct W-2 Code W HSA; keep 1099-INT Box 1 gross on Line 2b and deduct Box 2 on Line 18; pre-2019 Alimony requires 19b SSN & 19c Date; and specialized 24a–24k adjustments sum into Line 25 (Line 22 stays blank). Civilian Form 3903, MFS Student Loan Interest, and general W-2 Form 2106 are invalid.',
        'উত্তর: Code W HSA দুবার বাদ দেওয়া যায় না; 1099-INT Box 2 আলাদা করে Line 18-এ বসে; Pre-2019 Alimony-তে SSN/তারিখ লাগে এবং 24a–24k যোগ হয়ে Line 25-এ যায়।',
        'Double-check these high-frequency traps: MFS = $0 Student Loan Interest, Civilian Move = $0 Form 3903, W-2 Code W = no double deduction.',
        'তিনটি বড় ফাঁদ: MFS-এ স্টুডেন্ট লোন $0, বেসরকারি মুভিং $0, আর W-2 Code W দুবার বাদ দেওয়া যায় না।'
      );
    },
  },

  // Foreign Income Multi 1: FEIE (Form 2555) Qualification, Tax-Stacking & Side Effects
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: '2026 FEIE cap is $132,900 per qualifying individual ($265,800 combined MFJ if both work abroad), prorated for partial qualifying years',
          textBn: '২০২৬ FEIE সীমা জনপ্রতি $132,900 ($265,800 দম্পতি) এবং আংশিক বছরে দিনের অনুপাতে প্রোরেট হয়',
        },
        {
          textEn: 'Income remaining above FEIE uses the Tax-Stacking Worksheet (taxed at higher marginal rates, NOT starting at 10%)',
          textBn: 'FEIE বাদ দিয়ে বাকি আয়ে Tax-Stacking ওয়ার্কশিট অনুযায়ী ওপরের উচ্চ ট্যাক্স রেট বসে',
        },
        {
          textEn: 'Claiming FEIE does NOT eliminate 15.3% SE tax, blocks EITC/refundable ACTC, and revoking FEIE bars re-election for 5 years',
          textBn: 'FEIE নিলে ১৫.৩% SE ট্যাক্স মাফ হয় না, EITC/ACTC বন্ধ হয় এবং বাতিল করলে ৫ বছর আর নেওয়া যায় না',
        },
        {
          textEn: 'Both Form 2555 (FEIE) and Form 1116 (FTC) can be used on the same return ONLY for DIFFERENT income (e.g., FEIE on foreign salary + FTC on bank interest)',
          textBn: 'ভিন্ন ভিন্ন আয়ের ক্ষেত্রে (যেমন বেতনে FEIE ও সুদে FTC) একই রিটার্নে Form 2555 ও 1116 দুটোই ব্যবহার করা যায়',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Foreign bank interest, foreign dividends, and Social Security benefits qualify for the $132,900 Form 2555 exclusion',
          textBn: 'বিদেশি ব্যাংকের সুদ, ডিভিডেন্ড ও পেনশনও Form 2555-এ $132,900 ছাড় পায়',
        },
        {
          textEn: 'Foreign taxes paid on income excluded under Form 2555 can also be claimed as a Foreign Tax Credit on Form 1116',
          textBn: 'Form 2555 দিয়ে বাদ দেওয়া আয়ের ওপর দেওয়া বিদেশি ট্যাক্স দিয়ে Form 1116 FTC-ও নেওয়া যায়',
        },
        {
          textEn: 'Home purchase costs, mortgage principal, and telephone bills qualify for the Foreign Housing Exclusion',
          textBn: 'বাড়ি কেনার খরচ, মর্টগেজের আসল ও ফোনের বিল Foreign Housing ছাড়ে গণ্য হয়',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Form 1040 & IRS',
        'Multi-Select · FEIE 2555 & Housing Rules',
        'Auditing a 2026 Form 2555 (FEIE & Foreign Housing) tax return, which statements are TRUE? Select all that apply.',
        '২০২৬ Form 2555 (FEIE ও হাউজিং) রিটার্ন যাচাই করার সময় নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 2026 FEIE caps at $132,900 ($265,800 MFJ) prorated; remaining income stacks at higher brackets; SE tax/5-yr revocation/EITC-ACTC traps apply; and FEIE + FTC may coexist only on separate income streams. Interest/dividends, double-dipping FTC, and mortgage principal/phone bills are ineligible.',
        'উত্তর: ২০২৬ সীমা $132,900, বাকি আয়ে Tax-Stacking, SE ট্যাক্স/EITC/৫-বছরের ফাঁদ থাকে এবং ভিন্ন আয়ে FEIE+FTC একসাথে চলে। সুদ, মর্টগেজ বা ডাবল ক্রেডিট অবৈধ।',
        'Verify 330+ days abroad (Physical Presence) or full-year Bona Fide Residence + physical work location.',
        'অবশ্যই বিদেশে ৩৩০+ দিন বা পুরো বছরের অবস্থান এবং কাজ করার স্থান যাচাই করুন।'
      );
    },
  },

  // Foreign Income Multi 2: FTC (Form 1116) Categories, Eligible Taxes & International Reporting
  {
    topic: 'foreign-income',
    session: 'Form 1040 & IRS',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        {
          textEn: 'Use SEPARATE Forms 1116 for distinct income categories (Passive, General, Foreign Branch, Treaty-Resourced, Section 951A)',
          textBn: 'আলাদা আয়ের ক্যাটাগরির (Passive, General, Foreign Branch ইত্যাদি) জন্য আলাদা আলাদা Form 1116 করতে হয়',
        },
        {
          textEn: 'Taxpayers living inside the U.S. (e.g., Texas) may claim FTC for foreign income tax withheld on foreign bank interest',
          textBn: 'আমেরিকায় (যেমন টেক্সাসে) বসবাস করেও বিদেশি ব্যাংক সুদের কাটা ট্যাক্সে FTC নেওয়া যায়',
        },
        {
          textEn: 'Foreign individual income tax, salary withholding, and dividend/interest tax qualify for FTC; VAT, sales tax, property tax, and customs duties do NOT',
          textBn: 'বিদেশি আয়কর ও সুদ/ডিভিডেন্ডে কাটা ট্যাক্স FTC-তে আসে; কিন্তু VAT, সেলস ট্যাক্স, প্রোপার্টি ট্যাক্স ও শুল্ক আসে না',
        },
        {
          textEn: 'FBAR (FinCEN 114 > $10k) and Form 8938 are separate filings — filing Form 1040 or FEIE does NOT satisfy them (watch Form 3520, 5471, 8621 too!)',
          textBn: 'FBAR (FinCEN 114 >$10k) ও Form 8938 আলাদা ফাইলিং—1040 বা FEIE ফাইল করলেই এগুলো মাফ হয় না',
        },
      ];
      const distractorPool = [
        {
          textEn: 'Combine foreign bank interest and foreign salary onto a single General-category Form 1116 to maximize the credit',
          textBn: 'বেশি ক্রেডিট পেতে বিদেশি ব্যাংক সুদ ও বেতন একই Form 1116-এ যোগ করে দেবেন',
        },
        {
          textEn: 'Foreign VAT, property tax, and foreign customs duties qualify dollar-for-dollar on Form 1116',
          textBn: 'বিদেশি VAT, প্রোপার্টি ট্যাক্স ও কাস্টমস শুল্কের ওপর Form 1116 ক্রেডিট পাওয়া যায়',
        },
        {
          textEn: 'FTC carryback is 5 years and carryforward is 2 years regardless of income category',
          textBn: 'অব্যবহৃত FTC ৫ বছর ব্যাক ও ২ বছর ফরওয়ার্ড হয়',
        },
      ];
      return buildMultiQuestion(
        uid,
        'Form 1040 & IRS',
        'Multi-Select · FTC Baskets, Eligible Taxes & FBAR',
        'Reviewing Foreign Tax Credit (Form 1116) and International Reporting compliance, which rules are ACCURATE? Select all that apply.',
        'Form 1116 (FTC) এবং আন্তর্জাতিক রিপোর্টিং নিয়ম নিয়ে নিচের কোন তথ্যগুলো সঠিক? সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Separate Forms 1116 per basket (never mix Passive & General); U.S. residents can claim FTC; only net income/withholding taxes qualify (not VAT/property tax/customs); unused credits carry back 1 yr / forward 10 yrs; and FBAR/8938 apply separately from Form 1040/FEIE.',
        'উত্তর: প্রতিটি বাস্কেটের জন্য আলাদা Form 1116 লাগে; আমেরিকায় বসেও FTC মেলে; VAT/প্রোপার্টি ট্যাক্স বাদ; এবং FBAR/8938 আলাদাভাবে ফাইল করতে হয়।',
        'Compare Complete Methods (FEIE vs FTC vs Combined) on overall tax, SE tax, EITC/ACTC & carryovers — never pick solely on largest exclusion.',
        'শুধু বড় অঙ্ক দেখে নয়, বরং সামগ্রিক ট্যাক্স, ACTC ও ক্যারীওভার মিলিয়ে FEIE, FTC বা Combined পদ্ধতি বেছে নিন।'
      );
    },
  },
];
