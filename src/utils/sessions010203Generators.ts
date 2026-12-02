import { PracticeQA } from '../data/practiceQuestionsData';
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

interface RawOption {
  textEn: string;
  textBn: string;
  isCorrect: boolean;
}

function makeSingle(
  id: string,
  topicTag: string,
  questionEn: string,
  questionBn: string,
  rawOptions: RawOption[],
  answerEn: string,
  answerBn: string,
  proSeriesTipEn: string,
  proSeriesTipBn: string
): PracticeQA {
  const shuffled = shuffle(rawOptions);
  return {
    id,
    session: 'Sessions 01–03',
    topicTag,
    questionEn,
    questionBn,
    options: shuffled.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.textEn,
      textBn: o.textBn,
    })),
    correctIndex: shuffled.findIndex((o) => o.isCorrect),
    isMultiSelect: false,
    answerEn,
    answerBn,
    proSeriesTipEn,
    proSeriesTipBn,
  };
}

function makeMulti(
  id: string,
  topicTag: string,
  questionEn: string,
  questionBn: string,
  rawOptions: RawOption[],
  answerEn: string,
  answerBn: string,
  proSeriesTipEn: string,
  proSeriesTipBn: string
): PracticeQA {
  const shuffled = shuffle(rawOptions);
  const correctIndices: number[] = [];
  shuffled.forEach((o, idx) => {
    if (o.isCorrect) correctIndices.push(idx);
  });
  return {
    id,
    session: 'Sessions 01–03',
    topicTag,
    questionEn,
    questionBn,
    options: shuffled.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.textEn,
      textBn: o.textBn,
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

export interface TaggedS010203Generator {
  topic: 'business-entities' | 'irs-representation' | 'forms-deadlines-tins' | 'w2-earned';
  gen: GeneratorFn;
}

export const SESSIONS_01_02_03_TAGGED_SINGLES: TaggedS010203Generator[] = [
  // 1. Session 01: Earned vs Unearned & W-2 vs 1099
  {
    topic: 'w2-earned',
    gen: (uid) => {
      const scenario = pick([
        {
          qEn: 'Freelancer doing independent contract work receives Form 1099. Is this income Payroll/W-2, and is it Earned or Unearned Income?',
          qBn: 'একজন ফ্রিল্যান্সার ইন্ডিপেন্ডেন্ট কন্ট্রাক্টর হিসেবে Form 1099 পেয়েছেন। এটি কি Payroll/W-2 এবং এটি কি Earned নাকি Unearned আয়?',
          rightEn: 'NOT Payroll (documented on 1099); it is Earned Income (active participation, subject to Self-Employment tax)',
          rightBn: 'Payroll নয় (1099-এ আসে); এটি Earned Income (সক্রিয় অংশগ্রহণ, Self-Employment ট্যাক্স প্রযোজ্য)',
          w1En: 'Payroll income reported on W-2; Unearned Income with no SE tax',
          w1Bn: 'Payroll আয় যা W-2-তে আসে; Unearned আয় যাতে SE ট্যাক্স নেই',
          w2En: 'Passive Unearned Income reported on Schedule E with 0% SE tax',
          w2Bn: 'Passive Unearned আয় যা Schedule E-তে যায়',
          w3En: 'Always Unearned Income that never qualifies for tax credits',
          w3Bn: 'সর্বদা Unearned আয় যা কখনোই ট্যাক্স ক্রেডিট দেয় না',
          ansEn: 'Independent contracting is Earned Income (not payroll) documented on Form 1099, subject to SE tax and helps qualify for earned-income credits.',
          ansBn: 'ইন্ডিপেন্ডেন্ট কন্ট্রাক্টরের আয় Payroll নয় (1099-এ আসে), তবে এটি Earned Income ও এতে SE ট্যাক্স দিতে হয়।',
        },
        {
          qEn: 'Which statement accurately describes Unearned Income (Interest, Dividends, IRA, Pensions, Social Security, Capital Gains) from Session 01?',
          qBn: 'Session 01 অনুযায়ী Unearned Income (Interest, Dividend, IRA, Pension, Social Security, Capital Gain) সম্পর্কে কোনটি সঠিক?',
          rightEn: 'Passive participation income — NO self-employment tax applies',
          rightBn: 'নিষ্ক্রিয় অংশগ্রহণ (Passive) আয় — কোনো Self-Employment ট্যাক্স লাগে না',
          rightSame: true,
          w1En: 'Active participation income subject to 15.3% self-employment tax',
          w1Bn: 'সক্রিয় আয় যাতে ১৫.৩% Self-Employment ট্যাক্স লাগে',
          w2En: 'Must always be paid through employer payroll on Form W-2',
          w2Bn: 'সবসময় নিয়োগকর্তার Payroll ও W-2-তে দেখাতে হয়',
          w3En: 'Counts as Earned Income for Social Security & Medicare payroll tax',
          w3Bn: 'Social Security ও Medicare পেরোল ট্যাক্সের জন্য Earned Income হিসেবে গণ্য হয়',
          ansEn: 'Unearned Income comes from passive participation (Interest, Dividends, IRA, Pensions, Social Security, Capital Gains) with NO self-employment tax.',
          ansBn: 'Unearned Income হলো প্যাসিভ আয় এবং এতে কোনো Self-Employment ট্যাক্স নেই।',
        },
      ]);
      return makeSingle(
        uid,
        'Session 01 · Earned vs. Unearned Income',
        scenario.qEn,
        scenario.qBn,
        [
          { textEn: scenario.rightEn, textBn: scenario.rightBn, isCorrect: true },
          { textEn: scenario.w1En, textBn: scenario.w1Bn, isCorrect: false },
          { textEn: scenario.w2En, textBn: scenario.w2Bn, isCorrect: false },
          { textEn: scenario.w3En, textBn: scenario.w3Bn, isCorrect: false },
        ],
        scenario.ansEn,
        scenario.ansBn,
        'Verify Earned vs. Unearned classification in Session 01 before calculating SE tax or EITC.',
        'SE ট্যাক্স বা EITC হিসাবের আগে আয় Earned নাকি Unearned তা যাচাই করুন।'
      );
    },
  },

  // 2. Session 01: Tax Schedules (C, E, F) & Calculation Pipeline
  {
    topic: 'forms-deadlines-tins',
    gen: (uid) => {
      const item = pick([
        {
          qEn: 'Which Form 1040 Schedule reports Rental Income and K-1 Income?',
          qBn: 'Rental Income এবং K-1 Income Form 1040-এর কোন শিডিউলে রিপোর্ট করা হয়?',
          ans: 'Schedule E',
          wrongs: ['Schedule C', 'Schedule F', 'Schedule B'],
        },
        {
          qEn: 'Which Form 1040 Schedule reports Farming Income?',
          qBn: 'কৃষি বা Farming Income Form 1040-এর কোন শিডিউলে রিপোর্ট করা হয়?',
          ans: 'Schedule F',
          wrongs: ['Schedule E', 'Schedule C', 'Schedule A'],
        },
        {
          qEn: 'In the Session 01 Tax Calculation Flow (Income → Adjustments → ___ → Deductions → Taxable Income), what sits directly after Adjustments?',
          qBn: 'Session 01-এর ট্যাক্স হিসাবের প্রবাহে Adjustments বিয়োগ করার পর সরাসরি কী পাওয়া যায়?',
          ans: 'Adjusted Gross Income (AGI)',
          wrongs: ['Refund or Amount Due', 'Tax Liability', 'Gross Business Revenue'],
        },
      ]);
      return makeSingle(
        uid,
        'Session 01 · Schedules & Tax Flow',
        item.qEn,
        item.qBn,
        [
          { textEn: item.ans, textBn: item.ans, isCorrect: true },
          ...item.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${item.ans}.`,
        `উত্তর: ${item.ans}।`,
        'Flow: Income − Adjustments = AGI − Deductions = Taxable Income → Tax − Credits = Tax Liability − Payments = Refund/Due.',
        'ধাপ: Income − Adjustments = AGI − Deductions = Taxable Income → Tax − Credits = Tax Liability − Payments = Refund/Due।'
      );
    },
  },

  // 3. Session 01: Who Files 1040 / 1040-SR / 1040-NR & Claiming Refund Below Threshold
  {
    topic: 'forms-deadlines-tins',
    gen: (uid) => {
      const branch = pick([
        {
          qEn: 'A taxpayer age 67 is a U.S. Citizen with Worldwide Income. Which personal tax form(s) may they file?',
          qBn: '৬৭ বছর বয়সী একজন U.S. নাগরিকের Worldwide Income আছে। তিনি কোন পার্সোনাল ট্যাক্স ফর্ম ফাইল করতে পারেন?',
          right: 'Form 1040 or Form 1040-SR (Age 65 or older)',
          wrongs: ['Form 1040-NR only', 'Form 1120-S', 'Form 1065'],
          tip: 'U.S. Citizens & Resident Aliens report Worldwide Income on Form 1040 or 1040-SR (65+); Nonresident Aliens file 1040-NR on U.S.-source income.',
        },
        {
          qEn: 'If an individual’s Gross Income is below the mandatory filing threshold, can they still file Form 1040?',
          qBn: 'কারও Gross Income বাধ্যতামূলক ফাইলিং সীমার নিচে থাকলেও কি তিনি Form 1040 ফাইল করতে পারেন?',
          right: 'Yes — you may file even when not required in order to claim a refund',
          wrongs: [
            'No — IRS strictly forbids filing below threshold',
            'Only if they file Form 1040-NR instead',
            'Only if they also file Form 2848',
          ],
          tip: 'Session 01 Slide 9: Filing requirement depends on Status, Age, Gross Income, Dependency & SE Income — you may always file to claim a refund.',
        },
      ]);
      return makeSingle(
        uid,
        'Session 01 · Filing Rules & Forms',
        branch.qEn,
        branch.qBn,
        [
          { textEn: branch.right, textBn: branch.right, isCorrect: true },
          ...branch.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${branch.right}.`,
        `উত্তর: ${branch.right}।`,
        branch.tip,
        branch.tip
      );
    },
  },

  // 4. Session 02: Entity Conversion Path (Form 8832 -> Form 2553)
  {
    topic: 'business-entities',
    gen: (uid) => {
      const target = pick([
        {
          qEn: 'In Session 02’s Entity Conversion flow, which IRS form converts an LLC (SMLLC or MMLLC) to be taxed as a Corporation?',
          qBn: 'Session 02-এর কনভার্শন ফ্লো অনুযায়ী, একটি LLC (SMLLC/MMLLC)-কে Corporation হিসেবে ট্যাক্স করার জন্য কোন ফর্ম ব্যবহার হয়?',
          ans: 'Form 8832 (Entity Classification Election)',
          wrongs: ['Form 2553', 'Form 2848', 'Form 9465'],
          ansEn: 'Form 8832 elects Corporate tax treatment for an LLC; Form 2553 then elects S-Corp status.',
          ansBn: 'LLC থেকে Corporation করতে Form 8832 এবং Corporation থেকে S-Corp করতে Form 2553 লাগে।',
        },
        {
          qEn: 'Which IRS form elects S-Corporation (Form 1120-S) tax treatment for an eligible Corporation / LLC?',
          qBn: 'যোগ্য Corporation বা LLC-কে S-Corporation (Form 1120-S) হিসেবে ইলেক্ট করতে কোন IRS ফর্ম জমা দিতে হয়?',
          ans: 'Form 2553',
          wrongs: ['Form 8832', 'Form 8821', 'Form 656'],
          ansEn: 'Form 2553 is used to elect S-Corporation status (LLC → [8832] → Corp → [2553] → S-Corp).',
          ansBn: 'S-Corp ইলেকশনের জন্য Form 2553 ব্যবহার করা হয়।',
        },
      ]);
      return makeSingle(
        uid,
        'Session 02 · Entity Conversion (8832 / 2553)',
        target.qEn,
        target.qBn,
        [
          { textEn: target.ans, textBn: target.ans, isCorrect: true },
          ...target.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        target.ansEn,
        target.ansBn,
        'Remember: LLC —[Form 8832]→ Corporation —[Form 2553]→ S-Corporation.',
        'মনে রাখুন: LLC —[Form 8832]→ Corporation —[Form 2553]→ S-Corp।'
      );
    },
  },

  // 5. Session 02: Entity Tax Returns & Due Dates (Original & Extended)
  {
    topic: 'business-entities',
    gen: (uid) => {
      const entity = pick([
        {
          name: 'MMLLC (Partnership) — Form 1065',
          orig: 'March 15 (15th day of 3rd month) · Extended: September 15',
          wrongs: [
            'April 15 · Extended: October 15',
            'January 31 · Extended: April 15',
            'May 15 · Extended: November 15',
          ],
        },
        {
          name: 'S-Corporation — Form 1120-S',
          orig: 'March 15 (15th day of 3rd month) · Extended: September 15',
          wrongs: [
            'April 15 · Extended: October 15',
            'June 15 · Extended: December 15',
            'January 31 · Extended: July 31',
          ],
        },
        {
          name: 'Calendar-Year C-Corporation — Form 1120',
          orig: 'April 15 (15th day of 4th month) · Extended: October 15 (June 30 FY due Sept 15)',
          wrongs: [
            'March 15 · Extended: September 15',
            'February 15 · Extended: August 15',
            'May 15 · Extended: November 15',
          ],
        },
        {
          name: 'SMLLC (Schedule C / E / F on Form 1040)',
          orig: 'April 15 · Extended: October 15',
          wrongs: [
            'March 15 · Extended: September 15',
            'March 31 · Extended: September 30',
            'June 15 · Extended: December 15',
          ],
        },
      ]);
      return makeSingle(
        uid,
        'Session 02 · Business Return Deadlines',
        `What are the Original and Extended filing due dates for a calendar-year ${entity.name}?`,
        `ক্যালেন্ডার-ইয়ার ${entity.name}-এর মূল ডেডলাইন (Original Due Date) ও এক্সটেনশন ডেডলাইন কোনটি?`,
        [
          { textEn: entity.orig, textBn: entity.orig, isCorrect: true },
          ...entity.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${entity.orig}.`,
        `উত্তর: ${entity.orig}।`,
        '1065 & 1120-S = March 15 / Sept 15. SMLLC & Calendar 1120 = April 15 / Oct 15 (Exception: June 30 year-end C-Corp due Sept 15).',
        '1065 ও 1120-S = মার্চ ১৫ / সেপ্ট ১৫; SMLLC ও ক্যালেন্ডার 1120 = এপ্রিল ১৫ / অক্টো ১৫।'
      );
    },
  },

  // 6. Session 02: Entity Pros & Cons (21% C-Corp Rate, Double Taxation, S-Corp SE Savings, Reasonable Comp)
  {
    topic: 'business-entities',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'What is the fixed Federal corporate income tax rate and major tax drawback of a C-Corporation (Form 1120)?',
          qBn: 'C-Corporation (Form 1120)-এর ফিক্সড কর্পোরেট ট্যাক্স রেট কত এবং প্রধান ট্যাক্স অসুবিধা কী?',
          right: '21% fixed corporate tax rate; Drawback: Double Taxation',
          wrongs: [
            '15.3% fixed tax rate; Drawback: Only U.S. Citizens allowed',
            '10%–37% pass-through brackets; Drawback: Self-Employment tax on distributions',
            '25% fixed rate; Drawback: Reported directly on Schedule C',
          ],
          tip: 'C-Corp benefits: stronger limited liability, fixed 21% rate, diverse shareholders. Drawbacks: Double Taxation + separate Form 1120.',
        },
        {
          qEn: 'What is a key benefit AND two key restrictions of an S-Corporation (Form 1120-S)?',
          qBn: 'S-Corporation (Form 1120-S)-এর প্রধান সুবিধা এবং দুটি মূল শর্ত কী?',
          right: 'No 15.3% SE tax on distributions; only U.S. Citizens/Green Card holders as shareholders + Reasonable Compensation required',
          wrongs: [
            '21% fixed corporate rate; Double Taxation applies on all profits',
            'No separate business tax return needed; reports on Schedule C',
            'Unlimited foreign shareholders allowed; no payroll tax required on owner wages',
          ],
          tip: 'S-Corp saves 15.3% SE tax on distributions, but requires Reasonable Compensation (payroll W-2), Form 1120-S, limited shareholders, and U.S. Citizen/GC owners.',
        },
        {
          qEn: 'How are SMLLC vs. Qualified Joint Venture vs. LP/LLP taxed federally?',
          qBn: 'ফেডারেল ট্যাক্সে SMLLC, Qualified Joint Venture এবং LP/LLP কোন রিটার্ন ফাইল করে?',
          right: 'SMLLC & Qualified Joint Venture → Schedule C (1040); LP / LLP / MMLLC → Form 1065 (Partnership)',
          wrongs: [
            'SMLLC & LP → Form 1120; Qualified Joint Venture → Form 1065',
            'All LLCs regardless of members → Form 1120-S',
            'LLP & Qualified Joint Venture → Form 1120-S',
          ],
          tip: 'Disregarded SMLLC & Qualified Joint Venture use Schedule C; multi-member LLC, Partnership, LP & LLP default to Form 1065.',
        },
      ]);
      return makeSingle(
        uid,
        'Session 02 · Entity Pros, Cons & Mapping',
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

  // 7. Session 02: Business vs Hobby & Contractor vs Business
  {
    topic: 'business-entities',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'Under the Session 02 Business vs. Hobby comparison, what profit frequency & operational records distinguish a Business from a Hobby?',
          qBn: 'Session 02 অনুযায়ী Business ও Hobby আলাদা করার জন্য কয় বছরের মধ্যে লাভ থাকতে হয় এবং কী ধরনের রেকর্ড লাগে?',
          right: 'Profit-making goal, Profit in 3 out of 5 years, and Separate bank account, bookkeeping & payroll (can claim expenses/losses)',
          wrongs: [
            'Profit in 1 out of 10 years and personal checking account mixed with business funds',
            'Hobby allows claiming unlimited Schedule C losses without profit motive',
            'Profit in 5 consecutive years mandatory with no bookkeeping needed',
          ],
          tip: 'Business: Profit motive, separate bank account/bookkeeping, 3-in-5 years profit rule, can claim business expenses & losses.',
        },
        {
          qEn: 'Why might a tax pro sometimes advise keeping a taxpayer as a Freelancer rather than converting immediately to an S-Corp?',
          qBn: 'কখন একজন ট্যাক্স প্রো ফ্রিল্যান্সারকে S-Corp-এ কনভার্ট না করে ফ্রিল্যান্সার রাখার পরামর্শ দিতে পারেন?',
          right: 'When the taxpayer needs Earned Income (e.g., to qualify for earned-income tax credits)',
          wrongs: [
            'Because freelancers never file tax returns or pay Self-Employment tax',
            'Because S-Corp distributions are taxed at double taxation of 21%',
            'Because freelancers automatically receive Form K-1 instead of 1099-NEC',
          ],
          tip: 'Session 02 Slide 13: Freelancers get 1099-NEC/MISC under SSN; converting to S-Corp saves SE tax via distributions, unless client needs Earned Income.',
        },
        {
          qEn: 'Which set of information is revealed by the Prior-Year Business Tax Return AND required Current Financial Statements?',
          qBn: 'পূর্ববর্তী বছরের বিজনেস রিটার্ন ও চলতি বছরের ফিন্যান্সিয়াল স্টেটমেন্ট থেকে কোন তথ্যগুলো পাওয়া যায়?',
          right: 'Entity type, EIN, Owners %, Depreciation schedules, Carryforward losses, Prior elections + P&L (Rev/Exp/Net) & Balance Sheet (Assets/Liab/Equity)',
          wrongs: [
            'Only the client’s personal SSN and Form 1040-SR eligibility',
            'Only bank routing numbers without any assets or carryforwards',
            'Form 8821 CAF number and CP2000 audit notice resolution only',
          ],
          tip: 'Always check Prior-Year Return (Entity, EIN, Ownership %, Depreciation, Carryforwards, Elections) plus P&L & Balance Sheet.',
        },
      ]);
      return makeSingle(
        uid,
        'Session 02 · Hobby Test & Client Intake',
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

  // 8. Session 03: Representation Rights (Unlimited vs Limited & Circular 230)
  {
    topic: 'irs-representation',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'Which tax professionals hold UNLIMITED Representation Rights before the IRS (Session 03 / EA Part 3)?',
          qBn: 'Session 03 (EA Part 3) অনুযায়ী কাদের IRS-এর সামনে Unlimited Representation Rights আছে?',
          right: 'Enrolled Agents (EAs), CPAs, and Attorneys',
          wrongs: [
            'Unenrolled tax preparers with only a PTIN',
            'Any bookkeeper who files Form 9465',
            'All payroll clerks holding an EIN',
          ],
          tip: 'EA, CPA, and Attorney have Unlimited Representation Rights; Unenrolled Preparers have Limited Representation Rights.',
        },
        {
          qEn: 'How does EA Part 3 (IRS Representation, Practice & Procedures) differ from Part 1 and Part 2?',
          qBn: 'EA Part 3 (Representation, Practice & Procedures) কীভাবে Part 1 এবং Part 2 থেকে আলাদা?',
          right: 'Part 1 & 2 teach what to report; Part 3 teaches how to help clients AFTER the return is filed (notices, audits, appeals, collections)',
          wrongs: [
            'Part 3 only covers corporate depreciation on Form 1120',
            'Part 3 is exclusively for preparing Form W-2 and FUTA Form 940',
            'Part 3 replaces Circular 230 ethics with state sales tax filing',
          ],
          tip: 'Part 3 covers Practice Before IRS, Circular 230, Due Diligence, Written Advice, Penalties/Sanctions, Taxpayer Rights, Appeals & Collections.',
        },
      ]);
      return makeSingle(
        uid,
        'Session 03 · EA Part 3 & Representation Rights',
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

  // 9. Session 03: Core Practitioner Forms (2848, 8821, 9465, 656, 843, 911)
  {
    topic: 'irs-representation',
    gen: (uid) => {
      const formQ = pick([
        {
          purpose: 'Power of Attorney (authorizes practitioner to represent & speak to the IRS on client’s behalf)',
          purposeBn: 'Power of Attorney (ক্লায়েন্টের পক্ষে IRS-এ প্রতিনিধিত্ব ও কথা বলার ক্ষমতা)',
          ans: 'Form 2848',
          wrongs: ['Form 8821', 'Form 9465', 'Form 656'],
        },
        {
          purpose: 'Tax Information Authorization (inspect/receive confidential IRS tax info WITHOUT representation rights)',
          purposeBn: 'Tax Information Authorization (প্রতিনিধিত্ব ছাড়া শুধু গোপন তথ্য/ট্রান্সক্রিপ্ট দেখার অনুমতি)',
          ans: 'Form 8821',
          wrongs: ['Form 2848', 'Form 843', 'Form 911'],
        },
        {
          purpose: 'Installment Agreement Request (monthly payment plan when client owes balance due)',
          purposeBn: 'Installment Agreement (বকেয়া ট্যাক্স কিস্তিতে পরিশোধের আবেদন)',
          ans: 'Form 9465',
          wrongs: ['Form 656', 'Form 2848', 'Form 911'],
        },
        {
          purpose: 'Offer in Compromise (settle IRS tax debt for less than full balance owed)',
          purposeBn: 'Offer in Compromise (কম টাকায় বকেয়া ট্যাক্স দায় নিষ্পত্তির আবেদন)',
          ans: 'Form 656',
          wrongs: ['Form 9465', 'Form 843', 'Form 8821'],
        },
        {
          purpose: 'Penalty Abatement / Claim for Refund',
          purposeBn: 'Penalty Abatement (পেনাল্টি মওকুফ বা রিফান্ডের আবেদন)',
          ans: 'Form 843',
          wrongs: ['Form 911', 'Form 656', 'Form 2848'],
        },
        {
          purpose: 'Request for Taxpayer Advocate Service Assistance',
          purposeBn: 'Taxpayer Advocate Service-এর সহায়তার আবেদন',
          ans: 'Form 911',
          wrongs: ['Form 843', 'Form 8821', 'Form 9465'],
        },
      ]);
      return makeSingle(
        uid,
        'Session 03 · Practitioner Forms',
        `Which IRS form is used for: ${formQ.purpose}?`,
        `কোন কাজে কোন IRS ফর্ম ব্যবহার করা হয়: ${formQ.purposeBn}?`,
        [
          { textEn: formQ.ans, textBn: formQ.ans, isCorrect: true },
          ...formQ.wrongs.map((w) => ({ textEn: w, textBn: w, isCorrect: false })),
        ],
        `Answer: ${formQ.ans} (${formQ.purpose}).`,
        `উত্তর: ${formQ.ans} (${formQ.purposeBn})।`,
        'Six key EA Part 3 forms: 2848 (POA), 8821 (Info Auth), 9465 (Installment), 656 (OIC), 843 (Abatement), 911 (Taxpayer Advocate).',
        '৬টি মূল ফর্ম: 2848 (POA), 8821 (Info Auth), 9465 (কিস্তি), 656 (OIC), 843 (পেনাল্টি মওকুফ), 911 (অ্যাডভোকেট)।'
      );
    },
  },

  // 10. Session 03: Online POA, Form 2848 Required Info, CNC Status & CP2000 Workflow
  {
    topic: 'irs-representation',
    gen: (uid) => {
      const q = pick([
        {
          qEn: 'Which Representative items & Signatures are required to complete Form 2848 (Power of Attorney)?',
          qBn: 'Form 2848 প্রস্তুত করতে প্র্যাকটিশনারের কোন তথ্য এবং কার কার স্বাক্ষর লাগে?',
          right: 'Representative Name, PTIN, CAF Number, Address, Phone + Tax Matters (e.g., 1040 – 2024) + BOTH Taxpayer & Representative signatures',
          wrongs: [
            'Only Representative signature and client’s bank account number (no CAF needed)',
            'Only Taxpayer signature; Representative never signs Form 2848',
            'Form 8832 and Form 2553 attached instead of PTIN or CAF Number',
          ],
          tip: 'Paper Form 2848: Prepare → Client signs → Rep signs → Submit via Fax/Upload/Mail → Processed → Contact IRS.',
        },
        {
          qEn: 'How does Electronic / Online POA Authorization work using the IRS Tax Pro Account?',
          qBn: 'IRS Tax Pro Account-এর মাধ্যমে অনলাইন POA অনুমোদন কীভাবে কাজ করে?',
          right: 'Tax Pro creates request in Tax Pro Account → Client gets notification → Client logs into IRS Online Account & approves → Representative gains authority',
          wrongs: [
            'Tax Pro mails paper to the client’s employer payroll office for W-2 approval',
            'Client calls Practitioner Priority Service to obtain a new EIN first',
            'Tax Pro approves the request themselves without notifying the client',
          ],
          tip: 'Modern IRS Tools: IRS Online Account (Taxpayer), IRS Tax Pro Account (Practitioner), TDS, CAF System, Practitioner Priority Service (PPS).',
        },
        {
          qEn: 'A client receives an IRS CP2000 notice and also owes taxes they cannot pay. What are the proper CP2000 step order & balance-due options?',
          qBn: 'ক্লায়েন্ট CP2000 নোটিশ পেলে প্রথম ধাপ কী এবং ট্যাক্স পরিশোধে অক্ষম হলে কোন কোন বিকল্প আছে?',
          right: 'Prepare/file Form 2848 FIRST before contacting IRS with supporting docs; Balance-due options include Installment Agreement, OIC, Penalty Abatement, or Currently Not Collectible (CNC) status',
          wrongs: [
            'Call the IRS immediately without Form 2848 and re-file Form 1120-S',
            'Ignore the CP2000 until Currently Not Collectible status expires after 5 years',
            'Use Form 8821 to negotiate an Offer in Compromise without client signature',
          ],
          tip: 'Never contact IRS on a client’s CP2000 until Form 2848 authorization is signed & recorded; cannot-pay options = Installment, OIC, Penalty Abatement, or CNC.',
        },
      ]);
      return makeSingle(
        uid,
        'Session 03 · Form 2848, Tools & CP2000',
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
];

export const SESSIONS_01_02_03_TAGGED_MULTIS: TaggedS010203Generator[] = [
  {
    topic: 'business-entities',
    gen: (uid) =>
      makeMulti(
        uid,
        'Session 02 · Multi-Select (Entities & Deadlines)',
        'Which statements accurately reflect Session 02 Business Entity & Deadline rules? Select ALL that apply.',
        'Session 02-এর বিজনেস এনটিটি ও ডেডলাইন নিয়ম অনুযায়ী নিচের কোনগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        [
          {
            textEn: 'MMLLC (Form 1065) & S-Corporation (Form 1120-S) share an original due date of March 15 (extended Sept 15)',
            textBn: 'MMLLC (1065) ও S-Corp (1120-S)-এর মূল ডেডলাইন মার্চ ১৫ (এক্সটেনশন সেপ্ট ১৫)',
            isCorrect: true,
          },
          {
            textEn: 'Form 8832 converts an LLC to Corporation taxation, while Form 2553 elects S-Corporation status',
            textBn: 'Form 8832 LLC-কে Corporation করে এবং Form 2553 S-Corporation ইলেকশন দেয়',
            isCorrect: true,
          },
          {
            textEn: 'S-Corp owners must receive Reasonable Compensation and only U.S. Citizens or Green Card holders can be shareholders',
            textBn: 'S-Corp মালিকদের Reasonable Compensation দিতে হয় এবং শুধু U.S. নাগরিক বা গ্রিন কার্ড হোল্ডার শেয়ারহোল্ডার হতে পারেন',
            isCorrect: true,
          },
          {
            textEn: 'C-Corporations avoid double taxation and automatically pay 0% corporate tax on retained profits',
            textBn: 'C-Corp-এ কোনো ডাবল ট্যাক্সেশন নেই এবং কর্পোরেট ট্যাক্স রেট ০%',
            isCorrect: false,
          },
        ],
        'March 15/Sept 15 for 1065 & 1120-S, Forms 8832/2553 conversion path, and S-Corp citizen/GC + reasonable compensation rules are all correct.',
        '১০৬৫ ও ১১২০-এস-এর ডেডলাইন মার্চ ১৫, ৮৮৩২/২৫৫৩ রূপান্তর ধাপ এবং S-Corp-এর নাগরিক/গ্রিন কার্ড ও Reasonable Compensation নিয়ম সঠিক।',
        'Note: C-Corps face a fixed 21% corporate tax rate AND Double Taxation.',
        'মনে রাখুন: C-Corp-এ ২১% ফিক্সড রেট ও Double Taxation থাকে।'
      ),
  },
  {
    topic: 'irs-representation',
    gen: (uid) =>
      makeMulti(
        uid,
        'Session 03 · Multi-Select (Representation & Forms)',
        'Which statements accurately reflect Session 03 (EA Part 3) IRS Representation & Form rules? Select ALL that apply.',
        'Session 03 (EA Part 3)-এর IRS রিপ্রেজেন্টেশন ও ফর্ম অনুযায়ী নিচের কোনগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।',
        [
          {
            textEn: 'Enrolled Agents (EAs), CPAs, and Attorneys hold Unlimited Representation Rights before the IRS',
            textBn: 'Enrolled Agent (EA), CPA ও Attorney-দের Unlimited Representation Rights আছে',
            isCorrect: true,
          },
          {
            textEn: 'Form 2848 grants Power of Attorney (requires PTIN, CAF Number & both signatures), while Form 8821 only grants Tax Information access',
            textBn: 'Form 2848 পাওয়ার অব অ্যাটর্নি দেয় (PTIN, CAF ও উভয়ের স্বাক্ষর লাগে), আর Form 8821 শুধু তথ্য দেখার অনুমতি দেয়',
            isCorrect: true,
          },
          {
            textEn: 'Balance-due relief options include Installment Agreement (9465), Offer in Compromise (656), Penalty Abatement (843), and CNC status',
            textBn: 'বকেয়া ট্যাক্স সমাধানে Form 9465, Form 656, Form 843 অথবা Currently Not Collectible (CNC) স্ট্যাটাস নেওয়া যায়',
            isCorrect: true,
          },
          {
            textEn: 'Unenrolled preparers can automatically handle all Appeals and Collections with Form 8821 alone',
            textBn: 'Unenrolled প্রিপেয়ারাররা শুধু Form 8821 দিয়েই সব Appeals ও Collections পরিচালনা করতে পারেন',
            isCorrect: false,
          },
        ],
        'EA/CPA/Attorney unlimited rights, 2848 vs 8821 distinction, and the four balance-due relief paths (9465/656/843/CNC) are all correct.',
        'EA/CPA/Attorney আনলিমিটেড অধিকার, 2848 বনাম 8821 পার্থক্য এবং বকেয়া সমাধানের ৪টি পথ সঠিক।',
        'Unenrolled preparers hold Limited Representation Rights only; Form 8821 never grants representation authority.',
        'Unenrolled প্রিপেয়ারারদের অধিকার সীমিত এবং Form 8821 প্রতিনিধিত্বের ক্ষমতা দেয় না।'
      ),
  },
  {
    topic: 'forms-deadlines-tins',
    gen: (uid) =>
      makeMulti(
        uid,
        'Sessions 01–02 · Multi-Select (Schedules, Hobby & Intake)',
        'Which statements about Personal Tax Schedules & Business vs. Hobby / Intake are TRUE? Select ALL that apply.',
        'Session 01–02 অনুযায়ী ট্যাক্স শিডিউল, Business vs Hobby এবং ক্লায়েন্ট ইনটেক সম্পর্কে কোন তথ্যগুলো সত্য?',
        [
          {
            textEn: 'Schedule C reports Business Income, Schedule E reports Rental & K-1 Income, and Schedule F reports Farming Income',
            textBn: 'Schedule C ব্যবসা আয়, Schedule E রেন্টাল/K-1 আয় এবং Schedule F কৃষি আয় রিপোর্ট করে',
            isCorrect: true,
          },
          {
            textEn: 'A Business expects profit in 3 out of 5 years and maintains separate bank/bookkeeping records, unlike a Hobby',
            textBn: 'ব্যবসার ক্ষেত্রে ৩/৫ বছরে লাভের লক্ষ্য এবং আলাদা ব্যাংক হিসাব ও হিসাবরক্ষণ থাকে, যা Hobby-তে থাকে না',
            isCorrect: true,
          },
          {
            textEn: 'Both a Prior-Year Tax Return (EIN, carryforwards, depreciation) and P&L + Balance Sheet are needed for business return prep',
            textBn: 'বিজনেস রিটার্নের জন্য আগের বছরের রিটার্ন এবং P&L ও Balance Sheet উভয়ই প্রয়োজন',
            isCorrect: true,
          },
          {
            textEn: 'Unearned Income (Interest, Dividends, Capital Gains) is always subject to 15.3% Self-Employment tax',
            textBn: 'Unearned Income (Interest, Dividend, Capital Gain)-এর ওপর সবসময় ১৫.৩% SE ট্যাক্স দিতে হয়',
            isCorrect: false,
          },
        ],
        'Schedule C/E/F mapping, 3-in-5 years Hobby rule, and Prior-Year Return + P&L/Balance Sheet intake are all true.',
        'Schedule C/E/F, ৩/৫ বছরের Hobby নিয়ম এবং আগের রিটার্ন + P&L/Balance Sheet সংগ্রহের নিয়মগুলো সঠিক।',
        'Unearned income (Passive participation) is NOT subject to Self-Employment tax.',
        'Unearned income-এ কোনো Self-Employment ট্যাক্স লাগে না।'
      ),
  },
];

export const SESSIONS_01_02_03_SINGLES: GeneratorFn[] = SESSIONS_01_02_03_TAGGED_SINGLES.map(
  (t) => t.gen
);

export const SESSIONS_01_02_03_MULTIS: GeneratorFn[] = SESSIONS_01_02_03_TAGGED_MULTIS.map(
  (t) => t.gen
);
