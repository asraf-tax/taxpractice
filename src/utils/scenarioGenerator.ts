import { PracticeQA } from '../data/practiceQuestionsData';
import {
  EXTRA_TOPIC_MULTIS,
  EXTRA_TOPIC_SINGLES,
  GeneratorFn,
  SessionScope,
  TOPIC_FOCUS_OPTIONS,
  TopicFocus,
} from './topicGenerators';
import { TAXATLAS_MULTIS, TAXATLAS_SINGLES } from './taxAtlasGenerators';
import {
  SESSIONS_01_02_03_MULTIS,
  SESSIONS_01_02_03_SINGLES,
  SESSIONS_01_02_03_TAGGED_MULTIS,
  SESSIONS_01_02_03_TAGGED_SINGLES,
} from './sessions010203Generators';

export type { GeneratorFn, SessionScope, TopicFocus };
export { TOPIC_FOCUS_OPTIONS };

const CLIENT_NAMES = [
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
  session: 'Session 05' | 'Session 04' | 'Schedule 1' | 'Payroll',
  topicTag: string,
  questionEn: string,
  questionBn: string,
  choices: RawChoice[],
  answerEn: string,
  answerBn: string,
  proSeriesTipEn: string,
  proSeriesTipBn: string
): PracticeQA {
  // Ensure unique text options and shuffle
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
  session: 'Session 05' | 'Session 04' | 'Schedule 1' | 'Payroll',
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
    isMultiSelect: true,
    correctIndices,
    answerEn,
    answerBn,
    proSeriesTipEn,
    proSeriesTipBn,
  };
}


const SESSION_05_GENERATORS: GeneratorFn[] = [
  // 1. Multi-W-2 Line 1a
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const w1 = randInt(22000, 68000, 500);
    const w2 = randInt(4500, 19500, 500);
    const total = w1 + w2;
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1a · Form W-2',
      `Client ${name} worked two jobs in 2026 and brings two Form W-2s. Job 1 Box 1 = ${fmt(w1)} and Job 2 Box 1 = ${fmt(w2)}. Where and how much goes on Form 1040?`,
      `ক্লায়েন্ট ${name} ২০২৬ সালে দুটি চাকরি করেছেন। ১ম W-2 Box 1 = ${fmt(w1)} এবং ২য় W-2 Box 1 = ${fmt(w2)}। Form 1040-এর কোন লাইনে কত বসবে?`,
      [
        { textEn: `Line 1a (${fmt(total)})`, textBn: `Line 1a (${fmt(total)})`, isCorrect: true },
        { textEn: `Line 1a (${fmt(w1)}) and Line 1b (${fmt(w2)})`, textBn: `Line 1a (${fmt(w1)}) এবং Line 1b (${fmt(w2)})`, isCorrect: false },
        { textEn: `Line 1h (${fmt(total)})`, textBn: `Line 1h (${fmt(total)})`, isCorrect: false },
        { textEn: `Line 8 via Schedule 1 (${fmt(total)})`, textBn: `Schedule 1 হয়ে Line 8 (${fmt(total)})`, isCorrect: false },
      ],
      `Answer: Line 1a (${fmt(total)}). All regular Form W-2 Box 1 wages combine on Form 1040 Line 1a.`,
      `উত্তর: Line 1a (${fmt(total)})। সবগুলো Form W-2-এর Box 1-এর বেতন যোগ হয়ে Line 1a-তে বসে।`,
      'Enter both W-2s in ProSeries; Box 1 totals flow automatically onto Line 1a.',
      'ProSeries-এ দুটি W-2 আলাদাভাবে ইনপুট দিলে Box 1 অটো যোগ হয়ে Line 1a-তে যাবে।'
    );
  },

  // 2. Missing W-2 -> Form 4852
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const place = pick(['a cafe', 'a retail store', 'a warehouse', 'a clinic']);
    const month = pick(['May', 'July', 'August', 'September']);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1a · Missing W-2',
      `Client ${name} worked at ${place} until ${month} 2026, but never received their Form W-2. What should the taxpayer do first and what substitute form may be needed?`,
      `ক্লায়েন্ট ${name} ২০২৬ সালের ${month} পর্যন্ত একটি প্রতিষ্ঠানে কাজ করলেও Form W-2 পাননি। শিট অনুযায়ী প্রথমে কী করবেন এবং শেষ পর্যন্ত কোন ফর্ম লাগতে পারে?`,
      [
        {
          textEn: 'Contact the employer first; if still not received, use Form 4852 (Substitute for Form W-2)',
          textBn: 'আগে Employer-এর সাথে যোগাযোগ করা; তাতেও না পেলে Form 4852 (Substitute for Form W-2) ব্যবহার করা',
          isCorrect: true,
        },
        { textEn: 'Report the wages on Line 1b without any form', textBn: 'কোনো ফর্ম ছাড়াই Line 1b-তে বসানো', isCorrect: false },
        { textEn: 'Enter the pay on Schedule C as 1099-NEC income', textBn: 'Schedule C-তে 1099-NEC হিসেবে বসানো', isCorrect: false },
        { textEn: 'Wait until October 15 and skip reporting', textBn: 'রিপোর্ট বাদ দেওয়া', isCorrect: false },
      ],
      'Answer: Contact the employer first; if still not received, use Form 4852, Substitute for Form W-2.',
      'উত্তর: প্রথমে নিয়োগকর্তার সাথে যোগাযোগ করবেন; তাতেও না পেলে W-2-এর বিকল্প হিসেবে Form 4852 ব্যবহার করবেন।',
      'Use Form 4852 in ProSeries when a W-2 cannot be obtained from the employer.',
      'এমপ্লয়ারের কাছ থেকে W-2 না পাওয়া গেলে ProSeries-এ Form 4852 ব্যবহার করবেন।'
    );
  },

  // 3. Household employee wages without W-2 -> Line 1b
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const role = pick(['nanny', 'housekeeper']);
    const amt = randInt(900, 2500, 100);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1b · Household Wages',
      `Client ${name} worked as a ${role} for a family in 2026 and received ${fmt(amt)}, and the employer did not issue a Form W-2. Where is this reported?`,
      `ক্লায়েন্ট ${name} এক পরিবারের বাসায় ${role} হিসেবে কাজ করে ${fmt(amt)} পেয়েছেন, কিন্তু মালিক কোনো Form W-2 দেননি। এটি কোন লাইনে বসবে?`,
      [
        { textEn: `Line 1b (${fmt(amt)})`, textBn: `Line 1b (${fmt(amt)})`, isCorrect: true },
        { textEn: `Line 1a (${fmt(amt)})`, textBn: `Line 1a (${fmt(amt)})`, isCorrect: false },
        { textEn: `Line 1c (${fmt(amt)})`, textBn: `Line 1c (${fmt(amt)})`, isCorrect: false },
        { textEn: `Line 1g (${fmt(amt)})`, textBn: `Line 1g (${fmt(amt)})`, isCorrect: false },
      ],
      `Answer: Line 1b (${fmt(amt)}). Household employee wages not reported on W-2 (like nanny/housekeeper without W-2) go on Line 1b.`,
      `উত্তর: Line 1b (${fmt(amt)})। W-2 ছাড়া বাসার কাজের (nanny/housekeeper) মজুরি Line 1b-তে বসে।`,
      'Remember: 1b = Basa / Babysitter wages without W-2.',
      'ট্রিক: 1b = বাসার কাজ বা Babysitter-এর আয় (W-2 ছাড়া)।'
    );
  },

  // 4. Unreported Cash Tips -> Line 1c
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const w2 = randInt(20000, 38000, 1000);
    const cashTips = randInt(700, 3400, 100);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1c · Unreported Tips',
      `Client ${name} works at a restaurant. Their W-2 Box 1 shows ${fmt(w2)}, and they received ${fmt(cashTips)} in cash tips not included in W-2 Box 1. How should these be reported?`,
      `ক্লায়েন্ট ${name} রেস্টুরেন্টে কাজ করেন। তাঁর W-2 Box 1-এ ${fmt(w2)} আছে এবং W-2 Box 1-এ না থাকা ${fmt(cashTips)} ক্যাশ টিপস পেয়েছেন। কীভাবে রিপোর্ট হবে?`,
      [
        { textEn: `${fmt(w2)} on Line 1a and ${fmt(cashTips)} on Line 1c`, textBn: `Line 1a-তে ${fmt(w2)} এবং Line 1c-তে ${fmt(cashTips)}`, isCorrect: true },
        { textEn: `${fmt(w2 + cashTips)} all on Line 1a`, textBn: `পুরো ${fmt(w2 + cashTips)} Line 1a-তে`, isCorrect: false },
        { textEn: `${fmt(cashTips)} on Line 8`, textBn: `${fmt(cashTips)} Line 8-এ`, isCorrect: false },
        { textEn: `${fmt(cashTips)} on Line 2b`, textBn: `${fmt(cashTips)} Line 2b-তে`, isCorrect: false },
      ],
      `Answer: ${fmt(w2)} on Line 1a and ${fmt(cashTips)} on Line 1c. Tips not included in W-2 Box 1 belong on Line 1c.`,
      `উত্তর: Line 1a-তে ${fmt(w2)} এবং Line 1c-তে ${fmt(cashTips)}। W-2 Box 1-এ না আসা টিপস Line 1c-তে যায়।`,
      'Both Line 1a and Line 1c combine into Line 1z.',
      'Line 1a ও Line 1c দুটিই যোগ হয়ে Line 1z-এ যাবে।'
    );
  },

  // 5. Medicaid Waiver -> Line 1d
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const amt = randInt(8000, 26000, 1000);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1d · Medicaid Waiver',
      `Client ${name} received ${fmt(amt)} in Medicaid waiver payments as a care-provider, and no W-2 was issued. Which line handles this?`,
      `ক্লায়েন্ট ${name} কেয়ার-প্রোভাইডার হিসেবে W-2 ছাড়া ${fmt(amt)} Medicaid waiver পেমেন্ট পেয়েছেন। কোন লাইন ব্যবহার হবে?`,
      [
        { textEn: 'Line 1d — taxability depends on facts', textBn: 'Line 1d — করযোগ্যতা বাস্তব পরিস্থিতির (facts) ওপর নির্ভর করে', isCorrect: true },
        { textEn: 'Line 1a — always 100% taxable', textBn: 'Line 1a — সবসময় ১০০% করযোগ্য', isCorrect: false },
        { textEn: 'Line 6a — Social Security benefits', textBn: 'Line 6a — সোশ্যাল সিকিউরিটি', isCorrect: false },
        { textEn: 'Line 4a — IRA distributions', textBn: 'Line 4a — IRA ডিস্ট্রিবিউশন', isCorrect: false },
      ],
      `Answer: Line 1d. Medicaid waiver payments not reported on W-2 go on Line 1d, and taxability depends on facts.`,
      `উত্তর: Line 1d। W-2 ছাড়া Medicaid waiver payments Line 1d-তে বসে এবং পরিস্থিতি অনুযায়ী করযোগ্যতা নির্ধারিত হয়।`,
      'Verify care-provider facts in ProSeries before marking the amount taxable.',
      'ProSeries-এ ইনপুটের আগে কেয়ার-প্রোভাইডার সংক্রান্ত তথ্য (facts) যাচাই করবেন।'
    );
  },

  // 6. Form 2441 -> Line 1e & Form 8839 -> Line 1f
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const isCare = Math.random() > 0.5;
    const amt = randInt(800, 4200, 100);
    if (isCare) {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 1e · Form 2441',
        `Client ${name} received employer dependent care benefits. After completing Form 2441, ${fmt(amt)} is taxable. Where does ${fmt(amt)} flow on Form 1040?`,
        `ক্লায়েন্ট ${name} অফিস থেকে dependent care benefits পেয়েছেন এবং Form 2441 পূরণের পর ${fmt(amt)} করযোগ্য হয়েছে। এটি Form 1040-এর কোন লাইনে যাবে?`,
        [
          { textEn: `Line 1e (${fmt(amt)})`, textBn: `Line 1e (${fmt(amt)})`, isCorrect: true },
          { textEn: `Line 1f (${fmt(amt)})`, textBn: `Line 1f (${fmt(amt)})`, isCorrect: false },
          { textEn: `Line 1g (${fmt(amt)})`, textBn: `Line 1g (${fmt(amt)})`, isCorrect: false },
          { textEn: `Line 3b (${fmt(amt)})`, textBn: `Line 3b (${fmt(amt)})`, isCorrect: false },
        ],
        `Answer: Line 1e (${fmt(amt)}). Taxable dependent care benefits usually come from Form 2441.`,
        `উত্তর: Line 1e (${fmt(amt)})। করযোগ্য dependent care benefits সাধারণত Form 2441 থেকে Line 1e-তে আসে।`,
        'Hook: 1e = dEpendent Care (Form 2441).',
        'মনে রাখার ট্রিক: 1e = dEpendent Care (Form 2441)।'
      );
    }
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1f · Form 8839',
      `Client ${name} adopted a child and received employer-provided adoption benefits. Form 8839 calculates ${fmt(amt)} as taxable. Which line receives this?`,
      `ক্লায়েন্ট ${name} সন্তান দত্তক নিয়েছেন এবং অফিসের দেওয়া adoption benefits থেকে Form 8839 অনুযায়ী ${fmt(amt)} করযোগ্য হয়েছে। এটি কোন লাইনে বসবে?`,
      [
        { textEn: `Line 1f (${fmt(amt)})`, textBn: `Line 1f (${fmt(amt)})`, isCorrect: true },
        { textEn: `Line 1e (${fmt(amt)})`, textBn: `Line 1e (${fmt(amt)})`, isCorrect: false },
        { textEn: `Line 1b (${fmt(amt)})`, textBn: `Line 1b (${fmt(amt)})`, isCorrect: false },
        { textEn: `Line 1g (${fmt(amt)})`, textBn: `Line 1g (${fmt(amt)})`, isCorrect: false },
      ],
      `Answer: Line 1f (${fmt(amt)}). Employer-provided adoption benefits usually come from Form 8839.`,
      `উত্তর: Line 1f (${fmt(amt)})। Employer-provided adoption benefits সাধারণত Form 8839 থেকে Line 1f-তে আসে।`,
      'Hook: 1f = Family adoption (Form 8839).',
      'মনে রাখার ট্রিক: 1f = Family দত্তক নেওয়া (Form 8839)।'
    );
  },

  // 7. Form 8919 -> Line 1g
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const amt = randInt(14000, 44000, 1000);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1g · Form 8919',
      `Client ${name} earned ${fmt(amt)} working employee hours under direct supervision, but the employer treated ${name} as a contractor instead of an employee. Which form and line apply?`,
      `ক্লায়েন্ট ${name} মালিকের অধীনে কর্মচারীর মতো কাজ করে ${fmt(amt)} আয় করলেও মালিক তাঁকে contractor হিসেবে দেখিয়েছেন। এটি কোন ফর্ম ও লাইনে যাবে?`,
      [
        { textEn: 'Form 8919 -> Line 1g', textBn: 'Form 8919 -> Line 1g', isCorrect: true },
        { textEn: 'Schedule C -> Line 8', textBn: 'Schedule C -> Line 8', isCorrect: false },
        { textEn: 'Form 4852 -> Line 1a', textBn: 'Form 4852 -> Line 1a', isCorrect: false },
        { textEn: 'Form 2441 -> Line 1e', textBn: 'Form 2441 -> Line 1e', isCorrect: false },
      ],
      `Answer: Form 8919 -> Line 1g. Line 1g is used when a worker was treated as a contractor but should be an employee.`,
      `উত্তর: Form 8919 -> Line 1g। কর্মীকে contractor হিসেবে দেখানো হলেও আসলে employee হওয়ার কথা থাকলে Form 8919 দিয়ে Line 1g-তে বসানো হয়।`,
      'Hook: 1g = Galti (misclassified worker fixed via Form 8919).',
      'মনে রাখার ট্রিক: 1g = Galti বা ভুল ঠিক করা (Form 8919)।'
    );
  },

  // 8. Line 1z calculation with 1i Combat Pay trap
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const l1a = randInt(32000, 62000, 1000);
    const l1c = randInt(800, 2800, 200);
    const l1h = randInt(400, 1600, 200);
    const l1i = randInt(10000, 24000, 1000);
    const ans = l1a + l1c + l1h;
    return buildQuestion(
      uid,
      'Session 05',
      'Line 1i & 1z · Total Earned Income',
      `Military client ${name} has Line 1a = ${fmt(l1a)}, Line 1c = ${fmt(l1c)}, Line 1h = ${fmt(l1h)}, and elects ${fmt(l1i)} nontaxable combat pay on Line 1i. What is Line 1z?`,
      `সামরিক ক্লায়েন্ট ${name}-এর Line 1a = ${fmt(l1a)}, Line 1c = ${fmt(l1c)}, Line 1h = ${fmt(l1h)} এবং Line 1i-তে ${fmt(l1i)} nontaxable combat pay election রয়েছে। Line 1z কত হবে?`,
      [
        { textEn: fmt(ans), textBn: fmt(ans), isCorrect: true },
        { textEn: fmt(ans + l1i), textBn: fmt(ans + l1i), isCorrect: false },
        { textEn: fmt(l1a), textBn: fmt(l1a), isCorrect: false },
        { textEn: fmt(l1a + l1i), textBn: fmt(l1a + l1i), isCorrect: false },
      ],
      `Answer: ${fmt(ans)}. Line 1z is the total of lines 1a through 1h ONLY (${fmt(l1a)} + ${fmt(l1c)} + ${fmt(l1h)}). Line 1i is excluded.`,
      `উত্তর: ${fmt(ans)}। Line 1z-এ কেবল 1a থেকে 1h যোগ হয়—Line 1i (Nontaxable combat pay election) যোগ হয় না।`,
      'Always verify 1i is NOT added into 1z on Form 1040.',
      'সবসময় মিলিয়ে নেবেন যেন Line 1i কখনো 1z-এ যোগ না হয়।'
    );
  },

  // 9. 1099-NEC Chef's Insight Trap
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const amt = randInt(9000, 48000, 1000);
    return buildQuestion(
      uid,
      'Session 05',
      'Chef’s Insight · 1099-NEC Path',
      `Client ${name} hands you a Form 1099-NEC for ${fmt(amt)} in contractor income. Where does this go?`,
      `ক্লায়েন্ট ${name} কন্ট্রাক্টর আয়ের ${fmt(amt)}-এর একটি Form 1099-NEC দিয়েছেন। এটি কোথায় যাবে?`,
      [
        { textEn: 'Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8', textBn: 'Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8', isCorrect: true },
        { textEn: 'Directly onto Form 1040 Line 1a', textBn: 'সরাসরি Form 1040 Line 1a-তে', isCorrect: false },
        { textEn: 'Form 1040 Line 1h', textBn: 'Form 1040 Line 1h-তে', isCorrect: false },
        { textEn: 'Schedule B -> Line 2b', textBn: 'Schedule B -> Line 2b-তে', isCorrect: false },
      ],
      `Answer: Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8. Per Chef’s Insight, never put 1099-NEC contractor income on Line 1a.`,
      `উত্তর: Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8। Chef’s Insight অনুযায়ী 1099-NEC কখনোই Line 1a-তে দেবেন না।`,
      'In ProSeries, enter 1099-NEC inside Schedule C, never in the W-2 screen.',
      'ProSeries-এ 1099-NEC সবসময় Schedule C-তে ইনপুট দেবেন।'
    );
  },

  // 10. Interest 2a/2b & Schedule B Trigger
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const muni = randInt(150, 650, 50);
    const bankInt = randInt(600, 1300, 100);
    const foreignInt = randInt(300, 900, 100);
    const totalTaxable = bankInt + foreignInt;
    const needsSchB = totalTaxable > 1500;
    return buildQuestion(
      uid,
      'Session 05',
      'Line 2a/2b & Schedule B',
      `Client ${name} has ${fmt(muni)} municipal bond interest, ${fmt(bankInt)} U.S. bank interest (1099-INT), and ${fmt(foreignInt)} foreign bank interest (statement only, no 1099). What goes on 2a, 2b, and is Schedule B needed for interest?`,
      `ক্লায়েন্ট ${name}-এর ${fmt(muni)} মিউনিসিপ্যাল বন্ড সুদ, ${fmt(bankInt)} U.S. ব্যাংক সুদ (1099-INT) এবং ${fmt(foreignInt)} বিদেশি ব্যাংক সুদ (1099 ছাড়া) আছে। 2a, 2b কত হবে এবং Schedule B লাগবে কি?`,
      [
        {
          textEn: `2a = ${fmt(muni)}, 2b = ${fmt(totalTaxable)}, Schedule B: ${needsSchB ? 'Yes (exceeds $1,500)' : 'Not triggered by $1,500 interest rule (unless Other Conditions apply)'}`,
          textBn: `2a = ${fmt(muni)}, 2b = ${fmt(totalTaxable)}, Schedule B: ${needsSchB ? 'লাগবে ($1,500-এর বেশি)' : '$1,500-এর সীমায় লাগছে না (তবে Other Conditions থাকলে লাগবে)'}`,
          isCorrect: true,
        },
        {
          textEn: `2a = ${fmt(muni)}, 2b = ${fmt(bankInt)} (omit foreign interest without 1099)`,
          textBn: `2a = ${fmt(muni)}, 2b = ${fmt(bankInt)} (1099 ছাড়া বিদেশি সুদ বাদ)`,
          isCorrect: false,
        },
        {
          textEn: `2a = $0, 2b = ${fmt(totalTaxable + muni)}`,
          textBn: `2a = $0, 2b = ${fmt(totalTaxable + muni)}`,
          isCorrect: false,
        },
        {
          textEn: `2a = ${fmt(muni + foreignInt)}, 2b = ${fmt(bankInt)}`,
          textBn: `2a = ${fmt(muni + foreignInt)}, 2b = ${fmt(bankInt)}`,
          isCorrect: false,
        },
      ],
      `Answer: 2a = ${fmt(muni)}, 2b = ${fmt(totalTaxable)} (foreign bank interest is taxable on 2b even without a 1099). Schedule B interest trigger is > $1,500 (also note receiving tax-exempt interest is listed under Other Conditions).`,
      `উত্তর: 2a = ${fmt(muni)}, 2b = ${fmt(totalTaxable)} (1099 না থাকলেও বিদেশি ব্যাংকের সুদ 2b-তে বসে)। করযোগ্য সুদ $1,500-এর বেশি হলে (বা Other Conditions-এ tax-exempt সুদ থাকায়) Schedule B যুক্ত হয়।`,
      'Always include foreign bank interest from foreign statements on Line 2b.',
      'বিদেশি ব্যাংকের 1099 না থাকলেও স্টেটমেন্ট দেখে সুদ Line 2b-তে বসাবেন।'
    );
  },

  // 11. Foreign Account Schedule B > $10,000
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const smallInt = randInt(150, 850, 50);
    const over10k = Math.random() > 0.4;
    const acctVal = over10k ? randInt(11500, 48000, 500) : randInt(2500, 9000, 500);
    return buildQuestion(
      uid,
      'Session 05',
      'Schedule B · Foreign Accounts',
      `Client ${name} earned only ${fmt(smallInt)} bank interest and $0 dividends, but had authority over a foreign financial account worth ${fmt(acctVal)} during the year. Does the $10,000 foreign account rule trigger Schedule B?`,
      `ক্লায়েন্ট ${name}-এর ব্যাংক সুদ মাত্র ${fmt(smallInt)} ও ডিভিডেন্ড $0, কিন্তু বছরের একসময় ${fmt(acctVal)} মূল্যের বিদেশি আর্থিক অ্যাকাউন্ট ছিল। $10,000-এর নিয়মে কি Schedule B লাগবে?`,
      [
        {
          textEn: over10k
            ? `Yes — foreign financial accounts worth more than $10,000 require Schedule B`
            : `No — interest is under $1,500 and foreign account (${fmt(acctVal)}) is not over $10,000`,
          textBn: over10k
            ? `হ্যাঁ — বিদেশি আর্থিক অ্যাকাউন্ট $10,000-এর বেশি হওয়ায় Schedule B লাগবে`
            : `না — সুদ $1,500-এর নিচে এবং বিদেশি অ্যাকাউন্ট (${fmt(acctVal)}) $10,000-এর বেশি নয়`,
          isCorrect: true,
        },
        {
          textEn: over10k
            ? 'No — because taxable interest is under $1,500'
            : 'Yes — any foreign account over $1,500 requires Schedule B',
          textBn: over10k
            ? 'না — কারণ সুদ $1,500-এর কম'
            : 'হ্যাঁ — $1,500-এর বেশি বিদেশি অ্যাকাউন্টেই Schedule B লাগে',
          isCorrect: false,
        },
        { textEn: 'Only if dividends exceed $10,000', textBn: 'শুধু ডিভিডেন্ড $10,000-এর বেশি হলে', isCorrect: false },
        { textEn: 'Foreign accounts are reported on Line 1h', textBn: 'বিদেশি অ্যাকাউন্ট Line 1h-তে বসে', isCorrect: false },
      ],
      `Answer: ${over10k ? 'Yes' : 'No'}. Schedule B is triggered if foreign financial accounts exceed $10,000 at any point during the year (or interest/dividends exceed $1,500).`,
      `উত্তর: ${over10k ? 'হ্যাঁ' : 'না'}। বছরের যেকোনো সময় বিদেশি আর্থিক অ্যাকাউন্টের মূল্য $10,000-এর বেশি হলে (অথবা সুদ/ডিভিডেন্ড $1,500-এর বেশি হলে) Schedule B লাগে।`,
      'Check foreign account balance thresholds carefully in ProSeries.',
      'ProSeries-এ বিদেশি অ্যাকাউন্টের $10,000 সীমাটি ভালো করে চেক করবেন।'
    );
  },

  // 12. Dividends 3a / 3b Double-Count Trap
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const ord = randInt(1200, 5600, 200);
    const qual = randInt(400, ord - 200, 200);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 3a/3b · Dividend Trap',
      `Client ${name}'s Form 1099-DIV shows Ordinary dividends = ${fmt(ord)} and Qualified dividends = ${fmt(qual)}. How much from Line 3 flows into Line 9 Total Income?`,
      `ক্লায়েন্ট ${name}-এর Form 1099-DIV-এ Ordinary dividends = ${fmt(ord)} এবং Qualified dividends = ${fmt(qual)} লেখা আছে। Line 3 থেকে মোট কত টাকা Line 9-এ যোগ হবে?`,
      [
        {
          textEn: `${fmt(ord)} (Line 3b only — 3a is already inside 3b)`,
          textBn: `${fmt(ord)} (শুধু Line 3b — 3a এর ভেতরেই আছে)`,
          isCorrect: true,
        },
        {
          textEn: `${fmt(ord + qual)} (both 3a and 3b added)`,
          textBn: `${fmt(ord + qual)} (3a ও 3b দুটোই যোগ করে)`,
          isCorrect: false,
        },
        { textEn: `${fmt(qual)} (Line 3a only)`, textBn: `${fmt(qual)} (শুধু Line 3a)`, isCorrect: false },
        { textEn: `${fmt(ord - qual)} (difference)`, textBn: `${fmt(ord - qual)} (পার্থক্য)`, isCorrect: false },
      ],
      `Answer: ${fmt(ord)} (Line 3b only). Per Chef’s Insight, Line 3a is NOT added separately because qualified dividends are already included in Line 3b.`,
      `উত্তর: ${fmt(ord)} (শুধু Line 3b)। Chef’s Insight অনুযায়ী Line 3a আলাদাভাবে যোগ হয় না, কারণ তা Line 3b-এর ভেতরেই থাকে।`,
      `Note: If ordinary dividends (${fmt(ord)}) exceed $1,500, Schedule B is also required.`,
      `নোট: Ordinary dividends (${fmt(ord)}) $1,500-এর বেশি হলে Schedule B লাগবে।`
    );
  },

  // 13. Child's Dividend Form 8814 vs Own Return
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const use8814 = Math.random() > 0.5;
    const divAmt = randInt(1400, 3200, 100);
    return buildQuestion(
      uid,
      'Session 05',
      'Line 3C · Child’s Dividend',
      `Client ${name}’s child has ${fmt(divAmt)} in dividends on a 1099-DIV, and the parent ${
        use8814 ? 'USES Form 8814' : 'does NOT use Form 8814'
      }. How should this be handled?`,
      `ক্লায়েন্ট ${name}-এর সন্তানের নামে ${fmt(divAmt)} ডিভিডেন্ড আছে এবং বাবা-মা ${
        use8814 ? 'Form 8814 ব্যবহার করছেন' : 'Form 8814 ব্যবহার করছেন না'
      }। এক্ষেত্রে নিয়ম কী?`,
      [
        {
          textEn: use8814
            ? 'Calculate on Form 8814, transfer final result to 3a/3b, and check Box 3C'
            : 'Child must file their own tax return; do NOT include child’s dividends on parent’s return',
          textBn: use8814
            ? 'Form 8814-এ হিসাব করে চূড়ান্ত ফল 3a/3b-তে স্থানান্তর করা এবং 3C চেক করা'
            : 'সন্তান নিজের আলাদা রিটার্ন ফাইল করবে; বাবা-মায়ের রিটার্নে এটি আসবে না',
          isCorrect: true,
        },
        {
          textEn: use8814
            ? 'Type child’s 1099-DIV directly onto parent’s Line 3a/3b without Form 8814'
            : 'Add child’s dividends to parent’s Line 8',
          textBn: use8814
            ? 'Form 8814 ছাড়াই সরাসরি বাবা-মায়ের 3a/3b-তে যোগ করা'
            : 'সন্তানের ডিভিডেন্ড বাবা-মায়ের Line 8-এ যোগ করা',
          isCorrect: false,
        },
        { textEn: 'Report child’s dividends on Line 1b', textBn: 'Line 1b-তে রিপোর্ট করা', isCorrect: false },
        { textEn: 'Report child’s dividends on Line 7a', textBn: 'Line 7a-তে রিপোর্ট করা', isCorrect: false },
      ],
      use8814
        ? 'Answer: Do not put child’s dividends directly on 3a/3b; calculate on Form 8814, transfer the final result to 3a/3b, and check 3C.'
        : 'Answer: If you do not use Form 8814, your child must file their own tax return and their dividends should not be included on your return.',
      use8814
        ? 'উত্তর: সরাসরি 3a/3b-তে না দিয়ে Form 8814-এ হিসাব করে চূড়ান্ত ফল 3a/3b-তে আনবেন এবং 3C চেক করবেন।'
        : 'উত্তর: Form 8814 ব্যবহার না করলে সন্তানকে নিজের আলাদা রিটার্ন ফাইল করতে হবে, বাবা-মায়ের রিটার্নে আসবে না।',
      'Check Box 3C only when Form 8814 is used.',
      'কেবল Form 8814 ব্যবহার করলেই 3C চেকবক্সে টিক দিতে হয়।'
    );
  },

  // 14. IRA Distributions (Rollover / QCD / Taxable / Early)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const mode = pick(['rollover', 'qcd', 'taxable', 'early'] as const);
    const amt = randInt(6000, 42000, 1000);
    if (mode === 'qcd') {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 4c · QCD',
        `Client ${name} (age 72) transferred ${fmt(amt)} directly from their IRA to a qualified charity (within the $111,000 annual limit). How is this reported on Line 4?`,
        `৭২ বছর বয়সী ক্লায়েন্ট ${name} IRA থেকে সরাসরি চ্যারিটিতে ${fmt(amt)} (QCD, বার্ষিক $111,000 সীমার মধ্যে) পাঠিয়েছেন। Line 4-এ কীভাবে বসবে?`,
        [
          { textEn: `4a = ${fmt(amt)}, 4b = $0, check QCD box on 4c`, textBn: `4a = ${fmt(amt)}, 4b = $0, 4c-তে QCD বক্স চেক`, isCorrect: true },
          { textEn: `4a = ${fmt(amt)}, 4b = ${fmt(amt)}, check Rollover`, textBn: `4a = ${fmt(amt)}, 4b = ${fmt(amt)}, Rollover চেক`, isCorrect: false },
          { textEn: `5a = ${fmt(amt)}, 5b = $0, check PSO`, textBn: `5a = ${fmt(amt)}, 5b = $0, PSO চেক`, isCorrect: false },
          { textEn: `4a = $0, 4b = ${fmt(amt)}`, textBn: `4a = $0, 4b = ${fmt(amt)}`, isCorrect: false },
        ],
        `Answer: 4a = ${fmt(amt)}, 4b = $0, check QCD on 4c. QCD (age 70½+, up to $111,000/yr) lowers AGI and satisfies RMDs without adding taxable income.`,
        `উত্তর: 4a = ${fmt(amt)}, 4b = $0 এবং 4c-তে QCD বক্স চেক করবেন। এটি করযোগ্য আয় না বাড়িয়েই RMD পূরণ করে।`,
        'Enter the 1099-R in ProSeries and mark the QCD indicator so 4b becomes $0.',
        'ProSeries-এ 1099-R স্ক্রিনে QCD অপশন মার্ক করলে 4b = $0 হয়ে যাবে।'
      );
    }
    if (mode === 'rollover') {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 4 · IRA Rollover',
        `Client ${name} withdrew ${fmt(amt)} from a Traditional IRA (Form 1099-R) and rolled the full amount over into another eligible IRA. How does Line 4 look?`,
        `ক্লায়েন্ট ${name} Traditional IRA থেকে ${fmt(amt)} তুলে (Form 1099-R) পুরোটা আরেকটি eligible IRA-তে Rollover করেছেন। Line 4 কেমন হবে?`,
        [
          { textEn: `4a = ${fmt(amt)}, 4b = $0, check Rollover box on 4c`, textBn: `4a = ${fmt(amt)}, 4b = $0, 4c-তে Rollover বক্স চেক`, isCorrect: true },
          { textEn: `4a = ${fmt(amt)}, 4b = ${fmt(amt)}`, textBn: `4a = ${fmt(amt)}, 4b = ${fmt(amt)}`, isCorrect: false },
          { textEn: `4a = $0, 4b = $0`, textBn: `4a = $0, 4b = $0`, isCorrect: false },
          { textEn: `5a = ${fmt(amt)}, 5b = $0`, textBn: `5a = ${fmt(amt)}, 5b = $0`, isCorrect: false },
        ],
        `Answer: 4a = ${fmt(amt)}, 4b = $0, and check the Rollover box on Line 4c.`,
        `উত্তর: 4a = ${fmt(amt)}, 4b = $0 এবং Line 4c-তে Rollover বক্সে টিক দিতে হবে।`,
        'Gross IRA distribution always appears on 4a even when taxable amount on 4b is $0.',
        '4b = $0 হলেও Gross পরিমাণ অবশ্যই Line 4a-তে দেখাতে হবে।'
      );
    }
    if (mode === 'early') {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 4 · Early IRA Distribution',
        `Client ${name} took an early IRA distribution of ${fmt(amt)} (Form 1099-R). Besides reporting on 4a/4b, where may a penalty apply separately?`,
        `ক্লায়েন্ট ${name} সময়ের আগে ${fmt(amt)} Early IRA distribution তুলেছেন (1099-R)। 4a/4b-তে রিপোর্ট করার পাশাপাশি পেনাল্টি কোথায় হিসাব হতে পারে?`,
        [
          { textEn: 'Schedule 2 / Form 5329', textBn: 'Schedule 2 / Form 5329', isCorrect: true },
          { textEn: 'Schedule B / Form 8814', textBn: 'Schedule B / Form 8814', isCorrect: false },
          { textEn: 'Schedule D / Form 8949', textBn: 'Schedule D / Form 8949', isCorrect: false },
          { textEn: 'Form 4852', textBn: 'Form 4852', isCorrect: false },
        ],
        `Answer: Report ${fmt(amt)} on 4a/4b; an early distribution penalty may apply separately on Schedule 2 / Form 5329.`,
        `উত্তর: 4a/4b-তে রিপোর্ট হবে এবং আলাদাভাবে Schedule 2 / Form 5329-এ পেনাল্টি প্রযোজ্য হতে পারে।`,
        'Check Form 5329 in ProSeries whenever 1099-R indicates an early distribution.',
        'ProSeries-এ Early distribution থাকলে Form 5329 / Schedule 2 চেক করবেন।'
      );
    }
    return buildQuestion(
      uid,
      'Session 05',
      'Line 4 · Fully Taxable IRA',
      `Client ${name} took a fully taxable Traditional IRA distribution of ${fmt(amt)} (Form 1099-R). What goes on Lines 4a and 4b?`,
      `ক্লায়েন্ট ${name} পুরোপুরি করযোগ্য Traditional IRA থেকে ${fmt(amt)} তুলেছেন (1099-R)। Line 4a ও 4b-তে কত বসবে?`,
      [
        { textEn: `4a = ${fmt(amt)} and 4b = ${fmt(amt)}`, textBn: `4a = ${fmt(amt)} এবং 4b = ${fmt(amt)}`, isCorrect: true },
        { textEn: `4a = ${fmt(amt)} and 4b = $0`, textBn: `4a = ${fmt(amt)} এবং 4b = $0`, isCorrect: false },
        { textEn: `5a = ${fmt(amt)} and 5b = ${fmt(amt)}`, textBn: `5a = ${fmt(amt)} এবং 5b = ${fmt(amt)}`, isCorrect: false },
        { textEn: `4a = $0 and 4b = ${fmt(amt)}`, textBn: `4a = $0 এবং 4b = ${fmt(amt)}`, isCorrect: false },
      ],
      `Answer: Same amount (${fmt(amt)}) on both Line 4a and Line 4b.`,
      `উত্তর: Line 4a এবং Line 4b দুটোতেই একই পরিমাণ (${fmt(amt)}) বসবে।`,
      'Only Line 4b flows into Line 9 Total Income.',
      'শুধুমাত্র Line 4b-ই Line 9 মোট আয়ে যোগ হয়।'
    );
  },

  // 15. Line 5 Pensions / 401(k) / 403(b) / PSO
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const plan = pick(['401(k)', '403(b)', 'Pension', 'Annuity']);
    const amt = randInt(15000, 55000, 1000);
    const isRollover = Math.random() > 0.5;
    if (isRollover) {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 5 · Pension/401(k) Rollover',
        `Client ${name} rolled over an entire ${fmt(amt)} ${plan} distribution into an eligible IRA (Form 1099-R). How is Line 5 completed?`,
        `ক্লায়েন্ট ${name} তাঁর ${plan}-এর পুরো ${fmt(amt)} একটি eligible IRA-তে Rollover করেছেন (Form 1099-R)। Line 5 কীভাবে পূরণ হবে?`,
        [
          {
            textEn: `5a = ${fmt(amt)}, 5b = $0, check 5c Rollover box, and write "Rollover" next to line 5b`,
            textBn: `5a = ${fmt(amt)}, 5b = $0, 5c Rollover বক্স চেক ও 5b-এর পাশে "Rollover" লেখা`,
            isCorrect: true,
          },
          { textEn: `4a = ${fmt(amt)}, 4b = $0, check 4c QCD`, textBn: `4a = ${fmt(amt)}, 4b = $0, 4c QCD চেক`, isCorrect: false },
          { textEn: `5a = ${fmt(amt)}, 5b = ${fmt(amt)}, check 5c PSO`, textBn: `5a = ${fmt(amt)}, 5b = ${fmt(amt)}, 5c PSO`, isCorrect: false },
          { textEn: `Line 8 = ${fmt(amt)}`, textBn: `Line 8 = ${fmt(amt)}`, isCorrect: false },
        ],
        `Answer: 5a = ${fmt(amt)}, 5b = $0, check 5c box 1 Rollover, and write "Rollover" next to line 5b.`,
        `উত্তর: 5a = ${fmt(amt)}, 5b = $0, 5c-তে Rollover বক্সে টিক এবং 5b-এর পাশে "Rollover" লিখতে হবে।`,
        '401(k), 403(b), Pension, and Annuity 1099-Rs go on Line 5 (not Line 4).',
        '401(k), 403(b), Pension এবং Annuity সবসময় Line 5-এ যায়।'
      );
    }
    return buildQuestion(
      uid,
      'Session 05',
      'Line 5c · PSO & 401(k)/Pension',
      `Client ${name} is a retired Public Safety Officer receiving a ${plan} distribution (${fmt(amt)} on 5a) who utilized the IRS Healthcare Insurance Premium Exclusion for first responders. Which 5c box applies?`,
      `ক্লায়েন্ট ${name} একজন অবসরপ্রাপ্ত Public Safety Officer যিনি ${plan} (${fmt(amt)}) থেকে Healthcare Insurance Premium Exclusion ব্যবহার করেছেন। 5c-এর কোন বক্স দেবেন?`,
      [
        { textEn: 'Line 5c Box 2 (PSO)', textBn: 'Line 5c Box 2 (PSO)', isCorrect: true },
        { textEn: 'Line 5c Box 1 (Rollover)', textBn: 'Line 5c Box 1 (Rollover)', isCorrect: false },
        { textEn: 'Line 4c (QCD)', textBn: 'Line 4c (QCD)', isCorrect: false },
        { textEn: 'Line 6d (MFS)', textBn: 'Line 6d (MFS)', isCorrect: false },
      ],
      'Answer: Check Line 5c Box 2 (PSO) for retired Public Safety Officers using the IRS Healthcare Insurance Premium Exclusion.',
      'উত্তর: Line 5c-তে Box 2 (PSO) চেকবক্স দেবেন।',
      '1099-R for pension/401(k)/403(b) maps to Line 5.',
      'পেনশন বা 401(k)/403(b)-এর 1099-R Line 5-এ বসে।'
    );
  },

  // 16. Social Security 0% / Up to 50% / Up to 85%
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const ssGross = randInt(14000, 36000, 2000);
    const max50 = ssGross * 0.5;
    const max85 = Math.round(ssGross * 0.85);
    const level = pick(['low', 'moderate', 'higher'] as const);
    if (level === 'low') {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 6a/6b · Social Security (0%)',
        `Client ${name}'s Form SSA-1099 shows ${fmt(ssGross)} (Line 6a), and ${name} has very low other income. What is the taxable percentage and Line 6b?`,
        `ক্লায়েন্ট ${name}-এর Form SSA-1099-এ মোট ${fmt(ssGross)} (Line 6a) আছে এবং অন্যান্য আয় খুবই কম। কত শতাংশ করযোগ্য এবং Line 6b কত?`,
        [
          { textEn: '0% taxable -> Line 6b = $0', textBn: '0% করযোগ্য -> Line 6b = $0', isCorrect: true },
          { textEn: `Up to 50% taxable -> Line 6b = ${fmt(max50)}`, textBn: `সর্বোচ্চ ৫০% -> Line 6b = ${fmt(max50)}`, isCorrect: false },
          { textEn: `Up to 85% taxable -> Line 6b = ${fmt(max85)}`, textBn: `সর্বোচ্চ ৮৫% -> Line 6b = ${fmt(max85)}`, isCorrect: false },
          { textEn: `100% taxable -> Line 6b = ${fmt(ssGross)}`, textBn: `১০০% করযোগ্য -> Line 6b = ${fmt(ssGross)}`, isCorrect: false },
        ],
        `Answer: 0% taxable -> Line 6b = $0 (low other income). Never manually assume 85% taxable for every client.`,
        `উত্তর: 0% করযোগ্য -> Line 6b = $0। অন্য আয় কম হলে সোশ্যাল সিকিউরিটি করমুক্ত থাকে।`,
        'Enter SSA-1099 in ProSeries and let the software compute 6b.',
        'ProSeries-এ SSA-1099 দিলে সফটওয়্যার নিজেই 6b বের করবে।'
      );
    }
    if (level === 'moderate') {
      return buildQuestion(
        uid,
        'Session 05',
        'Line 6a/6b · Social Security (Up to 50%)',
        `Client ${name}'s Form SSA-1099 shows ${fmt(ssGross)} (Line 6a), and ${name} falls in the Moderate income tier ("Up to 50% taxable"). What is the maximum dollar ceiling that can go on Line 6b in this tier?`,
        `ক্লায়েন্ট ${name}-এর Form SSA-1099 অনুযায়ী 6a = ${fmt(ssGross)} এবং তিনি Moderate income স্তরে ("Up to 50% taxable") পড়েছেন। এক্ষেত্রে Line 6b-তে সর্বোচ্চ কত টাকা পর্যন্ত বসতে পারে?`,
        [
          {
            textEn: `Up to ${fmt(max50)} (50% of ${fmt(ssGross)})`,
            textBn: `সর্বোচ্চ ${fmt(max50)} পর্যন্ত (${fmt(ssGross)}-এর ৫০%)`,
            isCorrect: true,
          },
          { textEn: `Up to ${fmt(max85)} (85%)`, textBn: `সর্বোচ্চ ${fmt(max85)} পর্যন্ত (৮৫%)`, isCorrect: false },
          { textEn: `Up to ${fmt(ssGross)} (100%)`, textBn: `সর্বোচ্চ ${fmt(ssGross)} (১০০%)`, isCorrect: false },
          { textEn: '$0 only', textBn: 'শুধুমাত্র $0', isCorrect: false },
        ],
        `Answer: Up to ${fmt(max50)} (50% of ${fmt(ssGross)}). Depending on ProSeries’ calculation, 6b will be at or below ${fmt(max50)}.`,
        `উত্তর: সর্বোচ্চ ${fmt(max50)} পর্যন্ত (${fmt(ssGross)}-এর ৫০%)। আয়ের হিসাব অনুযায়ী 6b-তে ${fmt(max50)} বা তার কম বসবে, কিন্তু এর বেশি নয়।`,
        'Do not manually assume 85% for every client; it depends on filing status and other income.',
        'হাতে-কলমে সবার জন্য ৮৫% ধরবেন না—Filing Status ও অন্যান্য আয়ের ওপর নির্ভর করে।'
      );
    }
    return buildQuestion(
      uid,
      'Session 05',
      'Line 6a/6b · Social Security (Up to 85%)',
      `Client ${name}'s Form SSA-1099 shows ${fmt(ssGross)} (Line 6a), and ${name} has higher other income ("Up to 85% taxable"). What is the maximum amount that can appear on Line 6b?`,
      `ক্লায়েন্ট ${name}-এর Form SSA-1099-এ 6a = ${fmt(ssGross)} এবং অন্যান্য আয় বেশি হওয়ায় "Up to 85% taxable" স্তরে আছেন। Line 6b-তে সর্বোচ্চ কত টাকা পর্যন্ত হতে পারে?`,
      [
        {
          textEn: `Up to ${fmt(max85)} (85% of ${fmt(ssGross)}; never 100%)`,
          textBn: `সর্বোচ্চ ${fmt(max85)} পর্যন্ত (${fmt(ssGross)}-এর ৮৫%; কখনো ১০০% নয়)`,
          isCorrect: true,
        },
        { textEn: `${fmt(ssGross)} (100% taxable)`, textBn: `${fmt(ssGross)} (পুরো ১০০% করযোগ্য)`, isCorrect: false },
        { textEn: `Up to ${fmt(max50)} (50% max)`, textBn: `সর্বোচ্চ ${fmt(max50)} (৫০% সীমা)`, isCorrect: false },
        { textEn: '$0', textBn: '$0', isCorrect: false },
      ],
      `Answer: Up to ${fmt(max85)} (85% of ${fmt(ssGross)}). Social Security is never 100% taxable.`,
      `উত্তর: সর্বোচ্চ ${fmt(max85)} পর্যন্ত (${fmt(ssGross)}-এর ৮৫%)। কখনোই ১০০% করযোগ্য হয় না।`,
      'Let ProSeries calculate the exact taxable Social Security amount on Line 6b.',
      'ProSeries অটোমেটিক সঠিক 6b সংখ্যাটি বের করে নেবে।'
    );
  },

  // 17. Capital Loss Limit (Single vs MFS)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const asset = pick(['stocks', 'ETFs', 'crypto', 'mutual funds', 'a second home']);
    const loss = randInt(4500, 19500, 500);
    const isMfs = Math.random() > 0.5;
    const allowed = isMfs ? 1500 : 3000;
    const carry = loss - allowed;
    return buildQuestion(
      uid,
      'Session 05',
      'Line 7a · Capital Loss Limit',
      `Client ${name} (${isMfs ? 'Married Filing Separately' : 'Single / MFJ'}) sold ${asset} via Form 8949 / Schedule D for a net capital loss of -${fmt(loss)}. How much goes on Line 7a this year and how much carries forward?`,
      `ক্লায়েন্ট ${name} (${isMfs ? 'Married Filing Separately' : 'Single / MFJ'}) ${asset} বিক্রি করে নিট -${fmt(loss)} ক্যাপিটাল লস করেছেন। এ বছর Line 7a-তে কত বাদ যাবে এবং কত carry forward হবে?`,
      [
        {
          textEn: `-${fmt(allowed)} on Line 7a this year; ${fmt(carry)} carries forward`,
          textBn: `এ বছর Line 7a-তে -${fmt(allowed)} কমবে; বাকি ${fmt(carry)} পরের বছরে carry forward হবে`,
          isCorrect: true,
        },
        {
          textEn: `-${fmt(loss)} all on Line 7a this year; $0 carries forward`,
          textBn: `পুরো -${fmt(loss)} এ বছরই Line 7a-তে বাদ যাবে`,
          isCorrect: false,
        },
        {
          textEn: `-${fmt(isMfs ? 3000 : 1500)} on Line 7a; ${fmt(loss - (isMfs ? 3000 : 1500))} carries forward`,
          textBn: `এ বছর -${fmt(isMfs ? 3000 : 1500)}; বাকি ${fmt(loss - (isMfs ? 3000 : 1500))} carry forward`,
          isCorrect: false,
        },
        { textEn: '$0 allowed on Line 7a', textBn: 'Line 7a-তে $0', isCorrect: false },
      ],
      `Answer: -${fmt(allowed)} on Line 7a this year and ${fmt(carry)} carries forward. Net capital loss limit is $3,000/yr ($1,500 if MFS).`,
      `উত্তর: এ বছর Line 7a-তে -${fmt(allowed)} এবং বাকি ${fmt(carry)} carry forward হবে। বার্ষিক সীমা $3,000 (MFS হলে $1,500)।`,
      'ProSeries tracks the remaining capital loss carryforward automatically.',
      'বাকি লোকসান পরের বছরের জন্য ProSeries নিজেই Carry forward হিসেবে সংরক্ষণ করে।'
    );
  },

  // 18. Line 8 (Schedule 1 Part I)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const rental = randInt(4000, 16000, 500);
    const unemp = randInt(1000, 5000, 500);
    const gambling = randInt(500, 3500, 500);
    const total = rental + unemp + gambling;
    return buildQuestion(
      uid,
      'Session 05',
      'Line 8 · Schedule 1 Part I',
      `Client ${name} had ${fmt(rental)} rental income, ${fmt(unemp)} unemployment, and ${fmt(gambling)} gambling income (W-2G). Where do these combine before flowing into Form 1040?`,
      `ক্লায়েন্ট ${name}-এর ${fmt(rental)} বাড়িভাড়া আয়, ${fmt(unemp)} বেকার ভাতা ও ${fmt(gambling)} জুয়া আয় (W-2G) রয়েছে। এগুলো যোগ হয়ে কোথা দিয়ে Form 1040-এ ঢোকে?`,
      [
        {
          textEn: `Schedule 1 Part I, Line 10 -> Form 1040 Line 8 (${fmt(total)})`,
          textBn: `Schedule 1 Part I, Line 10 -> Form 1040 Line 8 (${fmt(total)})`,
          isCorrect: true,
        },
        { textEn: `Form 1040 Line 1h (${fmt(total)})`, textBn: `Form 1040 Line 1h (${fmt(total)})`, isCorrect: false },
        { textEn: `Form 1040 Line 7a (${fmt(total)})`, textBn: `Form 1040 Line 7a (${fmt(total)})`, isCorrect: false },
        { textEn: `Schedule B (${fmt(total)})`, textBn: `Schedule B (${fmt(total)})`, isCorrect: false },
      ],
      `Answer: Schedule 1 Part I, Line 10 -> Form 1040 Line 8 (${fmt(total)}).`,
      `উত্তর: Schedule 1 Part I, Line 10 হয়ে Form 1040-এর Line 8-এ (${fmt(total)}) আসে।`,
      'Attach W-2G if federal tax was withheld on gambling winnings.',
      'W-2G-তে ট্যাক্স কাটা হয়ে থাকলে ফর্মটি সংযুক্ত করতে হবে।'
    );
  },

  // 19. Full Line 9 Audit Calculation
  (uid) => {
    const l1z = randInt(30000, 70000, 5000);
    const l1i = randInt(3000, 12000, 1000);
    const l2a = randInt(100, 500, 100);
    const l2b = randInt(400, 2200, 200);
    const l3a = randInt(300, 900, 100);
    const l3b = l3a + randInt(300, 1100, 100);
    const l4a = randInt(4000, 12000, 2000);
    const l4b = 0; // rollover
    const l5b = randInt(2000, 10000, 1000);
    const l6b = randInt(0, 6000, 2000);
    const l7a = pick([-3000, -1500, 2000, 4500]);
    const l8 = randInt(2000, 14000, 2000);
    const total = l1z + l2b + l3b + l4b + l5b + l6b + l7a + l8;

    return buildQuestion(
      uid,
      'Session 05',
      'Line 9 · Full Total Income Audit',
      `Audit this Form 1040: 1z=${fmt(l1z)} (1i=${fmt(l1i)}), 2a=${fmt(l2a)}, 2b=${fmt(l2b)}, 3a=${fmt(l3a)}, 3b=${fmt(l3b)}, 4a=${fmt(l4a)}, 4b=${fmt(l4b)}, 5b=${fmt(l5b)}, 6b=${fmt(l6b)}, 7a=${fmt(l7a)}, 8=${fmt(l8)}. What is Line 9?`,
      `Form 1040 হিসাব করুন: 1z=${fmt(l1z)} (1i=${fmt(l1i)}), 2a=${fmt(l2a)}, 2b=${fmt(l2b)}, 3a=${fmt(l3a)}, 3b=${fmt(l3b)}, 4a=${fmt(l4a)}, 4b=${fmt(l4b)}, 5b=${fmt(l5b)}, 6b=${fmt(l6b)}, 7a=${fmt(l7a)}, 8=${fmt(l8)}। Line 9 কত হবে?`,
      [
        { textEn: fmt(total), textBn: fmt(total), isCorrect: true },
        { textEn: fmt(total + l1i + l2a), textBn: fmt(total + l1i + l2a), isCorrect: false },
        { textEn: fmt(total + l3a + l4a), textBn: fmt(total + l3a + l4a), isCorrect: false },
        { textEn: fmt(total - l7a), textBn: fmt(total - l7a), isCorrect: false },
      ],
      `Answer: ${fmt(total)}. Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8. Never add 1i, 2a, 3a, or 4a.`,
      `উত্তর: ${fmt(total)}। Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8। এখানে 1i, 2a, 3a এবং 4a যোগ হবে না।`,
      'This Line 9 total represents total income before adjustments.',
      'এই Line 9 হলো Adjustments-এর আগের Total Income।'
    );
  },

  // 20. Session 05 Acronyms & Full Forms (QCD, RMD, PSO, SSA)
  (uid) => {
    const item = pick([
      {
        abbr: 'QCD',
        full: 'Qualified Charitable Distribution',
        meaningBn: '৭০.৫+ বয়সে IRA থেকে সরাসরি দাতব্য সংস্থায় করমুক্ত দান (২০২৬ সীমা $111,000, Line 4c)',
        where: 'Form 1040 Line 4c checkbox (2026 limit $111,000 at age 70½+)',
        wrong1: 'Qualified Capital Deduction',
        wrong2: 'Quarterly Credit Distribution',
        wrong3: 'Qualified Child Dependent',
      },
      {
        abbr: 'RMD',
        full: 'Required Minimum Distribution',
        meaningBn: 'রিটায়ারমেন্ট অ্যাকাউন্ট থেকে প্রতি বছর বাধ্যতামূলক ন্যূনতম উত্তোলন (যা QCD দিয়ে পূরণ করা যায়)',
        where: 'Form 1040 Line 4 (IRA distributions — satisfied by QCDs)',
        wrong1: 'Reduced Medicare Deduction',
        wrong2: 'Retirement Matching Deposit',
        wrong3: 'Refundable Minimum Dividend',
      },
      {
        abbr: 'PSO',
        full: 'Public Safety Officer',
        meaningBn: 'অবসরপ্রাপ্ত ফার্স্ট রেসপন্ডারদের হেলথ/LTC বিমা প্রিমিয়াম ছাড় (Line 5c Box 2)',
        where: 'Form 1040 Line 5c Box 2 (IRS Healthcare Insurance Premium Exclusion)',
        wrong1: 'Personal Savings Option',
        wrong2: 'Pension Standard Offset',
        wrong3: 'Payroll Security Obligation',
      },
      {
        abbr: 'SSA',
        full: 'Social Security Administration',
        meaningBn: 'যে সংস্থা SSN এবং Form SSA-1099 ইস্যু করে ও W-2/W-3 গ্রহণ করে',
        where: 'Issues SSNs and Form SSA-1099 (Form 1040 Line 6a)',
        wrong1: 'Standard State Authority',
        wrong2: 'Social Savings Agency',
        wrong3: 'State Support Administration',
      },
    ]);
    return buildQuestion(
      uid,
      'Session 05',
      `Full Form · ${item.abbr}`,
      `In Session 05 (Form 1040 Income Lines), what is the full form of "${item.abbr}" and where does it apply?`,
      `Session 05 অনুযায়ী "${item.abbr}"-এর পূর্ণরূপ (Full form) কী এবং এটি কোথায় ব্যবহৃত হয়?`,
      [
        { textEn: `${item.full} — ${item.where}`, textBn: `${item.full} (${item.meaningBn})`, isCorrect: true },
        { textEn: item.wrong1, textBn: item.wrong1, isCorrect: false },
        { textEn: item.wrong2, textBn: item.wrong2, isCorrect: false },
        { textEn: item.wrong3, textBn: item.wrong3, isCorrect: false },
      ],
      `Answer: ${item.abbr} = ${item.full}. ${item.where}.`,
      `উত্তর: ${item.abbr}-এর পূর্ণরূপ হলো ${item.full}। (${item.meaningBn})`,
      `Memorize Session 05 abbreviations (QCD, RMD, PSO, SSA) so Line 4c, 5c, and 6 checkboxes are always clear.`,
      `Line 4c, 5c ও 6-এর চেকবক্স চিনতে QCD, RMD, PSO ও SSA-এর পূর্ণরূপ মনে রাখুন।`
    );
  },
];

const SESSION_04_GENERATORS: GeneratorFn[] = [
  // 20. Forms 1040 / 1040-SR / 1040-NR / 1040-X
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const scenario = pick(['senior', 'nra', 'amend', 'dual'] as const);
    if (scenario === 'senior') {
      const age = randInt(65, 82);
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 1 · Form 1040-SR',
        `Client ${name} is a ${age}-year-old U.S. citizen who wants larger print for easier reading. Which optional form has the same tax rules as regular Form 1040?`,
        `ক্লায়েন্ট ${name} একজন ${age} বছর বয়সী U.S. নাগরিক যিনি বড় অক্ষরের ফর্ম পছন্দ করেন। সাধারণ Form 1040-এর মতো একই নিয়মের কোন ঐচ্ছিক ফর্মটি তিনি ব্যবহার করতে পারেন?`,
        [
          { textEn: 'Form 1040-SR (Tax Return for Seniors)', textBn: 'Form 1040-SR (বয়স্কদের জন্য বড় প্রিন্টের ফর্ম)', isCorrect: true },
          { textEn: 'Form 1040-NR', textBn: 'Form 1040-NR', isCorrect: false },
          { textEn: 'Form 1040-X', textBn: 'Form 1040-X', isCorrect: false },
          { textEn: 'Form 1041', textBn: 'Form 1041', isCorrect: false },
        ],
        'Answer: Form 1040-SR is available to taxpayers age 65 or older (optional; same tax rules as 1040, larger print).',
        'উত্তর: Form 1040-SR (৬৫+ বয়সীদের জন্য ঐচ্ছিক ফর্ম, নিয়ম Form 1040-এর মতোই)।',
        'In ProSeries, either Form 1040 or 1040-SR calculates the exact same tax.',
        'ProSeries-এ Form 1040 এবং 1040-SR দুটোরই ট্যাক্স নিয়ম একই।'
      );
    }
    if (scenario === 'nra') {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 1 · Form 1040-NR',
        `Client ${name} is a Nonresident Alien with U.S.-source passive income (NEC). Which form must ${name} file, and can they claim the standard deduction or MFJ?`,
        `ক্লায়েন্ট ${name} একজন Nonresident Alien এবং তাঁর U.S.-source প্যাসিভ আয় (NEC) আছে। কোন ফর্ম ফাইল করবেন এবং Standard deduction বা MFJ পাবেন কি?`,
        [
          {
            textEn: 'Form 1040-NR; generally does NOT allow standard deduction or MFJ (NEC taxed at 30% or lower treaty rate)',
            textBn: 'Form 1040-NR; সাধারণত Standard deduction বা MFJ পাওয়া যায় না (NEC সাধারণত ৩০% বা কম treaty rate-এ ট্যাক্স হয়)',
            isCorrect: true,
          },
          { textEn: 'Form 1040; gets $16,100 standard deduction', textBn: 'Form 1040; $16,100 স্ট্যান্ডার্ড ডিডাকশন পাবেন', isCorrect: false },
          { textEn: 'Form 1040-SR; reports worldwide income', textBn: 'Form 1040-SR; worldwide income দেবেন', isCorrect: false },
          { textEn: 'Form 1040-X', textBn: 'Form 1040-X', isCorrect: false },
        ],
        'Answer: Form 1040-NR. Nonresident Aliens report U.S.-source income only and generally cannot claim standard deduction or Married Filing Jointly.',
        'উত্তর: Form 1040-NR। এতে সাধারণত শুধু U.S.-source আয় রিপোর্ট হয় এবং Standard deduction বা MFJ পাওয়া যায় না।',
        'Check Green Card Test and Substantial Presence Test (31 days current year & 183 weighted days over 3 years) first.',
        'প্রথমে Green Card বা Substantial Presence Test যাচাই করে Residency ঠিক করবেন।'
      );
    }
    if (scenario === 'amend') {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 1 · Form 1040-X',
        `Client ${name} already filed their return, then found an extra Form 1099-INT that was missed. Which form is used to correct a previously filed return?`,
        `ক্লায়েন্ট ${name} রিটার্ন জমা দেওয়ার পর একটি 1099-INT বাদ পড়া খুঁজে পেলেন। আগের রিটার্ন সংশোধন করতে কোন ফর্ম লাগে?`,
        [
          { textEn: 'Form 1040-X', textBn: 'Form 1040-X', isCorrect: true },
          { textEn: 'Form 4868', textBn: 'Form 4868', isCorrect: false },
          { textEn: 'Form 1040-SR', textBn: 'Form 1040-SR', isCorrect: false },
          { textEn: 'Form 1041', textBn: 'Form 1041', isCorrect: false },
        ],
        'Answer: Form 1040-X is used to correct a previously filed tax return.',
        'উত্তর: Form 1040-X দিয়ে আগে জমা দেওয়া ট্যাক্স রিটার্ন সংশোধন করা হয়।',
        'Use ProSeries Form 1040-X workflow for amendments.',
        'রিটার্ন সংশোধনের জন্য ProSeries-এ Form 1040-X ব্যবহার করবেন।'
      );
    }
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 1 · Dual-Status Return',
      `Client ${name} was a nonresident alien for the first half of 2026 and became a resident alien for the second half. What type of return is used?`,
      `ক্লায়েন্ট ${name} ২০২৬ সালের প্রথমার্ধে Nonresident Alien এবং দ্বিতীয়ার্ধে Resident Alien ছিলেন। এক্ষেত্রে কোন ধরনের রিটার্ন প্রযোজ্য?`,
      [
        { textEn: 'Dual-Status Return', textBn: 'Dual-Status Return', isCorrect: true },
        { textEn: 'Form 1040-SR', textBn: 'Form 1040-SR', isCorrect: false },
        { textEn: 'Form 1040-X', textBn: 'Form 1040-X', isCorrect: false },
        { textEn: 'Form 1041', textBn: 'Form 1041', isCorrect: false },
      ],
      'Answer: Dual-Status Return is used when someone is a resident alien for part of the year and a nonresident alien for another part.',
      'উত্তর: Dual-Status Return ব্যবহৃত হয় যখন কেউ বছরের এক অংশে Resident এবং অন্য অংশে Nonresident থাকেন।',
      'Determine residency status before choosing the return type in ProSeries.',
      'কাজ শুরুর আগেই করদাতার Residency status নিশ্চিত করবেন।'
    );
  },

  // 21. Deadlines & Extension / Living Abroad / Combat Zone
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const taxDue = randInt(1500, 9500, 500);
    const abroad = Math.random() > 0.5;
    if (abroad) {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 3 · Living Abroad Deadline',
        `Client ${name} is an eligible taxpayer living abroad for Tax Year 2026 and owes ${fmt(taxDue)}. When is the automatic filing extension deadline, and when should tax due generally be paid?`,
        `ক্লায়েন্ট ${name} বিদেশে বসবাসরত একজন যোগ্য করদাতা (Tax Year 2026) এবং তাঁর ${fmt(taxDue)} ট্যাক্স বাকি আছে। স্বয়ংক্রিয় ফাইলিং এক্সটেনশন কবে পর্যন্ত এবং টাকা সাধারণত কবে দিতে হয়?`,
        [
          {
            textEn: 'Automatic filing extension generally June 15, 2027; tax due generally paid by April 15, 2027',
            textBn: 'স্বয়ংক্রিয় ফাইলিং এক্সটেনশন সাধারণত June 15, 2027; বকেয়া টাকা সাধারণত April 15, 2027-এর মধ্যে দিতে হয়',
            isCorrect: true,
          },
          { textEn: 'Both filing and payment extended to October 15, 2027 automatically', textBn: 'ফাইল ও পেমেন্ট দুটোই অটো October 15, 2027', isCorrect: false },
          { textEn: 'Regular deadline April 15, 2027 with no abroad extension', textBn: 'বিদেশে থাকলে কোনো এক্সটেনশন নেই', isCorrect: false },
          { textEn: 'Payment is due December 31, 2027', textBn: 'পেমেন্টের শেষ তারিখ December 31, 2027', isCorrect: false },
        ],
        'Answer: Eligible taxpayers living abroad generally get an automatic extension to June 15, 2027, while any tax due should generally be paid by April 15, 2027.',
        'উত্তর: বিদেশে থাকা যোগ্য করদাতাদের ফাইল করার স্বয়ংক্রিয় এক্সটেনশন সাধারণত June 15, 2027, কিন্তু বকেয়া ট্যাক্স সাধারণত April 15, 2027-এর মধ্যেই পরিশোধ করতে হয়।',
        'Remember: Extension gives additional time to file, NOT to pay.',
        'মনে রাখবেন: এক্সটেনশন শুধু ফাইল করার সময় দেয়, টাকা দেওয়ার নয়।'
      );
    }
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 3 · Form 4868 Extension',
      `Client ${name} files Form 4868 before April 15, 2027 and owes ${fmt(taxDue)}. What is the extended filing deadline, and can ${name} delay paying the ${fmt(taxDue)} until October?`,
      `ক্লায়েন্ট ${name} April 15, 2027-এর আগে Form 4868 ফাইল করলেন এবং তাঁর ${fmt(taxDue)} কর বকেয়া আছে। বর্ধিত ফাইলিং তারিখ কবে এবং তিনি কি অক্টোবর পর্যন্ত পেমেন্ট আটকে রাখতে পারবেন?`,
      [
        {
          textEn: 'Extended filing deadline is October 15, 2027; NO — tax due should generally be paid by April 15, 2027',
          textBn: 'বর্ধিত ফাইলিং ডেডলাইন October 15, 2027; না — বকেয়া টাকা সাধারণত April 15, 2027-এর মধ্যেই দিতে হবে',
          isCorrect: true,
        },
        { textEn: 'October 15, 2027 for both filing and payment', textBn: 'ফাইল ও পেমেন্ট দুটোরই তারিখ October 15, 2027', isCorrect: false },
        { textEn: 'June 15, 2027 for everyone', textBn: 'সবার জন্য June 15, 2027', isCorrect: false },
        { textEn: 'Payment is not required with Form 4868', textBn: 'Form 4868 দিলে ট্যাক্স দিতে হয় না', isCorrect: false },
      ],
      'Answer: Extended filing deadline (Form 4868) is October 15, 2027, but an extension gives additional time to file, NOT to pay — tax due should generally be paid by April 15, 2027.',
      'উত্তর: Form 4868-এ ফাইল করার তারিখ October 15, 2027 হয়, কিন্তু বকেয়া কর সাধারণত April 15, 2027-এর মধ্যেই দিতে হয়।',
      'Always remind clients when filing Form 4868 in ProSeries to pay any tax due by April 15, 2027.',
      'ProSeries-এ Form 4868 করার সময় ক্লায়েন্টকে April 15-এর মধ্যে পেমেন্ট করার কথা মনে করিয়ে দেবেন।'
    );
  },

  // 22. Deceased Taxpayer & Estate
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const deathDate = pick(['March 14, 2026', 'June 22, 2026', 'August 10, 2026', 'November 5, 2026']);
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 6 · Deceased Taxpayer',
      `Client ${name} died on ${deathDate}. Their surviving spouse did not remarry in 2026. Which rules apply to the standard deduction and income belonging to the estate after death?`,
      `ক্লায়েন্ট ${name} ${deathDate} তারিখে মারা গেছেন এবং জীবিত স্বামী/স্ত্রী ২০২৬-এ আর বিয়ে করেননি। স্ট্যান্ডার্ড ডিডাকশন এবং মৃত্যুর পরের Estate আয়ের নিয়ম কী?`,
      [
        {
          textEn: 'Full standard deduction is available (not reduced); post-death estate income may be reported on Form 1041',
          textBn: 'সম্পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পাওয়া যাবে (কমে না); মৃত্যুর পরের Estate আয় Form 1041-এ রিপোর্ট হতে পারে',
          isCorrect: true,
        },
        {
          textEn: 'Standard deduction is reduced based on the date of death',
          textBn: 'মৃত্যুর তারিখ অনুযায়ী স্ট্যান্ডার্ড ডিডাকশন কমিয়ে দেওয়া হয়',
          isCorrect: false,
        },
        { textEn: 'Surviving spouse cannot file Married Filing Jointly', textBn: 'জীবিত স্পাউস MFJ ফাইল করতে পারবেন না', isCorrect: false },
        { textEn: 'Estate income goes on Form 1040-X', textBn: 'Estate আয় Form 1040-X-এ যাবে', isCorrect: false },
      ],
      `Answer: Final Form 1040 reports income through ${deathDate} (check deceased box & date of death), surviving spouse may generally file MFJ if eligible and not remarried, FULL standard deduction applies, and post-death estate income may go on Form 1041.`,
      `উত্তর: ফাইনাল Form 1040-এ ${deathDate} পর্যন্ত আয় আসবে, জীবিত স্পাউস যোগ্য হলে MFJ করতে পারবেন, পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পাওয়া যাবে এবং মৃত্যুর পরের Estate আয় Form 1041-এ রিপোর্ট হতে পারে।`,
      'Enter date of death in ProSeries and check the deceased taxpayer/spouse box.',
      'ProSeries-এ Deceased চেকবক্স ও Date of death বসাবেন।'
    );
  },

  // 23. Filing Status & 2026 Standard Deduction
  (uid) => {
    const pickStatus = pick([
      {
        status: 'Single',
        descEn: 'unmarried taxpayer with no dependents',
        descBn: 'অবিবাহিত করদাতা যাঁর কোনো ডিপেন্ডেন্ট নেই',
        ded: '$16,100',
      },
      {
        status: 'Married Filing Jointly',
        descEn: 'couple married on December 31, 2026 filing one joint return',
        descBn: '৩১ ডিসেম্বর ২০২৬ বিয়ে করা দম্পতি যাঁরা যৌথ রিটার্ন করছেন',
        ded: '$32,200',
      },
      {
        status: 'Married Filing Separately',
        descEn: 'married couple filing separate returns (neither itemizing)',
        descBn: 'দম্পতি আলাদা রিটার্ন ফাইল করছেন (কেউ Itemize করছেন না)',
        ded: '$16,100',
      },
      {
        status: 'Head of Household',
        descEn: 'unmarried taxpayer paying >50% of home upkeep with a qualifying person',
        descBn: 'অবিবাহিত করদাতা যিনি ঘরের ৫০%-এর বেশি খরচ দেন ও সাথে যোগ্য ব্যক্তি থাকেন',
        ded: '$24,150',
      },
      {
        status: 'Qualifying Surviving Spouse',
        descEn: 'widow/widower (spouse died in 2024 or 2025), not remarried, maintaining home for qualifying child',
        descBn: 'বিধবা/বিপত্নীক (২০২৪ বা ২০২৫-এ স্পাউসের মৃত্যু), পুনরায় বিয়ে করেননি ও যোগ্য সন্তান আছে',
        ded: '$32,200',
      },
    ]);

    return buildQuestion(
      uid,
      'Session 04',
      `Topic 8 · ${pickStatus.status}`,
      `A client is a(n) ${pickStatus.descEn}. What is their 2026 Filing Status and Standard Deduction?`,
      `একজন করদাতা ${pickStatus.descBn}। ২০২৬ সালে তাঁর Filing Status ও Standard Deduction কত?`,
      [
        { textEn: `${pickStatus.status} — ${pickStatus.ded}`, textBn: `${pickStatus.status} — ${pickStatus.ded}`, isCorrect: true },
        {
          textEn: `${pickStatus.status} — ${pickStatus.ded === '$32,200' ? '$24,150' : '$32,200'}`,
          textBn: `${pickStatus.status} — ${pickStatus.ded === '$32,200' ? '$24,150' : '$32,200'}`,
          isCorrect: false,
        },
        {
          textEn: `Single — $24,150`,
          textBn: `Single — $24,150`,
          isCorrect: false,
        },
        {
          textEn: `Head of Household — $16,100`,
          textBn: `Head of Household — $16,100`,
          isCorrect: false,
        },
      ],
      `Answer: ${pickStatus.status} with a 2026 Standard Deduction of ${pickStatus.ded}.`,
      `উত্তর: ${pickStatus.status} এবং ২০২৬ সালের স্ট্যান্ডার্ড ডিডাকশন ${pickStatus.ded}।`,
      'Remember the 2026 trio: $16,100 (Single/MFS), $24,150 (HOH), $32,200 (MFJ/QSS).',
      '২০২৬-এর তিনটি সংখ্যা মনে রাখুন: $16,100 (Single/MFS), $24,150 (HOH), $32,200 (MFJ/QSS)।'
    );
  },

  // 24. Dependents: Qualifying Child vs Qualifying Relative ($5,300 & CTC/ODC)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const branch = pick(['child_under_17', 'student_with_income', 'relative_under', 'relative_over'] as const);
    if (branch === 'child_under_17') {
      const age = randInt(3, 16);
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 9 · Child Tax Credit',
        `Client ${name} claims their ${age}-year-old qualifying child who has a valid SSN and meets all five Qualifying Child tests. Which credit and maximum amount applies in 2026?`,
        `ক্লায়েন্ট ${name} তাঁর ${age} বছর বয়সী বৈধ SSN-যুক্ত Qualifying Child-কে ক্লেইম করছেন। ২০২৬ সালে কোন ক্রেডিট ও সর্বোচ্চ কত টাকা পাবেন?`,
        [
          { textEn: 'Child Tax Credit (CTC) — up to $2,200', textBn: 'Child Tax Credit (CTC) — সর্বোচ্চ $2,200', isCorrect: true },
          { textEn: 'Credit for Other Dependents (ODC) — up to $500', textBn: 'Credit for Other Dependents (ODC) — সর্বোচ্চ $500', isCorrect: false },
          { textEn: 'CTC — up to $5,300', textBn: 'CTC — সর্বোচ্চ $5,300', isCorrect: false },
          { textEn: 'No credit available', textBn: 'কোনো ক্রেডিট নেই', isCorrect: false },
        ],
        `Answer: Child Tax Credit (CTC) up to $2,200 for an eligible qualifying child under age 17 who meets the SSN requirements.`,
        `উত্তর: Child Tax Credit (CTC) সর্বোচ্চ $2,200 (১৭ বছরের কম বয়সী ও SSN শর্ত পূরণকারী যোগ্য সন্তানের জন্য)।`,
        'Under age 17 + valid SSN = CTC up to $2,200 in ProSeries.',
        'বয়স ১৭-র নিচে ও বৈধ SSN থাকলে ProSeries-এ CTC ($2,200 পর্যন্ত) আসবে।'
      );
    }
    if (branch === 'student_with_income') {
      const age = randInt(19, 23);
      const earn = randInt(7000, 16000, 1000);
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 9 · Qualifying Child Income',
        `Client ${name}'s ${age}-year-old full-time college student lives with them, does not provide >50% of own support, has a valid SSN, and earned ${fmt(earn)} from an internship. Can ${name} claim them and for which credit?`,
        `ক্লায়েন্ট ${name}-এর ${age} বছর বয়সী ফুল-টাইম কলেজছাত্র একসাথে থাকেন, নিজের ৫০%-এর বেশি খরচ দেন না, ও ইন্টার্নশিপে ${fmt(earn)} আয় করেছেন। তাঁকে কি ক্লেইম করা যাবে ও কোন ক্রেডিট পাবেন?`,
        [
          { textEn: 'Yes (no gross income limit for Qualifying Child) -> ODC up to $500 (since age 17+)', textBn: 'হ্যাঁ (Qualifying Child-এর আয়ের সীমা নেই) -> ODC সর্বোচ্চ $500 (বয়স ১৭+)', isCorrect: true },
          { textEn: `No, because ${fmt(earn)} exceeds $5,300`, textBn: `না, কারণ ${fmt(earn)} আয় $5,300-এর বেশি`, isCorrect: false },
          { textEn: 'Yes -> CTC up to $2,200', textBn: 'হ্যাঁ -> CTC সর্বোচ্চ $2,200', isCorrect: false },
          { textEn: 'No, college students cannot be dependents', textBn: 'না, কলেজছাত্র ডিপেন্ডেন্ট হতে পারে না', isCorrect: false },
        ],
        `Answer: Yes! There is NO gross income limit for a Qualifying Child (full-time student under age 24). Because age is 17+, the credit is ODC up to $500.`,
        `উত্তর: হ্যাঁ! Qualifying Child-এর জন্য আয়ের কোনো সীমা নেই (ফুল-টাইম ছাত্র <২৪ বছর)। বয়স ১৭+ হওয়ায় ODC সর্বোচ্চ $500 প্রযোজ্য।`,
        'Remember: $5,300 gross income limit applies ONLY to Qualifying Relatives, not Qualifying Children.',
        'মনে রাখুন: $5,300 আয়ের সীমা শুধু Qualifying Relative-এর জন্য, Qualifying Child-এর জন্য নয়।'
      );
    }
    if (branch === 'relative_under') {
      const inc = randInt(1800, 4900, 100);
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 9 · Qualifying Relative',
        `Client ${name} provides >50% of support for their retired mother, whose taxable gross income is ${fmt(inc)} in 2026 (below $5,300). Can ${name} claim her and which credit applies?`,
        `ক্লায়েন্ট ${name} তাঁর অবসরপ্রাপ্ত মায়ের ৫০%-এর বেশি ভরণপোষণ খরচ বহন করেন এবং ২০২৬ সালে মায়ের করযোগ্য আয় ${fmt(inc)} ($5,300-এর নিচে)। ক্লেইম করা যাবে কি এবং কোন ক্রেডিট?`,
        [
          { textEn: 'Yes, as Qualifying Relative -> ODC up to $500', textBn: 'হ্যাঁ, Qualifying Relative হিসেবে -> ODC সর্বোচ্চ $500', isCorrect: true },
          { textEn: 'Yes -> CTC up to $2,200', textBn: 'হ্যাঁ -> CTC সর্বোচ্চ $2,200', isCorrect: false },
          { textEn: 'No, gross income must be $0', textBn: 'না, আয় $0 হতে হবে', isCorrect: false },
          { textEn: 'No, parents cannot be dependents', textBn: 'না, মা-বাবা ডিপেন্ডেন্ট হতে পারেন না', isCorrect: false },
        ],
        `Answer: Yes, as a Qualifying Relative (gross income ${fmt(inc)} < $5,300 for 2026, >50% support). Eligible for Credit for Other Dependents (ODC) up to $500.`,
        `উত্তর: হ্যাঁ, Qualifying Relative হিসেবে ক্লেইম করতে পারবেন এবং ODC সর্বোচ্চ $500 পাবেন।`,
        'Qualifying Relatives qualify for ODC (up to $500), never CTC.',
        'Qualifying Relative-এর জন্য শুধু ODC ($500 পর্যন্ত) হয়।'
      );
    }
    const incOver = randInt(5600, 9200, 200);
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 9 · Qualifying Relative Limit',
      `Client ${name} supports an elderly uncle (providing 60% of support), but the uncle had ${fmt(incOver)} in taxable gross income in 2026. Can ${name} claim him as a Qualifying Relative?`,
      `ক্লায়েন্ট ${name} তাঁর চাচার ৬০% খরচ বহন করেন, কিন্তু ২০২৬ সালে চাচার করযোগ্য আয় ${fmt(incOver)}। তাঁকে কি Qualifying Relative হিসেবে ক্লেইম করা যাবে?`,
      [
        {
          textEn: `No — taxable gross income (${fmt(incOver)}) is not below the $5,300 limit for 2026`,
          textBn: `না — ২০২৬-এর জন্য করযোগ্য আয় (${fmt(incOver)}) $5,300 সীমার নিচে নয়`,
          isCorrect: true,
        },
        { textEn: 'Yes, because taxpayer provides >50% support', textBn: 'হ্যাঁ, কারণ করদাতা ৫০%-এর বেশি খরচ দিচ্ছেন', isCorrect: false },
        { textEn: 'Yes, for CTC up to $2,200', textBn: 'হ্যাঁ, CTC $2,200-এর জন্য', isCorrect: false },
        { textEn: 'Yes, there is no gross income limit for relatives', textBn: 'হ্যাঁ, আত্মীয়ের জন্য আয়ের সীমা নেই', isCorrect: false },
      ],
      `Answer: No. A Qualifying Relative’s taxable gross income must be below $5,300 for 2026.`,
      `উত্তর: না। Qualifying Relative-এর ২০২৬ সালের করযোগ্য আয় অবশ্যই $5,300-এর নিচে হতে হবে।`,
      'Always verify the $5,300 gross income test for Qualifying Relatives in 2026.',
      '২০২৬-এ Qualifying Relative-এর ক্ষেত্রে $5,300 আয়ের সীমাটি অবশ্যই যাচাই করবেন।'
    );
  },

  // 25. Topic 2: Tax Authority & Federal vs State
  (uid) => {
    const state = pick(['California', 'New York']);
    const askAuth = Math.random() > 0.5;
    if (askAuth) {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 2 · Congress / Treasury / IRS',
        'Which U.S. body makes federal tax laws (IRC), which issues tax regulations (IRC § 7805), and which administers/enforces tax laws?',
        'আমেরিকায় কারা ট্যাক্স আইন (IRC) বানায়, কারা রেগুলেশন (IRC § 7805) জারি করে এবং কারা ট্যাক্স আদায় ও অডিট করে?',
        [
          {
            textEn: 'Congress makes tax laws; Treasury issues regulations; IRS administers and enforces tax laws',
            textBn: 'Congress আইন বানায়; Treasury রেগুলেশন দেয়; IRS পরিচালনা ও প্রয়োগ করে',
            isCorrect: true,
          },
          {
            textEn: 'IRS makes laws; Congress audits returns; Treasury collects state taxes',
            textBn: 'IRS আইন বানায়; Congress অডিট করে; Treasury স্টেট ট্যাক্স তোলে',
            isCorrect: false,
          },
          {
            textEn: 'Treasury makes laws; IRS issues regulations; Congress collects refunds',
            textBn: 'Treasury আইন বানায়; IRS রেগুলেশন দেয়; Congress রিফান্ড দেয়',
            isCorrect: false,
          },
          {
            textEn: 'IRS makes laws and issues all Treasury regulations',
            textBn: 'IRS-ই আইন ও সব রেগুলেশন বানায়',
            isCorrect: false,
          },
        ],
        'Answer: Congress makes tax laws (IRC), Department of the Treasury issues regulations (IRC § 7805), and the IRS administers and enforces tax laws (16th Amendment allows federal income tax).',
        'উত্তর: Congress ট্যাক্স আইন বানায়, Treasury রেগুলেশন জারি করে এবং IRS আইন পরিচালনা ও প্রয়োগ করে।',
        'Remember: Congress -> Laws, Treasury -> Regulations, IRS -> Enforcement.',
        'সহজ সূত্র: Congress -> আইন, Treasury -> রেগুলেশন, IRS -> প্রয়োগ।'
      );
    }
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 2 · Federal vs. State Taxes',
      `A client living in ${state} brings their Form 1040 and asks whether their ${state} state income tax return is also filed with the IRS inside Form 1040.`,
      `${state}-এ বসবাসরত এক ক্লায়েন্ট জিজ্ঞেস করলেন তাঁর ${state} স্টেটের আয়কর রিটার্নও কি Form 1040-এর সাথে IRS-এ জমা হয়?`,
      [
        {
          textEn: `No — Form 1040 is for Federal Income Tax only; ${state} state tax requires a separate state return and is NOT filed with the IRS`,
          textBn: `না — Form 1040 শুধু Federal ট্যাক্সের জন্য; ${state}-এর স্টেট রিটার্ন আলাদাভাবে জমা হয়, IRS-এ নয়`,
          isCorrect: true,
        },
        { textEn: 'Yes, state income taxes are collected by the IRS on Form 1040', textBn: 'হ্যাঁ, Form 1040-এর মাধ্যমে IRS স্টেট ট্যাক্স নেয়', isCorrect: false },
        { textEn: `Only ${state} residents file state tax with the IRS`, textBn: `শুধু ${state}-এর বাসিন্দারা IRS-এ স্টেট ট্যাক্স দেন`, isCorrect: false },
        { textEn: 'State income taxes go on Schedule 1 Line 8', textBn: 'স্টেট ট্যাক্স Schedule 1 Line 8-এ যায়', isCorrect: false },
      ],
      `Answer: No. Form 1040 is for Federal Income Tax. States such as California and New York may require separate state tax returns, which are NOT filed with the IRS.`,
      `উত্তর: না। Form 1040 শুধু Federal Income Tax-এর জন্য; California বা New York-এর মতো স্টেট রিটার্ন আলাদাভাবে জমা হয় এবং IRS-এ ফাইল করা হয় না।`,
      'In ProSeries, prepare and e-file the Federal 1040 and the separate State return.',
      'ProSeries-এ Federal 1040 এবং State রিটার্ন আলাদাভাবে প্রস্তুত ও ফাইল করতে হয়।'
    );
  },

  // 26. Topic 4 & 5: Section 301.9100-2 & Combat Zone
  (uid) => {
    const isCombat = Math.random() > 0.45;
    if (isCombat) {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 5 · Combat Zone Relief',
        'A qualifying U.S. military enlisted member served in a designated combat zone and left the zone. How long does the automatic deadline extension generally continue, and how is combat pay taxed?',
        'একজন U.S. সামরিক (Enlisted) সদস্য কমব্যাট জোনে দায়িত্ব পালন করে ফিরে এসেছেন। ফাইল ও পেমেন্টের স্বয়ংক্রিয় এক্সটেনশন সাধারণত কত দিন থাকে এবং কমব্যাট পে কীভাবে ট্যাক্স হয়?',
        [
          {
            textEn: 'Generally 180 days after leaving the combat zone (+ applicable additional time); enlisted/warrant officers receive full exclusion of qualifying combat pay',
            textBn: 'কমব্যাট জোন ছাড়ার পর সাধারণত ১৮০ দিন (+ অতিরিক্ত সময়); Enlisted ও Warrant officer-রা পূর্ণ করমুক্ত সুবিধা পান',
            isCorrect: true,
          },
          { textEn: '30 days only; 50% of combat pay is taxable', textBn: 'মাত্র ৩০ দিন; ৫০% করযোগ্য', isCorrect: false },
          { textEn: '6 months via Form 4868; all combat pay goes on Line 1a', textBn: '৬ মাস; সব কমব্যাট পে Line 1a-তে যায়', isCorrect: false },
          { textEn: '90 days; commissioned officers get full exclusion with no limit', textBn: '৯০ দিন; অফিসারদের কোনো সীমা নেই', isCorrect: false },
        ],
        'Answer: Extension generally continues for 180 days after leaving the combat zone plus applicable additional time (IRC § 7508); qualifying combat pay is excluded (full exclusion for enlisted/warrant officers; limit for commissioned officers — IRC § 112).',
        'উত্তর: কমব্যাট জোন ছাড়ার পর সাধারণত ১৮০ দিন (+ অতিরিক্ত সময়) এক্সটেনশন থাকে এবং Enlisted/Warrant officer-দের যোগ্য কমব্যাট পে সম্পূর্ণ করমুক্ত।',
        'Combat zone pay election appears on Form 1040 Line 1i (excluded from 1z).',
        'কমব্যাট পে-র ইলেকশন Form 1040 Line 1i-তে দেখাতে হয় (1z-এ যোগ হয় না)।'
      );
    }
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 4 · Section 301.9100-2',
      'A taxpayer missed a deadline to make a qualifying tax election, meets IRS requirements, and wants automatic IRS relief. How much additional time does Treasury Regulation § 301.9100-2 generally provide?',
      'একজন করদাতা যোগ্য Tax Election করার ডেডলাইন মিস করেছেন এবং IRS-এর শর্ত পূরণ করে অটোমেটিক রিলিফের যোগ্য। Section 301.9100-2 অনুযায়ী সাধারণত কতটুকু অতিরিক্ত সময় পাওয়া যায়?',
      [
        { textEn: 'Generally an additional six (6) months', textBn: 'সাধারণত অতিরিক্ত ছয় (৬) মাস', isCorrect: true },
        { textEn: '180 days after leaving the U.S.', textBn: 'আমেরিকা ছাড়ার ১৮০ দিন', isCorrect: false },
        { textEn: 'Two full tax years', textBn: 'পুরো দুই বছর', isCorrect: false },
        { textEn: '30 days only', textBn: 'মাত্র ৩০ দিন', isCorrect: false },
      ],
      'Answer: Generally provides an additional six months for certain qualifying elections under Treasury Regulation § 301.9100-2, provided IRS requirements are met and the original or amended return is filed correctly.',
      'উত্তর: Treasury Regulation § 301.9100-2 অনুযায়ী শর্ত পূরণ করলে নির্দিষ্ট যোগ্য ইলেকশনের জন্য সাধারণত অতিরিক্ত ছয় (৬) মাস সময় পাওয়া যায়।',
      'Check the "Filed Pursuant to Section 301.9100-2" box when applicable.',
      'প্রযোজ্য হলে রিটার্নে Section 301.9100-2 চেকবক্সটি অন করবেন।'
    );
  },

  // 27. Topic 7: Taxpayer Identification Numbers (SSN / ITIN / ATIN / PTIN)
  (uid) => {
    const idType = pick(['ITIN', 'ATIN', 'PTIN', 'SSN'] as const);
    if (idType === 'ITIN') {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 7 · ITIN Rules',
        'A taxpayer needs a U.S. tax ID number but is NOT eligible for an SSN. Which number do they apply for, using which form, and when does it expire?',
        'একজন করদাতার U.S. ট্যাক্স আইডি দরকার কিন্তু তিনি SSN পাওয়ার যোগ্য নন। তিনি কোন নম্বরের জন্য কোন ফর্মে আবেদন করবেন এবং কবে মেয়াদ শেষ হয়?',
        [
          {
            textEn: 'ITIN via Form W-7 (issued by IRS; no work auth/SS benefits; expires if unused 3 consecutive years)',
            textBn: 'Form W-7 দিয়ে ITIN (IRS দেয়; কাজের অনুমতি দেয় না; টানা ৩ বছর ব্যবহার না করলে বাতিল হয়)',
            isCorrect: true,
          },
          { textEn: 'ATIN via Form W-7A (valid 2 years)', textBn: 'Form W-7A দিয়ে ATIN (২ বছর মেয়াদী)', isCorrect: false },
          { textEn: 'PTIN via SSA (renewed annually)', textBn: 'SSA থেকে PTIN', isCorrect: false },
          { textEn: 'SSN via Form 4852', textBn: 'Form 4852 দিয়ে SSN', isCorrect: false },
        ],
        'Answer: ITIN (Individual Taxpayer Identification Number), issued by IRS via Form W-7. It does not provide work authorization or Social Security benefits and generally expires if unused for three consecutive years.',
        'উত্তর: Form W-7 দিয়ে IRS থেকে ITIN নিতে হবে। এটি কাজের অনুমতি বা সোশ্যাল সিকিউরিটি দেয় না এবং টানা ৩ বছর ব্যবহার না করলে মেয়াদ শেষ হয়।',
        'Verify active ITINs before e-filing in ProSeries.',
        'ProSeries-এ ফাইল করার আগে ITIN সক্রিয় আছে কি না যাচাই করবেন।'
      );
    }
    if (idType === 'ATIN') {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 7 · ATIN Rules',
        'Adoptive parents cannot obtain an adopted child’s SSN in time for filing. Which temporary ID number applies, on what form, and how long is it generally valid?',
        'দত্তক নেওয়া শিশুর SSN সময়মতো না পেলে কোন অস্থায়ী নম্বর কোন ফর্মে নিতে হয় এবং এটি সাধারণত কত বছর বৈধ থাকে?',
        [
          { textEn: 'ATIN via Form W-7A (issued by IRS; generally valid for 2 years)', textBn: 'Form W-7A দিয়ে ATIN (IRS দেয়; সাধারণত ২ বছর মেয়াদী)', isCorrect: true },
          { textEn: 'ITIN via Form W-7 (expires after 3 years unused)', textBn: 'Form W-7 দিয়ে ITIN', isCorrect: false },
          { textEn: 'PTIN (renewed annually)', textBn: 'PTIN (প্রতি বছর নবায়ন)', isCorrect: false },
          { textEn: 'SSN via Form 8839', textBn: 'Form 8839 দিয়ে SSN', isCorrect: false },
        ],
        'Answer: ATIN (Adoption Taxpayer Identification Number), issued by IRS using Form W-7A, generally valid for two years.',
        'উত্তর: Form W-7A ব্যবহার করে IRS থেকে ATIN নিতে হয়, যা সাধারণত দুই (২) বছর বৈধ থাকে।',
        'Enter the ATIN in the dependent identification section of Form 1040.',
        'Form 1040-এর Dependent অংশে এই ATIN বসাতে হয়।'
      );
    }
    if (idType === 'PTIN') {
      return buildQuestion(
        uid,
        'Session 04',
        'Topic 7 · PTIN Rules',
        'As a paid tax return preparer using ProSeries, which identification number must you renew annually and enter in the Paid Preparer Use Only section of Form 1040?',
        'ProSeries-এ Paid tax preparer হিসেবে কাজ করতে হলে কোন নম্বর প্রতি বছর নবায়ন করতে হয় এবং Form 1040-এর Paid Preparer Use Only অংশে বসাতে হয়?',
        [
          { textEn: 'PTIN (issued by IRS; renewed annually)', textBn: 'PTIN (IRS দেয়; প্রতি বছর নবায়ন করতে হয়)', isCorrect: true },
          { textEn: 'ITIN (Form W-7)', textBn: 'ITIN (Form W-7)', isCorrect: false },
          { textEn: 'ATIN (Form W-7A)', textBn: 'ATIN (Form W-7A)', isCorrect: false },
          { textEn: 'SSN only', textBn: 'শুধু SSN', isCorrect: false },
        ],
        'Answer: PTIN (Preparer Tax Identification Number), issued by the IRS, must be renewed annually and entered in the Paid Preparer Use Only section of Form 1040.',
        'উত্তর: PTIN (Preparer Tax Identification Number), যা IRS দেয় এবং প্রতি বছর নবায়ন করে Paid Preparer Use Only অংশে বসাতে হয়।',
        'Keep your PTIN renewed and configured in ProSeries preparer settings.',
        'ProSeries সেটিংসে আপনার নবায়নকৃত PTIN সংযুক্ত রাখুন।'
      );
    }
    return buildQuestion(
      uid,
      'Session 04',
      'Topic 7 · SSN Rules',
      'Which agency issues a Social Security Number (SSN), and where is it entered on Form 1040?',
      'Social Security Number (SSN) কোন সংস্থা ইস্যু করে এবং Form 1040-এর কোথায় বসানো হয়?',
      [
        {
          textEn: 'Issued by Social Security Administration (SSA); entered in taxpayer, spouse, and dependent identification sections',
          textBn: 'Social Security Administration (SSA) ইস্যু করে; taxpayer, spouse ও dependent অংশে বসে',
          isCorrect: true,
        },
        { textEn: 'Issued by IRS via Form W-7', textBn: 'Form W-7-এ IRS ইস্যু করে', isCorrect: false },
        { textEn: 'Issued by Treasury; entered in Paid Preparer section', textBn: 'Treasury ইস্যু করে; Paid Preparer অংশে বসে', isCorrect: false },
        { textEn: 'Issued by IRS via Form W-7A', textBn: 'Form W-7A-তে IRS দেয়', isCorrect: false },
      ],
      'Answer: SSN is issued by the Social Security Administration (SSA) for U.S. citizens and eligible individuals, and entered in the taxpayer, spouse, and dependent identification sections of Form 1040.',
      'উত্তর: SSN ইস্যু করে SSA (Social Security Administration) এবং তা Form 1040-এর taxpayer, spouse ও dependent শনাক্তকরণ ঘরে বসে।',
      'Always double-check SSNs for taxpayer, spouse, and dependents (also required for CTC).',
      'Taxpayer, Spouse ও Dependent-দের SSN নির্ভুল আছে কি না যাচাই করবেন।'
    );
  },

  // Session 04 Acronyms & Full Forms (ITIN, ATIN, PTIN, ECI, NEC, QSS, IRD, CTC, ODC)
  (uid) => {
    const item = pick([
      {
        abbr: 'ECI (Form 1040-NR)',
        full: 'Effectively Connected Income',
        meaningBn: 'U.S. ব্যবসা বা চাকরির সাথে যুক্ত আয়, যা সাধারণ ধাপে ধাপে (Graduated) হারে করযোগ্য',
        wrong1: 'Estimated Credit Income',
        wrong2: 'Exempt Citizen Interest',
        wrong3: 'Electronic Check Input',
      },
      {
        abbr: 'NEC (Form 1040-NR)',
        full: 'Not Effectively Connected Income',
        meaningBn: 'ব্যবসার সাথে যুক্ত নয় এমন প্যাসিভ U.S. আয় (সাধারণত ৩০% বা ট্রিটি হারে করযোগ্য)',
        wrong1: 'Non-Exempt Compensation',
        wrong2: 'National Earned Credit',
        wrong3: 'Net Estate Capital',
      },
      {
        abbr: 'QSS',
        full: 'Qualifying Surviving Spouse',
        meaningBn: 'স্বামী/স্ত্রীর মৃত্যুর পরের ২ বছর নির্ভরশীল সন্তানসহ স্ট্যাটাস (২০২৬ ডিডাকশন $32,200)',
        wrong1: 'Quarterly Social Security',
        wrong2: 'Qualified Single Status',
        wrong3: 'Qualifying Senior Support',
      },
      {
        abbr: 'ITIN / ATIN / PTIN',
        full: 'Individual / Adoption / Preparer Taxpayer Identification Number',
        meaningBn: 'যথাক্রমে Form W-7 (৩ বছর অব্যবহৃত থাকলে মেয়াদ শেষ), Form W-7A (২ বছর) এবং Paid Preparer (প্রতি বছর রিনিউ)',
        wrong1: 'International / Annual / Personal Tax Index Number',
        wrong2: 'Internal / Alien / Payroll Tax Identification Number',
        wrong3: 'Income / Adjusted / Provisional Tax ID Number',
      },
      {
        abbr: 'CTC & ODC',
        full: 'Child Tax Credit ($2,200) & Credit for Other Dependents ($500)',
        meaningBn: 'CTC: ১৭ বছরের নিচে ও বৈধ SSN ($2,200); ODC: ১৭+ বা Qualifying Relative ($500)',
        wrong1: 'Capital Tax Credit & Ordinary Deduction Credit',
        wrong2: 'Combined Taxpayer Credit & Optional Dependent Credit',
        wrong3: 'Child Tuition Credit & Overseas Deduction Credit',
      },
      {
        abbr: 'IRD',
        full: 'Income in Respect of a Decedent',
        meaningBn: 'মৃত ব্যক্তির মৃত্যু-পূর্ব অর্জিত কিন্তু মৃত্যুর পর পাওয়া আয় (IRC § 691)',
        wrong1: 'Internal Revenue Deduction',
        wrong2: 'Individual Retirement Distribution',
        wrong3: 'Itemized Refund Disclosure',
      },
    ]);
    return buildQuestion(
      uid,
      'Session 04',
      `Full Form · ${item.abbr}`,
      `In Session 04 (Form 1040 Foundations), what is the exact full form of "${item.abbr}"?`,
      `Session 04 অনুযায়ী "${item.abbr}"-এর সঠিক পূর্ণরূপ (Full form) কী?`,
      [
        { textEn: item.full, textBn: `${item.full} — ${item.meaningBn}`, isCorrect: true },
        { textEn: item.wrong1, textBn: item.wrong1, isCorrect: false },
        { textEn: item.wrong2, textBn: item.wrong2, isCorrect: false },
        { textEn: item.wrong3, textBn: item.wrong3, isCorrect: false },
      ],
      `Answer: ${item.abbr} = ${item.full}. (${item.meaningBn})`,
      `উত্তর: ${item.abbr}-এর পূর্ণরূপ হলো ${item.full}। ${item.meaningBn}`,
      'Distinguish 1040-NR ECI/NEC from 1099-NEC, and verify ITIN (W-7) vs ATIN (W-7A) vs PTIN.',
      '1040-NR-এর ECI/NEC এবং ITIN/ATIN/PTIN-এর পূর্ণরূপ ও ফর্ম মনে রাখুন।'
    );
  },
];

const SCHEDULE_1_GENERATORS: GeneratorFn[] = [
  // S1-1. Before Line 1 — Mixed Form 1099-K Adjustment Area & $20,000/200 threshold
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const biz = randInt(900, 3600, 100);
    const repayment = randInt(300, 1500, 100);
    const total = biz + repayment;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 · 1099-K Adjustment Area',
      `Client ${name} receives a Form 1099-K for ${fmt(total)}: ${fmt(biz)} is sole proprietorship sales and ${fmt(repayment)} is repayment of money lent to a friend. How should this be reported?`,
      `ক্লায়েন্ট ${name} ${fmt(total)}-এর একটি Form 1099-K পেয়েছেন: ${fmt(biz)} একক ব্যবসার বিক্রি এবং ${fmt(repayment)} বন্ধুকে ধার দেওয়া টাকা ফেরত। কীভাবে রিপোর্ট করবেন?`,
      [
        {
          textEn: `Report ${fmt(biz)} on Schedule C; account for the erroneous ${fmt(repayment)} in the Schedule 1 top adjustment area (do not enter full ${fmt(total)} on Schedule C)`,
          textBn: `Schedule C-তে ${fmt(biz)} এবং ভুল ${fmt(repayment)} Schedule 1-এর উপরের 1099-K adjustment অংশে সমন্বয় করবেন`,
          isCorrect: true,
        },
        { textEn: `Report the entire ${fmt(total)} as business income on Schedule C`, textBn: `পুরো ${fmt(total)} Schedule C-তে বসাবেন`, isCorrect: false },
        { textEn: `Report ${fmt(total)} directly on Schedule 1 Line 8z`, textBn: `পুরো ${fmt(total)} Line 8z-এ বসাবেন`, isCorrect: false },
        { textEn: `Ignore Form 1099-K because total is under $20,000`, textBn: `$20,000-এর কম হওয়ায় পুরোটা বাদ দেবেন`, isCorrect: false },
      ],
      `Answer: Report ${fmt(biz)} as Schedule C gross receipts and account for the erroneous ${fmt(repayment)} in the Schedule 1 top 1099-K adjustment area. Remember: general federal 1099-K threshold is >$20,000 AND >200 transactions, but taxable income must still be reported even without 1099-K.`,
      `উত্তর: ব্যবসার ${fmt(biz)} Schedule C-তে যাবে এবং বন্ধুর ফেরত দেওয়া ভুল ${fmt(repayment)} Schedule 1-এর শুরুর 1099-K সমন্বয় ঘরে দেখাবেন।`,
      'Mistake #2: Never automatically enter the entire Form 1099-K on Schedule C.',
      'সতর্কতা: কখনোই পুরো 1099-K সরাসরি Schedule C-তে বসাবেন না।'
    );
  },

  // S1-2. Line 1 — State/Local Tax Refund (1099-G) Standard vs Itemized
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const refund = randInt(400, 2200, 100);
    const usedStd = Math.random() > 0.45;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 1 · State Tax Refund',
      `Client ${name} receives Form 1099-G in 2026 for a ${fmt(refund)} 2025 state income tax refund. ${name} ${
        usedStd ? 'claimed the STANDARD deduction' : 'ITEMIZED deductions and deducted state income taxes'
      } for 2025. How is this treated on Schedule 1 Line 1?`,
      `ক্লায়েন্ট ${name} ২০২৬-এ ২০২৫ সালের স্টেট ট্যাক্স রিফান্ড হিসেবে ${fmt(refund)} পেয়েছেন (Form 1099-G)। তিনি ২০২৫-এ ${
        usedStd ? 'Standard deduction নিয়েছিলেন' : 'Itemized deduction নিয়ে স্টেট ট্যাক্স বাদ দিয়েছিলেন'
      }। Schedule 1 Line 1-এ কী হবে?`,
      [
        {
          textEn: usedStd
            ? 'Generally NOT taxable ($0 on Line 1) because client got no prior federal deduction benefit'
            : 'Potentially taxable — calculate actual federal tax benefit considering SALT limitation',
          textBn: usedStd
            ? 'সাধারণত করযোগ্য নয় ($0), কারণ আগের বছর ফেডারেল ট্যাক্সে কোনো ছাড় পাননি'
            : 'আংশিক বা পুরো করযোগ্য হতে পারে — SALT সীমাসহ প্রকৃত ট্যাক্স সুবিধা হিসাব করতে হবে',
          isCorrect: true,
        },
        {
          textEn: usedStd
            ? `Automatically include full ${fmt(refund)} on Line 1 because 1099-G was issued`
            : 'Report on Schedule 1 Line 7 as unemployment',
          textBn: usedStd
            ? `1099-G থাকায় পুরো ${fmt(refund)} Line 1-এ দেবেন`
            : 'বেকার ভাতা হিসেবে Line 7-এ দেবেন',
          isCorrect: false,
        },
        { textEn: 'Report on Form 1040 Line 2b', textBn: 'Form 1040 Line 2b-তে বসাবেন', isCorrect: false },
        { textEn: 'Always 100% taxable regardless of prior return', textBn: 'সবসময় ১০০% করযোগ্য', isCorrect: false },
      ],
      usedStd
        ? `Answer: Generally NOT taxable ($0 on Line 1). A refund is not automatically taxable merely because Form 1099-G was issued.`
        : `Answer: Potentially taxable on Schedule 1 Line 1. Calculate the actual tax benefit from 2025 Schedule A considering the SALT limitation.`,
      usedStd
        ? `উত্তর: সাধারণত করযোগ্য নয় ($0), কারণ Standard deduction নেওয়ায় স্টেট ট্যাক্স থেকে কোনো ফেডারেল ছাড় পাননি।`
        : `উত্তর: Itemize করায় কিছু অংশ বা পুরোটা করযোগ্য হতে পারে; 2025 Schedule A ও SALT সীমা দেখে State-tax refund worksheet দিয়ে হিসাব করবেন।`,
      'Review prior-year Schedule A before including any Form 1099-G state refund on Line 1.',
      'Line 1-এ দেওয়ার আগে অবশ্যই গত বছরের রিটার্ন ও Schedule A পরীক্ষা করবেন।'
    );
  },

  // S1-3. Lines 2a & 2b — Alimony & Child Support / Divorce Date
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const amt = randInt(6000, 24000, 1000);
    const branch = pick(['pre2019', 'post2018', 'child_support'] as const);
    if (branch === 'pre2019') {
      const year = pick([2015, 2016, 2017, 2018]);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 2a/2b · Alimony',
        `Client ${name} received ${fmt(amt)} in qualifying alimony in 2026 under a ${year} divorce agreement (no later modification adopting post-2018 rules). What goes on Schedule 1 Lines 2a and 2b?`,
        `ক্লায়েন্ট ${name} ${year} সালের ডিভোর্স চুক্তি অনুযায়ী ২০২৬-এ ${fmt(amt)} যোগ্য Alimony পেয়েছেন (পরবর্তী নতুন নিয়ম গ্রহণের কোনো সংশোধনী নেই)। Schedule 1 Line 2a ও 2b-তে কী বসবে?`,
        [
          {
            textEn: `Line 2a = ${fmt(amt)}; Line 2b = original agreement date (info only, NOT added to Line 10)`,
            textBn: `Line 2a = ${fmt(amt)}; Line 2b = মূল চুক্তির তারিখ (শুধু তথ্য, Line 10-এ যোগ হয় না)`,
            isCorrect: true,
          },
          { textEn: `Line 2a = $0; Line 2b = ${fmt(amt)}`, textBn: `Line 2a = $0; Line 2b = ${fmt(amt)}`, isCorrect: false },
          { textEn: 'Not taxable after 2018 regardless of agreement year', textBn: 'চুক্তির বছর যা-ই হোক ২০২৬-এ করযোগ্য নয়', isCorrect: false },
          { textEn: `Report ${fmt(amt)} on Form 1040 Line 1a`, textBn: `Form 1040 Line 1a-তে বসবে`, isCorrect: false },
        ],
        `Answer: Line 2a = ${fmt(amt)} (taxable under pre-2019 agreement) and Line 2b = original divorce/separation agreement date (informational only).`,
        `উত্তর: ২০১৯-এর আগের চুক্তি হওয়ায় Line 2a = ${fmt(amt)} এবং Line 2b-তে মূল চুক্তির তারিখ বসবে।`,
        'Check modifications too — a pre-2019 agreement modified to adopt newer rules becomes nontaxable.',
        'চুক্তি পরে সংশোধন করে নতুন নিয়ম গ্রহণ করা হয়েছে কি না তাও দেখে নেবেন।'
      );
    }
    if (branch === 'post2018') {
      const year = pick([2019, 2021, 2023, 2024]);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 2a/2b · Alimony',
        `Client ${name} received ${fmt(amt)} in alimony during 2026 under a divorce decree executed in ${year}. How much goes on Schedule 1 Line 2a?`,
        `ক্লায়েন্ট ${name} ${year} সালে সম্পাদিত ডিভোর্স ডিক্রি অনুযায়ী ২০২৬ সালে ${fmt(amt)} Alimony পেয়েছেন। Schedule 1 Line 2a-তে কত বসবে?`,
        [
          { textEn: '$0 — agreements executed after 2018 are generally NOT taxable to recipient', textBn: '$0 — ২০১৮-র পরের চুক্তি প্রাপকের জন্য করযোগ্য নয়', isCorrect: true },
          { textEn: `${fmt(amt)} on Line 2a`, textBn: `Line 2a-তে ${fmt(amt)}`, isCorrect: false },
          { textEn: `${fmt(amt * 0.5)} (50% taxable)`, textBn: `অর্ধেক (${fmt(amt * 0.5)}) করযোগ্য`, isCorrect: false },
          { textEn: `${fmt(amt)} on Line 8z`, textBn: `Line 8z-এ ${fmt(amt)}`, isCorrect: false },
        ],
        `Answer: $0. Alimony under agreements executed after 2018 is generally not taxable to the recipient and not deductible by the payer.`,
        `উত্তর: $0। ২০১৮-র পরের চুক্তির Alimony প্রাপকের জন্য করযোগ্য নয়।`,
        'Always verify agreement execution date before entering Line 2a.',
        'চুক্তির বছর ২০১৯-এর আগে না পরে তা আগে নিশ্চিত করবেন।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 2a/2b · Alimony',
      `Client ${name} received ${fmt(amt)} in child support and property settlement under a 2016 divorce decree. How much goes on Schedule 1 Line 2a?`,
      `ক্লায়েন্ট ${name} ২০১৬ সালের ডিক্রি অনুযায়ী ${fmt(amt)} Child support ও Property settlement পেয়েছেন। Line 2a-তে কত বসবে?`,
      [
        { textEn: '$0 — child support and property settlements are NOT taxable alimony', textBn: '$0 — Child support এবং Property settlement করযোগ্য Alimony নয়', isCorrect: true },
        { textEn: `${fmt(amt)} on Line 2a`, textBn: `Line 2a-তে ${fmt(amt)}`, isCorrect: false },
        { textEn: `${fmt(amt)} on Line 8z`, textBn: `Line 8z-এ ${fmt(amt)}`, isCorrect: false },
        { textEn: `${fmt(amt)} on Form 1040 Line 1h`, textBn: `Form 1040 Line 1h-তে`, isCorrect: false },
      ],
      'Answer: $0. Child support and property settlements are NOT taxable alimony.',
      'উত্তর: $0। Child support ও Property settlement কখনোই করযোগ্য Alimony নয়।',
      'Separate alimony from child support and property transfers in ProSeries.',
      'ProSeries-এ Alimony থেকে Child support আলাদা করে বাদ রাখবেন।'
    );
  },

  // S1-4. Line 3 — 2026 1099-NEC $2,000 Threshold & Schedule C vs Airbnb Schedule E
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const askNec = Math.random() > 0.45;
    if (askNec) {
      const cashAmt = randInt(900, 1900, 100);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 3 · 2026 1099-NEC Rule',
        `In 2026, client ${name} earned ${fmt(cashAmt)} doing freelance design via Zelle and received NO Form 1099-NEC because the 2026 threshold rose to $2,000. Does ${name} have to report ${fmt(cashAmt)}, and where?`,
        `২০২৬ সালে ক্লায়েন্ট ${name} ফ্রিল্যান্সিং করে Zelle-তে ${fmt(cashAmt)} পেয়েছেন; ২০২৬-এ 1099-NEC সীমা $2,000 হওয়ায় কোনো ফর্ম পাননি। ${fmt(cashAmt)} কি রিপোর্ট করতে হবে এবং কোথায়?`,
        [
          {
            textEn: `Yes — taxable business income must still be reported on Schedule C -> Schedule 1 Line 3 even without a 1099`,
            textBn: `হ্যাঁ — 1099 না পেলেও করযোগ্য ব্যবসায়িক আয় Schedule C হয়ে Schedule 1 Line 3-এ রিপোর্ট করতে হবে`,
            isCorrect: true,
          },
          { textEn: 'No — income under the $2,000 Form 1099-NEC threshold is tax-exempt', textBn: 'না — $2,000-এর নিচের আয় করমুক্ত', isCorrect: false },
          { textEn: 'Report it on Form 1040 Line 1a as W-2 wages', textBn: 'Form 1040 Line 1a-তে', isCorrect: false },
          { textEn: 'Put it on Schedule 1 Line 8z', textBn: 'Schedule 1 Line 8z-এ', isCorrect: false },
        ],
        `Answer: Yes! The 2026 increase of Form 1099-NEC reporting threshold from $600 to $2,000 governs the payer’s reporting duty; it does NOT exempt the recipient’s income from tax.`,
        `উত্তর: হ্যাঁ! $2,000-এর সীমা কেবল পেয়ারের ফর্ম দেওয়ার নিয়ম—ক্লায়েন্টের আয় করমুক্ত হয় না, তাই Schedule C হয়ে Line 3-এ দিতে হবে।`,
        'Mistake #1: Business income always goes to Schedule C -> Line 3, never Line 8z.',
        'ব্যবসার আয় সবসময় Schedule C হয়ে Line 3-এ যাবে, Line 8z-এ নয়।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 3 · Airbnb / Rental Rule',
      `Client ${name} rents out a property on Airbnb with frequent short stays, but provides NO substantial services primarily for guests’ convenience. Where does this generally belong?`,
      `ক্লায়েন্ট ${name} Airbnb-তে স্বল্পমেয়াদি বাড়ি ভাড়া দেন, কিন্তু অতিথিদের জন্য কোনো অতিরিক্ত Substantial services দেন না। এটি সাধারণত কোন শিডিউলে যায়?`,
      [
        {
          textEn: 'Schedule E (Schedule 1 Line 5) — short stays or frequent bookings alone do NOT establish Schedule C treatment',
          textBn: 'Schedule E (Line 5) — শুধু স্বল্পমেয়াদি ভাড়া বা ঘনঘন বুকিংয়েই Schedule C হয় না',
          isCorrect: true,
        },
        { textEn: 'Schedule C automatically because it is on Airbnb', textBn: 'Airbnb হলেই অটো Schedule C', isCorrect: false },
        { textEn: 'Schedule 1 Line 8l', textBn: 'Schedule 1 Line 8l', isCorrect: false },
        { textEn: 'Form 4797 -> Line 4', textBn: 'Form 4797 -> Line 4', isCorrect: false },
      ],
      'Answer: Generally Schedule E -> Schedule 1 Line 5. Schedule C may apply only when substantial services are provided primarily for guests’ convenience.',
      'উত্তর: সাধারণত Schedule E (Line 5)-এ যাবে; অতিথিদের সুবিধার্থে Substantial services দিলেই কেবল Schedule C প্রযোজ্য হয়।',
      'In ProSeries, default Airbnb real estate rentals to Schedule E unless substantial guest services exist.',
      'ProSeries-এ Airbnb বাড়িভাড়া সাধারণত Schedule E-তে দেবেন।'
    );
  },

  // S1-5. Line 4 — Form 4797 Depreciation Recapture / Equipment Sale
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const cost = randInt(12000, 30000, 2000);
    const depr = randInt(8000, cost - 2000, 1000);
    const adjBasis = cost - depr;
    const salePrice = adjBasis + randInt(3000, 9000, 1000);
    const gain = salePrice - adjBasis;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 4 · Form 4797 Gain',
      `Client ${name} sells business equipment originally costing ${fmt(cost)} with ${fmt(depr)} prior depreciation claimed (adjusted basis ${fmt(adjBasis)}) for ${fmt(salePrice)} with $0 selling expenses. What is the gain and where does ordinary section 1245 depreciation recapture flow?`,
      `ক্লায়েন্ট ${name} ${fmt(cost)} মূল্যের ব্যবসার যন্ত্র (আগে ${fmt(depr)} Depreciation নিয়ে Adjusted basis ${fmt(adjBasis)}) বিক্রি করে ${fmt(salePrice)} পেলেন। লাভ কত এবং Section 1245 Ordinary Recapture কোথায় যাবে?`,
      [
        {
          textEn: `${fmt(gain)} gain -> Form 4797 -> Schedule 1 Line 4`,
          textBn: `${fmt(gain)} লাভ -> Form 4797 -> Schedule 1 Line 4`,
          isCorrect: true,
        },
        { textEn: `${fmt(salePrice)} -> Form 8949 -> Schedule D`, textBn: `${fmt(salePrice)} -> Schedule D`, isCorrect: false },
        { textEn: `${fmt(gain)} -> Schedule 1 Line 8z`, textBn: `${fmt(gain)} -> Schedule 1 Line 8z`, isCorrect: false },
        { textEn: `${fmt(cost - salePrice)} loss -> Schedule C`, textBn: `${fmt(cost - salePrice)} লস -> Schedule C`, isCorrect: false },
      ],
      `Answer: ${fmt(gain)} gain (${fmt(salePrice)} minus ${fmt(adjBasis)} adjusted basis) is generally ordinary depreciation recapture under section 1245 and flows through Form 4797 to Schedule 1 Line 4.`,
      `উত্তর: বিক্রয়মূল্য ${fmt(salePrice)} থেকে Adjusted basis ${fmt(adjBasis)} বাদ দিলে ${fmt(gain)} লাভ হয়, যা Section 1245 Ordinary Recapture হিসেবে Form 4797 হয়ে Schedule 1 Line 4-এ যাবে।`,
      'Ordinary stock investment sales still belong on Form 8949 / Schedule D, not Form 4797.',
      'সাধারণ শেয়ার/স্টক বিক্রি যাবে Form 8949 / Schedule D-তে।'
    );
  },

  // S1-6. Line 5 — Rental & K-1 Loss Limitation Order
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const mode = pick(['rental', 'k1_order', 'k1_sep'] as const);
    if (mode === 'rental') {
      const gross = randInt(18000, 36000, 2000);
      const exp = randInt(10000, gross - 2000, 1000);
      const net = gross - exp;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 5 · Schedule E Net',
        `Client ${name} collects ${fmt(gross)} in residential rent and has ${fmt(exp)} in deductible expenses including depreciation. Where does ${fmt(net)} go?`,
        `ক্লায়েন্ট ${name} বাসা ভাড়া থেকে ${fmt(gross)} পেয়েছেন এবং অবচয়সহ বৈধ খরচ ${fmt(exp)}। নিট ${fmt(net)} কোথায় যাবে?`,
        [
          { textEn: `Schedule E -> Schedule 1 Line 5 (${fmt(net)})`, textBn: `Schedule E -> Schedule 1 Line 5 (${fmt(net)})`, isCorrect: true },
          { textEn: `Schedule 1 Line 8l (${fmt(net)})`, textBn: `Schedule 1 Line 8l (${fmt(net)})`, isCorrect: false },
          { textEn: `Form 4797 -> Line 4 (${fmt(net)})`, textBn: `Form 4797 -> Line 4 (${fmt(net)})`, isCorrect: false },
          { textEn: `Form 1040 Line 7a (${fmt(net)})`, textBn: `Form 1040 Line 7a (${fmt(net)})`, isCorrect: false },
        ],
        `Answer: Schedule E -> Schedule 1 Line 5 (${fmt(net)}).`,
        `উত্তর: বাড়িভাড়ার নিট আয় ${fmt(net)} Schedule E হয়ে Schedule 1 Line 5-এ যাবে।`,
        'Personal property (cameras/tools) not a business uses Line 8l; real estate rentals use Schedule E -> Line 5.',
        'জিনিসপত্র ভাড়া হলে Line 8l, আর রিয়েল এস্টেট বাড়িভাড়া হলে Schedule E -> Line 5।'
      );
    }
    if (mode === 'k1_order') {
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 5 · K-1 Loss Order',
        `Client ${name} receives a Schedule K-1 (Form 1065 / 1120-S) showing a business loss. What is the exact order of loss limitations before considering the Section 461(l) excess business loss limitation?`,
        `ক্লায়েন্ট ${name}-এর Schedule K-1-এ ব্যবসায়িক ক্ষতি রয়েছে। Form 461 (Excess Business Loss) হিসাবের আগে কোন সঠিক ক্রমে (Order) লস সীমা প্রয়োগ করতে হয়?`,
        [
          { textEn: 'Basis -> At-Risk -> Passive Activity limitations', textBn: 'Basis -> At-Risk -> Passive Activity সীমা', isCorrect: true },
          { textEn: 'Passive Activity -> Basis -> At-Risk', textBn: 'Passive Activity -> Basis -> At-Risk', isCorrect: false },
          { textEn: 'Section 461(l) first, then Basis', textBn: 'আগে Section 461(l), পরে Basis', isCorrect: false },
          { textEn: 'NOL 80% limit first', textBn: 'আগে NOL ৮০% সীমা', isCorrect: false },
        ],
        'Answer: Apply Basis, then At-Risk, then Passive Activity limitations in that order BEFORE considering the Section 461(l) excess business loss limitation.',
        'উত্তর: প্রথমে Basis, তারপর At-Risk, এবং তারপর Passive Activity সীমা প্রয়োগ করে তবেই Section 461(l) দেখা হয়।',
        'Maintain shareholder/partner basis schedules carefully in ProSeries.',
        'ProSeries-এ শেয়ারহোল্ডার বা পার্টনারের Basis শিডিউল ঠিক রাখবেন।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 5 · Separately Stated K-1',
      `Client ${name}'s K-1 lists ordinary business income AND separately stated interest, dividends, and capital gains. Do all of those separately stated items go onto Schedule E (Line 5)?`,
      `ক্লায়েন্ট ${name}-এর K-1-এ সাধারণ ব্যবসায়িক আয় ছাড়াও আলাদা করে Interest, Dividends ও Capital gains উল্লেখ আছে। সেগুলো কি সব Schedule E (Line 5)-এ বসবে?`,
      [
        {
          textEn: 'No — separately stated interest, dividends, capital gains, deductions, and credits follow their own reporting lines',
          textBn: 'না — আলাদাভাবে উল্লেখ থাকা Interest, Dividends ও Capital gains তাদের নিজস্ব নির্ধারিত লাইন অনুযায়ী রিপোর্ট হয়',
          isCorrect: true,
        },
        { textEn: 'Yes — every box on K-1 goes straight onto Schedule 1 Line 5', textBn: 'হ্যাঁ — K-1-এর সবকিছু Line 5-এ যায়', isCorrect: false },
        { textEn: 'Only capital gains go on Line 5; ordinary income goes on Line 8z', textBn: 'ক্যাপিটাল গেইন Line 5-এ ও সাধারণ আয় Line 8z-এ', isCorrect: false },
        { textEn: 'Put all K-1 items on Line 1a', textBn: 'সব Line 1a-তে বসাবেন', isCorrect: false },
      ],
      'Answer: No. Not every K-1 item belongs on Schedule E — separately stated interest (1040 Line 2b), dividends (Line 3b), and capital gains (Schedule D) follow their own rules.',
      'উত্তর: না। K-1-এর আলাদা Interest, Dividends ও Capital Gains নিজস্ব লাইন/শিডিউল অনুযায়ী বসে।',
      'Verify each K-1 box destination in ProSeries K-1 input screens.',
      'ProSeries-এ K-1-এর প্রতিটি বক্সের সংখ্যা নির্ধারিত ঘরে ইনপুট দিন।'
    );
  },

  // S1-7. Line 6 & Line 7 — Farm vs Breeding Livestock / Unemployment Repayments
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const isUnemp = Math.random() > 0.45;
    if (isUnemp) {
      const box1 = randInt(4000, 12000, 500);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 7 · Unemployment & Repayments',
        `Client ${name} received ${fmt(box1)} unemployment in 2026 (Form 1099-G Box 1) and also repaid $1,200 of 2024 unemployment benefits included in 2024 income. Can you simply subtract $1,200 from ${fmt(box1)} on Line 7?`,
        `ক্লায়েন্ট ${name} ২০২৬-এ ${fmt(box1)} বেকার ভাতা পেয়েছেন (1099-G Box 1) এবং ২০২৪ সালের আয়ে ধরা হয়েছিল এমন $1,200 ভাতা ২০২৬-এ ফেরত দিয়েছেন। Line 7-এ কি সরাসরি ${fmt(box1)} থেকে $1,200 বিয়োগ করা যাবে?`,
        [
          {
            textEn: 'No — prior-year benefit repayments require separate analysis; do NOT automatically subtract prior-year repayments from current-year unemployment',
            textBn: 'না — আগের বছরের ভাতা ফেরত দিলে আলাদাভাবে বিশ্লেষণ করতে হবে; চলতি বছরের আয় থেকে অটো বিয়োগ করা যাবে না',
            isCorrect: true,
          },
          { textEn: `Yes — automatically report ${fmt(box1 - 1200)} on Line 7`, textBn: `হ্যাঁ — অটো ${fmt(box1 - 1200)} লিখবেন`, isCorrect: false },
          { textEn: 'Report Form 1099-G Box 1 on Line 1', textBn: '1099-G Box 1 Line 1-এ বসবে', isCorrect: false },
          { textEn: 'Report prior-year repayment as negative Line 8z', textBn: 'আগের বছরের টাকা Line 8z-এ নেগেটিভ দেবেন', isCorrect: false },
        ],
        'Answer: No. Repayment during 2026 of benefits included in an earlier year requires separate analysis — do not automatically subtract prior-year repayments from current-year unemployment on Line 7.',
        'উত্তর: না। ২০২৬-এ আগের কোনো বছরের ভাতা ফেরত দিলে তা এ বছরের আয় থেকে অটো বিয়োগ করা যাবে না—আলাদা বিশ্লেষণ করতে হবে।',
        'Also remember: 1099-G Unemployment goes on Line 7; State Tax Refund goes on Line 1.',
        'এছাড়া 1099-G Unemployment যায় Line 7-এ এবং State Tax Refund যায় Line 1-এ।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 6 · Farm & Livestock',
      `Client ${name} operates a farm: sells crops for $60,000, sells resale livestock for $15,000, and sells breeding/dairy cows held for farm use. Where do the breeding/dairy cows belong?`,
      `ক্লায়েন্ট ${name}-এর খামারে ফসল ও বিক্রির জন্য পশু বিক্রি ছাড়াও খামারে ব্যবহৃত Breeding/dairy গরু বিক্রি করেছেন। এই Breeding/dairy গরু বিক্রি কোন ফর্মে যেতে পারে?`,
      [
        {
          textEn: 'Form 4797 (Schedule 1 Line 4), while crops and resale livestock go on Schedule F (Line 6)',
          textBn: 'Form 4797 (Line 4)-এ যেতে পারে, আর ফসল ও বিক্রির পশু যায় Schedule F (Line 6)-এ',
          isCorrect: true,
        },
        { textEn: 'Form 1040 Line 1a', textBn: 'Form 1040 Line 1a-তে', isCorrect: false },
        { textEn: 'Schedule 1 Line 8j (Hobby)', textBn: 'Schedule 1 Line 8j-তে', isCorrect: false },
        { textEn: 'Schedule B', textBn: 'Schedule B-তে', isCorrect: false },
      ],
      'Answer: Sales of breeding, dairy, or other qualifying business livestock may belong on Form 4797; crops and resale livestock belong on Schedule F (Line 6).',
      'উত্তর: Breeding/dairy পশু বিক্রি Form 4797-এ যেতে পারে, আর সাধারণ ফসল ও পশু Schedule F (Line 6)-এ বসে।',
      'Review CCC loan elections and separate business breeding livestock from Schedule F resale livestock.',
      'ProSeries-এ Breeding livestock Form 4797-এ আলাদা করবেন।'
    );
  },

  // S1-8. Line 8a — Post-2017 NOL 80% Limitation (Negative Amount)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const nolCarry = randInt(22000, 46000, 2000);
    const specInc = randInt(12000, 24000, 1000);
    const allowed = Math.round(specInc * 0.8);
    const remain = nolCarry - allowed;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8a · NOL (80% Limit)',
      `Client ${name} has a ${fmt(nolCarry)} post-2017 NOL carryforward and ${fmt(specInc)} of specially computed taxable income for the 80% limitation. What goes on Schedule 1 Line 8a, and how much carries forward?`,
      `ক্লায়েন্ট ${name}-এর ${fmt(nolCarry)} Post-2017 NOL Carryforward এবং ৮০% সীমার জন্য করযোগ্য আয় ${fmt(specInc)} রয়েছে। Schedule 1 Line 8a-তে কত বসবে এবং কত Carry forward হবে?`,
      [
        {
          textEn: `Negative ${fmt(allowed)} (-${fmt(allowed)}) on Line 8a; ${fmt(remain)} carries forward`,
          textBn: `Line 8a-তে ঋণাত্মক -${fmt(allowed)} (${fmt(specInc)} × ৮০%); বাকি ${fmt(remain)} carry forward হবে`,
          isCorrect: true,
        },
        {
          textEn: `Negative ${fmt(nolCarry)} all on Line 8a; $0 carries forward`,
          textBn: `পুরো -${fmt(nolCarry)} Line 8a-তে`,
          isCorrect: false,
        },
        {
          textEn: `Positive ${fmt(allowed)} on Line 8a`,
          textBn: `পজিটিভ +${fmt(allowed)} Line 8a-তে`,
          isCorrect: false,
        },
        {
          textEn: `Negative ${fmt(specInc)} (100%) on Line 8a`,
          textBn: `-${fmt(specInc)} (১০০%) Line 8a-তে`,
          isCorrect: false,
        },
      ],
      `Answer: Negative ${fmt(allowed)} (-${fmt(allowed)}) on Line 8a (${fmt(specInc)} × 80%), and carry forward ${fmt(remain)}. Do not deduct the entire carryforward without applying the 80% limit.`,
      `উত্তর: Line 8a-তে -${fmt(allowed)} (${fmt(specInc)} × ৮০%) বসাবেন এবং বাকি ${fmt(remain)} পরের বছরে carry forward হবে।`,
      'Always verify Form 172 / prior-year NOL carryforward schedules and keep Line 8a negative.',
      'Line 8a অবশ্যই ঋণাত্মক (-) চিহ্নে বসাতে হয়।'
    );
  },

  // S1-9. Line 8b — 2026 Gambling Income & 90% Loss Rule
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const win = randInt(8000, 20000, 1000);
    const loss = randInt(4000, win - 1000, 1000);
    const maxLossDed = Math.round(loss * 0.9);
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8b · Gambling (2026 90% Rule)',
      `Casual gambler ${name} won ${fmt(win)} (W-2G) and lost ${fmt(loss)} during 2026. What goes on Schedule 1 Line 8b, and what is the maximum 2026 gambling-loss deduction on Schedule A if itemizing?`,
      `শৌখিন জুয়াড়ি ক্লায়েন্ট ${name} ২০২৬-এ ${fmt(win)} জিতেছেন এবং ${fmt(loss)} হেরেছেন। Schedule 1 Line 8b-তে কত বসবে এবং Itemize করলে ২০২৬-এর নিয়মে Schedule A-তে সর্বোচ্চ কত বাদ দেওয়া যাবে?`,
      [
        {
          textEn: `Line 8b = ${fmt(win)} (gross winnings); Schedule A max = ${fmt(maxLossDed)} (90% of ${fmt(loss)})`,
          textBn: `Line 8b = ${fmt(win)} (মোট জেতা); Schedule A সর্বোচ্চ = ${fmt(maxLossDed)} (${fmt(loss)}-এর ৯০%)`,
          isCorrect: true,
        },
        {
          textEn: `Line 8b = ${fmt(win - loss)} (net winnings)`,
          textBn: `Line 8b = ${fmt(win - loss)} (বিয়োগ করে নেট)`,
          isCorrect: false,
        },
        {
          textEn: `Line 8b = ${fmt(win)}; Schedule A max = ${fmt(loss)} (100% of losses)`,
          textBn: `Line 8b = ${fmt(win)}; Schedule A = ${fmt(loss)} (১০০%)`,
          isCorrect: false,
        },
        {
          textEn: `Line 8b = ${fmt(win)}; deduct losses on Schedule 1 Line 24`,
          textBn: `Line 8b = ${fmt(win)}; লস Schedule 1-এ`,
          isCorrect: false,
        },
      ],
      `Answer: Report gross ${fmt(win)} on Schedule 1 Line 8b (never net losses here). Starting in 2026, deductible casual gambling losses on Schedule A are limited to the lesser of 90% of losses (${fmt(maxLossDed)}) or winnings.`,
      `উত্তর: Line 8b-তে পুরো ${fmt(win)} (Gross) বসাতে হবে। আর ২০২৬-এর নতুন নিয়মে Itemize করলে Schedule A-তে সর্বোচ্চ ${fmt(maxLossDed)} (লসের ৯০%) বাদ পাওয়া যাবে।`,
      'Mistake #3: Never net gambling winnings and losses on Line 8b.',
      'ভুল #৩: কখনোই জেতা ও হারার টাকা বিয়োগ করে Line 8b-তে দেবেন না।'
    );
  },

  // S1-10. Line 8c — 2026 Cancellation of Debt (Mortgage / Student Loan / Form 982)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const sub = pick(['mortgage_2026', 'student_2026', 'insolvency'] as const);
    const amt = randInt(9000, 28000, 1000);
    if (sub === 'mortgage_2026') {
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8c · 2026 Mortgage Debt',
        `Client ${name} gets a Form 1099-C in 2026 for ${fmt(amt)} of canceled home mortgage debt under a NEW discharge arrangement entered into in March 2026. Does the qualified principal residence indebtedness exclusion automatically cover this in 2026?`,
        `ক্লায়েন্ট ${name}-এর মার্চ ২০২৬-এর নতুন চুক্তির অধীনে ${fmt(amt)} বাড়ির মর্টগেজ ঋণ মওকুফ হয়েছে (1099-C)। ২০২৬-এ কি Qualified Principal Residence Indebtedness ছাড় অটোমেটিক পাওয়া যাবে?`,
        [
          {
            textEn: 'No — the principal residence exclusion generally expired after 2025 unless written before Jan 1, 2026; check bankruptcy or insolvency (Form 982)',
            textBn: 'না — এই সাধারণ ছাড় ২০২৫-এর পর শেষ (চুক্তি ০১/০১/২০২৬-এর আগে না হলে); তবে Bankruptcy বা Insolvency (Form 982) দেখা যাবে',
            isCorrect: true,
          },
          { textEn: 'Yes — mortgage debt forgiveness is always permanently excluded through 2030', textBn: 'হ্যাঁ — মর্টগেজ ঋণ সবসময় করমুক্ত', isCorrect: false },
          { textEn: 'Report on Schedule 1 Line 1', textBn: 'Schedule 1 Line 1-এ যাবে', isCorrect: false },
          { textEn: 'Ignore Form 1099-C under $30,000', textBn: '$30,000-এর নিচে হলে 1099-C বাদ', isCorrect: false },
        ],
        'Answer: No. The qualified principal residence indebtedness exclusion generally does not apply to new discharge arrangements after 2025 (must have been evidenced in writing before Jan 1, 2026). Check other exclusions like insolvency/bankruptcy with Form 982.',
        'উত্তর: না। ২০২৬-এ নতুন চুক্তির মর্টগেজ ঋণ মাফে সাধারণ QPRI ছাড় কাজ করে না; তবে Bankruptcy বা Insolvency থাকলে Form 982 দেখতে হবে।',
        'Mistake #5: Always review Form 982 exclusions (bankruptcy/insolvency) when handling Form 1099-C.',
        '1099-C পেলে অবশ্যই Bankruptcy বা Insolvency-র জন্য Form 982 যাচাই করবেন।'
      );
    }
    if (sub === 'student_2026') {
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8c · 2026 Student Loan Update',
        `In 2026, client ${name} has ${fmt(amt)} of student loans forgiven under an income-driven repayment (IDR) plan (not service-based or death/disability). What is the 2026 rule?`,
        `২০২৬ সালে ক্লায়েন্ট ${name}-এর Income-Driven Repayment (IDR)-এর আওতায় ${fmt(amt)} স্টুডেন্ট লোন মওকুফ হয়েছে (সার্ভিস-ভিত্তিক বা মৃত্যু/অক্ষমতা নয়)। ২০২৬-এর নিয়ম কী?`,
        [
          {
            textEn: 'Generally taxable on Line 8c (broad temporary exclusion expired after 2025) unless another exception or insolvency exclusion applies',
            textBn: 'সাধারণত Line 8c-তে করযোগ্য (অস্থায়ী সাধারণ ছাড় ২০২৫-এর পর শেষ হয়েছে), যদি না Insolvency বা অন্য ছাড় প্রযোজ্য হয়',
            isCorrect: true,
          },
          { textEn: 'Automatically tax-free under the 2026 temporary exclusion', textBn: '২০২৬-এ অটো করমুক্ত', isCorrect: false },
          { textEn: 'Reported as tax-free scholarship on Line 8r', textBn: 'Line 8r-এ করমুক্ত', isCorrect: false },
          { textEn: 'Deducted on Line 8a', textBn: 'Line 8a-তে বাদ', isCorrect: false },
        ],
        'Answer: Generally taxable on Line 8c unless another exception/exclusion applies (the broad temporary student loan exclusion expired after 2025; service-based and qualifying valid-SSN death/disability discharges may remain excluded).',
        'উত্তর: ২০২৫-এর পর সাধারণ অস্থায়ী ছাড় শেষ হওয়ায় ২০২৬-এ IDR স্টুডেন্ট লোন মাফ সাধারণত করযোগ্য (Line 8c), যদি না অন্য ছাড় (যেমন Insolvency) থাকে।',
        'Verify valid-SSN requirement for qualifying death/disability student loan discharges after 2025.',
        'মৃত্যু/অক্ষমতা জনিত ছাড়ের ক্ষেত্রে ২০২৫-এর পর বৈধ SSN শর্ত রয়েছে।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8c · 1099-C Insolvency',
      `Client ${name} had ${fmt(amt)} personal credit card debt canceled (Form 1099-C). Immediately before cancellation, liabilities exceeded assets (insolvency). Which form is used to claim the insolvency exclusion?`,
      `ক্লায়েন্ট ${name}-এর ${fmt(amt)} ক্রেডিট কার্ডের ঋণ মওকুফ হয়েছে (1099-C)। ঋণ মাফের ঠিক আগে তাঁর সম্পদের চেয়ে দেনা বেশি ছিল (Insolvency)। ছাড় নিতে কোন ফর্ম লাগে?`,
      [
        { textEn: 'Form 982 (exclusion limited to insolvency amount immediately before cancellation)', textBn: 'Form 982 (মাফের ঠিক আগের Insolvency পরিমাণ পর্যন্ত ছাড়)', isCorrect: true },
        { textEn: 'Form 4852', textBn: 'Form 4852', isCorrect: false },
        { textEn: 'Form 8814', textBn: 'Form 8814', isCorrect: false },
        { textEn: 'Form 172', textBn: 'Form 172', isCorrect: false },
      ],
      'Answer: Form 982. Insolvency is measured immediately before debt cancellation, and the exclusion is limited to that insolvency amount.',
      'উত্তর: Form 982। ঋণ মাফের ঠিক আগমুহূর্তে হিসাব করা Insolvency পরিমাণ পর্যন্ত করমুক্ত করা যায়।',
      'Never include a full 1099-C without screening for bankruptcy or insolvency on Form 982.',
      '1099-C পেলেই Form 982-র সুযোগ আগে যাচাই করুন।'
    );
  },

  // S1-11. Line 8d — Foreign Earned Income Exclusion ($132,900 max in 2026) & SE Tax
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const seInc = randInt(70000, 115000, 5000);
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8d · Form 2555 (FEIE)',
      `Qualifying expat ${name} earned ${fmt(seInc)} in foreign self-employment income (within the 2026 $132,900 Form 2555 limit). How do you report it on Schedule C and Line 8d, and does it eliminate U.S. self-employment tax?`,
      `বিদেশে কর্মরত যোগ্য ক্লায়েন্ট ${name} স্ব-কর্মসংস্থানে ${fmt(seInc)} আয় করেছেন (২০২৬-এর $132,900 সীমার মধ্যে)। Schedule C ও Line 8d-তে কীভাবে বসবে এবং এতে কি Self-Employment ট্যাক্স মাফ হয়?`,
      [
        {
          textEn: `Report ${fmt(seInc)} on Schedule C -> Line 3 AND enter -${fmt(seInc)} on Line 8d; NO — it generally does NOT eliminate U.S. self-employment tax`,
          textBn: `প্রথমে Schedule C-তে ${fmt(seInc)} দেখিয়ে Line 8d-তে -${fmt(seInc)} মাইনাস করবেন; না — এতে Self-Employment ট্যাক্স মাফ হয় না`,
          isCorrect: true,
        },
        {
          textEn: 'Skip Schedule C completely and enter $0 everywhere (SE tax also eliminated)',
          textBn: 'Schedule C বাদ দিয়ে সব $0 (SE ট্যাক্সও নেই)',
          isCorrect: false,
        },
        { textEn: `Enter positive +${fmt(seInc)} on Line 8d`, textBn: `Line 8d-তে পজিটিভ +${fmt(seInc)}`, isCorrect: false },
        { textEn: 'Claim Foreign Tax Credit on the excluded income as well', textBn: 'বাদ দেওয়া আয়েও Foreign Tax Credit নেওয়া যাবে', isCorrect: false },
      ],
      `Answer: Report ${fmt(seInc)} on Schedule C first, then enter negative -${fmt(seInc)} on Schedule 1 Line 8d (2026 max is $132,900). FEIE generally does NOT eliminate U.S. self-employment tax, and no FTC is allowed on excluded income.`,
      `উত্তর: আগে Schedule C-তে ${fmt(seInc)} বসাবেন এবং তারপর Form 2555 দিয়ে Line 8d-তে -${fmt(seInc)} বাদ দেবেন (২০২৬ সর্বোচ্চ সীমা $132,900)। তবে U.S. Self-Employment ট্যাক্স বহাল থাকে।`,
      'Passive income (interest, dividends, capital gains, pensions, ordinary rental) is not foreign earned income.',
      'সুদ, ডিভিডেন্ড, পেনশন বা প্যাসিভ ভাড়া আয়ে FEIE পাওয়া যায় না।'
    );
  },

  // S1-12. Lines 8e & 8f — Form 8853 (MSA/LTC) & Form 8889 (HSA)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const dist = randInt(2000, 5000, 500);
    const medExp = randInt(800, dist - 400, 200);
    const taxable = dist - medExp;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8e/8f · HSA (Form 8889)',
      `Client ${name} takes a ${fmt(dist)} HSA distribution (Form 1099-SA) and has only ${fmt(medExp)} in qualified medical expenses (no rollover or exception). What goes on Schedule 1 Line 8f, and what extra penalty may apply?`,
      `ক্লায়েন্ট ${name} HSA থেকে ${fmt(dist)} তুলেছেন (1099-SA) এবং এর মধ্যে মাত্র ${fmt(medExp)} বৈধ চিকিৎসার বিল আছে। Schedule 1 Line 8f-এ কত বসবে এবং অতিরিক্ত কত % ট্যাক্স হতে পারে?`,
      [
        {
          textEn: `${fmt(taxable)} through Form 8889 to Line 8f; additional 20% tax may apply (unless age 65/disability/death exception)`,
          textBn: `Form 8889 হয়ে Line 8f-এ ${fmt(taxable)}; পাশাপাশি ২০% অতিরিক্ত কর লাগতে পারে (বয়স ৬৫/অক্ষমতা/মৃত্যু ছাড়া)`,
          isCorrect: true,
        },
        { textEn: `${fmt(dist)} on Line 8e (Form 8853); 10% penalty`, textBn: `Line 8e-তে ${fmt(dist)}; ১০% পেনাল্টি`, isCorrect: false },
        { textEn: `${fmt(medExp)} on Line 8f; 0% penalty`, textBn: `Line 8f-এ ${fmt(medExp)}; ০% পেনাল্টি`, isCorrect: false },
        { textEn: '$0 — all Form 1099-SA distributions are tax-free', textBn: '$0 — 1099-SA সবসময় করমুক্ত', isCorrect: false },
      ],
      `Answer: ${fmt(taxable)} (${fmt(dist)} minus ${fmt(medExp)}) through Form 8889 to Line 8f, plus potential 20% additional tax unless age 65, disability, or death applies. (Form 8853 for Archer/Medicare Advantage MSA goes on Line 8e.)`,
      `উত্তর: Form 8889 হয়ে Line 8f-এ ${fmt(taxable)} বসবে এবং অযোগ্য অংশে ২০% অতিরিক্ত ট্যাক্স হতে পারে।`,
      'Confirm medical expenses were incurred AFTER the HSA was established and not previously reimbursed.',
      'খরচগুলো HSA খোলার পরে হয়েছে কি না এবং আগে রিইমবার্স হয়নি তো তা যাচাই করুন।'
    );
  },

  // S1-13. Lines 8h, 8i, 8j, 8l — Jury Duty / Prizes / Hobby COGS / Personal Property Rental
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const kind = pick(['jury', 'prize', 'hobby', 'rental_prop'] as const);
    if (kind === 'hobby') {
      const sales = randInt(1500, 4200, 100);
      const cogs = randInt(400, 1000, 100);
      const otherExp = randInt(300, 700, 100);
      const grossInc = sales - cogs;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8j · Hobby Income',
        `Client ${name} had ${fmt(sales)} in hobby craft sales (no profit motive), ${fmt(cogs)} substantiated COGS, and ${fmt(otherExp)} in misc hobby expenses. How much goes on Schedule 1 Line 8j?`,
        `ক্লায়েন্ট ${name} শখের (Hobby) ক্রাফট বিক্রি করে ${fmt(sales)} আয় করেছেন; প্রমাণিত COGS ${fmt(cogs)} এবং অন্যান্য শখের খরচ ${fmt(otherExp)}। Schedule 1 Line 8j-তে কত বসবে?`,
        [
          {
            textEn: `${fmt(grossInc)} (${fmt(sales)} receipts minus ${fmt(cogs)} COGS only; misc hobby expenses are NOT deductible; no SE tax)`,
            textBn: `${fmt(grossInc)} (শুধু COGS ${fmt(cogs)} বাদ; বাকি ${fmt(otherExp)} খরচ বাদ যাবে না; SE ট্যাক্সও নেই)`,
            isCorrect: true,
          },
          { textEn: `${fmt(grossInc - otherExp)} on Schedule 1 Line 8j`, textBn: `সব খরচ বাদ দিয়ে ${fmt(grossInc - otherExp)}`, isCorrect: false },
          { textEn: `${fmt(grossInc - otherExp)} on Schedule C (subject to SE tax)`, textBn: `Schedule C-তে ${fmt(grossInc - otherExp)}`, isCorrect: false },
          { textEn: `${fmt(sales)} with COGS disallowed`, textBn: `পুরো ${fmt(sales)} (COGS-ও বাদ নয়)`, isCorrect: false },
        ],
        `Answer: ${fmt(grossInc)} on Line 8j. Properly determined COGS reduces gross receipts to compute gross income, but additional miscellaneous hobby expenses are disallowed.`,
        `উত্তর: Line 8j-তে ${fmt(grossInc)} বসবে। কেবল COGS বাদ যাবে, অন্য কোনো Hobby খরচ বাদ দেওয়া যায় না এবং SE ট্যাক্স লাগে না।`,
        'Distinguish Hobby (Line 8j) from profit-motivated Business (Schedule C).',
        'লাভের উদ্দেশ্যহীন শখের কাজ হলে Schedule C নয়—Line 8j দেবেন।'
      );
    }
    if (kind === 'jury') {
      const pay = randInt(90, 360, 30);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8h · Jury Duty Pay',
        `Client ${name} received ${fmt(pay)} jury duty pay, while their employer kept paying regular wages and required ${name} to turn over the ${fmt(pay)} jury pay. How is this entered?`,
        `ক্লায়েন্ট ${name} ${fmt(pay)} জুরি ডিউটি ভাতা পেলেও অফিস নিয়মিত বেতন চালু রাখায় ভাতাটি অফিসে জমা দিয়ে দিয়েছেন। কীভাবে এন্ট্রি দেবেন?`,
        [
          {
            textEn: `Report ${fmt(pay)} on Schedule 1 Line 8h AND deduct ${fmt(pay)} turned over on Schedule 1 Line 24a`,
            textBn: `Schedule 1 Line 8h-এ ${fmt(pay)} আয় দেখিয়ে Schedule 1 Line 24a-তে ${fmt(pay)} বাদ দেবেন`,
            isCorrect: true,
          },
          { textEn: 'Omit from return completely without reporting 8h', textBn: 'পুরোটাই বাদ দেবেন', isCorrect: false },
          { textEn: `Report ${fmt(pay)} on Form 1040 Line 1a`, textBn: 'Form 1040 Line 1a-তে দেবেন', isCorrect: false },
          { textEn: 'Deduct on Schedule A', textBn: 'Schedule A-তে বাদ দেবেন', isCorrect: false },
        ],
        `Answer: Report ${fmt(pay)} on Line 8h and claim the qualifying amount turned over to the employer on Schedule 1 Line 24a.`,
        `উত্তর: Line 8h-এ ${fmt(pay)} রিপোর্ট করে এবং অফিসে ফেরত দেওয়া অংশ Schedule 1 Line 24a-তে দাবি করবেন।`,
        'Verify travel/expense reimbursements separately from taxable jury pay.',
        'যাতায়াত ভাতা রিইমবার্সমেন্টের সাথে জুরি পে আলাদা রাখবেন।'
      );
    }
    if (kind === 'prize') {
      const prizeVal = randInt(800, 2400, 100);
      const isRaffle = Math.random() > 0.5;
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8i vs 8b · Prizes',
        `Client ${name} wins a laptop worth ${fmt(prizeVal)} in a ${
          isRaffle ? 'charity RAFFLE / lottery' : 'nonbusiness, non-gambling photo CONTEST'
        }. Which Schedule 1 line gets the ${fmt(prizeVal)} fair market value?`,
        `ক্লায়েন্ট ${name} ${fmt(prizeVal)} মূল্যের একটি ল্যাপটপ জিতেছেন ${
          isRaffle ? 'একটি র‍্যাফেল/লটারিতে' : 'একটি অ-ব্যবসায়িক ও জুয়াবিহীন ফটো কনটেস্টে'
        }। Schedule 1-এর কোন লাইনে এটি বসবে?`,
        [
          {
            textEn: isRaffle ? 'Line 8b (Gambling Income — lottery/raffle winnings)' : 'Line 8i (Prizes and Awards)',
            textBn: isRaffle ? 'Line 8b (লটারি ও র‍্যাফেল জয়)' : 'Line 8i (Prizes and Awards)',
            isCorrect: true,
          },
          {
            textEn: isRaffle ? 'Line 8i (Prizes and Awards)' : 'Line 8b (Gambling Income)',
            textBn: isRaffle ? 'Line 8i' : 'Line 8b',
            isCorrect: false,
          },
          { textEn: 'Line 8z (Other Income)', textBn: 'Line 8z', isCorrect: false },
          { textEn: 'Exempt because it was noncash', textBn: 'নগদ টাকা না হওয়ায় করমুক্ত', isCorrect: false },
        ],
        isRaffle
          ? `Answer: Line 8b (${fmt(prizeVal)} FMV). Lottery and raffle winnings belong on Line 8b (noncash at FMV).`
          : `Answer: Line 8i (${fmt(prizeVal)} FMV). Nonbusiness, non-gambling contest prizes go on Line 8i at fair market value.`,
        isRaffle
          ? `উত্তর: লটারি/র‍্যাফেল হওয়ায় ${fmt(prizeVal)} FMV মূল্যে Line 8b-তে বসবে।`
          : `উত্তর: সাধারণ কনটেস্ট হওয়ায় ${fmt(prizeVal)} FMV মূল্যে Line 8i-তে বসবে।`,
        'Check employer awards (often W-2 wages) and business prizes (Schedule C).',
        'অফিসের পুরস্কার W-2 বেতনে এবং ব্যবসার পুরস্কার Schedule C-তে যায়।'
      );
    }
    const rentAmt = randInt(1200, 3600, 200);
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8l · Personal Property Rental',
      `Client ${name} is NOT in the rental business, but occasionally rents camera equipment for profit and collects ${fmt(rentAmt)}. Where are the income and qualifying expenses reported?`,
      `ক্লায়েন্ট ${name} নিয়মিত ব্যবসা না করেও লাভের উদ্দেশ্যে ক্যামেরার যন্ত্রপাতি ভাড়া দিয়ে ${fmt(rentAmt)} পেয়েছেন। এই আয় ও সংশ্লিষ্ট খরচ কোথায় বসবে?`,
      [
        {
          textEn: `Income (${fmt(rentAmt)}) on Schedule 1 Line 8l; qualifying related expenses on Schedule 1 Line 24b`,
          textBn: `আয় (${fmt(rentAmt)}) Schedule 1 Line 8l-এ এবং বৈধ খরচ Schedule 1 Line 24b-তে`,
          isCorrect: true,
        },
        { textEn: 'Schedule E -> Line 5', textBn: 'Schedule E -> Line 5', isCorrect: false },
        { textEn: 'Schedule 1 Line 8j with no expense deduction', textBn: 'Line 8j-তে খরচ বাদ দেওয়া ছাড়া', isCorrect: false },
        { textEn: 'Form 4797 -> Line 4', textBn: 'Form 4797 -> Line 4', isCorrect: false },
      ],
      `Answer: Report ${fmt(rentAmt)} on Line 8l and qualifying expenses on Schedule 1 Line 24b.`,
      `উত্তর: আয় ${fmt(rentAmt)} বসবে Line 8l-এ এবং প্রযোজ্য খরচ বসবে Schedule 1 Line 24b-তে।`,
      'If personal-property rental rises to a trade or business, move it to Schedule C.',
      'যদি এটা নিয়মিত ব্যবসা হয় তবে Schedule C ব্যবহার করবেন।'
    );
  },

  // S1-14. Line 8k & Line 8o — Stock Option W-2 Duplicate Trap & 2026 NCTI (951A)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const askOpt = Math.random() > 0.45;
    if (askOpt) {
      const optAmt = randInt(6000, 18000, 1000);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8k · Stock Option Trap',
        `Client ${name}'s employer statement shows ${fmt(optAmt)} of taxable stock option income, AND that ${fmt(optAmt)} is ALREADY included in W-2 Box 1. Should you also enter ${fmt(optAmt)} on Schedule 1 Line 8k?`,
        `ক্লায়েন্ট ${name}-এর ${fmt(optAmt)} স্টক অপশন আয় আগে থেকেই তাঁর W-2 Box 1-এ যোগ করা আছে। তা কি আবার Schedule 1 Line 8k-তে বসাতে হবে?`,
        [
          { textEn: 'No — Mistake #4: Do NOT duplicate stock option income already in W-2 Box 1', textBn: 'না — ভুল #৪: W-2 Box 1-এ আগেই থাকলে Line 8k-তে বসিয়ে ডাবল করা যাবে না', isCorrect: true },
          { textEn: `Yes — enter ${fmt(optAmt)} on both 1040 Line 1a and Schedule 1 Line 8k`, textBn: 'হ্যাঁ — দুই জায়গাতেই দিতে হবে', isCorrect: false },
          { textEn: `Remove from Line 1a and put on Schedule 1 Line 8u`, textBn: 'Line 1a থেকে সরিয়ে Line 8u-তে', isCorrect: false },
          { textEn: `Report on Form 4797`, textBn: 'Form 4797-এ দেবেন', isCorrect: false },
        ],
        'Answer: No! Per Chef’s Mistake #4, if stock option income is already included in W-2 Box 1, do not also enter it on Schedule 1 Line 8k.',
        'উত্তর: না! W-2 Box 1-এ আগে থেকেই থাকলে Line 8k-তে আবার বসালে একই আয়ের ওপর দুবার ট্যাক্স হয়ে যাবে।',
        'Compare W-2 Box 1 against stock-option statements and 1099-B basis.',
        'W-2 Box 1-এর সাথে স্টক-অপশন স্টেটমেন্ট মিলিয়ে দেখুন।'
      );
    }
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8o · 2026 Section 951A (NCTI)',
      `For tax years beginning after 2025, what does Schedule 1 Line 8o (Section 951A(a) inclusion, formerly GILTI) refer to, and what key calculation element was removed?`,
      `২০২৫-পরবর্তী কর বছরের জন্য Schedule 1 Line 8o (Section 951A(a), পূর্বের GILTI) এখন কী নামে পরিচিত এবং হিসাব থেকে কী বাদ দেওয়া হয়েছে?`,
      [
        {
          textEn: 'Net CFC Tested Income (NCTI); removes the former QBAI-based deemed tangible income return',
          textBn: 'Net CFC Tested Income (NCTI); পূর্বের QBAI-ভিত্তিক রিটার্ন বাদ দেওয়া হয়েছে',
          isCorrect: true,
        },
        { textEn: 'Subpart F QBAI Bonus; adds 10% QBAI bonus', textBn: 'Subpart F QBAI Bonus', isCorrect: false },
        { textEn: 'Foreign Earned Income Exclusion on Form 2555', textBn: 'Form 2555 FEIE', isCorrect: false },
        { textEn: 'Excess Business Loss on Form 461', textBn: 'Form 461 EBL', isCorrect: false },
      ],
      'Answer: Net CFC Tested Income (NCTI), formerly GILTI. For tax years beginning after 2025, the revised calculation removes the former QBAI-based deemed tangible income return (Forms 5471, 8992, 8993).',
      'উত্তর: ২০২৫-পরবর্তী বছরে এটি Net CFC Tested Income (NCTI) হিসেবে পরিচিত এবং আগের QBAI-ভিত্তিক রিটার্ন বাদ পড়েছে।',
      'For individual shareholders, check Section 962 election rather than auto-applying corporate deductions.',
      'ব্যক্তিগত শেয়ারহোল্ডারের ক্ষেত্রে স্বয়ংক্রিয়ভাবে কর্পোরেট Section 250 ডিডাকশন দেবেন না।'
    );
  },

  // S1-15. Line 8p — Section 461(l) Excess Business Loss ($512,000 MFJ / $256,000 Other)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const isMfj = Math.random() > 0.5;
    const threshold = isMfj ? 512000 : 256000;
    const wrongThreshold = isMfj ? 256000 : 512000;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8p · Form 461 Excess Business Loss',
      `Client ${name} (${isMfj ? 'Married Filing Jointly' : 'Single / Other filing status'}) has large business losses on Schedule C/K-1 in 2026. What is the 2026 Section 461(l) threshold on Form 461, and how does any disallowed excess business loss appear on Line 8p?`,
      `ক্লায়েন্ট ${name} (${isMfj ? 'Married Filing Jointly' : 'Single / অন্যান্য'})-এর ২০২৬-এ বড় ব্যবসায়িক ক্ষতি রয়েছে। Form 461-এর ২০২৬ সীমা কত এবং সীমার অতিরিক্ত ক্ষতি Line 8p-তে কীভাবে আসে?`,
      [
        {
          textEn: `${fmt(threshold)} threshold; disallowed excess loss is ADDED BACK positively on Line 8p and treated as an NOL carryover`,
          textBn: `${fmt(threshold)} সীমা; অতিরিক্ত ক্ষতি Line 8p-তে পজিটিভ হিসেবে Add back হয়ে পরের বছর NOL carryover হয়`,
          isCorrect: true,
        },
        {
          textEn: `${fmt(wrongThreshold)} threshold; subtracted as negative on Line 8p`,
          textBn: `${fmt(wrongThreshold)} সীমা; নেগেটিভ হিসেবে বাদ যায়`,
          isCorrect: false,
        },
        {
          textEn: `${fmt(threshold)} threshold; employee W-2 wages count as business income against the loss`,
          textBn: `${fmt(threshold)} সীমা; W-2 বেতন ব্যবসায়িক আয় হিসেবে গণ্য হয়`,
          isCorrect: false,
        },
        { textEn: 'Permanently lost with no carryover', textBn: 'চিরতরে বাতিল, কোনো Carryover নেই', isCorrect: false },
      ],
      `Answer: 2026 threshold is ${fmt(threshold)} (${isMfj ? 'MFJ' : 'Other filing statuses'}). Disallowed excess loss on Form 461 is ADDED BACK positively on Line 8p and becomes an NOL carryover. Remember: employee wages are NOT business income here.`,
      `উত্তর: ২০২৬ সীমা ${fmt(threshold)} (${isMfj ? 'MFJ' : 'অন্যান্য'})। অতিরিক্ত লস Form 461-এর মাধ্যমে Line 8p-তে পজিটিভ হিসেবে যোগ ব্যাক হয় এবং পরের বছর NOL হয়। চাকরির বেতন এখানে Business income নয়।`,
      'Apply Basis -> At-Risk -> Passive Activity limits BEFORE Form 461.',
      'Form 461-এর আগে Basis, At-Risk ও Passive সীমা প্রয়োগ করবেন।'
    );
  },

  // S1-16. Lines 8q, 8r, 8s, 8t, 8u — 2026 ABLE age 46, Scholarships, Medicaid Backout, NQDC, Prison Wages
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const branch = pick(['able', 'scholarship', 'medicaid', 'nqdc', 'inmate'] as const);
    if (branch === 'able') {
      const onsetAge = randInt(29, 44);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8q · 2026 ABLE Update',
        `Beginning in 2026, client ${name} whose disability began at age ${onsetAge} wants to know if ABLE accounts apply, and how Form 1099-QA excess distributions are taxed on Line 8q.`,
        `২০২৬ সাল থেকে ক্লায়েন্ট ${name}-এর প্রতিবন্ধিতা ${onsetAge} বছর বয়সে শুরু হয়েছে। ABLE অ্যাকাউন্টের ২০২৬ নিয়ম ও Form 1099-QA-এর করযোগ্য অংশ কীভাবে নির্ধারিত হয়?`,
        [
          {
            textEn: 'Eligible in 2026 (disability onset expanded to before age 46, up from 26); only the earnings portion over qualified disability expenses may be taxable on 8q',
            textBn: '২০২৬-এ যোগ্য (অক্ষমতার বয়সসীমা ২৬ থেকে বাড়িয়ে ৪৬-এর আগে করা হয়েছে); কেবল যোগ্য খরচের অতিরিক্ত অংশের মুনাফা (Earnings) Line 8q-তে করযোগ্য',
            isCorrect: true,
          },
          { textEn: 'Not eligible because disability must begin before age 26 in 2026', textBn: 'যোগ্য নন (২৬ বছরের আগে হতে হবে)', isCorrect: false },
          { textEn: 'Entire Form 1099-QA distribution is automatically 100% taxable', textBn: 'পুরো 1099-QA অটো ১০০% করযোগ্য', isCorrect: false },
          { textEn: 'Report on Line 8f', textBn: 'Line 8f-এ দেবেন', isCorrect: false },
        ],
        'Answer: Eligible starting in 2026 (blindness/disability onset expanded to BEFORE age 46). Only part of earnings exceeding adjusted qualified disability expenses may be taxable on Line 8q.',
        'উত্তর: ২০২৬-এ যোগ্য (বয়সসীমা ৪৬-এর আগে করা হয়েছে) এবং কেবল অযোগ্য খরচের মুনাফার অংশ Line 8q-তে করযোগ্য হয়।',
        'Age 46 is the age of disability onset — not the maximum age for opening an ABLE account.',
        '৪৬ বছর হলো প্রতিবন্ধিতা শুরুর বয়সসীমা, অ্যাকাউন্ট খোলার বয়স নয়।'
      );
    }
    if (branch === 'scholarship') {
      const tuition = randInt(8000, 14000, 1000);
      const roomBoard = randInt(3000, 7000, 1000);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8r · Scholarships (No W-2)',
        `Degree candidate ${name} receives a ${fmt(tuition + roomBoard)} scholarship (not reported on Form W-2): ${fmt(tuition)} pays qualifying tuition/required books, and ${fmt(roomBoard)} pays room and board. What goes on Schedule 1 Line 8r?`,
        `ডিগ্রি শিক্ষার্থী ${name} W-2 ছাড়া ${fmt(tuition + roomBoard)} স্কলারশিপ পেয়েছেন: ${fmt(tuition)} টিউশন ও বইয়ে এবং ${fmt(roomBoard)} থাকা-খাওয়ায় (Room & board) খরচ হয়েছে। Schedule 1 Line 8r-এ কত বসবে?`,
        [
          {
            textEn: `${fmt(roomBoard)} on Line 8r (tuition/required books are tax-free; room & board is taxable)`,
            textBn: `Line 8r-এ ${fmt(roomBoard)} (টিউশন/বই করমুক্ত; থাকা-খাওয়ার অংশ করযোগ্য)`,
            isCorrect: true,
          },
          { textEn: '$0 — all scholarships are tax-free', textBn: '$0 — পুরো স্কলারশিপ করমুক্ত', isCorrect: false },
          { textEn: `${fmt(tuition + roomBoard)} all on Line 8r`, textBn: `পুরো ${fmt(tuition + roomBoard)} Line 8r-এ`, isCorrect: false },
          { textEn: `${fmt(roomBoard)} on Line 1a`, textBn: `Line 1a-তে ${fmt(roomBoard)}`, isCorrect: false },
        ],
        `Answer: ${fmt(roomBoard)} on Schedule 1 Line 8r (not on W-2). Coordinate with education credits so the same expenses are not used twice.`,
        `উত্তর: থাকা-খাওয়ার ${fmt(roomBoard)} Schedule 1 Line 8r-এ বসবে; একই খরচে করমুক্ত স্কলারশিপ ও এডুকেশন ক্রেডিট দুটিই নেওয়া যায় না।`,
        'Check whether any taxable scholarship appeared on a Form W-2 before putting it on Line 8r.',
        'W-2-তে থাকলে Line 1a, আর W-2 ছাড়া হলে Line 8r ব্যবহার করবেন।'
      );
    }
    if (branch === 'medicaid') {
      const medAmt = randInt(14000, 28000, 2000);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8s · Medicaid Waiver Back-Out',
        `Client ${name}'s Form W-2 includes ${fmt(medAmt)} of qualifying Notice 2014-7 nontaxable Medicaid waiver payments. You entered the W-2 on Form 1040 Line 1a. How do you remove the ${fmt(medAmt)} on Schedule 1?`,
        `ক্লায়েন্ট ${name}-এর W-2-তে Notice 2014-7 অনুযায়ী করমুক্ত ${fmt(medAmt)} Medicaid waiver পেমেন্ট আছে যা Form 1040 Line 1a-তে দেওয়া হয়েছে। Schedule 1 থেকে কীভাবে এটি বাদ দেবেন?`,
        [
          { textEn: `Subtract as a negative adjustment (-${fmt(medAmt)}) on Schedule 1 Line 8s (never subtract twice)`, textBn: `Schedule 1 Line 8s-এ ঋণাত্মক (-${fmt(medAmt)}) হিসেবে বাদ দেবেন (দুবার বাদ দেবেন না)`, isCorrect: true },
          { textEn: `Subtract on Schedule 1 Line 8a`, textBn: 'Schedule 1 Line 8a-তে', isCorrect: false },
          { textEn: `Add positive +${fmt(medAmt)} on Line 8s`, textBn: `পজিটিভ +${fmt(medAmt)} Line 8s-এ`, isCorrect: false },
          { textEn: 'Report on Line 8z', textBn: 'Line 8z-এ দেবেন', isCorrect: false },
        ],
        `Answer: Enter negative -${fmt(medAmt)} on Schedule 1 Line 8s. Confirm Notice 2014-7 shared-home rules and never subtract the same payment twice.`,
        `উত্তর: Schedule 1 Line 8s-এ -${fmt(medAmt)} বিয়োগ করবেন এবং নিশ্চিত হবেন যেন দুই জায়গায় বাদ না যায়।`,
        'Do not exclude caregiver pay automatically without verifying Notice 2014-7 shared-home rules.',
        'Shared-home শর্ত যাচাই না করে অটো সব কেয়ারগিভার পে বাদ দেবেন না।'
      );
    }
    if (branch === 'nqdc') {
      const nqAmt = randInt(10000, 24000, 2000);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8t · Nonqualified Plan',
        `Client ${name}'s Form W-2 Box 1 reports ${fmt(nqAmt)} entirely attributable to a qualifying nonqualified deferred compensation pension payment (identified in Box 11). How is this entered?`,
        `ক্লায়েন্ট ${name}-এর Form W-2 Box 1-এ থাকা পুরো ${fmt(nqAmt)} একটি যোগ্য Nonqualified Deferred Comp প্ল্যানের পেনশন (Box 11-এ চিহ্নিত)। কীভাবে বসাবেন?`,
        [
          { textEn: `Exclude from Form 1040 Line 1a and report ${fmt(nqAmt)} on Schedule 1 Line 8t`, textBn: `Form 1040 Line 1a থেকে বাদ দিয়ে Schedule 1 Line 8t-তে ${fmt(nqAmt)} দেবেন`, isCorrect: true },
          { textEn: `Report ${fmt(nqAmt)} on BOTH Line 1a and Line 8t`, textBn: 'Line 1a এবং 8t দুটোতেই দেবেন', isCorrect: false },
          { textEn: 'Report on Form 1040 Line 5b', textBn: 'Form 1040 Line 5b-তে দেবেন', isCorrect: false },
          { textEn: 'Deduct negatively on Line 8s', textBn: 'Line 8s-এ মাইনাস করবেন', isCorrect: false },
        ],
        `Answer: Exclude from Form 1040 Line 1a and report ${fmt(nqAmt)} on Schedule 1 Line 8t (so it is not duplicated). Note that not every Box 11 entry goes to Line 8t.`,
        `উত্তর: Form 1040 Line 1a থেকে সরিয়ে Schedule 1 Line 8t-তে ${fmt(nqAmt)} বসাবেন (ডাবল এন্ট্রি করবেন না)।`,
        'Review plan documents — do not move every deferred comp or 1099-R to Line 8t.',
        'সব 1099-R বা Box 11 অটো Line 8t-তে পাঠাবেন না।'
      );
    }
    const prisonPay = randInt(800, 2600, 200);
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8u · Incarcerated Wages',
      `Client ${name} earned ${fmt(prisonPay)} for services performed while an inmate in a penal institution (reported on W-2/1099). Where does it go, and does it count as earned income for EIC?`,
      `ক্লায়েন্ট ${name} কারাগারে থাকাকালীন কাজ করে ${fmt(prisonPay)} মজুরি পেয়েছেন। এটি কোথায় বসবে এবং EIC-এর জন্য Earned income হবে কি?`,
      [
        { textEn: `Schedule 1 Line 8u (NOT Line 1a); NOT earned income for EIC purposes`, textBn: `Schedule 1 Line 8u (Line 1a নয়); এবং EIC-এর জন্য Earned income নয়`, isCorrect: true },
        { textEn: 'Form 1040 Line 1a; counts toward EIC', textBn: 'Line 1a-তে এবং EIC পাবে', isCorrect: false },
        { textEn: 'Tax-exempt and excluded completely', textBn: 'সম্পূর্ণ করমুক্ত', isCorrect: false },
        { textEn: 'Schedule 1 Line 8j (Hobby)', textBn: 'Schedule 1 Line 8j', isCorrect: false },
      ],
      `Answer: Report ${fmt(prisonPay)} on Schedule 1 Line 8u rather than Form 1040 Line 1a. Inmate wages are NOT earned income for EIC.`,
      `উত্তর: Line 1a নয়—Schedule 1 Line 8u-তে বসবে এবং এটি EIC-এর জন্য Earned income হিসেবে গণ্য নয়।`,
      'Never leave penal institution inmate W-2 wages on Form 1040 Line 1a in ProSeries.',
      'ProSeries-এ বন্দি অবস্থার মজুরি অবশ্যই Line 8u-তে পাঠাবেন।'
    );
  },

  // S1-17. Line 8v & Line 8z — Digital Assets (Staking vs Sales/Form 1099-DA) & Other Income
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const branch = pick(['staking', 'crypto_sale', 'legal_8z'] as const);
    if (branch === 'staking') {
      const reward = randInt(400, 2400, 100);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8v · Digital Asset Rewards',
        `Client ${name} (not in a staking business) receives ${fmt(reward)} FMV in crypto staking rewards during 2026 with dominion and control. Where is this reported, and why track the ${fmt(reward)}?`,
        `ক্লায়েন্ট ${name} ব্যবসা না করে সাধারণভাবে ২০২৬-এ ${fmt(reward)} মূল্যের ক্রিপ্টো Staking রিওয়ার্ড পেয়েছেন। এটি কোথায় বসবে এবং ${fmt(reward)} কেন সংরক্ষণ করতে হবে?`,
        [
          {
            textEn: `Schedule 1 Line 8v (${fmt(reward)}); track ${fmt(reward)} as basis for a later sale/exchange`,
            textBn: `Schedule 1 Line 8v (${fmt(reward)}); পরবর্তীতে বিক্রির সময় Basis হিসাবের জন্য ${fmt(reward)} লিখে রাখতে হবে`,
            isCorrect: true,
          },
          { textEn: `Form 8949 / Schedule D (${fmt(reward)})`, textBn: `Form 8949 / Schedule D`, isCorrect: false },
          { textEn: `Schedule 1 Line 8a`, textBn: `Schedule 1 Line 8a`, isCorrect: false },
          { textEn: 'Not taxable until sold for USD', textBn: 'ডলারে বিক্রি না করা পর্যন্ত করমুক্ত', isCorrect: false },
        ],
        `Answer: Schedule 1 Line 8v (${fmt(reward)} FMV when dominion & control begins), and track that basis for a future sale or exchange.`,
        `উত্তর: Schedule 1 Line 8v (${fmt(reward)}) এবং ভবিষ্যতে ক্রিপ্টো বিক্রির সময় এটি Cost basis হিসেবে কাজে লাগবে।`,
        '2026 Checklist: Include Form 1099-DA and wallet/reward records.',
        '২০২৬-এ ডকুমেন্ট চেকলিস্টে Form 1099-DA যুক্ত রাখুন।'
      );
    }
    if (branch === 'crypto_sale') {
      const saleGain = randInt(1500, 7500, 500);
      return buildQuestion(
        uid,
        'Schedule 1',
        'Sch 1 Line 8v · Crypto Sale Mistake #6',
        `Client ${name} sold Bitcoin/ETH on an exchange for a ${fmt(saleGain)} capital gain (Form 1099-DA). Should you report those crypto sales on Schedule 1 Line 8v?`,
        `ক্লায়েন্ট ${name} ক্রিপ্টো বিক্রি করে ${fmt(saleGain)} লাভ করেছেন (Form 1099-DA)। এটি কি Schedule 1 Line 8v-তে বসবে?`,
        [
          {
            textEn: 'No — Mistake #6: Crypto sales/exchanges belong on Form 8949 / Schedule D (-> 1040 Line 7a), NOT Line 8v',
            textBn: 'না — ভুল #৬: ক্রিপ্টো বিক্রি/ট্রেড যাবে Form 8949 / Schedule D (-> 1040 Line 7a)-তে, Line 8v-তে নয়',
            isCorrect: true,
          },
          { textEn: 'Yes — all crypto activity goes on Line 8v', textBn: 'হ্যাঁ — সব ক্রিপ্টো Line 8v-তে', isCorrect: false },
          { textEn: 'Yes — put crypto sales on Line 8z', textBn: 'Line 8z-এ দেবেন', isCorrect: false },
          { textEn: 'Only mining goes on Schedule D', textBn: 'শুধু মাইনিং Schedule D-তে যায়', isCorrect: false },
        ],
        'Answer: No! Per Chef’s Mistake #6, crypto sales/trades belong on Form 8949 and Schedule D (1040 Line 7a). Schedule 1 Line 8v is only for ordinary digital asset income (nonbusiness staking/mining/airdrops).',
        'উত্তর: না! ক্রিপ্টো বিক্রি বা ট্রেড Form 8949 ও Schedule D (1040 Line 7a)-তে যায়; Line 8v কেবল সাধারণ রিওয়ার্ডের (Staking/Airdrop) জন্য।',
        'Use Form 1099-DA to check basis (some noncovered assets may still miss basis).',
        'Form 1099-DA-তে Noncovered assets-এর Basis না থাকলে ওয়ালেট রেকর্ড মেলাতে হবে।'
      );
    }
    const settle = randInt(2500, 9500, 500);
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 8z · Other Income & Mistake #1',
      `Client ${name} received a ${fmt(settle)} taxable nonwage legal settlement that fits no other line. Where and how is it entered, and what must NEVER be dumped on 8z?`,
      `ক্লায়েন্ট ${name} অন্য কোনো লাইনে না পড়া ${fmt(settle)}-এর একটি করযোগ্য Legal settlement পেয়েছেন। এটি কোথায় ও কীভাবে বসবে এবং কোন আয় কখনো 8z-এ দেওয়া যাবে না?`,
      [
        {
          textEn: `Line 8z (${fmt(settle)}) listing description & amount; NEVER dump 1099-NEC / business income on 8z (use Schedule C)`,
          textBn: `Line 8z-এ বিবরণসহ ${fmt(settle)} দেবেন; এবং ভুলেও 1099-NEC বা ব্যবসায়িক আয় Line 8z-এ দেবেন না`,
          isCorrect: true,
        },
        { textEn: 'Put both legal settlements and 1099-NEC business income on Line 8z', textBn: 'আইনি সেটেলমেন্ট ও 1099-NEC দুটোই 8z-এ', isCorrect: false },
        { textEn: 'Report on Line 8h', textBn: 'Line 8h-তে দেবেন', isCorrect: false },
        { textEn: 'Report on Form 1040 Line 2b', textBn: 'Form 1040 Line 2b-তে', isCorrect: false },
      ],
      `Answer: List description ("Taxable legal settlement") and ${fmt(settle)} on Line 8z. Never put business/1099-NEC income on Line 8z (Mistake #1).`,
      `উত্তর: আয়ের বিবরণ ও পরিমাণ লিখে Line 8z-এ ${fmt(settle)} বসাবেন; ব্যবসার আয় (1099-NEC) কখনো 8z-এ দেবেন না।`,
      'Determine the true nature of any payment before using Line 8z.',
      'পেমেন্টের আসল ধরন না জেনে অযথা Line 8z ব্যবহার করবেন না।'
    );
  },

  // S1-18. Line 9 & Line 10 Formula Audit (Omitting Line 2b Date & Flowing to 1040 Line 8)
  (uid) => {
    const l1 = randInt(400, 1200, 200);
    const l2a = randInt(4000, 12000, 2000);
    const l3 = randInt(10000, 40000, 5000);
    const l5 = randInt(2000, 8000, 2000);
    const l7 = randInt(1500, 5500, 1000);
    const l8a = -randInt(2000, 8000, 2000); // negative NOL
    const l8b = randInt(3000, 9000, 1500);
    const line9 = l8a + l8b;
    const line10 = l1 + l2a + l3 + l5 + l7 + line9;
    return buildQuestion(
      uid,
      'Schedule 1',
      'Sch 1 Line 9 & 10 · Formula & 1040 Line 8',
      `Audit Schedule 1: Line 1=${fmt(l1)}, Line 2a=${fmt(l2a)}, Line 2b=05/12/2017, Line 3=${fmt(l3)}, Line 5=${fmt(l5)}, Line 7=${fmt(l7)}, Line 8a=${fmt(l8a)}, Line 8b=${fmt(l8b)}. What are Schedule 1 Line 9, Line 10, and where does Line 10 flow?`,
      `Schedule 1 হিসাব করুন: Line 1=${fmt(l1)}, Line 2a=${fmt(l2a)}, Line 2b=05/12/2017, Line 3=${fmt(l3)}, Line 5=${fmt(l5)}, Line 7=${fmt(l7)}, Line 8a=${fmt(l8a)}, Line 8b=${fmt(l8b)}। Line 9, Line 10 কত হবে এবং Line 10 কোথায় যাবে?`,
      [
        {
          textEn: `Line 9 = ${fmt(line9)}; Line 10 = ${fmt(line10)} -> flows to Form 1040 Line 8`,
          textBn: `Line 9 = ${fmt(line9)}; Line 10 = ${fmt(line10)} -> সরাসরি Form 1040 Line 8-এ যাবে`,
          isCorrect: true,
        },
        {
          textEn: `Line 9 = ${fmt(Math.abs(l8a) + l8b)}; Line 10 = ${fmt(line10 - 2 * l8a)} -> Form 1040 Line 8`,
          textBn: `8a পজিটিভ ধরে Line 9 = ${fmt(Math.abs(l8a) + l8b)}`,
          isCorrect: false,
        },
        {
          textEn: `Line 9 = ${fmt(line10)}; Line 10 = ${fmt(line10)} -> Form 1040 Line 1z`,
          textBn: `Line 9 ও 10 দুটিই ${fmt(line10)} -> Form 1040 Line 1z`,
          isCorrect: false,
        },
        {
          textEn: `Line 9 = ${fmt(line9)}; Line 10 = ${fmt(l1 + l2a + l3)} -> Form 1040 Line 9`,
          textBn: `Line 10 = ${fmt(l1 + l2a + l3)} -> Form 1040 Line 9`,
          isCorrect: false,
        },
      ],
      `Answer: Line 9 = ${fmt(line9)} (8a + 8b preserving negative sign). Line 10 = ${fmt(line10)} (1 + 2a + 3 + 5 + 7 + 9; Line 2b date excluded), which flows directly to Form 1040 Line 8.`,
      `উত্তর: Line 9 = ${fmt(line9)} (মাইনাস চিহ্নসহ), এবং Line 10 = ${fmt(line10)} (Line 2b তারিখ বাদে সব + Line 9), যা Form 1040-এর Line 8-এ যায়।`,
      'Always verify negative signs on 8a, 8d, and 8s before confirming Form 1040 Line 8.',
      'Form 1040 Line 8 মেলানোর আগে 8a, 8d এবং 8s-এর ঋণাত্মক (-) চিহ্ন যাচাই করবেন।'
    );
  },

  // Schedule 1 Acronyms & Full Forms (QBAI, NCTI, GILTI, NOL, SALT, EBL, PFD, HSA, MSA, FMV)
  (uid) => {
    const item = pick([
      {
        abbr: 'QBAI',
        full: 'Qualified Business Asset Investment',
        meaningBn: 'আগের GILTI হিসাবে ব্যবহৃত বাস্তব সম্পদের রিটার্ন, যা ২০২৫-পরবর্তী ২০২৬ NCTI (Line 8o) নিয়মে বাতিল হয়েছে',
        wrong1: 'Qualified Business Annual Income',
        wrong2: 'Quarterly Business Asset Interest',
        wrong3: 'Qualified Basic Account Inclusion',
      },
      {
        abbr: 'NCTI (formerly GILTI)',
        full: 'Net CFC Tested Income (Controlled Foreign Corporation)',
        meaningBn: '২০২৫ সালের পর Line 8o-তে GILTI-এর নতুন নাম ও হিসাব (যাতে QBAI বাদ দেওয়া হয়েছে)',
        wrong1: 'National Corporate Tax Inclusion',
        wrong2: 'Nonqualified Capital Transfer Income',
        wrong3: 'Net Charitable Trust Interest',
      },
      {
        abbr: 'NOL',
        full: 'Net Operating Loss',
        meaningBn: 'Line 8a-তে ঋণাত্মক (-) হিসেবে বাদ যায় (২০১৭-পরবর্তী NOL সাধারণত ৮০% সীমায়)',
        wrong1: 'Nonbusiness Ordinary Liability',
        wrong2: 'Net Offset Limitation',
        wrong3: 'Nonresident Operating Levy',
      },
      {
        abbr: 'SALT',
        full: 'State and Local Tax',
        meaningBn: 'পূর্ববর্তী বছরে Schedule A-তে SALT ডিডাক্ট করলে পরের বছরের রিফান্ড (1099-G) Line 1-এ করযোগ্য হতে পারে',
        wrong1: 'Standard Annual Liability Threshold',
        wrong2: 'Special Adjusted Long-Term Tax',
        wrong3: 'Social Security & Local Transfer',
      },
      {
        abbr: 'PFD',
        full: 'Permanent Fund Dividend (Alaska)',
        meaningBn: 'আলাস্কা রাজ্যের বাসিন্দাদের পাওয়া লভ্যাংশ, যা Schedule 1 Line 8g-তে বসে',
        wrong1: 'Personal Foreign Deduction',
        wrong2: 'Passive Farm Distribution',
        wrong3: 'Pre-tax Federal Dividend',
      },
      {
        abbr: 'HSA & MSA',
        full: 'Health Savings Account (Form 8889) & Medical Savings Account (Form 8853)',
        meaningBn: 'যোগ্য চিকিৎসা খরচ ছাড়া টাকা তুললে করযোগ্য অংশ যথাক্রমে Line 8f (HSA) ও Line 8e (MSA)-তে যায়',
        wrong1: 'Household Support Account & Minimum Standard Allowance',
        wrong2: 'Higher Student Aid & Medicare Supplement Annuity',
        wrong3: 'Homeowner Savings Asset & Municipal Security Account',
      },
      {
        abbr: 'FMV',
        full: 'Fair Market Value',
        meaningBn: 'নগদ নয় এমন পুরস্কার (Line 8i), জুয়ার উপহার (Line 8b) বা ক্রিপ্টো রিওয়ার্ডের (Line 8v) বাজারমূল্য',
        wrong1: 'Federal Marginal Value',
        wrong2: 'Final Minimum Valuation',
        wrong3: 'Fixed Market Variance',
      },
    ]);
    return buildQuestion(
      uid,
      'Schedule 1',
      `Full Form · ${item.abbr}`,
      `In Schedule 1 Part I (Tax Year 2026), what does "${item.abbr}" stand for?`,
      `Schedule 1 Part I অনুযায়ী "${item.abbr}"-এর পূর্ণরূপ (Full form) কী?`,
      [
        { textEn: item.full, textBn: `${item.full} — ${item.meaningBn}`, isCorrect: true },
        { textEn: item.wrong1, textBn: item.wrong1, isCorrect: false },
        { textEn: item.wrong2, textBn: item.wrong2, isCorrect: false },
        { textEn: item.wrong3, textBn: item.wrong3, isCorrect: false },
      ],
      `Answer: ${item.abbr} = ${item.full}. (${item.meaningBn})`,
      `উত্তর: ${item.abbr}-এর পূর্ণরূপ হলো ${item.full}। ${item.meaningBn}`,
      'For 2026 Schedule 1 Line 8o, remember GILTI became NCTI (Net CFC Tested Income) and the old QBAI return was removed.',
      '২০২৬-এ Line 8o-তে GILTI বদলে NCTI হয়েছে এবং পুরনো QBAI রিটার্ন বাদ দেওয়া হয়েছে।'
    );
  },
];

const PAYROLL_GENERATORS: GeneratorFn[] = [
  // P1: Non-exempt Overtime Gross Pay + 2026 W-2 Box 12 Code TT (0.5x only)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const rate = randInt(18, 36, 2);
    const otHours = randInt(4, 12, 1);
    const totalHours = 40 + otHours;
    const regPay = 40 * rate;
    const otPay = otHours * rate * 1.5;
    const grossPay = regPay + otPay;
    const codeTT = otHours * rate * 0.5;
    return buildQuestion(
      uid,
      'Payroll',
      'Overtime & 2026 W-2 Code TT',
      `Non-exempt employee ${name} earns $${rate}/hour and worked ${totalHours} hours in one week. What is ${name}'s Gross Pay AND the qualified overtime amount for 2026 Form W-2 Box 12 Code TT?`,
      `Non-exempt কর্মচারী ${name} ঘণ্টায় $${rate} বেতনে এক সপ্তাহে ${totalHours} ঘণ্টা কাজ করেছেন। তাঁর মোট Gross Pay এবং ২০২৬ Form W-2 Box 12 Code TT-তে কত বসবে?`,
      [
        {
          textEn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(codeTT)} (0.5× extra half only)`,
          textBn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(codeTT)} (শুধু বাড়তি ০.৫× অংশ)`,
          isCorrect: true,
        },
        {
          textEn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(otPay)} (full 1.5× overtime)`,
          textBn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(otPay)} (পুরো ১.৫× ওভারটাইম)`,
          isCorrect: false,
        },
        {
          textEn: `Gross Pay = ${fmt(totalHours * rate)}, Box 12 Code TT = $0`,
          textBn: `Gross Pay = ${fmt(totalHours * rate)}, Box 12 Code TT = $0`,
          isCorrect: false,
        },
        {
          textEn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(otHours * rate)} (1.0× regular rate)`,
          textBn: `Gross Pay = ${fmt(grossPay)}, Box 12 Code TT = ${fmt(otHours * rate)} (১.০× সাধারণ হার)`,
          isCorrect: false,
        },
      ],
      `Answer: Gross Pay = ${fmt(grossPay)} (40 × $${rate} = ${fmt(regPay)} plus ${otHours} × $${(rate * 1.5).toFixed(2)} = ${fmt(otPay)}). For 2026 Form W-2 Box 12 Code TT, count ONLY the extra half (0.5× = $${(rate * 0.5).toFixed(2)} × ${otHours} = ${fmt(codeTT)}), NOT the full 1.5×.`,
      `উত্তর: Gross Pay = ${fmt(grossPay)} (৪০ × $${rate} + ${otHours} × ১.৫×)। আর ২০২৬ W-2 Box 12 Code TT-তে পুরো ১.৫× নয়, শুধু বাড়তি ০.৫× (${fmt(codeTT)}) বসবে।`,
      'Under the 2026 OBBBA rules, payroll systems must track the 0.5× overtime premium separately for W-2 Box 12 Code TT.',
      '২০২৬ OBBBA নিয়মে পে-চেকের জন্য ১.৫× দিলেও W-2 Box 12 Code TT-তে শুধু ০.৫× বাড়তি অংশ আলাদা হিসাব করতে হয়।'
    );
  },

  // P2: Traditional 401(k) vs Section 125 FICA Wage Base Rule
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const gross = randInt(1000, 2400, 200);
    const kPct = pick([5, 10]);
    const kAmt = (gross * kPct) / 100;
    const fitWages = gross - kAmt;
    const ssEmployee = Number((gross * 0.062).toFixed(2));
    return buildQuestion(
      uid,
      'Payroll',
      'Gross-to-Net · 401(k) vs FICA',
      `Employee ${name} earns ${fmt(gross)} per week (YTD under all limits) and contributes ${kPct}% ($${kAmt}) into a Traditional 401(k). Which taxable wage amounts apply for FIT vs. Social Security (6.2%)?`,
      `কর্মচারী ${name} সপ্তাহে ${fmt(gross)} আয় করেন এবং Traditional 401(k)-তে ${kPct}% ($${kAmt}) জমা দেন। FIT এবং Social Security (৬.২%) কোন বেতনের ওপর কাটা হবে?`,
      [
        {
          textEn: `FIT taxed on ${fmt(fitWages)}; Social Security (6.2% = $${ssEmployee.toFixed(2)}) still taxed on full ${fmt(gross)}`,
          textBn: `FIT হবে ${fmt(fitWages)}-এর ওপর; Social Security (৬.২% = $${ssEmployee.toFixed(2)}) পুরো ${fmt(gross)}-এর ওপর`,
          isCorrect: true,
        },
        {
          textEn: `Both FIT and Social Security are taxed on ${fmt(fitWages)} because 401(k) is pre-tax`,
          textBn: `401(k) প্রি-ট্যাক্স হওয়ায় FIT এবং Social Security উভয়ই ${fmt(fitWages)}-এর ওপর হবে`,
          isCorrect: false,
        },
        {
          textEn: `Both FIT and Social Security are taxed on ${fmt(gross)} (401(k) is post-tax like Roth)`,
          textBn: `FIT এবং Social Security উভয়ই ${fmt(gross)}-এর ওপর হবে (401(k) পোস্ট-ট্যাক্স)`,
          isCorrect: false,
        },
        {
          textEn: `FIT is taxed on ${fmt(gross)}; Social Security is taxed on ${fmt(fitWages)}`,
          textBn: `FIT হবে ${fmt(gross)}-এর ওপর; আর Social Security হবে ${fmt(fitWages)}-এর ওপর`,
          isCorrect: false,
        },
      ],
      `Answer: Traditional 401(k) lowers federal income tax wages (${fmt(fitWages)}) ONLY, NOT FICA wages (${fmt(gross)}). By contrast, Section 125 cafeteria health premiums lower BOTH FIT and FICA wages.`,
      `উত্তর: Traditional 401(k) শুধু ইনকাম ট্যাক্সের (FIT) আয় কমায় (${fmt(fitWages)}), FICA কমায় না (${fmt(gross)})। শুধু Section 125 হেলথ প্রিমিয়াম উভয়ই কমায়।`,
      'Always verify pre-tax deductions in payroll setup: 401(k) = FIT-exempt only; Section 125 health = FIT + FICA exempt.',
      'পেরোল সেটআপে 401(k) শুধু FIT-মুক্ত ও Section 125 হেলথ প্রিমিয়াম FIT+FICA উভয়-মুক্ত হিসেবে ট্যাগ আছে কি না দেখুন।'
    );
  },

  // P3: Social Security $184,500 Cap & 0.9% Additional Medicare >$200,000 (Employee-only)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const mode = pick(['ss-cap', 'addl-med'] as const);
    if (mode === 'ss-cap') {
      const salary = randInt(210000, 260000, 10000);
      const maxSS = 11439;
      return buildQuestion(
        uid,
        'Payroll',
        '2026 Wage Caps · Social Security',
        `Executive ${name} earns ${fmt(salary)} in 2026. What is the maximum 2026 Social Security tax (6.2%) withheld from ${name} AND matched by the employer?`,
        `কর্মচারী ${name} ২০২৬ সালে ${fmt(salary)} বেতন পান। ${name}-এর বেতন থেকে এবং নিয়োগকর্তার ম্যাচ হিসেবে সর্বোচ্চ কত টাকা Social Security ট্যাক্স (৬.২%) যাবে?`,
        [
          {
            textEn: `$11,439 each side (6.2% capped at the first $184,500 of wages)`,
            textBn: `উভয় পক্ষে সর্বোচ্চ $11,439 (প্রথম $184,500 বেতনে ৬.২% সীমা)`,
            isCorrect: true,
          },
          {
            textEn: `${fmt(Math.round(salary * 0.062))} each side because Social Security has no wage limit`,
            textBn: `কোনো সীমা না থাকায় উভয় পক্ষে ${fmt(Math.round(salary * 0.062))}`,
            isCorrect: false,
          },
          {
            textEn: `$11,439 employee only; employer does not match Social Security`,
            textBn: `শুধু কর্মচারী $11,439; নিয়োগকর্তা Social Security ম্যাচ করেন না`,
            isCorrect: false,
          },
          {
            textEn: `$42 each side (capped at $7,000)`,
            textBn: `উভয় পক্ষে $42 ($7,000 সীমায়)`,
            isCorrect: false,
          },
        ],
        `Answer: $11,439 each side (Employee + Employer). In 2026, Social Security (6.2%) applies only to the first $184,500 of wages ($184,500 × 6.2% = $11,439). Medicare (1.45%) has no cap.`,
        `উত্তর: উভয় পক্ষে সর্বোচ্চ $11,439। ২০২৬ সালে Social Security (৬.২%) শুধু প্রথম $184,500 আয়ের ওপর বসে। Medicare (১.৪৫%)-এ কোনো সীমা নেই।`,
        'Payroll software stops 6.2% Social Security automatically once YTD taxable FICA wages hit $184,500.',
        'YTD আয় $184,500 ছুঁলে সফটওয়্যার অটোমেটিক ৬.২% Social Security কাটা বন্ধ করে দেয়।'
      );
    }
    const over200k = randInt(220000, 280000, 20000);
    const excess = over200k - 200000;
    const addlTax = Math.round(excess * 0.009);
    return buildQuestion(
      uid,
      'Payroll',
      'Additional Medicare · 0.9%',
      `${name} earns ${fmt(over200k)} in 2026. Who pays the 0.9% Additional Medicare tax on the ${fmt(excess)} over $200,000, and how much is it?`,
      `${name} ২০২৬ সালে ${fmt(over200k)} আয় করেন। $200,000-এর বেশি ${fmt(excess)} আয়ের ওপর ০.৯% Additional Medicare ট্যাক্স ($${addlTax}) কে দেয়?`,
      [
        {
          textEn: `Employee only (${fmt(addlTax)}); the employer does NOT match the 0.9% Additional Medicare tax`,
          textBn: `শুধু কর্মচারী (${fmt(addlTax)}); নিয়োগকর্তা ০.৯% Additional Medicare ম্যাচ করেন না`,
          isCorrect: true,
        },
        {
          textEn: `Both employee and employer pay ${fmt(addlTax)} each (matched like regular 1.45% Medicare)`,
          textBn: `কর্মচারী ও নিয়োগকর্তা উভয়েই ${fmt(addlTax)} করে দেন`,
          isCorrect: false,
        },
        {
          textEn: `Employer only (${fmt(addlTax)})`,
          textBn: `শুধু নিয়োগকর্তা (${fmt(addlTax)}) দেন`,
          isCorrect: false,
        },
        {
          textEn: `$0 — Medicare stops at the $184,500 wage cap`,
          textBn: `$0 — $184,500 সীমায় Medicare বন্ধ হয়ে যায়`,
          isCorrect: false,
        },
      ],
      `Answer: Employee only (${fmt(addlTax)} = 0.9% × ${fmt(excess)}). The employer matches 6.2% Social Security and 1.45% regular Medicare, but does NOT match the 0.9% Additional Medicare tax on wages over $200,000.`,
      `উত্তর: শুধু কর্মচারী (${fmt(addlTax)})। নিয়োগকর্তা ৬.২% SS ও ১.৪৫% Medicare ম্যাচ করলেও $200,000-এর বেশি আয়ের ০.৯% Additional Medicare ম্যাচ করেন না।`,
      'Regular Medicare (1.45%) is employer-matched with no cap; Additional Medicare (0.9% > $200k) is strictly employee-only.',
      'নিয়মিত ১.৪৫% Medicare উভয় পক্ষ দেয়, কিন্তু $200k-এর উপরের ০.৯% শুধু কর্মচারীই দেয়।'
    );
  },

  // P4: Employee vs Contractor (2026 $2,000 Threshold + Control Tests)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const pay = randInt(1400, 3400, 400);
    const needs1099 = pay >= 2000;
    return buildQuestion(
      uid,
      'Payroll',
      'Employee vs. 1099-NEC ($2,000)',
      `A business hires true independent contractor ${name} and pays ${fmt(pay)} during 2026 (no control over hours/tools). Must the business issue Form 1099-NEC for 2026 and withhold FICA?`,
      `একটি ব্যবসা স্বাধীন ঠিকাদার (Independent contractor) ${name}-কে ২০২৬ সালে ${fmt(pay)} দিয়েছে। ব্যবসা কি Form 1099-NEC দেবে এবং FICA ট্যাক্স কাটবে?`,
      [
        {
          textEn: needs1099
            ? `Issue Form 1099-NEC (paid $2,000+ in 2026); withhold NO income or FICA taxes`
            : `No Form 1099-NEC required (under the 2026 $2,000 threshold); withhold NO FICA (though ${name} still reports taxable income)`,
          textBn: needs1099
            ? `হ্যাঁ, Form 1099-NEC দিতে হবে ($2,000+ হওয়ায়); কোনো ইনকাম বা FICA ট্যাক্স কাটা হবে না`
            : `Form 1099-NEC বাধ্যতামূলক নয় (২০২৬-এর $2,000 সীমার নিচে); FICA কাটা হবে না (তবে ${name} আয় রিপোর্ট করবেন)`,
          isCorrect: true,
        },
        {
          textEn: `Issue Form W-2 and match 6.2% Social Security + 1.45% Medicare`,
          textBn: `Form W-2 দিয়ে ৬.২% SS ও ১.৪৫% Medicare ম্যাচ করতে হবে`,
          isCorrect: false,
        },
        {
          textEn: needs1099
            ? `No 1099-NEC needed unless paid over $20,000`
            : `Issue Form 1099-NEC because the threshold is still $600`,
          textBn: needs1099
            ? `$20,000-এর বেশি না হলে 1099-NEC লাগে না`
            : `সীমা $600 হওয়ায় Form 1099-NEC দিতে হবে`,
          isCorrect: false,
        },
        {
          textEn: `Pay FUTA and SUTA on ${name}'s payments`,
          textBn: `${name}-এর পেমেন্টের ওপর FUTA ও SUTA দিতে হবে`,
          isCorrect: false,
        },
      ],
      needs1099
        ? `Answer: Because ${fmt(pay)} is $2,000+ in 2026, issue Form 1099-NEC (due Feb 1, 2027). Do NOT withhold FIT/FICA or pay FUTA/SUTA for a true contractor.`
        : `Answer: Under the 2026 threshold increase to $2,000, ${fmt(pay)} does not require Form 1099-NEC, and no FICA/FUTA/SUTA applies (contractor reports own self-employment taxes).`,
      needs1099
        ? `উত্তর: ২০২৬-এ সীমা $2,000 হওয়ায় ${fmt(pay)}-এর জন্য Form 1099-NEC দিতে হবে; কন্ট্রাক্টরের থেকে FICA বা FUTA/SUTA কাটবেন না।`
        : `উত্তর: ২০২৬-এ 1099-NEC সীমা $2,000-এ ওঠায় ${fmt(pay)}-এর জন্য 1099-NEC বাধ্যতামূলক নয় এবং FICA/FUTA-ও নেই।`,
      'Confirm Behavioral, Financial, and Relationship control first—misclassifying an employee as a contractor leads to back taxes, penalties, and interest.',
      'কাজ ও সময় নিয়ন্ত্রণ করলে কখনোই কন্ট্রাক্টর দেখাবেন না—এতে IRS বকেয়া ট্যাক্স, জরিমানা ও সুদ ধরে।'
    );
  },

  // P5: EFTPS Deposit Schedule from Lookback Period (Jul 1, 2024 – Jun 30, 2025)
  (uid) => {
    const scenario = pick([
      {
        lookback: 42000,
        newEmp: false,
        payFreq: 'weekly',
        sched: 'Monthly',
        due: '15th of the next month',
      },
      {
        lookback: 18000,
        newEmp: true,
        payFreq: 'biweekly',
        sched: 'Monthly',
        due: '15th of the next month',
      },
      {
        lookback: 78000,
        newEmp: false,
        payFreq: 'monthly',
        sched: 'Semiweekly (Wed–Fri payday -> next Wednesday; Sat–Tue payday -> next Friday)',
        due: 'Next Wednesday (for Wed–Fri payday) or next Friday (for Sat–Tue payday)',
      },
      {
        lookback: 120000,
        newEmp: false,
        payFreq: 'weekly',
        sched: 'Next-day ($100,000+ owed on any single day)',
        due: 'Next business day',
      },
    ]);
    const isNextDay = scenario.lookback >= 100000;
    const questionEn = isNextDay
      ? `Employer Carter LLC owes $105,000 in federal payroll taxes on a single payday in 2026. When must this deposit be made via EFTPS?`
      : `${scenario.newEmp ? 'New employer Miller Co.' : 'Employer Carter LLC'} had ${fmt(scenario.lookback)} in total Form 941 taxes during the lookback period (July 1, 2024 – June 30, 2025) and pays workers ${scenario.payFreq}. What is their 2026 EFTPS deposit schedule?`;
    const questionBn = isNextDay
      ? `Carter LLC-এর ২০২৬ সালের কোনো একদিনেই $105,000 পেরোল ট্যাক্স বকেয়া হয়েছে। EFTPS-এ কবে জমা দিতে হবে?`
      : `${scenario.newEmp ? 'নতুন নিয়োগকর্তা Miller Co.' : 'Carter LLC'}-এর Lookback সময়ে (July 1, 2024 – June 30, 2025) মোট Form 941 ট্যাক্স ছিল ${fmt(scenario.lookback)} এবং বেতন দেয় ${scenario.payFreq}। ২০২৬-এ EFTPS জমা দেওয়ার শিডিউল কী?`;

    return buildQuestion(
      uid,
      'Payroll',
      'EFTPS Deposit Schedule',
      questionEn,
      questionBn,
      [
        { textEn: `${scenario.sched} — due ${scenario.due}`, textBn: `${scenario.sched} — ${scenario.due}`, isCorrect: true },
        {
          textEn:
            scenario.lookback > 50000 && !isNextDay
              ? 'Monthly (15th of the next month) because employees are paid monthly'
              : 'Semiweekly (Wed/Fri) because payroll runs weekly/biweekly',
          textBn:
            scenario.lookback > 50000 && !isNextDay
              ? 'Monthly (পরের মাসের ১৫ তারিখ) কারণ বেতন মাসে একবার দেওয়া হয়'
              : 'Semiweekly (বুধ/শুক্র) কারণ বেতন প্রতি সপ্তাহে দেওয়া হয়',
          isCorrect: false,
        },
        { textEn: 'Annually with Form 940 on February 1, 2027', textBn: 'বছর শেষে ১ ফেব্রুয়ারি Form 940-এর সাথে', isCorrect: false },
        { textEn: 'Quarterly on the Form 941 due date only', textBn: 'শুধুমাত্র প্রতি কোয়ার্টারের Form 941-এর তারিখে', isCorrect: false },
      ],
      `Answer: ${scenario.sched} (due ${scenario.due}). Deposit schedule depends on the Form 941 lookback total (≤$50,000 & new employers = Monthly; >$50,000 = Semiweekly; $100,000+ any day = Next business day), NOT on pay frequency.`,
      `উত্তর: ${scenario.sched}। জমা দেওয়ার সময় নির্ভর করে Lookback period-এর মোট 941 ট্যাক্সের ওপর (বেতন কবে দেন তার ওপর নয়)।`,
      'Never confuse pay frequency (weekly/monthly) with EFTPS deposit schedule (Lookback total).',
      'বেতন সপ্তাহে দিচ্ছেন নাকি মাসে, তার সাথে EFTPS জমার সময়কে গুলিয়ে ফেলবেন না।'
    );
  },

  // P6: Late Deposit Penalties (2% / 5% / 10%)
  (uid) => {
    const tier = pick([
      { days: 3, rate: '2%', tax: 10000, pen: 200 },
      { days: 10, rate: '5%', tax: 10000, pen: 500 },
      { days: 22, rate: '10%', tax: 10000, pen: 1000 },
    ]);
    return buildQuestion(
      uid,
      'Payroll',
      'Late Deposit Penalties',
      `An employer misses an EFTPS payroll tax deposit of $10,000 by ${tier.days} days. What is the IRS late deposit penalty rate (and amount)?`,
      `একটি প্রতিষ্ঠান $10,000 পেরোল ট্যাক্স EFTPS-এ জমা দিতে ${tier.days} দিন দেরি করেছে। IRS-এর দেরিতে জমার জরিমানার হার কত?`,
      [
        { textEn: `${tier.rate} ($${tier.pen})`, textBn: `${tier.rate} ($${tier.pen})`, isCorrect: true },
        { textEn: tier.days <= 5 ? '5% ($500)' : '2% ($200)', textBn: tier.days <= 5 ? '৫% ($500)' : '২% ($200)', isCorrect: false },
        { textEn: tier.days >= 16 ? '25% ($2,500)' : '10% ($1,000)', textBn: tier.days >= 16 ? '২৫% ($2,500)' : '১০% ($1,000)', isCorrect: false },
        { textEn: '$0 if paid before the quarterly Form 941', textBn: 'কোয়ার্টারের Form 941-এর আগে দিলে $0', isCorrect: false },
      ],
      `Answer: ${tier.rate} ($${tier.pen}). Sheet tiers: 1–5 days late = 2%; 6–15 days late = 5%; 16+ days late = 10%.`,
      `উত্তর: ${tier.rate} ($${tier.pen})। জরিমানার ধাপ: ১–৫ দিন = ২%, ৬–১৫ দিন = ৫%, ১৬+ দিন = ১০%।`,
      'Schedule EFTPS deposits in advance so even a 1-day slip does not trigger the 2% penalty.',
      '১ দিন দেরি হলেও ২% জরিমানা বসে—তাই EFTPS জমা আগে থেকেই শিডিউল করে রাখুন।'
    );
  },

  // P7: New Hire Onboarding (I-9 3 Days, Missing W-4 = Single, State 20 Days)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    return buildQuestion(
      uid,
      'Payroll',
      'New-Hire Rules · I-9, W-4 & State',
      `New employee ${name} starts work Monday but has not submitted Form W-4 by first payroll. Also, when must Form I-9 and the State New Hire Report be completed?`,
      `নতুন কর্মী ${name} সোমবার কাজে যোগ দিয়েছেন কিন্তু প্রথম বেতনের আগে Form W-4 জমা দেননি। তখন কীভাবে ট্যাক্স কাটবেন এবং Form I-9 ও State New Hire Report-এর সময়সীমা কত?`,
      [
        {
          textEn: 'Withhold as Single with no adjustments; Form I-9 within 3 business days; State report within 20 days',
          textBn: 'কোনো adjustment ছাড়া Single ধরে ট্যাক্স কাটা; Form I-9 ৩ বিজনেস দিনে এবং স্টেট রিপোর্ট ২০ দিনে',
          isCorrect: true,
        },
        {
          textEn: 'Withhold $0 FIT until W-4 arrives; Form I-9 within 30 days; State report at year-end with W-2',
          textBn: 'W-4 না পাওয়া পর্যন্ত FIT $0; Form I-9 ৩০ দিনে এবং স্টেট রিপোর্ট বছর শেষে',
          isCorrect: false,
        },
        {
          textEn: 'Withhold at flat 22% supplemental rate; Form I-9 goes to the IRS within 20 days',
          textBn: 'ফ্ল্যাট ২২% হারে FIT কাটা; Form I-9 ২০ দিনে IRS-এ পাঠানো',
          isCorrect: false,
        },
        {
          textEn: 'Withhold as Married Filing Jointly; Form I-9 within 15 business days',
          textBn: 'Married Filing Jointly ধরে কাটা; Form I-9 ১৫ বিজনেস দিনে',
          isCorrect: false,
        },
      ],
      `Answer: Without a Form W-4, withhold as Single with no adjustments. Form I-9 must be completed within 3 business days of start date (kept by employer), and the State new hire report is due within 20 days of hire (some states sooner).`,
      `উত্তর: W-4 না দিলে Single (কোনো adjustment ছাড়া) ধরে ট্যাক্স কাটতে হয়। Form I-9 ৩ বিজনেস দিনে যাচাই করতে হয় এবং State new hire report ২০ দিনের মধ্যে দিতে হয়।`,
      'Collect EIN and SUTA account before the first paycheck, and keep payroll records at least 4 years.',
      'প্রথম বেতনের আগে EIN ও SUTA অ্যাকাউন্ট খুলুন এবং পেরোল রেকর্ড ৪+ বছর সংরক্ষণ করুন।'
    );
  },

  // P8: FUTA ($7,000 / $42 max) & State Taxes (Texas $9,000 SUTA / No Income Tax)
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const annualWage = randInt(35000, 75000, 5000);
    return buildQuestion(
      uid,
      'Payroll',
      'FUTA & State Unemployment (SUTA)',
      `A Texas business pays employee ${name} ${fmt(annualWage)} in 2026. How much FUTA tax (0.6% after state credit) does the employer owe, and does ${name} pay Texas state income tax?`,
      `Texas-এর একটি ব্যবসা কর্মী ${name}-কে ২০২৬ সালে ${fmt(annualWage)} বেতন দেয়। নিয়োগকর্তার মোট FUTA (০.৬%) কত হবে এবং ${name}-এর কি Texas স্টেট ইনকাম ট্যাক্স কাটতে হবে?`,
      [
        {
          textEn: 'FUTA = $42 max (0.6% on first $7,000, employer only); Texas has NO state income tax, though employer pays SUTA (up to $9,000)',
          textBn: 'FUTA সর্বোচ্চ $42 (প্রথম $7,000-এ ০.৬%, শুধু নিয়োগকর্তা); Texas-এ ইনকাম ট্যাক্স নেই, তবে SUTA ($9,000 সীমা) আছে',
          isCorrect: true,
        },
        {
          textEn: `FUTA = ${fmt(Math.round(annualWage * 0.006))} split 50/50; Texas has neither income tax nor SUTA`,
          textBn: `FUTA হবে ${fmt(Math.round(annualWage * 0.006))} (দুই পক্ষে ভাগ); Texas-এ কোনো SUTA নেই`,
          isCorrect: false,
        },
        {
          textEn: 'FUTA = $42 withheld from employee pay; SUTA is $0 in Texas',
          textBn: 'কর্মচারীর বেতন থেকে $42 FUTA কাটা হবে; Texas-এ SUTA $0',
          isCorrect: false,
        },
        {
          textEn: 'FUTA = $54 (0.6% on $9,000) reported quarterly on Form 941',
          textBn: 'FUTA $54 ($9,000-এ ০.৬%) যা প্রতি কোয়ার্টারে Form 941-এ যায়',
          isCorrect: false,
        },
      ],
      `Answer: FUTA is employer-only at 0.6% (after state credit) on the first $7,000 = $42 max per employee, filed annually on Form 940. Texas has no state income tax withholding, but EVERY state (Texas included, $9,000 base) has unemployment tax (SUTA).`,
      `উত্তর: FUTA শুধু নিয়োগকর্তা প্রথম $7,000-এ ০.৬% হারে সর্বোচ্চ $42 দেয় (Form 940)। Texas-এ স্টেট ইনকাম ট্যাক্স না থাকলেও প্রতিটি স্টেটেই SUTA (Texas-এ $9,000 সীমা) আছে।`,
      'Remember Form 940 is for annual FUTA; Form 941 is for quarterly FIT + FICA.',
      'মনে রাখবেন: Form 940 বার্ষিক FUTA রিটার্ন এবং Form 941 ত্রৈমাসিক FIT + FICA রিটার্ন।'
    );
  },

  // P9: Bonus Supplemental Withholding (22% vs 37% over $1M) & Trust Fund Liability
  (uid) => {
    const name = pick(CLIENT_NAMES);
    const bonus = randInt(4000, 15000, 1000);
    const flatWithhold = Math.round(bonus * 0.22);
    return buildQuestion(
      uid,
      'Payroll',
      'Bonuses (22%) & Trust Fund Taxes',
      `Employee ${name} receives a ${fmt(bonus)} bonus in 2026 (under $1 million total supplemental pay). What flat federal withholding rate is allowed, and what happens if the owner spends withheld FIT/FICA instead of sending it to the IRS?`,
      `কর্মচারী ${name} ২০২৬ সালে ${fmt(bonus)} বোনাস পান। ফ্ল্যাট কত শতাংশ ফেডারেল ট্যাক্স কাটা যায় এবং কেটে রাখা ট্যাক্স মালিক IRS-এ জমা না দিলে কী হয়?`,
      [
        {
          textEn: `22% flat allowed (${fmt(flatWithhold)}); withheld FIT + employee FICA are Trust Fund taxes and owners can be PERSONALLY liable`,
          textBn: `২২% ফ্ল্যাট (${fmt(flatWithhold)}); কেটে রাখা FIT ও FICA হলো Trust Fund ট্যাক্স, না দিলে মালিক ব্যক্তিগতভাবে দায়ী হন`,
          isCorrect: true,
        },
        {
          textEn: '37% flat rate on all bonuses; only the corporation (never the owner) is liable',
          textBn: 'সব বোনাসে ৩৭% ফ্ল্যাট; শুধু কোম্পানি দায়ী হয়, মালিক নন',
          isCorrect: false,
        },
        {
          textEn: '0.9% flat bonus rate; IRS waives personal liability for small businesses',
          textBn: '০.৯% ফ্ল্যাট হার; ছোট ব্যবসার মালিক ব্যক্তিগতভাবে দায়ী হন না',
          isCorrect: false,
        },
        {
          textEn: '6.2% flat rate; penalties are capped at 2%',
          textBn: '৬.২% ফ্ল্যাট হার; সর্বোচ্চ জরিমানা ২%',
          isCorrect: false,
        },
      ],
      `Answer: Bonuses (supplemental wages) allow a 22% flat federal withholding rate (37% over $1 million). Withheld income tax and employee FICA are "trust fund taxes" — owners can be held personally liable if unpaid.`,
      `উত্তর: বোনাসে ২২% ফ্ল্যাট উইথহোল্ডিং করা যায় ($১ মিলিয়নের উপরে ৩৭%)। কেটে রাখা FIT ও কর্মচারীর FICA হলো Trust Fund ট্যাক্স—জমা না দিলে মালিক ব্যক্তিগতভাবে দায়ী হন।`,
      'Protect trust fund tax deposits above all operating bills; the corporate shield does not protect unpaid trust fund taxes.',
      'ব্যবসার অন্য যেকোনো খরচের আগে কর্মচারীদের কেটে রাখা Trust Fund ট্যাক্স EFTPS-এ জমা দিন।'
    );
  },

  // P10: 2026 New W-2 Box Codes (TT, TP, 14b, TA) & Form Routing (W-3, 941, 940)
  (uid) => {
    const item = pick([
      {
        descEn: 'employer contributions to a Trump account (up to $2,500)',
        descBn: 'Trump account-এ নিয়োগকর্তার অবদান (সর্বোচ্চ $2,500)',
        ans: 'Box 12, code TA',
      },
      {
        descEn: 'qualified overtime (only the extra 0.5× half, not full 1.5×)',
        descBn: 'Qualified overtime (পুরো ১.৫× নয়, শুধু বাড়তি ০.৫× অংশ)',
        ans: 'Box 12, code TT',
      },
      {
        descEn: 'cash tips reported by the employee to the employer',
        descBn: 'নিয়োগকর্তার কাছে কর্মচারীর রিপোর্ট করা নগদ টিপস (Cash tips)',
        ans: 'Box 12, code TP',
      },
      {
        descEn: "a tipped employee's occupation code",
        descBn: 'টিপস পাওয়া কর্মচারীর পেশার কোড (Occupation code)',
        ans: 'Box 14b',
      },
    ]);
    return buildQuestion(
      uid,
      'Payroll',
      'New on 2026 W-2 (OBBBA)',
      `Under the One Big Beautiful Bill Act updates for the 2026 Form W-2, where do you report ${item.descEn}?`,
      `One Big Beautiful Bill Act অনুযায়ী ২০২৬ Form W-2-তে ${item.descBn} কোথায় রিপোর্ট করতে হয়?`,
      [
        { textEn: item.ans, textBn: item.ans, isCorrect: true },
        { textEn: item.ans === 'Box 12, code TT' ? 'Box 12, code TA' : 'Box 12, code TT', textBn: item.ans === 'Box 12, code TT' ? 'Box 12, code TA' : 'Box 12, code TT', isCorrect: false },
        { textEn: item.ans === 'Box 12, code TP' ? 'Box 14b' : 'Box 12, code TP', textBn: item.ans === 'Box 12, code TP' ? 'Box 14b' : 'Box 12, code TP', isCorrect: false },
        { textEn: 'Form 940 Line 1', textBn: 'Form 940 Line 1', isCorrect: false },
      ],
      `Answer: ${item.ans}. 2026 W-2 additions: Box 12 code TT = qualified overtime (0.5× extra half only), Box 12 code TP = cash tips reported to employer, Box 14b = tipped employee's occupation code, Box 12 code TA = employer Trump account contributions (up to $2,500).`,
      `উত্তর: ${item.ans}। ২০২৬ W-2 নতুন কোড: TT (০.৫× ওভারটাইম), TP (নগদ টিপস), Box 14b (টিপস পেশার কোড), TA (Trump account, সর্বোচ্চ $2,500)।`,
      'Also update payroll software with the 2026 Form W-4 and new IRS Pub. 15-T withholding tables.',
      'পেরোল সফটওয়্যারে ২০২৬ Form W-4 ও নতুন Pub. 15-T টেবিল অবশ্যই আপডেট রাখুন।'
    );
  },

  // P11: Upcoming 2027 Deadlines & Form Purposes (W-3 to SSA, Feb 1 2027, 4-year records)
  (uid) => {
    const qType = pick(['feb1', 'w3', 'records'] as const);
    if (qType === 'w3') {
      return buildQuestion(
        uid,
        'Payroll',
        'Forms & Agencies · W-3 / 941 / 940',
        `Which form summarizes all employee Form W-2s, and which agency receives W-2s and the Form W-3 summary?`,
        `সবগুলো Form W-2-এর সারসংক্ষেপ কোন ফর্মে থাকে এবং W-2 ও W-3 কোন সংস্থায় জমা দেওয়া হয়?`,
        [
          { textEn: 'Form W-3, sent annually to the SSA (due Feb 1, 2027)', textBn: 'Form W-3, যা প্রতি বছর SSA-তে পাঠানো হয় (১ ফেব্রুয়ারি ২০২৭)', isCorrect: true },
          { textEn: 'Form 940, sent quarterly to the IRS', textBn: 'Form 940, যা প্রতি কোয়ার্টারে IRS-এ পাঠানো হয়', isCorrect: false },
          { textEn: 'Form 941, sent annually to the Department of Labor', textBn: 'Form 941, যা বছরে একবার Department of Labor-এ পাঠানো হয়', isCorrect: false },
          { textEn: 'Form I-9, sent annually to the SSA', textBn: 'Form I-9, যা প্রতি বছর SSA-তে পাঠানো হয়', isCorrect: false },
        ],
        `Answer: Form W-3 summarizes all W-2s and is sent annually to the Social Security Administration (SSA) along with W-2s by Feb 1, 2027.`,
        `উত্তর: Form W-3 হলো সব W-2-এর সামারি, যা W-2-সহ SSA-তে পাঠানো হয় (১ ফেব্রুয়ারি ২০২৭-এর মধ্যে)।`,
        'Three agencies: IRS (941/940/taxes), SSA (W-2/W-3), Department of Labor (minimum wage & overtime).',
        '৩ সংস্থা মনে রাখুন: IRS (৯৪১/৯৪০/ট্যাক্স), SSA (W-2/W-3), Department of Labor (মজুরি ও ওভারটাইম)।'
      );
    }
    if (qType === 'feb1') {
      return buildQuestion(
        uid,
        'Payroll',
        '2026 Payroll Deadlines',
        `For Tax Year 2026 payroll, which filings are ALL due on February 1, 2027 (since Jan 31, 2027 falls on Sunday)?`,
        `Tax Year 2026 পেরোলের ক্ষেত্রে নিচের কোন ফর্মগুলোর সবই February 1, 2027 তারিখের মধ্যে জমা দিতে হয়?`,
        [
          { textEn: 'Q4 2026 Form 941, Form 940 (FUTA), W-2s to employees, W-2s + W-3 to SSA, and 1099-NECs', textBn: 'Q4 2026 Form 941, Form 940 (FUTA), কর্মীদের W-2, SSA-তে W-2+W-3 এবং 1099-NEC', isCorrect: true },
          { textEn: 'Only December monthly EFTPS taxes (which are due Jan 15, 2027)', textBn: 'শুধু ডিসেম্বরের মাসিক EFTPS ট্যাক্স (যা Jan 15, 2027-এ দিতে হয়)', isCorrect: false },
          { textEn: 'Only Form I-9 and W-4 copies sent to the IRS', textBn: 'শুধু Form I-9 ও W-4 IRS-এ পাঠানো', isCorrect: false },
          { textEn: 'Form 940 only (Form 941 Q4 is due April 30, 2027)', textBn: 'শুধু Form 940 (Form 941 Q4 দিতে হয় April 30, 2027)', isCorrect: false },
        ],
        `Answer: On Feb 1, 2027, Q4 2026 Form 941, Form 940 (2026 FUTA), W-2s to employees, W-2s + W-3 to SSA, and 1099-NECs are all due. (December monthly EFTPS deposit is due Jan 15, 2027.)`,
        `উত্তর: ১ ফেব্রুয়ারি ২০২৭-এ Q4 Form 941, Form 940, W-2, W-3 এবং 1099-NEC সব জমা দেওয়ার শেষ দিন। (ডিসেম্বরের মাসিক ট্যাক্স ১৫ জানুয়ারি ২০২৭)।`,
        'Mark Jan 15 (Dec monthly deposit) and Feb 1, 2027 (Q4 941, 940, W-2/W-3, 1099-NEC) on your calendar.',
        'ক্যালেন্ডারে ১৫ জানুয়ারি ও ১ ফেব্রুয়ারি ২০২৭ ডেডলাইন দাগিয়ে রাখুন।'
      );
    }
    return buildQuestion(
      uid,
      'Payroll',
      'Payroll Record Retention',
      `How long does the IRS require employers to keep payroll records?`,
      `IRS-এর নিয়ম অনুযায়ী নিয়োগকর্তাকে পেরোল রেকর্ড কমপক্ষে কত বছর সংরক্ষণ করতে হয়?`,
      [
        { textEn: 'At least 4 years', textBn: 'কমপক্ষে ৪ বছর', isCorrect: true },
        { textEn: 'Only 1 year after filing Form W-3', textBn: 'Form W-3 জমা দেওয়ার পর মাত্র ১ বছর', isCorrect: false },
        { textEn: '90 days after the payday', textBn: 'বেতনের ৯০ দিন পর্যন্ত', isCorrect: false },
        { textEn: 'Only until the quarterly Form 941 is accepted', textBn: 'কোয়ার্টারলি Form 941 গ্রহণ হওয়া পর্যন্ত', isCorrect: false },
      ],
      `Answer: Keep payroll records for at least 4 years, as required by the IRS.`,
      `উত্তর: IRS নিয়ম অনুযায়ী কমপক্ষে ৪ বছর পেরোল রেকর্ড রাখতে হয়।`,
      'Archive payroll registers, W-4s, I-9s, Form 941/940, and EFTPS receipts for at least 4 years.',
      'পে-রেজিস্টার, W-4, 941/940 ও EFTPS রসিদ ৪+ বছর নিরাপদে রাখুন।'
    );
  },

  // P12: Payroll Acronyms & Full Forms (FUTA, SUTA, FICA, FIT, EFTPS, YTD, OBBBA)
  (uid) => {
    const item = pick([
      {
        abbr: 'FUTA',
        full: 'Federal Unemployment Tax Act (Federal unemployment tax)',
        meaningBn: 'শুধুমাত্র নিয়োগকর্তা দেন (প্রথম $7,000-এ ০.৬% = সর্বোচ্চ $42, বার্ষিক Form 940)',
        wrong1: 'Federal Union Tax Assessment',
        wrong2: 'Final Unified Tax Account',
        wrong3: 'Federal Underpayment Trust Act',
      },
      {
        abbr: 'SUTA',
        full: 'State Unemployment Tax Act (State unemployment tax)',
        meaningBn: 'প্রতিটি স্টেটেই আছে (যেমন Texas-এ সীমা $9,000), সাধারণত শুধু নিয়োগকর্তা দেন',
        wrong1: 'Standard Unified Tax Allowance',
        wrong2: 'Social Universal Transfer Act',
        wrong3: 'State Utility & Tariff Assessment',
      },
      {
        abbr: 'FICA',
        full: 'Federal Insurance Contributions Act (Social Security 6.2% + Medicare 1.45%)',
        meaningBn: 'কর্মচারী ও নিয়োগকর্তা উভয়েই সমান হারে (৬.২% SS + ১.৪৫% Medicare) দেন',
        wrong1: 'Federal Income Calculation Agency',
        wrong2: 'Financial Individual Credit Act',
        wrong3: 'Federal Internal Compliance Audit',
      },
      {
        abbr: 'FIT',
        full: 'Federal Income Tax withholding',
        meaningBn: 'কর্মচারীর Form W-4 ও IRS Pub. 15-T টেবিল অনুযায়ী বেতন থেকে কেটে রাখা ফেডারেল ইনকাম ট্যাক্স',
        wrong1: 'Final Interest Transfer',
        wrong2: 'Foreign Individual Tariff',
        wrong3: 'Fixed Insurance Tax',
      },
      {
        abbr: 'EFTPS',
        full: 'Electronic Federal Tax Payment System',
        meaningBn: 'IRS-এর অনলাইন সিস্টেম যার মাধ্যমে পেরোল ট্যাক্স (Monthly/Semiweekly/Next-day) জমা দিতে হয়',
        wrong1: 'Employer Federal Tax Preparation Software',
        wrong2: 'Estimated Filing & Tax Penalty Service',
        wrong3: 'Electronic Form Transfer Payroll Standard',
      },
      {
        abbr: 'YTD',
        full: 'Year to Date',
        meaningBn: '১ জানুয়ারি থেকে বর্তমান তারিখ পর্যন্ত মোট জমানো বেতন বা ট্যাক্স (SS $184,500 ও FUTA $7,000 সীমা দেখতে লাগে)',
        wrong1: 'Yearly Tax Deduction',
        wrong2: 'Yield To Distribution',
        wrong3: 'Year-End Trust Deposit',
      },
      {
        abbr: 'OBBBA',
        full: 'One Big Beautiful Bill Act',
        meaningBn: 'যার অধীনে ২০২৬ Form W-2-তে Box 12 কোড TT (০.৫× OT), TP (টিপস), TA (Trump Acct) ও Box 14b এসেছে',
        wrong1: 'Official Business Benefit & Bonus Act',
        wrong2: 'Optional Basic Benefit Balance Adjustment',
        wrong3: 'Omnibus Banking & Business Audit',
      },
    ]);
    return buildQuestion(
      uid,
      'Payroll',
      `Full Form · ${item.abbr}`,
      `In Payroll & Payroll Tax (Tax Year 2026), what is the full form of "${item.abbr}"?`,
      `Payroll & Payroll Tax অনুযায়ী "${item.abbr}"-এর পূর্ণরূপ (Full form) কী?`,
      [
        { textEn: item.full, textBn: `${item.full} — ${item.meaningBn}`, isCorrect: true },
        { textEn: item.wrong1, textBn: item.wrong1, isCorrect: false },
        { textEn: item.wrong2, textBn: item.wrong2, isCorrect: false },
        { textEn: item.wrong3, textBn: item.wrong3, isCorrect: false },
      ],
      `Answer: ${item.abbr} = ${item.full}. (${item.meaningBn})`,
      `উত্তর: ${item.abbr}-এর পূর্ণরূপ হলো ${item.full}। ${item.meaningBn}`,
      'Always keep FUTA (federal $7k) vs SUTA (state, TX $9k) vs FICA (SS + Medicare) vs FIT clearly separated.',
      'FUTA (ফেডারেল $7k), SUTA (স্টেট), FICA (SS+Medicare) এবং FIT-এর পার্থক্য ও পূর্ণরূপ মনে রাখুন।'
    );
  },
];

const MULTI_SELECT_GENERATORS: { session: 'Session 05' | 'Session 04' | 'Schedule 1' | 'Payroll'; gen: GeneratorFn }[] = [
  // M1 (Session 05): Which lines flow into Form 1040 Line 9 Total Income?
  {
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 1z (Total of lines 1a through 1h)', textBn: 'Line 1z (1a থেকে 1h-এর যোগফল)' },
        { textEn: 'Line 2b (Taxable interest)', textBn: 'Line 2b (করযোগ্য সুদ)' },
        { textEn: 'Line 3b (Ordinary dividends)', textBn: 'Line 3b (Ordinary dividends)' },
        { textEn: 'Line 4b (Taxable IRA distributions)', textBn: 'Line 4b (করযোগ্য IRA অংশ)' },
        { textEn: 'Line 5b (Taxable pensions and annuities)', textBn: 'Line 5b (করযোগ্য পেনশন/401k)' },
        { textEn: 'Line 6b (Taxable Social Security benefits)', textBn: 'Line 6b (করযোগ্য সোশ্যাল সিকিউরিটি)' },
        { textEn: 'Line 7a (Capital gain or loss)', textBn: 'Line 7a (ক্যাপিটাল গেইন বা লস)' },
        { textEn: 'Line 8 (Additional income from Schedule 1, line 10)', textBn: 'Line 8 (Schedule 1, line 10 থেকে আসা আয়)' },
      ];
      const distractorPool = [
        { textEn: 'Line 1i (Nontaxable combat pay election)', textBn: 'Line 1i (Nontaxable combat pay election)' },
        { textEn: 'Line 2a (Tax-exempt interest)', textBn: 'Line 2a (করমুক্ত সুদ)' },
        { textEn: 'Line 3a (Qualified dividends — already inside 3b)', textBn: 'Line 3a (Qualified dividends — যা 3b-তেই আছে)' },
        { textEn: 'Line 4a (Gross IRA distribution before taxable amount)', textBn: 'Line 4a (মোট IRA অঙ্ক)' },
        { textEn: 'Line 6a (Gross Social Security benefits)', textBn: 'Line 6a (মোট SSA-1099 অঙ্ক)' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Line 9 Total Income',
        `Reviewing client ${name}'s Form 1040, which of the following lines ARE added directly into Form 1040 Line 9 (Total Income)? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর Form 1040 রিভিউ করার সময় নিচের কোন লাইনগুলো সরাসরি Line 9 (Total Income)-এ যোগ হয়? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8. Never add 1i, 2a, 3a (already in 3b), 4a, 5a, or 6a.',
        'উত্তর: Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8। কখনোই 1i, 2a, 3a, 4a, 5a বা 6a আলাদা যোগ করবেন না।',
        'Check only the taxable column lines when auditing Line 9 in ProSeries.',
        'ProSeries-এ Line 9 মেলানোর সময় কেবল করযোগ্য (Taxable) কলামের লাইনগুলোই যোগ করবেন।'
      );
    },
  },

  // M2 (Session 05): Which conditions require attaching Schedule B?
  {
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Taxable interest exceeds $1,500', textBn: 'করযোগ্য সুদ $1,500-এর বেশি হলে' },
        { textEn: 'Ordinary dividends exceed $1,500', textBn: 'Ordinary dividends $1,500-এর বেশি হলে' },
        { textEn: 'Foreign financial accounts valued over $10,000 at any point', textBn: 'বিদেশি আর্থিক অ্যাকাউন্ট বছরের যেকোনো সময় $10,000-এর বেশি হলে' },
        { textEn: 'Taxpayer received tax-exempt interest or Series EE/I bond exclusion (Other Conditions)', textBn: 'Tax-exempt সুদ বা Series EE/I বন্ড ছাড় থাকলে (Other Conditions)' },
      ];
      const distractorPool = [
        { textEn: 'Form W-2 Box 1 wages exceed $50,000', textBn: 'Form W-2 Box 1 বেতন $50,000-এর বেশি হলে' },
        { textEn: 'Client has a foreign bank account worth $6,000 and $300 interest', textBn: 'বিদেশি অ্যাকাউন্ট $6,000 এবং সুদ $300 হলে' },
        { textEn: 'Client received SSA-1099 Social Security benefits only', textBn: 'শুধু SSA-1099 সোশ্যাল সিকিউরিটি পেলে' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Schedule B Triggers',
        `For client ${name}'s Tax Year 2026 Form 1040, which of the following conditions trigger attaching Schedule B? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর ২০২৬ Form 1040-এর সাথে নিচের কোন শর্তগুলোর কারণে Schedule B সংযুক্ত করতে হয়? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Attach Schedule B if taxable interest > $1,500, ordinary dividends > $1,500, foreign financial accounts > $10,000 at any point, or Other Conditions (tax-exempt interest, Series EE/I bond exclusion, nominee interest).',
        'উত্তর: সুদ $1,500-এর বেশি, Ordinary dividends $1,500-এর বেশি, বিদেশি অ্যাকাউন্ট $10,000-এর বেশি অথবা Other Conditions পূরণ হলে Schedule B লাগে।',
        'In ProSeries, always check foreign account answers on Schedule B Part III.',
        'ProSeries-এ বিদেশি অ্যাকাউন্ট ও সুদ-ডিভিডেন্ড সীমা মিলিয়ে Schedule B চেক করবেন।'
      );
    },
  },

  // M3 (Schedule 1): Which Schedule 1 Part I items are NEGATIVE (-) adjustments?
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.4 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 8a — Allowable Net Operating Loss (NOL) deduction', textBn: 'Line 8a — অনুমোদিত Net Operating Loss (NOL)' },
        { textEn: 'Line 8d — Foreign Earned Income Exclusion from Form 2555', textBn: 'Line 8d — Form 2555 থেকে Foreign Earned Income Exclusion' },
        { textEn: 'Line 8s — Nontaxable Medicaid waiver payments included on 1040 Line 1a or 1d', textBn: 'Line 8s — 1040 Line 1a বা 1d-তে থাকা করমুক্ত Medicaid waiver বাদ দেওয়া' },
      ];
      const distractorPool = [
        { textEn: 'Line 8p — Section 461(l) Excess Business Loss add-back (Form 461)', textBn: 'Line 8p — Section 461(l) অতিরিক্ত ব্যবসায়িক ক্ষতি Add-back' },
        { textEn: 'Line 8b — Casual gambling winnings', textBn: 'Line 8b — জুয়া জয়ের আয়' },
        { textEn: 'Line 8c — Taxable cancellation of personal debt (Form 1099-C)', textBn: 'Line 8c — ব্যক্তিগত ঋণ মওকুফ (1099-C)' },
        { textEn: 'Line 2b — Original divorce agreement date', textBn: 'Line 2b — মূল ডিভোর্স চুক্তির তারিখ' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Negative Schedule 1 Lines',
        `When auditing client ${name}'s Schedule 1 Part I, which of the following entries reduce Line 9 Total Other Income as NEGATIVE (-) amounts? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর Schedule 1 Part I পরীক্ষা করার সময় নিচের কোন লাইনগুলো ঋণাত্মক (-) অঙ্ক হিসেবে Line 9-এর যোগফল কমায়? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Lines 8a (NOL deduction), 8d (Form 2555 Foreign Earned Income Exclusion), and 8s (Qualifying nontaxable Medicaid waiver back-out) are entered as NEGATIVE amounts. Line 8p (Sec 461(l) EBL) is added back positively.',
        'উত্তর: Line 8a (NOL), Line 8d (FEIE) এবং Line 8s (Medicaid waiver) ঋণাত্মক (-) হিসেবে বসে; আর Line 8p (Form 461) পজিটিভ (+) হয়ে যোগ হয়।',
        'Always double-check negative signs on 8a, 8d, and 8s in ProSeries.',
        'ProSeries-এ 8a, 8d এবং 8s-এর মাইনাস (-) চিহ্ন ঠিক আছে কি না যাচাই করুন।'
      );
    },
  },

  // M4 (Schedule 1): Digital Assets — Which belong on Schedule 1 Line 8v?
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Nonbusiness crypto staking rewards received during 2026', textBn: '২০২৬-এ পাওয়া অ-ব্যবসায়িক ক্রিপ্টো Staking রিওয়ার্ড' },
        { textEn: 'Nonbusiness crypto mining income', textBn: 'অ-ব্যবসায়িক ক্রিপ্টো Mining আয়' },
        { textEn: 'Taxable crypto airdrop or similar reward not reportable elsewhere', textBn: 'অন্য কোথাও রিপোর্ট না হওয়া করযোগ্য Airdrop রিওয়ার্ড' },
      ];
      const distractorPool = [
        { textEn: 'Crypto sold or exchanged on an exchange (Form 1099-DA)', textBn: 'এক্সচেঞ্জে ক্রিপ্টো বিক্রি বা ট্রেড (Form 1099-DA)' },
        { textEn: 'Crypto mining conducted as a full trade or business', textBn: 'নিয়মিত ব্যবসা হিসেবে ক্রিপ্টো Mining' },
        { textEn: 'Digital assets received for employee services (W-2)', textBn: 'চাকরির বেতন হিসেবে পাওয়া ডিজিটাল অ্যাসেট' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Line 8v Digital Assets',
        `Client ${name} holds cryptocurrency. According to the 2026 Schedule 1 Part I sheet, which of the following belong on Schedule 1 Line 8v? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর ক্রিপ্টো লেনদেন রয়েছে। ২০২৬ Schedule 1 Part I শিট অনুযায়ী নিচের কোনগুলো Schedule 1 Line 8v-এ বসবে? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Nonbusiness staking rewards, nonbusiness mining income, and taxable airdrops go on Line 8v at FMV. Crypto sales/trades belong on Form 8949 / Schedule D (Mistake #6); business mining/contractor pay goes on Schedule C; employee pay goes to Wages.',
        'উত্তর: অ-ব্যবসায়িক Staking, অ-ব্যবসায়িক Mining এবং করযোগ্য Airdrop Line 8v-এ যায়। ক্রিপ্টো বিক্রি Form 8949 / Schedule D-তে এবং ব্যবসার Mining Schedule C-তে যায়।',
        'Include Form 1099-DA in the 2026 document checklist and never put crypto sales on Line 8v.',
        '২০২৬-এ Form 1099-DA চেক করুন এবং ক্রিপ্টো বিক্রি কখনো Line 8v-এ দেবেন না।'
      );
    },
  },

  // M5 (Schedule 1): 2026 Schedule 1 Law Updates & Chef's Mistake Avoidance
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 casual gambling-loss deduction on Schedule A is capped at lesser of 90% of losses or winnings', textBn: '২০২৬-এ Schedule A-তে জুয়ার লস সর্বোচ্চ ৯০% (বা জেতা অঙ্ক) পর্যন্ত বাদ যায়' },
        { textEn: '2026 Form 1099-NEC threshold increased to $2,000 (taxpayer must still report income without a 1099)', textBn: '২০২৬-এ 1099-NEC সীমা $2,000 হলেও 1099 ছাড়া ব্যবসায়িক আয় রিপোর্ট করতে হয়' },
        { textEn: 'Starting in 2026, ABLE account eligibility expands to disability onset before age 46', textBn: '২০২৬ থেকে ABLE অ্যাকাউন্টে অক্ষমতা শুরুর বয়সসীমা ৪৬-এর আগে করা হয়েছে' },
        { textEn: '1099-K mixed with personal loan repayments should NOT be dumped entirely on Schedule C', textBn: 'ব্যক্তিগত লোন ফেরত মিশ্রিত 1099-K-র পুরোটা সরাসরি Schedule C-তে দেওয়া যাবে না' },
      ];
      const distractorPool = [
        { textEn: 'Net gambling winnings minus losses directly on Schedule 1 Line 8b', textBn: 'Line 8b-তে সরাসরি জেতা থেকে হারা বিয়োগ করে বসানো যায়' },
        { textEn: 'All IDR student loan forgiveness in 2026 remains automatically tax-free under the temporary exclusion', textBn: '২০২৬-এ সব IDR স্টুডেন্ট লোন মাফ অটোমেটিক করমুক্ত' },
        { textEn: '1099-NEC graphic design income goes on Schedule 1 Line 8z', textBn: 'গ্রাফিক ডিজাইনের 1099-NEC আয় Line 8z-এ যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · 2026 Schedule 1 Rules',
        'Which of the following statements are TRUE under the Tax Year 2026 Schedule 1 Part I guidelines? Select all that apply.',
        'Tax Year 2026 Schedule 1 Part I-এর নিয়ম অনুযায়ী নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: In 2026, gambling losses on Schedule A are capped at 90% (lesser of 90% of losses or winnings), 1099-NEC reporting threshold rises to $2,000 (income still taxable), ABLE disability onset expands to age < 46, and 1099-K must be reconciled rather than dumped wholly onto Schedule C.',
        'উত্তর: ২০২৬-এ গ্যাম্বলিং লস ৯০% সীমা, 1099-NEC $2,000 সীমা, ABLE বয়সসীমা <৪৬ এবং 1099-K পুরোটা Schedule C-তে না দেওয়ার নিয়মগুলো সঠিক।',
        'Review Chef’s Recipes 6 Common Mistakes before finalizing any Schedule 1 return.',
        'রিটার্ন ফাইনাল করার আগে Chef’s Recipes-এর ৬টি ভুল মিলিয়ে নেবেন।'
      );
    },
  },

  // M6 (Session 04): Forms, Deadlines, 2026 Standard Deduction & Dependents
  {
    session: 'Session 04',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Form 4868 extends filing deadline to October 15, 2027, NOT time to pay tax due', textBn: 'Form 4868 ফাইলিংয়ের সময় October 15, 2027 পর্যন্ত বাড়ায়, কিন্তু টাকা দেওয়ার সময় বাড়ায় না' },
        { textEn: 'Qualifying Child has NO gross income limit (unlike Qualifying Relative $5,300 limit for 2026)', textBn: 'Qualifying Child-এর আয়ের কোনো সীমা নেই (কিন্তু Qualifying Relative-এর সীমা $5,300)' },
        { textEn: '2026 Standard Deduction is $16,100 (Single/MFS), $24,150 (HOH), and $32,200 (MFJ/QSS)', textBn: '২০২৬ Standard Deduction হলো $16,100 (Single/MFS), $24,150 (HOH), $32,200 (MFJ/QSS)' },
        { textEn: 'State tax returns (like California or New York) are NOT filed with the IRS on Form 1040', textBn: 'ক্যালিফোর্নিয়া বা নিউ ইয়র্কের স্টেট রিটার্ন IRS-এ Form 1040-এর সাথে জমা হয় না' },
      ];
      const distractorPool = [
        { textEn: 'Post-death estate income is always reported on Form 1040-X', textBn: 'মৃত্যুর পরের Estate আয় Form 1040-X-এ বসে' },
        { textEn: 'ITINs are issued by the SSA and provide U.S. work authorization', textBn: 'ITIN দেয় SSA এবং এটি কাজের অনুমতি দেয়' },
        { textEn: 'Deceased taxpayer’s final return gets a reduced standard deduction', textBn: 'মৃত ব্যক্তির শেষ রিটার্নে স্ট্যান্ডার্ড ডিডাকশন কমে যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · Session 04 Foundations',
        'Which of the following statements are TRUE under the Session 04 Tax Year 2026 guide? Select all that apply.',
        'Session 04 Tax Year 2026 শিট অনুযায়ী নিচের কোন তথ্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Form 4868 extends filing (to Oct 15, 2027) not payment; Qualifying Child has no gross income cap (Relatives < $5,300 in 2026); 2026 Standard Deductions are $16,100 / $24,150 / $32,200; and state returns are separate from IRS Form 1040.',
        'উত্তর: Form 4868 শুধু ফাইলিং বাড়ায় (পেমেন্ট নয়), Qualifying Child-এর আয়ের সীমা নেই, ২০২৬ স্ট্যান্ডার্ড ডিডাকশন $16,100/$24,150/$32,200 এবং স্টেট রিটার্ন IRS-এ যায় না।',
        'Always confirm residency, SSN/ITIN/ATIN, and 2026 filing status before entering income in ProSeries.',
        'ProSeries-এ আয় তোলার আগে Residency, TIN ও ২০২৬ Filing status নিশ্চিত করবেন।'
      );
    },
  },
  // M7 (Session 05): Form 1040 Line 1a–1z & Attached Form Mapping
  {
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 1b: Household employee wages not reported on Form(s) W-2', textBn: 'Line 1b: Form W-2-তে না থাকা গৃহকর্মীর বেতন' },
        { textEn: 'Line 1c: Tip income not reported on line 1a (unreported cash tips)', textBn: 'Line 1c: Line 1a-তে না আসা নগদ টিপস আয়' },
        { textEn: 'Line 1e: Taxable dependent care benefits from Form 2441, line 26', textBn: 'Line 1e: Form 2441, line 26 থেকে করযোগ্য Dependent care সুবিধা' },
        { textEn: 'Line 1f: Employer-provided adoption benefits from Form 8839, line 31', textBn: 'Line 1f: Form 8839, line 31 থেকে নিয়োগকর্তার Adoption সুবিধা' },
        { textEn: 'Line 1g: Wages from Form 8919, line 6 (misclassified worker)', textBn: 'Line 1g: Form 8919, line 6 থেকে মিসক্লাসিফায়েড কর্মীর বেতন' },
      ];
      const distractorPool = [
        { textEn: 'Line 1i: Nontaxable combat pay election is added into Line 1z', textBn: 'Line 1i: করমুক্ত Combat pay সরাসরি Line 1z-এ যোগ হয়' },
        { textEn: 'Form W-2 Box 1 wages go on Line 1b instead of Line 1a', textBn: 'Form W-2 Box 1 বেতন Line 1a-এর বদলে Line 1b-তে বসে' },
        { textEn: 'Line 1h holds interest and dividends from Schedule B', textBn: 'Line 1h-তে Schedule B-এর সুদ ও ডিভিডেন্ড বসে' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Line 1a–1z Mapping',
        `Reviewing client ${name}'s wage and compensation items, which of the following statements about Form 1040 Lines 1b–1g are TRUE? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর বেতন ও সুবিধার তথ্য রিভিউ করার সময় Form 1040-এর Line 1b–1g সম্পর্কে নিচের কোন তথ্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 1b = household wages not on W-2; 1c = unreported cash tips; 1e = Form 2441 taxable dependent care; 1f = Form 8839 employer adoption benefits; 1g = Form 8919 misclassified worker wages. Line 1i (combat pay) is NOT included in Line 1z.',
        'উত্তর: 1b = W-2 ছাড়া গৃহকর্মীর বেতন, 1c = অ-রিপোর্টকৃত টিপস, 1e = Form 2441, 1f = Form 8839, 1g = Form 8919। Line 1i (combat pay) Line 1z-এ যোগ হয় না।',
        'Use the exact Line 1 sub-letter in ProSeries instead of lumping non-W-2 wages into Line 1a.',
        'ProSeries-এ W-2 ছাড়া বেতন বা সুবিধা সরাসরি Line 1a-তে না দিয়ে সঠিক sub-line (1b–1g) ব্যবহার করুন।'
      );
    },
  },

  // M8 (Session 05): Retirement Lines 4/5 & Social Security Line 6 Rules & Checkboxes
  {
    session: 'Session 05',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 4c: Check Rollover or QCD (Qualified Charitable Distribution up to $111,000 in 2026 for age 70½+)', textBn: 'Line 4c: Rollover বা QCD চেকবক্স (২০২৬-এ ৭০.৫+ বয়সে সর্বোচ্চ $111,000)' },
        { textEn: 'Line 5c Box 1: Rollover · Box 2: PSO (Public Safety Officer health/LTC exclusion)', textBn: 'Line 5c Box 1: Rollover · Box 2: PSO (Public Safety Officer ছাড়)' },
        { textEn: 'Line 6c: Lump-sum election · Line 6d: MFS taxpayer who lived apart from spouse all year', textBn: 'Line 6c: Lump-sum election · Line 6d: MFS অবস্থায় সারা বছর আলাদা থাকা' },
        { textEn: 'MFS who lived WITH spouse at any time during the year loses base exemption (up to 85% of SS 6a taxable)', textBn: 'MFS অবস্থায় বছরের যেকোনো সময় একসাথে থাকলে ৮৫% পর্যন্ত Social Security করযোগ্য হয়' },
      ];
      const distractorPool = [
        { textEn: 'IRA Rollover goes on Line 4b as fully taxable income', textBn: 'IRA Rollover পুরোটা করযোগ্য হিসেবে Line 4b-তে বসে' },
        { textEn: '100% of Form SSA-1099 Box 5 benefits can become taxable on Line 6b', textBn: 'Form SSA-1099 Box 5-এর পুরো ১০০% Line 6b-তে করযোগ্য হতে পারে' },
        { textEn: 'Line 6d is checked whenever a taxpayer elects a 60-day IRA rollover', textBn: '৬০-দিনের IRA Rollover করলে Line 6d টিক দিতে হয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 05',
        'Multi-Select · Retirement & SS Checkboxes',
        `When preparing client ${name}'s retirement and Social Security section (Lines 4–6), which statements are TRUE? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর রিটায়ারমেন্ট ও সোশ্যাল সিকিউরিটি (Lines 4–6) করার সময় নিচের কোন নিয়মগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 4c covers IRA Rollover/QCD ($111,000 limit in 2026 at age 70½+); 5c Box 1 = Rollover and Box 2 = PSO; 6c = Lump-Sum election; 6d = MFS lived apart all year (whereas MFS living together can make up to 85% of 6a taxable — never 100%).',
        'উত্তর: 4c-তে Rollover/QCD ($111,000 সীমা, বয়স ৭০.৫+), 5c Box 1 = Rollover ও Box 2 = PSO, 6c = Lump-Sum এবং 6d = MFS সারা বছর আলাদা থাকা। একসাথে থাকা MFS হলে সর্বোচ্চ ৮৫% করযোগ্য হয় (কখনো ১০০% নয়)।',
        'Verify 1099-R Box 7 distribution codes (like G for rollover) and SSA-1099 checkboxes 4c/5c/6c/6d before finalizing.',
        'ফাইনাল করার আগে 1099-R Box 7 কোড (যেমন Rollover-এর জন্য G) এবং 4c/5c/6c/6d চেকবক্স মিলিয়ে নেবেন।'
      );
    },
  },

  // M9 (Schedule 1): Schedule 1 Routing, Loss Ordering & Form 4797 / Sch E / Hobby Rules
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '1099-K personal item sold at a loss uses the Top Adjustment line ("Form 1099-K Personal Item Sold at a Loss") so gross proceeds are zeroed out', textBn: 'ক্ষতিতে ব্যক্তিগত জিনিস বিক্রির 1099-K উপরের Adjustment লাইনে দিয়ে শূন্য করতে হয় (ক্ষতি ডিডাক্ট হয় না)' },
        { textEn: 'Partnership/S-Corp K-1 loss limitation sequence: 1) Basis -> 2) At-Risk (Form 6198) -> 3) Passive (Form 8582) -> 4) Excess Business Loss (Form 461)', textBn: 'K-1 লস লিমিটেশনের ক্রম: ১) Basis -> ২) At-Risk (Form 6198) -> ৩) Passive (Form 8582) -> ৪) EBL (Form 461)' },
        { textEn: 'Sale of breeding/dairy cattle or farm equipment goes to Form 4797 (Line 4), NOT Schedule F', textBn: 'প্রজনন/দুগ্ধবতী গরু বা ফার্মের যন্ত্রপাতি বিক্রি Schedule F-এ নয়, Form 4797 (Line 4)-এ যায়' },
        { textEn: 'Hobby income goes on Line 8j, and miscellaneous hobby expenses are NOT deductible (only COGS reduces gross receipts)', textBn: 'শখের আয় Line 8j-তে যায় এবং শখের সাধারণ খরচ বাদ দেওয়া যায় না (শুধু COGS বাদ যায়)' },
      ];
      const distractorPool = [
        { textEn: 'Short-term vacation rental (Airbnb) with no substantial services goes to Schedule C instead of Schedule E', textBn: 'কোনো বাড়তি সেবা না থাকা স্বল্পমেয়াদি Airbnb আয় Schedule E-এর বদলে Schedule C-তে যায়' },
        { textEn: 'Personal couch sold at a loss on Venmo/1099-K produces a deductible Schedule D capital loss', textBn: 'Venmo/1099-K-তে ক্ষতিতে বিক্রি হওয়া ব্যক্তিগত সোফা Schedule D ক্যাপিটাল লস হিসেবে বাদ যায়' },
        { textEn: 'Form 461 Excess Business Loss limit is applied BEFORE Basis and At-Risk limits', textBn: 'Basis এবং At-Risk লিমিটের আগেই Form 461 EBL লিমিট প্রয়োগ হয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Schedule 1 Routing & Loss Rules',
        `When routing client ${name}'s additional income and loss items for Tax Year 2026 Schedule 1, which rules apply? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর ২০২৬ Schedule 1-এর অন্যান্য আয় ও লস রুট করার সময় নিচের কোন নিয়মগুলো প্রযোজ্য? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 1099-K personal-loss items use the Top Adjustment line (no loss deduction); K-1 losses follow Basis -> At-Risk -> Passive -> 461(l); breeding/dairy livestock & equipment sales go to Form 4797; and hobby income (Line 8j) cannot deduct miscellaneous expenses (COGS only). Rental without substantial services stays on Schedule E.',
        'উত্তর: ক্ষতিতে ব্যক্তিগত 1099-K উপরের Adjustment লাইনে শূন্য হয়; K-1 লস Basis -> At-Risk -> Passive -> 461(l) ক্রম মানে; প্রজনন/দুগ্ধবতী পশু ও যন্ত্রপাতি বিক্রি Form 4797-এ যায়; শখের আয়ে (8j) শুধু COGS বাদ যায়। বাড়তি সেবা ছাড়া ভাড়া Schedule E-তে থাকে।',
        'Check Mistake #1 (1099-K), Mistake #2 (Hobby vs Business), and Mistake #5 (Airbnb) on every return.',
        'প্রতিটি রিটার্নে Mistake #1 (1099-K), #2 (Hobby) ও #5 (Airbnb) মিলিয়ে নেবেন।'
      );
    },
  },

  // M10 (Schedule 1): Specific Schedule 1 Lines (2a–2b, 8h, 8l, 8r, 8t)
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Line 2a: Pre-2019 divorce alimony received (and Line 2b records agreement date, which is NOT summed into Line 10)', textBn: 'Line 2a: ২০১৯-এর আগের ডিভোর্সের Alimony (আর Line 2b তারিখ Line 10-এ যোগ হয় না)' },
        { textEn: 'Line 8h: Jury duty pay (if handed over to employer, deduct it on Schedule 1 Part II Line 24a)', textBn: 'Line 8h: Jury duty ফি (মালিককে দিলে Part II Line 24a-তে বাদ যায়)' },
        { textEn: 'Line 8l: Personal property rental income if NOT in the rental business (related expenses go on Line 24b)', textBn: 'Line 8l: ব্যবসা না হলে ব্যক্তিগত জিনিস ভাড়ার আয় (খরচ Line 24b-তে যায়)' },
        { textEn: 'Line 8r: Taxable scholarship/fellowship grant (room & board) NOT reported on Form W-2', textBn: 'Line 8r: Form W-2-তে না থাকা করযোগ্য স্কলারশিপ (যেমন থাকার ও খাওয়ার খরচ)' },
        { textEn: 'Line 8t: Nonqualified deferred compensation plan income NOT included on Form 1040 Line 1a', textBn: 'Line 8t: Form 1040 Line 1a-তে না আসা Nonqualified deferred compensation আয়' },
      ];
      const distractorPool = [
        { textEn: 'Post-2018 divorce alimony received is taxable on Schedule 1 Line 2a', textBn: '২০১৮-এর পরের ডিভোর্সের Alimony Schedule 1 Line 2a-তে করযোগ্য' },
        { textEn: 'Line 2b (original divorce agreement date) is treated as a dollar figure added into Line 10', textBn: 'Line 2b-এর ডিভোর্স তারিখ ডলার অঙ্ক হিসেবে Line 10-এ যোগ হয়' },
        { textEn: 'Scholarship used strictly for required college tuition and fees goes on Line 8r', textBn: 'শুধু কলেজের বাধ্যতামূলক টিউশন ফি-তে খরচ হওয়া স্কলারশিপ Line 8r-এ বসে' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Specific Lines 2a–8t',
        `Auditing client ${name}'s Schedule 1 Part I entries, which statements about Lines 2a–2b, 8h, 8l, 8r, and 8t are TRUE? Select all that apply.`,
        `ক্লায়েন্ট ${name}-এর Schedule 1 Part I রিভিউ করার সময় Line 2a–2b, 8h, 8l, 8r এবং 8t সম্পর্কে নিচের কোন তথ্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Only pre-2019 divorce alimony is taxable on 2a (and 2b date never adds into Line 10); 8h = jury duty (employer hand-over deducted on 24a); 8l = nonbusiness personal property rental (expenses on 24b); 8r = non-W-2 taxable scholarship (room/board); 8t = nonqualified deferred comp excluded from 1040 1a.',
        'উত্তর: ২০১৯-এর আগের Alimony 2a-তে বসে (2b তারিখ Line 10-এ যোগ হয় না); 8h = Jury duty (খরচ 24a); 8l = ব্যক্তিগত সম্পত্তি ভাড়া (খরচ 24b); 8r = W-2 ছাড়া করযোগ্য স্কলারশিপ (থাকা-খাওয়া); 8t = 1a-তে না থাকা Nonqualified deferred comp।',
        'Always verify divorce agreement execution date before entering Alimony on 2a/2b and pair 8h/8l with 24a/24b.',
        '2a/2b তোলার আগে ডিভোর্স চুক্তির তারিখ এবং 8h/8l-এর সাথে Part II-এর 24a/24b জোড়া মিলিয়ে নেবেন।'
      );
    },
  },

  // M11 (Session 04): Forms (1040-NR / Dual-Status / 1040-X) & TINs (SSN / ITIN / ATIN / PTIN)
  {
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Form 1040-NR: Used by Nonresident Aliens reporting U.S.-source income only (no standard deduction or MFJ)', textBn: 'Form 1040-NR: Nonresident Alien-দের শুধু U.S.-source আয়ের জন্য (Standard Deduction বা MFJ নেই)' },
        { textEn: 'ITIN (Form W-7): For nonresidents/residents needing to file without SSN; expires after 3 consecutive unused years and gives NO work authorization', textBn: 'ITIN (Form W-7): SSN ছাড়া রিটার্ন ফাইল করার জন্য; টানা ৩ বছর ব্যবহার না করলে মেয়াদ শেষ হয় এবং কাজের অনুমতি দেয় না' },
        { textEn: 'ATIN (Form W-7A): Temporary 2-year ID while domestic adoption is pending', textBn: 'ATIN (Form W-7A): দত্তক প্রক্রিয়া চলাকালীন ২ বছরের অস্থায়ী আইডি' },
        { textEn: 'PTIN: Paid Preparer Tax Identification Number, renewed annually for anyone preparing returns for compensation', textBn: 'PTIN: পারিশ্রমিকের বিনিময়ে রিটার্ন প্রস্তুতকারীর জন্য, প্রতি বছর রিনিউ করতে হয়' },
      ];
      const distractorPool = [
        { textEn: 'Nonresident Aliens filing Form 1040-NR may claim Married Filing Jointly and the full $32,200 standard deduction', textBn: 'Form 1040-NR-এ Nonresident Alien-রা MFJ এবং $32,200 স্ট্যান্ডার্ড ডিডাকশন নিতে পারেন' },
        { textEn: 'Dual-Status taxpayer who changed residency mid-year files Form 1040-EZ', textBn: 'বছরের মাঝামাঝি স্ট্যাটাস বদলানো Dual-Status ব্যক্তি Form 1040-EZ ফাইল করেন' },
        { textEn: 'Form 1040-X is used solely to request an automatic filing extension to October 15', textBn: 'শুধু October 15 পর্যন্ত ফাইলিংয়ের সময় বাড়ানোর জন্য Form 1040-X ব্যবহৃত হয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · Forms & Taxpayer IDs',
        `Reviewing client ${name}'s onboarding profile in Session 04, which statements about IRS forms and TINs are TRUE? Select all that apply.`,
        `Session 04 অনুযায়ী ক্লায়েন্ট ${name}-এর ফর্ম ও ট্যাক্স আইডি (TIN) যাচাইয়ে নিচের কোন তথ্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Form 1040-NR covers Nonresident Aliens on U.S.-source income only (no standard deduction/MFJ); ITIN (W-7) expires after 3 unused years and confers no work authorization; ATIN (W-7A) lasts 2 years during pending adoption; and PTIN is renewed annually by paid preparers.',
        'উত্তর: Form 1040-NR-এ Nonresident Alien শুধু U.S.-source আয় দেখায় (Standard Deduction/MFJ নেই); ITIN (W-7) ৩ বছর ব্যবহার না করলে মেয়াদ শেষ ও কাজের অনুমতি নেই; ATIN ২ বছরের জন্য; PTIN প্রতি বছর রিনিউ হয়।',
        'Verify residency status and SSN/ITIN/ATIN expiration before choosing Form 1040 vs 1040-NR.',
        'Form 1040 নাকি 1040-NR হবে তা ঠিক করার আগে Residency এবং SSN/ITIN/ATIN-এর মেয়াদ যাচাই করুন।'
      );
    },
  },

  // M12 (Session 04): Filing Status, Deceased Taxpayer & Combat Zone Rules
  {
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'Marital status for the entire year is determined on December 31 (final day of the tax year)', textBn: 'সারা বছরের বৈবাহিক অবস্থা বছরের শেষ দিন (৩১ ডিসেম্বর) অনুযায়ী নির্ধারিত হয়' },
        { textEn: 'Qualifying Surviving Spouse (QSS) gets the $32,200 MFJ standard deduction for 2 years after spouse’s death with a dependent child', textBn: 'Qualifying Surviving Spouse (QSS) নির্ভরশীল সন্তানসহ পরবর্তী ২ বছর $32,200 MFJ স্ট্যান্ডার্ড ডিডাকশন পায়' },
        { textEn: 'Under MFS, if one spouse itemizes deductions on Schedule A, the other spouse MUST also itemize ($0 standard deduction)', textBn: 'MFS-এ একজন স্বামী/স্ত্রী Itemize করলে অন্যজনকেও বাধ্যতামূলকভাবে Itemize করতে হয় ($0 স্ট্যান্ডার্ড ডিডাকশন)' },
        { textEn: 'Deceased taxpayer’s final Form 1040 receives the FULL standard deduction; post-death estate income goes on Form 1041', textBn: 'মৃত ব্যক্তির শেষ Form 1040-তে পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পাওয়া যায়; মৃত্যুর পরের Estate আয় Form 1041-এ যায়' },
      ];
      const distractorPool = [
        { textEn: 'Military personnel in a Combat Zone get only 30 days after leaving the zone to file', textBn: 'Combat Zone-এ থাকা সামরিক সদস্যরা এলাকা ছাড়ার পর মাত্র ৩০ দিন বাড়তি সময় পান' },
        { textEn: 'A taxpayer divorced on December 20 may still file Married Filing Jointly for that tax year', textBn: '২০ ডিসেম্বর ডিভোর্স হওয়া ব্যক্তি সেই বছরের জন্য Married Filing Jointly ফাইল করতে পারেন' },
        { textEn: 'Qualifying Surviving Spouse status can be claimed indefinitely even with no dependent child at home', textBn: 'বাসায় নির্ভরশীল সন্তান না থাকলেও আজীবন Qualifying Surviving Spouse হওয়া যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · Filing Status & Special Rules',
        `Determining filing status and special timing rules for client ${name} in 2026, which statements are TRUE? Select all that apply.`,
        `২০২৬ সালে ক্লায়েন্ট ${name}-এর Filing status ও বিশেষ নিয়ম ঠিক করার ক্ষেত্রে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Marital status is determined on Dec 31; QSS ($32,200 in 2026) applies for 2 years post-death with a dependent child; MFS forces both spouses to itemize if one itemizes; and a deceased taxpayer gets the full standard deduction on their final 1040 while post-death estate income goes to Form 1041 (Combat zone extension is 180 days, not 30).',
        'উত্তর: ৩১ ডিসেম্বরের অবস্থা অনুযায়ী বৈবাহিক স্ট্যাটাস ঠিক হয়; QSS ($32,200) ২ বছর প্রযোজ্য; MFS-এ একজন Itemize করলে অন্যজনেরও করতে হয়; মৃত ব্যক্তির শেষ 1040 পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পায় ও মৃত্যুর পরের আয় Form 1041-এ যায় (Combat zone ১৮০ দিন)।',
        'Always ask if the spouse lived together, passed away in the last 2 years, or itemized under MFS.',
        'MFS হলে অন্যজন Itemize করেছে কি না এবং বিগত ২ বছরে স্বামী/স্ত্রীর মৃত্যু হয়েছে কি না অবশ্যই জিজ্ঞেস করুন।'
      );
    },
  },

  // M13 (Session 04): 2026 Dependents (QC vs QR) & Child / Other Dependent Credits
  {
    session: 'Session 04',
    gen: (uid) => {
      const name = pick(CLIENT_NAMES);
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 Child Tax Credit (CTC): Up to $2,200 per qualifying child under age 17 with a valid SSN', textBn: '২০২৬ Child Tax Credit (CTC): বৈধ SSN-সহ ১৭ বছরের নিচের সন্তানের জন্য সর্বোচ্চ $2,200' },
        { textEn: 'Credit for Other Dependents (ODC): Up to $500 for Qualifying Relatives or dependents age 17+', textBn: 'Credit for Other Dependents (ODC): Qualifying Relative বা ১৭+ বয়সী নির্ভরশীলের জন্য সর্বোচ্চ $500' },
        { textEn: 'Qualifying Child age test: Under age 19, or under age 24 if a full-time student (5+ months), with NO gross income limit', textBn: 'Qualifying Child বয়সসীমা: ১৯-এর নিচে বা পূর্ণকালীন ছাত্র হলে ২৪-এর নিচে, এবং আয়ের কোনো সীমা নেই' },
        { textEn: 'Qualifying Relative 2026 tests: Gross income under $5,300 AND taxpayer provides over 50% of total support', textBn: 'Qualifying Relative ২০২৬ শর্ত: মোট আয় $5,300-এর কম এবং করদাতা ৫০%-এর বেশি ভরণপোষণ দেন' },
      ];
      const distractorPool = [
        { textEn: 'A 17-year-old dependent child qualifies for the $2,200 Child Tax Credit', textBn: '১৭ বছর বয়সী নির্ভরশীল সন্তান $2,200 Child Tax Credit পায়' },
        { textEn: 'Qualifying Relative gross income limit in 2026 is $10,000', textBn: '২০২৬ সালে Qualifying Relative-এর আয়ের সীমা $10,000' },
        { textEn: 'Qualifying Child can have an ITIN and still claim the $2,200 Child Tax Credit', textBn: 'সন্তানের শুধু ITIN থাকলেও $2,200 Child Tax Credit পাওয়া যায়' },
      ];
      return buildMultiQuestion(
        uid,
        'Session 04',
        'Multi-Select · 2026 Dependents & Credits',
        `Evaluating client ${name}'s dependents for Tax Year 2026 under Session 04 rules, which statements are TRUE? Select all that apply.`,
        `Session 04 অনুযায়ী ক্লায়েন্ট ${name}-এর ২০২৬ সালের Dependent ও ক্রেডিট হিসাব করার সময় নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: In 2026, CTC is up to $2,200 (child under 17 with SSN); ODC is up to $500 (Qualifying Relatives or age 17+); Qualifying Child is under 19 (or under 24 full-time student) with no gross income limit; and Qualifying Relative requires gross income under $5,300 plus >50% support.',
        'উত্তর: ২০২৬-এ CTC সর্বোচ্চ $2,200 (SSN-সহ <১৭ বছর), ODC সর্বোচ্চ $500 (Qualifying Relative বা ১৭+ বছর), Qualifying Child (<১৯ বা ছাত্র <২৪)-এর আয়ের সীমা নেই এবং Qualifying Relative-এর আয় <$5,300 ও >৫০% সাপোর্ট লাগে।',
        'Check dependent DOB and SSN vs ITIN status before projecting $2,200 CTC vs $500 ODC in ProSeries.',
        'ProSeries-এ $2,200 CTC বনাম $500 ODC হিসাব করার আগে নির্ভরশীলের জন্মতারিখ ও SSN/ITIN যাচাই করুন।'
      );
    },
  },
  // M14 (Payroll): Payroll Cycle, Terms & 3 Agencies
  {
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'IRS requires employers to keep payroll records for at least 4 years', textBn: 'IRS নিয়ম অনুযায়ী পেরোল রেকর্ড কমপক্ষে ৪ বছর সংরক্ষণ করতে হয়' },
        { textEn: 'Three agencies involved: IRS (federal taxes), SSA (W-2s/W-3), and Dept. of Labor (minimum wage & overtime)', textBn: '৩টি সংস্থা: IRS (ট্যাক্স), SSA (W-2/W-3), এবং Dept. of Labor (মজুরি ও ওভারটাইম)' },
        { textEn: 'Pre-tax deductions (like traditional 401(k) & health premiums) lower taxable wages; Roth 401(k) & garnishments are post-tax', textBn: 'Pre-tax (Trad 401k, হেলথ) করযোগ্য বেতন কমায়; Roth 401(k) ও Garnishment হলো Post-tax' },
        { textEn: 'Form W-3 summarizes all W-2s and is sent annually to the SSA', textBn: 'Form W-3 হলো সব W-2-এর সামারি যা প্রতি বছর SSA-তে পাঠানো হয়' },
      ];
      const distractorPool = [
        { textEn: 'Form 941 is filed annually while Form 940 is filed quarterly', textBn: 'Form 941 বছরে একবার ও Form 940 প্রতি কোয়ার্টারে ফাইল করা হয়' },
        { textEn: 'Roth 401(k) contributions are pre-tax deductions that lower FIT wages', textBn: 'Roth 401(k) হলো Pre-tax ডিডাকশন যা FIT বেতন কমায়' },
        { textEn: 'Employers only need to keep payroll records for 6 months after filing W-2s', textBn: 'W-2 দেওয়ার পর মাত্র ৬ মাস পেরোল রেকর্ড রাখলেই চলে' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · Payroll Cycle & Core Terms',
        'Which of the following statements about payroll fundamentals and agencies are TRUE? Select all that apply.',
        'পেরোলের মূল নিয়ম ও সংস্থাসমূহ সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: Keep records at least 4 years; IRS (taxes), SSA (W-2/W-3), and DOL (min wage/overtime) are the 3 federal payroll agencies; Trad 401(k)/health are pre-tax while Roth 401(k)/garnishments are post-tax; and Form W-3 summarizes W-2s for SSA. (Form 941 = quarterly; Form 940 = annual FUTA.)',
        'উত্তর: ৪ বছর রেকর্ড রাখা, ৩ সংস্থা (IRS/SSA/DOL), Pre-tax বনাম Post-tax (Roth 401k/Garnishment) এবং W-3 SSA-তে যাওয়ার নিয়ম সঠিক।',
        'Form 941 = Quarterly FIT/FICA; Form 940 = Annual FUTA; Form W-3 = Annual W-2 summary to SSA.',
        '941 ত্রৈমাসিক, 940 বার্ষিক FUTA এবং W-3 হলো W-2 সামারি যা SSA-তে যায়।'
      );
    },
  },

  // M15 (Payroll): 2026 Tax Rates, Wage Caps, Trust Fund & 401(k) vs Sec 125
  {
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 Social Security is 6.2% each (employee + employer) capped at the first $184,500 (max $11,439 each side)', textBn: '২০২৬ Social Security ৬.২% করে প্রথম $184,500 পর্যন্ত (উভয় পক্ষে সর্বোচ্চ $11,439)' },
        { textEn: '0.9% Additional Medicare applies to employee wages over $200,000 (employee only — NOT matched by employer)', textBn: '$200,000-এর বেশি বেতনে ০.৯% Additional Medicare শুধু কর্মচারীর ওপর (নিয়োগকর্তা ম্যাচ করেন না)' },
        { textEn: 'Traditional 401(k) lowers FIT wages ONLY (not FICA); Section 125 health premiums lower BOTH FIT and FICA', textBn: 'Trad 401(k) শুধু FIT কমায় (FICA নয়); Section 125 হেলথ প্রিমিয়াম FIT ও FICA উভয়ই কমায়' },
        { textEn: 'Withheld FIT and employee FICA are Trust Fund taxes — business owners can be personally liable if unpaid', textBn: 'কেটে রাখা FIT ও FICA হলো Trust Fund ট্যাক্স — জমা না দিলে মালিক ব্যক্তিগতভাবে দায়ী হন' },
      ];
      const distractorPool = [
        { textEn: 'Employer matches both 1.45% regular Medicare and 0.9% Additional Medicare', textBn: 'নিয়োগকর্তা ১.৪৫% Medicare এবং ০.৯% Additional Medicare দুইটাই ম্যাচ করেন' },
        { textEn: 'Texas has no state income tax and therefore has NO state unemployment tax (SUTA)', textBn: 'Texas-এ ইনকাম ট্যাক্স না থাকায় সেখানে কোনো SUTA-ও নেই' },
        { textEn: 'FUTA (0.6% on first $7,000) is split equally between employee and employer', textBn: 'FUTA (০.৬%) কর্মচারী ও নিয়োগকর্তা সমানভাবে ভাগ করে দেয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · 2026 Tax Rates & Rules',
        'Reviewing 2026 payroll tax rules, which of the following statements are TRUE? Select all that apply.',
        '২০২৬ পেরোল ট্যাক্সের নিয়ম অনুযায়ী নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: SS is 6.2% each up to $184,500 ($11,439 max); 0.9% Addl. Medicare (> $200k) is employee-only; Trad 401(k) lowers FIT only while Sec. 125 health lowers both FIT & FICA; and unpaid trust fund taxes create personal owner liability. Every state (Texas included, $9,000 cap) has SUTA, and FUTA is employer-only.',
        'উত্তর: SS সীমা $184,500 ($11,439), Addl Medicare ০.৯% শুধু কর্মচারীর, Trad 401(k) শুধু FIT কমায় (Sec 125 উভয়ই কমায়), এবং Trust fund ট্যাক্সে মালিক ব্যক্তিগতভাবে দায়ী।',
        'Double-check FICA taxable base whenever an employee has both 401(k) and Section 125 health deductions.',
        'কর্মচারীর 401(k) ও Section 125 হেলথ দুইটাই থাকলে FICA-র বেস আলাদাভাবে যাচাই করুন।'
      );
    },
  },

  // M16 (Payroll): 2026 New W-2 (OBBBA), Worker Classification & New-Hire Rules
  {
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 W-2 Box 12 Code TT: Qualified overtime counts ONLY the extra half (0.5×), NOT the full 1.5×', textBn: '২০২৬ W-2 Box 12 Code TT: শুধু বাড়তি ০.৫× ওভারটাইম বসবে, পুরো ১.৫× নয়' },
        { textEn: '2026 W-2 additions also include Box 12 Code TP (cash tips), Box 14b (occupation code), and Box 12 Code TA (Trump account up to $2,500)', textBn: '২০২৬ W-2-তে আরও আছে Code TP (নগদ টিপস), Box 14b (পেশার কোড) এবং Code TA (Trump account সর্বোচ্চ $2,500)' },
        { textEn: 'New hires require Form I-9 within 3 business days, State new hire report within 20 days, and missing W-4 defaults to Single (no adjustments)', textBn: 'নতুন কর্মীর Form I-9 ৩ বিজনেস দিনে, স্টেট রিপোর্ট ২০ দিনে ও W-4 না দিলে ডিফল্ট Single ধরতে হয়' },
        { textEn: 'Independent contractors receive Form 1099-NEC if paid $2,000+ in 2026; IRS tests Behavioral, Financial & Relationship control', textBn: '২০২৬-এ কন্ট্রাক্টরকে $2,000+ দিলে 1099-NEC; IRS ৩টি নিয়ন্ত্রণ (Behavioral, Financial, Relationship) দেখে' },
      ];
      const distractorPool = [
        { textEn: 'If an employee fails to submit Form W-4, withhold zero ($0) federal income tax', textBn: 'কর্মচারী Form W-4 না দিলে ফেডারেল ইনকাম ট্যাক্স $0 কাটতে হয়' },
        { textEn: '2026 W-2 Box 12 Code TT reports the full 1.5× overtime pay', textBn: '২০২৬ W-2 Box 12 Code TT-তে পুরো ১.৫× ওভারটাইম টাকা দেখানো হয়' },
        { textEn: 'Form I-9 is sent to the IRS with the quarterly Form 941', textBn: 'Form I-9 প্রতি কোয়ার্টারে Form 941-এর সাথে IRS-এ পাঠানো হয়' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · 2026 W-2 & New-Hire Onboarding',
        'Checking 2026 W-2 updates and hiring compliance, which of the following statements are TRUE? Select all that apply.',
        '২০২৬ W-2 আপডেট ও নতুন কর্মী নিয়োগের নিয়ম সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: 2026 W-2 Code TT counts 0.5× extra overtime only (not 1.5×); Code TP = cash tips, Box 14b = tipped occupation code, Code TA = Trump account ($2,500 max); I-9 is within 3 business days (kept by employer), State report within 20 days, missing W-4 = Single/no adjustments; and 1099-NEC applies at $2,000+ in 2026.',
        'উত্তর: Code TT শুধু ০.৫× ওভারটাইম, Code TP/Box 14b/Code TA, I-9 ৩ দিনে, স্টেট রিপোর্ট ২০ দিনে, W-4 না দিলে Single এবং ২০২৬-এ 1099-NEC $2,000+ নিয়মগুলো সঠিক।',
        'Load the updated 2026 Form W-4 and Pub. 15-T tables into payroll software before running paychecks.',
        'পেরোল সফটওয়্যারে নতুন ২০২৬ Form W-4 ও Pub. 15-T টেবিল অবশ্যই আপডেট করবেন।'
      );
    },
  },

  // M17 (Payroll): EFTPS Deposit Schedules, Deadlines & Late Penalties
  {
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: '2026 EFTPS deposit schedule uses the Lookback Period (July 1, 2024 – June 30, 2025), NOT pay frequency', textBn: '২০২৬ EFTPS শিডিউল নির্ভর করে Lookback Period (Jul 1, 2024 – Jun 30, 2025)-এর ওপর, বেতনের ফ্রিকোয়েন্সির ওপর নয়' },
        { textEn: 'Monthly depositor (≤$50k lookback or new employer) deposits by the 15th of the next month; >$50k uses Semiweekly (Wed/Fri)', textBn: 'Monthly (≤$50k বা নতুন প্রতিষ্ঠান) পরের মাসের ১৫ তারিখ এবং >$50k হলে Semiweekly (বুধ/শুক্র) নিয়ম মানে' },
        { textEn: 'If $100,000+ is owed on any single day, EFTPS deposit is due the NEXT business day', textBn: 'যেকোনো একদিনে $100,000+ ট্যাক্স বকেয়া হলে পরের বিজনেস দিনেই জমা দিতে হয়' },
        { textEn: 'Late EFTPS deposit penalties: 2% (1–5 days late), 5% (6–15 days late), and 10% (16+ days late)', textBn: 'দেরিতে জমার জরিমানা: ২% (১–৫ দিন), ৫% (৬–১৫ দিন), এবং ১০% (১৬+ দিন)' },
      ];
      const distractorPool = [
        { textEn: 'Employers who run monthly payroll always qualify as Monthly EFTPS depositors regardless of tax total', textBn: 'মাসে একবার বেতন দিলে ট্যাক্স যতই হোক সবসময় Monthly জমা দিলেই চলে' },
        { textEn: 'Form 941 for Q4 2026 and Form 940 are both due April 15, 2027', textBn: 'Q4 2026 Form 941 এবং Form 940 উভয়েরই ডেডলাইন April 15, 2027' },
        { textEn: 'Late deposit penalty is a flat 1% per month up to 3 months', textBn: 'দেরিতে জমার জরিমানা প্রতি মাসে ফ্ল্যাট ১%' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · EFTPS Deadlines & Penalties',
        'Auditing payroll deposit compliance for Tax Year 2026, which statements are TRUE? Select all that apply.',
        '২০২৬ পেরোল ডিপোজিট ও ডেডলাইন সম্পর্কে নিচের কোন বক্তব্যগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: EFTPS schedule depends on Lookback Period (Jul 1, 2024 – Jun 30, 2025): ≤$50k/new = Monthly (15th); >$50k = Semiweekly (Wed/Fri); $100k+ any day = Next business day. Late penalties are 2% (1–5 days), 5% (6–15 days), 10% (16+ days). Q4 941, 940, W-2/W-3, 1099-NEC are due Feb 1, 2027.',
        'উত্তর: Lookback Period (Jul 24 – Jun 25), ≤$50k Monthly (১৫ তারিখ), >$50k Semiweekly, $100k+ Next business day এবং ২%/৫%/১০% জরিমানার নিয়ম সঠিক।',
        'Remember: Apr 30, Jul 31, Oct 31, Jan 31 (moved to Feb 1, 2027) are the Form 941 quarterly due dates.',
        'Form 941 ডেডলাইন: Apr 30, Jul 31, Oct 31, এবং Jan 31 (২০২৭-এ ১ ফেব্রুয়ারি)।'
      );
    },
  },

  // M18 (Payroll): Multi-Select · Payroll Acronyms & Full Forms
  {
    session: 'Payroll',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'FUTA = Federal Unemployment Tax Act (employer only, 0.6% on first $7,000, Form 940)', textBn: 'FUTA = Federal Unemployment Tax Act (শুধু নিয়োগকর্তা, প্রথম $7,000-এ ০.৬%)' },
        { textEn: 'SUTA = State Unemployment Tax Act (set by each state; Texas wage base $9,000)', textBn: 'SUTA = State Unemployment Tax Act (প্রতিটি স্টেটেই আছে; Texas-এ $9,000 সীমা)' },
        { textEn: 'FICA = Federal Insurance Contributions Act (Social Security 6.2% + Medicare 1.45%)', textBn: 'FICA = Federal Insurance Contributions Act (Social Security + Medicare)' },
        { textEn: 'EFTPS = Electronic Federal Tax Payment System (for depositing payroll taxes)', textBn: 'EFTPS = Electronic Federal Tax Payment System (অনলাইনে পেরোল ট্যাক্স জমা)' },
        { textEn: 'FIT = Federal Income Tax withholding · YTD = Year to Date (totals since Jan 1)', textBn: 'FIT = Federal Income Tax withholding · YTD = Year to Date' },
      ];
      const distractorPool = [
        { textEn: 'FUTA = Federal Union Tax Assessment paid by employees', textBn: 'FUTA = কর্মচারীদের দেওয়া Federal Union Tax Assessment' },
        { textEn: 'SUTA = Standard Universal Tax Allowance (only in states with income tax)', textBn: 'SUTA = শুধু ইনকাম ট্যাক্স থাকা স্টেটের ভাতা' },
        { textEn: 'EFTPS = Employer Form Tax Preparation Software', textBn: 'EFTPS = Employer Form Tax Preparation Software' },
      ];
      return buildMultiQuestion(
        uid,
        'Payroll',
        'Multi-Select · Payroll Acronyms & Full Forms',
        'Which of the following Payroll acronyms and full forms are matched CORRECTLY? Select all that apply.',
        'পেরোলের নিচের কোন সংক্ষিপ্ত রূপ ও পূর্ণরূপের জোড়াগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: FUTA = Federal Unemployment Tax Act; SUTA = State Unemployment Tax Act; FICA = Federal Insurance Contributions Act (SS + Medicare); EFTPS = Electronic Federal Tax Payment System; FIT = Federal Income Tax withholding; YTD = Year to Date.',
        'উত্তর: FUTA (ফেডারেল বেকারত্ব ট্যাক্স), SUTA (স্টেট বেকারত্ব ট্যাক্স), FICA (SS + Medicare), EFTPS (ইলেকট্রনিক ট্যাক্স পেমেন্ট), FIT ও YTD—সবগুলো সঠিক।',
        'Knowing exact full forms makes every payroll report line immediately obvious.',
        'পূর্ণরূপ জানা থাকলে পে-স্লিপ ও পেরোল রিপোর্টের প্রতিটি লাইন সহজেই বোঝা যায়।'
      );
    },
  },

  // M19 (Schedule 1): Multi-Select · Schedule 1 & Tax Acronyms (QBAI, NCTI, NOL, SALT, PFD)
  {
    session: 'Schedule 1',
    gen: (uid) => {
      const numCorrect = Math.random() > 0.5 ? 2 : 3;
      const correctPool = [
        { textEn: 'QBAI = Qualified Business Asset Investment (former deemed tangible return removed in 2026 NCTI calculation)', textBn: 'QBAI = Qualified Business Asset Investment (২০২৬ NCTI নিয়মে যা বাদ দেওয়া হয়েছে)' },
        { textEn: 'NCTI = Net CFC Tested Income (formerly GILTI, reported on Schedule 1 Line 8o)', textBn: 'NCTI = Net CFC Tested Income (আগের GILTI, যা Line 8o-তে বসে)' },
        { textEn: 'NOL = Net Operating Loss (entered as a negative deduction on Line 8a)', textBn: 'NOL = Net Operating Loss (Line 8a-তে ঋণাত্মক হিসেবে বসে)' },
        { textEn: 'SALT = State and Local Tax · PFD = Alaska Permanent Fund Dividend (Line 8g)', textBn: 'SALT = State and Local Tax · PFD = Alaska Permanent Fund Dividend (Line 8g)' },
      ];
      const distractorPool = [
        { textEn: 'QBAI = Qualified Business Annual Income reported on Schedule C', textBn: 'QBAI = Schedule C-তে বসা বাৎসরিক ব্যবসায়িক আয়' },
        { textEn: 'NOL = Nonbusiness Ordinary Liability added positively on Line 8a', textBn: 'NOL = Line 8a-তে পজিটিভ হিসেবে যোগ হওয়া দায়' },
        { textEn: 'NCTI = National Corporate Tax Credit on Form 1040 Line 1a', textBn: 'NCTI = Form 1040 Line 1a-এর কর্পোরেট ক্রেডিট' },
      ];
      return buildMultiQuestion(
        uid,
        'Schedule 1',
        'Multi-Select · Schedule 1 Acronyms & Full Forms',
        'Which of the following Schedule 1 Part I acronyms and full forms are matched CORRECTLY? Select all that apply.',
        'Schedule 1 Part I-এর নিচের কোন সংক্ষিপ্ত রূপ ও পূর্ণরূপের জোড়াগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        correctPool,
        distractorPool,
        numCorrect,
        'Answer: QBAI = Qualified Business Asset Investment (removed from post-2025 Section 951A); NCTI = Net CFC Tested Income (replaced GILTI on Line 8o); NOL = Net Operating Loss (negative on 8a); SALT = State and Local Tax; PFD = Alaska Permanent Fund Dividend (Line 8g).',
        'উত্তর: QBAI (Qualified Business Asset Investment), NCTI (Net CFC Tested Income), NOL (Net Operating Loss), SALT ও PFD—সবগুলো সঠিক।',
        'Whenever you see Line 8o (NCTI / former QBAI) or Line 8a (NOL), recall both the full name and sign.',
        'Line 8o (NCTI/QBAI) এবং Line 8a (NOL) দেখলেই পূর্ণরূপ ও নিয়মটি মিলিয়ে নেবেন।'
      );
    },
  },
];

type FocusTopicId = Exclude<TopicFocus, 'all'>;

const SESSION_05_TOPIC_MAP: FocusTopicId[] = [
  'w2-earned', // 0: Multi-W-2
  'w2-earned', // 1: Form 4852
  'w2-earned', // 2: 1b Household
  'w2-earned', // 3: 1c Tips
  'w2-earned', // 4: 1d Medicaid
  'w2-earned', // 5: 1e/1f 2441/8839
  'w2-earned', // 6: 1g 8919
  'w2-earned', // 7: 1z + 1i Combat
  'business-1099nec-k', // 8: 1099-NEC Trap
  'int-div-cap', // 9: 2a/2b & Sch B
  'int-div-cap', // 10: Foreign Account
  'int-div-cap', // 11: 3a/3b Dividends
  'int-div-cap', // 12: Child 8814
  'retirement-ssa', // 13: IRA 4a/4b
  'retirement-ssa', // 14: Pension 5a/5b
  'retirement-ssa', // 15: SS 6a/6b
  'int-div-cap', // 16: Cap Loss
  'sch1-other', // 17: Line 8
  'w2-earned', // 18: Line 9 Audit
  'acronyms', // 19: Session 05 Acronyms
];

const SESSION_04_TOPIC_MAP: FocusTopicId[] = [
  'forms-deadlines-tins', // 0: Forms
  'forms-deadlines-tins', // 1: Deadlines
  'filing-dependents', // 2: Deceased/Estate
  'filing-dependents', // 3: Filing Status & Std Ded
  'filing-dependents', // 4: Dependents QC/QR
  'forms-deadlines-tins', // 5: Tax Authority
  'forms-deadlines-tins', // 6: 301.9100-2 & Combat
  'forms-deadlines-tins', // 7: TINs
  'acronyms', // 8: Session 04 Acronyms
];

const SCHEDULE_1_TOPIC_MAP: (FocusTopicId | null)[] = [
  'business-1099nec-k', // 0: 1099-K
  '1099-g', // 1: State Refund 1099-G
  'sch1-other', // 2: Alimony
  'business-1099nec-k', // 3: 1099-NEC / Sch C / Airbnb
  'business-1099nec-k', // 4: Form 4797
  'business-1099nec-k', // 5: Rental & K-1 Loss
  null, // 6: Mixed Farm/Unemp (kept in broad scopes; pure split versions in EXTRA_TOPIC_SINGLES)
  'sch1-other', // 7: 8a NOL
  'sch1-other', // 8: 8b Gambling
  'sch1-other', // 9: 8c COD
  'sch1-other', // 10: 8d FEIE
  'sch1-other', // 11: 8e/8f MSA/HSA
  'sch1-other', // 12: 8h/8i/8j/8l
  'sch1-other', // 13: 8k/8o NCTI
  'sch1-other', // 14: 8p EBL
  'sch1-other', // 15: 8q-8u ABLE/Medicaid
  'sch1-other', // 16: 8v/8z Crypto
  'sch1-other', // 17: Line 9 & 10 Audit
  'acronyms', // 18: Sch 1 Acronyms
];

const PAYROLL_TOPIC_MAP: FocusTopicId[] = [
  'payroll-paycheck', // 0: OT & Code TT
  'payroll-paycheck', // 1: 401k vs Sec 125
  'payroll-paycheck', // 2: SS Cap & Addl Med
  'payroll-eftps', // 3: Employee vs 1099-NEC
  'payroll-eftps', // 4: EFTPS Lookback
  'payroll-eftps', // 5: Late Penalties
  'payroll-eftps', // 6: Onboarding
  'payroll-eftps', // 7: FUTA & Texas SUTA
  'payroll-paycheck', // 8: Bonus & Trust Fund
  'payroll-paycheck', // 9: 2026 W-2 Codes
  'payroll-eftps', // 10: 2027 Deadlines
  'acronyms', // 11: Payroll Acronyms
];

const MULTI_TOPIC_MAP: FocusTopicId[] = [
  'w2-earned', // M1
  'int-div-cap', // M2
  'sch1-other', // M3
  'sch1-other', // M4
  'sch1-other', // M5
  'forms-deadlines-tins', // M6
  'w2-earned', // M7
  'retirement-ssa', // M8
  'business-1099nec-k', // M9
  'sch1-other', // M10
  'forms-deadlines-tins', // M11
  'filing-dependents', // M12
  'filing-dependents', // M13
  'payroll-paycheck', // M14
  'payroll-paycheck', // M15
  'payroll-paycheck', // M16
  'payroll-eftps', // M17
  'acronyms', // M18
  'acronyms', // M19
];

export function generatePracticeTest(
  count: 15 | 20,
  scope: SessionScope,
  seenSignatures: Set<string>,
  topicFocus: TopicFocus = 'all'
): PracticeQA[] {
  let singlePool: GeneratorFn[] = [];
  let multiPool: GeneratorFn[] = [];

  if (topicFocus !== 'all') {
    SESSION_05_GENERATORS.forEach((gen, idx) => {
      if (SESSION_05_TOPIC_MAP[idx] === topicFocus) singlePool.push(gen);
    });
    SESSION_04_GENERATORS.forEach((gen, idx) => {
      if (SESSION_04_TOPIC_MAP[idx] === topicFocus) singlePool.push(gen);
    });
    SCHEDULE_1_GENERATORS.forEach((gen, idx) => {
      if (SCHEDULE_1_TOPIC_MAP[idx] === topicFocus) singlePool.push(gen);
    });
    PAYROLL_GENERATORS.forEach((gen, idx) => {
      if (PAYROLL_TOPIC_MAP[idx] === topicFocus) singlePool.push(gen);
    });
    EXTRA_TOPIC_SINGLES.forEach((item) => {
      if (item.topic === topicFocus) singlePool.push(item.gen);
    });
    SESSIONS_01_02_03_TAGGED_SINGLES.forEach((item) => {
      if (item.topic === topicFocus) singlePool.push(item.gen);
    });

    MULTI_SELECT_GENERATORS.forEach((m, idx) => {
      if (MULTI_TOPIC_MAP[idx] === topicFocus) multiPool.push(m.gen);
    });
    EXTRA_TOPIC_MULTIS.forEach((item) => {
      if (item.topic === topicFocus) multiPool.push(item.gen);
    });
    SESSIONS_01_02_03_TAGGED_MULTIS.forEach((item) => {
      if (item.topic === topicFocus) multiPool.push(item.gen);
    });
    if (topicFocus === 'taxatlas-cases') {
      singlePool.push(...TAXATLAS_SINGLES);
      multiPool.push(...TAXATLAS_MULTIS);
    }
  } else {
    const baseSingles: GeneratorFn[] =
      scope === 'Sessions 01–03'
        ? SESSIONS_01_02_03_SINGLES
        : scope === 'Session 05'
        ? SESSION_05_GENERATORS
        : scope === 'Session 04'
        ? SESSION_04_GENERATORS
        : scope === 'Schedule 1'
        ? SCHEDULE_1_GENERATORS
        : scope === 'Payroll'
        ? PAYROLL_GENERATORS
        : scope === 'Form 1040 & IRS'
        ? TAXATLAS_SINGLES
        : [
            ...SESSIONS_01_02_03_SINGLES,
            ...SESSION_05_GENERATORS,
            ...SCHEDULE_1_GENERATORS,
            ...SESSION_04_GENERATORS,
            ...PAYROLL_GENERATORS,
            ...TAXATLAS_SINGLES,
          ];

    const extraSingles = EXTRA_TOPIC_SINGLES.filter(
      (item) => scope === 'All' || item.session === scope
    ).map((item) => item.gen);

    singlePool = [...baseSingles, ...extraSingles];

    const baseMultis = MULTI_SELECT_GENERATORS.filter(
      (m) => scope === 'All' || m.session === scope
    ).map((m) => m.gen);

    const extraMultis = EXTRA_TOPIC_MULTIS.filter(
      (item) => scope === 'All' || item.session === scope
    ).map((item) => item.gen);

    const s010203Multis =
      scope === 'All' || scope === 'Sessions 01–03' ? SESSIONS_01_02_03_MULTIS : [];

    const taxAtlasMultis =
      scope === 'All' || scope === 'Form 1040 & IRS' ? TAXATLAS_MULTIS : [];

    multiPool = [...baseMultis, ...extraMultis, ...s010203Multis, ...taxAtlasMultis];
  }

  const results: PracticeQA[] = [];
  const usedTagsInThisTest = new Map<string, number>();

  // Guarantee at least 3 multi-select questions in 15-Q sets (3–4) and at least 4 in 20-Q sets (4–5)
  const targetMultiCount =
    multiPool.length === 0
      ? 0
      : count === 20
      ? Math.random() < 0.35
        ? 5
        : 4
      : Math.random() < 0.35
      ? 4
      : 3;

  // Phase 1: Deterministically generate guaranteed multi-select questions across distinct families first
  const shuffledMultiPool = [...multiPool].sort(() => Math.random() - 0.5);
  let multiAdded = 0;
  let multiAttempts = 0;
  while (multiAdded < targetMultiCount && multiAttempts < 140) {
    const gen = shuffledMultiPool[multiAttempts % shuffledMultiPool.length];
    multiAttempts++;
    const candidate = gen(`dyn-m-${Date.now()}-${multiAttempts}-${Math.random().toString(36).slice(2, 7)}`);

    const tagCount = usedTagsInThisTest.get(candidate.topicTag) || 0;
    const maxMultiPerTag = Math.ceil(targetMultiCount / shuffledMultiPool.length);
    if (tagCount >= maxMultiPerTag && multiAttempts < 90) {
      continue;
    }

    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && multiAttempts < 105) {
      continue;
    }

    seenSignatures.add(sig);
    usedTagsInThisTest.set(candidate.topicTag, tagCount + 1);
    results.push(candidate);
    multiAdded++;
  }

  // Phase 2: Fill remaining slots by cycling through distinct shuffled single-choice patterns first
  const shuffledSinglePool = [...singlePool].sort(() => Math.random() - 0.5);
  const remainingTarget = count - results.length;
  let singleAttempts = 0;
  let cursor = 0;
  while (results.length < count && singleAttempts < 500 && shuffledSinglePool.length > 0) {
    const gen = shuffledSinglePool[cursor % shuffledSinglePool.length];
    cursor++;
    singleAttempts++;
    const candidate = gen(`dyn-s-${Date.now()}-${singleAttempts}-${Math.random().toString(36).slice(2, 7)}`);

    const tagCount = usedTagsInThisTest.get(candidate.topicTag) || 0;
    const maxPerTag =
      shuffledSinglePool.length < remainingTarget
        ? Math.ceil(remainingTarget / shuffledSinglePool.length) + 1
        : 1;
    if (tagCount >= maxPerTag && singleAttempts < 320) {
      continue;
    }

    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && singleAttempts < 390) {
      continue;
    }

    seenSignatures.add(sig);
    usedTagsInThisTest.set(candidate.topicTag, tagCount + 1);
    results.push(candidate);
  }

  // Phase 3: Fisher-Yates shuffle so multi-select questions appear naturally throughout the exam
  for (let i = results.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [results[i], results[j]] = [results[j], results[i]];
  }
  return results;
}

export function getAllGeneratorPools(): {
  singles: { session: SessionScope; gen: GeneratorFn }[];
  multis: { session: SessionScope; gen: GeneratorFn }[];
} {
  const singles: { session: SessionScope; gen: GeneratorFn }[] = [
    ...SESSIONS_01_02_03_SINGLES.map((gen) => ({ session: 'Sessions 01–03' as const, gen })),
    ...SESSION_05_GENERATORS.map((gen) => ({ session: 'Session 05' as const, gen })),
    ...SESSION_04_GENERATORS.map((gen) => ({ session: 'Session 04' as const, gen })),
    ...SCHEDULE_1_GENERATORS.map((gen) => ({ session: 'Schedule 1' as const, gen })),
    ...PAYROLL_GENERATORS.map((gen) => ({ session: 'Payroll' as const, gen })),
    ...TAXATLAS_SINGLES.map((gen) => ({ session: 'Form 1040 & IRS' as const, gen })),
    ...EXTRA_TOPIC_SINGLES.map((item) => ({ session: item.session, gen: item.gen })),
  ];
  const multis: { session: SessionScope; gen: GeneratorFn }[] = [
    ...SESSIONS_01_02_03_MULTIS.map((gen) => ({ session: 'Sessions 01–03' as const, gen })),
    ...MULTI_SELECT_GENERATORS.map((m) => ({ session: m.session, gen: m.gen })),
    ...EXTRA_TOPIC_MULTIS.map((item) => ({ session: item.session, gen: item.gen })),
    ...TAXATLAS_MULTIS.map((gen) => ({ session: 'Form 1040 & IRS' as const, gen })),
  ];
  return { singles, multis };
}
