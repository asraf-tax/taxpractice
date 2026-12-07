export type ScheduleGroupId =
  | 'core-numbered'
  | 'lettered-source'
  | 'se-family-credits'
  | 'flow-through';

export interface ScheduleAnatomyRow {
  partOrLine: string;
  titleEn: string;
  roleEn: string;
  roleBn: string;
}

export interface ScheduleConnectionRef {
  label: string;
  targetScheduleId?: string;
  exactLine: string;
  detailEn: string;
  detailBn: string;
}

export interface ScheduleDeepItem {
  id: string;
  code: string;
  group: ScheduleGroupId;
  groupLabelEn: string;
  officialTitleEn: string;
  titleBn: string;
  shortRoleEn: string;
  ircAuthority: string;
  primary1040Target: string;
  purposeEn: string;
  purposeBn: string;
  whenRequiredEn: string[];
  whenRequiredBn: string[];
  keyPartsAndLines: ScheduleAnatomyRow[];
  flowsFrom: ScheduleConnectionRef[];
  flowsInto: ScheduleConnectionRef[];
  sourceDocuments: { doc: string; useEn: string; useBn: string }[];
  workedCase: {
    titleEn: string;
    titleBn: string;
    scenarioEn: string;
    scenarioBn: string;
    mathStepsEn: string[];
    mathStepsBn: string[];
    finalPlacementEn: string;
    finalPlacementBn: string;
  };
  commonTrapsEn: string[];
  commonTrapsBn: string[];
  termNotes: { term: string; meaningEn: string; meaningBn: string }[];
}

export const SCHEDULE_GROUPS: {
  id: ScheduleGroupId;
  labelEn: string;
  labelBn: string;
  summaryEn: string;
  summaryBn: string;
}[] = [
  {
    id: 'core-numbered',
    labelEn: '1. Form 1040 Core Numbered (1, 2, 3)',
    labelBn: '১. Form 1040-এর প্রধান ৩টি Numbered Schedule',
    summaryEn:
      'Summary bridges attached right behind Form 1040: they roll up extra income, adjustments, additional taxes, and nonrefundable/refundable credits.',
    summaryBn:
      'এগুলো Form 1040-এর পেছনে মূল সেতু হিসেবে কাজ করে—অতিরিক্ত আয়, ছাড়, বাড়তি ট্যাক্স এবং ক্রেডিট একত্র করে ১০৪০-এ পাঠায়।',
  },
  {
    id: 'lettered-source',
    labelEn: '2. Income & Deduction Lettered (A, B, C, D, E, F)',
    labelBn: '২. আয় ও ডিডাকশন ভিত্তিক ৬টি Lettered Schedule',
    summaryEn:
      'Detailed worksheets for itemized deductions, interest/dividends, sole-prop businesses, capital assets, rentals/pass-throughs, and farming.',
    summaryBn:
      'আইটেমাইজড ডিডাকশন, সুদ/ডিভিডেন্ড, ব্যবসা, মূলধনী লাভ-ক্ষতি, ভাড়া/K-1 ও কৃষি আয়ের বিস্তারিত হিসাব এখানে হয়।',
  },
  {
    id: 'se-family-credits',
    labelEn: '3. SE Tax & Family Credits (SE, 8812, EIC)',
    labelBn: '৩. SE ট্যাক্স ও ফ্যামিলি ক্রেডিট (SE, 8812, EIC)',
    summaryEn:
      'Calculates 15.3% Self-Employment tax (splitting 100% tax to Schedule 2 and 50% deduction to Schedule 1), Child Tax Credit, and Earned Income Credit.',
    summaryBn:
      '১৫.৩% SE ট্যাক্স (Schedule 2 + Schedule 1 Line 15), চাইল্ড ট্যাক্স ক্রেডিট (8812) এবং আর্নড ইনকাম ক্রেডিট (EIC) হিসাব করে।',
  },
  {
    id: 'flow-through',
    labelEn: '4. Third-Party Flow-Through Statements (K-1, Q)',
    labelBn: '৪. বাইরে থেকে আসা Flow-Through স্টেটমেন্ট (K-1, Q)',
    summaryEn:
      'Issued by Partnerships (1065), S-Corps (1120-S), Estates/Trusts (1041), or REMICs so individual owners report their exact share on Form 1040.',
    summaryBn:
      'ব্যবসা, এস্টেট বা মর্টগেজ ট্রাস্ট থেকে মালিকের অংশের আয়/ক্ষতির স্টেটমেন্ট যা পরে Schedule E, B, D ও SE-তে যায়।',
  },
];

export const ALL_14_SCHEDULES: ScheduleDeepItem[] = [
  // =========================================================================
  // 1. SCHEDULE 1
  // =========================================================================
  {
    id: 'sch-1',
    code: 'Schedule 1',
    group: 'core-numbered',
    groupLabelEn: 'Form 1040 Core Numbered',
    officialTitleEn: 'Additional Income and Adjustments to Income',
    titleBn: 'অতিরিক্ত আয় (Part I) ও আয় থেকে সমন্বয়/ছাড় (Part II)',
    shortRoleEn: 'Part I → 1040 Line 8 | Part II → 1040 Line 10 (AGI)',
    ircAuthority: 'IRC §61, §62, §162, §219, §221, §223 · IRS Form 1040 Schedule 1 Instructions',
    primary1040Target: '1040 Line 8 & Line 10',
    purposeEn:
      'Acts as the dual gateway for Form 1040: Part I (Lines 1–10) collects every taxable income item outside W-2 wages, interest, dividends, retirement, SS, and capital gains; Part II (Lines 11–26) subtracts above-the-line adjustments to arrive at Adjusted Gross Income (AGI).',
    purposeBn:
      'Schedule 1 Form 1040-এর দুটি গুরুত্বপূর্ণ প্রবেশদ্বার: Part I-এ W-2/সুদ/ডিভিডেন্ডের বাইরের অতিরিক্ত আয় জমা হয়ে Line 8-এ যায়, আর Part II-এ Above-the-line ছাড় বাদ দিয়ে AGI (Line 10 → 11a) বের করা হয়।',
    whenRequiredEn: [
      'Taxpayer has business income (Schedule C), rental/K-1 income (Schedule E), farm income (Schedule F), unemployment (1099-G), gambling (W-2G), or taxable 1099-K/canceled debt.',
      'Taxpayer qualifies for above-the-line deductions such as Pre-K–12 Educator Expenses (Line 11), HSA (Line 13), half of SE tax (Line 15), SE Health Insurance (Line 17), Traditional IRA (Line 20), or Student Loan Interest (Line 21).',
    ],
    whenRequiredBn: [
      'Schedule C, E, F, বেকার ভাতা (1099-G), জুয়া (W-2G) বা অন্যান্য অতিরিক্ত আয় থাকলে Part I লাগে।',
      'Pre-K–12 শিক্ষক খরচ (Line 11), HSA, SE ট্যাক্সের অর্ধেক, SE স্বাস্থ্য বিমা, Traditional IRA বা স্টুডেন্ট লোন সুদ বাদ দিতে Part II লাগে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Before Line 1 (Checkbox)',
        titleEn: 'Personal-Item 1099-K Loss / Error Amount',
        roleEn: 'Prevents non-taxable personal 1099-K amounts (sold at a loss or gift/reimbursement) from inflating taxable income.',
        roleBn: 'ব্যক্তিগত জিনিস লোকসানে বিক্রি বা ভুল 1099-K এলে করমুক্ত অংশ এখানে দেখিয়ে করযোগ্য হওয়া আটকানো হয়।',
      },
      {
        partOrLine: 'Part I · Lines 1–9 → Line 10',
        titleEn: 'Additional Income Roll-Up',
        roleEn: 'Combines Line 1 (State refund), 2a (Pre-2019 Alimony), 3 (Schedule C), 4 (Form 4797), 5 (Schedule E), 6 (Schedule F), 7 (Unemployment), and 8a–8z (NOL, Gambling, 1099-C, FEIE, Prizes).',
        roleBn: 'State refund, Schedule C/E/F, Unemployment, Gambling ও অন্যান্য আয় যোগ করে Line 10 বের করে যা 1040 Line 8-এ যায়।',
      },
      {
        partOrLine: 'Part II · Lines 11–25 → Line 26',
        titleEn: 'Adjustments to Income (Above-the-Line)',
        roleEn: 'Subtracts Educator ($350; $700 MFJ, Pre-K–12 + Coaches; excess → Sch A), HSA (8889), 50% SE tax (from Schedule SE), SEP/SIMPLE/IRA, SE Health, CD Penalty, Pre-2019 Alimony paid, and Student Loan Interest (up to $2,500) BEFORE AGI.',
        roleBn: 'Standard বা Itemized ডিডাকশন নেওয়া হোক বা না হোক, এই ছাড়গুলো সরাসরি Gross Income কমিয়ে AGI নিচে নামায়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Schedule C (Line 31)',
        targetScheduleId: 'sch-c',
        exactLine: 'Schedule 1 Line 3',
        detailEn: 'Net sole-proprietorship or SMLLC profit/loss flows straight to Schedule 1 Line 3.',
        detailBn: 'ব্যবসার নিট লাভ বা ক্ষতি Schedule C থেকে Schedule 1 Line 3-এ আসে।',
      },
      {
        label: 'Schedule E (Line 26 / 41)',
        targetScheduleId: 'sch-e',
        exactLine: 'Schedule 1 Line 5',
        detailEn: 'Rental, royalty, K-1, and REMIC Schedule Q net totals flow into Schedule 1 Line 5.',
        detailBn: 'বাড়িভাড়া, K-1 ও Schedule Q-এর নিট আয় Schedule E হয়ে Line 5-এ আসে।',
      },
      {
        label: 'Schedule F (Line 34)',
        targetScheduleId: 'sch-f',
        exactLine: 'Schedule 1 Line 6',
        detailEn: 'Net farming profit/loss flows into Schedule 1 Line 6.',
        detailBn: 'কৃষি খামারের নিট লাভ বা ক্ষতি Schedule F হয়ে Line 6-এ আসে।',
      },
      {
        label: 'Schedule SE (Line 13)',
        targetScheduleId: 'sch-se',
        exactLine: 'Schedule 1 Part II Line 15',
        detailEn: 'The deductible 50% employer-equivalent portion of SE tax flows into Line 15.',
        detailBn: 'মোট SE ট্যাক্সের অর্ধেক (৫০%) ছাড় হিসেবে Schedule SE থেকে Line 15-এ আসে।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 8',
        exactLine: 'Schedule 1 Line 10 → 1040 Line 8',
        detailEn: 'Total Additional Income is added into Form 1040 Line 9 Total Income.',
        detailBn: 'Part I-এর মোট আয় Form 1040 Line 8-এ বসে এবং Line 9 মোট আয়ে যোগ হয়।',
      },
      {
        label: 'Form 1040 Line 10',
        exactLine: 'Schedule 1 Line 26 → 1040 Line 10',
        detailEn: 'Total Adjustments subtract from Line 9 Total Income to produce Line 11a AGI.',
        detailBn: 'Part II-এর মোট ছাড় Form 1040 Line 10-এ বসে Line 9 থেকে বাদ দিয়ে Line 11a AGI তৈরি করে।',
      },
    ],
    sourceDocuments: [
      { doc: '1099-G / W-2G / 1099-C / 1099-K', useEn: 'Feeds Part I Lines 1, 7, 8b, 8c, and Before Line 1', useBn: 'Part I-এর রিফান্ড, বেকার ভাতা, জুয়া, ঋণ মওকুফ ও 1099-K' },
      { doc: 'Schedules C, E, F & Form 4797', useEn: 'Feeds Part I Lines 3, 4, 5, and 6', useBn: 'ব্যবসা, সম্পদ বিক্রি, ভাড়া/K-1 ও কৃষি আয়' },
      { doc: '1098-E / 5498-SA / 5498 / Schedule SE', useEn: 'Feeds Part II Lines 13, 15, 20, and 21', useBn: 'স্টুডেন্ট লোন, HSA, 50% SE ট্যাক্স এবং IRA ছাড়' },
    ],
    workedCase: {
      titleEn: 'Freelancer with Unemployment + SE Deduction + Student Loan',
      titleBn: 'ফ্রিল্যান্সার + বেকার ভাতা + SE ছাড় + স্টুডেন্ট লোন',
      scenarioEn:
        'Rafi earned $30,000 net on Schedule C and $2,400 state unemployment (1099-G). His Schedule SE calculates $4,239 SE tax ($2,120 deductible half) and he paid $1,500 Student Loan interest (1098-E).',
      scenarioBn:
        'রাফির Schedule C নিট লাভ $30,000 ও বেকার ভাতা $2,400। Schedule SE থেকে অর্ধেক SE ট্যাক্স ছাড় $2,120 এবং স্টুডেন্ট লোন সুদ $1,500 আছে।',
      mathStepsEn: [
        'Part I: $30,000 (Line 3 Sch C) + $2,400 (Line 7 Unemployment) = $32,400 (Line 10 → 1040 Line 8).',
        'Part II: $2,120 (Line 15 half SE tax) + $1,500 (Line 21 Student Loan) = $3,620 (Line 26 → 1040 Line 10).',
        'AGI impact: $32,400 Total Income − $3,620 Adjustments = $28,780 AGI (before Standard Deduction).',
      ],
      mathStepsBn: [
        'Part I: $30,000 + $2,400 = $32,400 (Line 10 → 1040 Line 8)।',
        'Part II: $2,120 + $1,500 = $3,620 (Line 26 → 1040 Line 10)।',
        'AGI: $32,400 − $3,620 = $28,780 AGI।',
      ],
      finalPlacementEn: '1040 Line 8 = $32,400 | 1040 Line 10 = $3,620 | 1040 Line 11a = $28,780',
      finalPlacementBn: '1040 Line 8 = $32,400 | 1040 Line 10 = $3,620 | 1040 Line 11a = $28,780',
    },
    commonTrapsEn: [
      'Never confuse Schedule 1 Line 10 (Part I Total Additional Income → 1040 Line 8) with Form 1040 Line 10 (Total Adjustments coming FROM Schedule 1 Line 26).',
      'Never deduct gambling losses on Part I Line 8b—report gross W-2G winnings on 8b and losses (90% 2026 cap) on Schedule A only.',
    ],
    commonTrapsBn: [
      'Schedule 1 Line 10 (যা 1040 Line 8-এ যায়) আর Form 1040 Line 10 (যা Schedule 1 Line 26 থেকে আসে)—এই দুই সংখ্যা গোলমাল করবেন না।',
      'জুয়ার লস কখনোই Line 8b-তে বাদ দেবেন না; মোট জেতা 8b-তে এবং প্রমাণিত লস (২০২৬-এ ৯০% সীমা) কেবল Schedule A-তে যায়।',
    ],
    termNotes: [
      {
        term: 'Above-the-Line vs. Below-the-Line',
        meaningEn:
          'Schedule 1 Part II items sit "above the AGI line" (1040 Line 11a), meaning taxpayers get them EVEN IF taking the Standard Deduction—lowering phaseout thresholds for credits too.',
        meaningBn:
          'AGI-র (Line 11a) ওপরে বিয়োগ হওয়া মানে Standard Deduction নিলেও এই ছাড়গুলো পাওয়া যায় এবং AGI কমায় অন্য ক্রেডিট পাওয়া সহজ হয়।',
      },
    ],
  },

  // =========================================================================
  // 2. SCHEDULE 2
  // =========================================================================
  {
    id: 'sch-2',
    code: 'Schedule 2',
    group: 'core-numbered',
    groupLabelEn: 'Form 1040 Core Numbered',
    officialTitleEn: 'Additional Taxes',
    titleBn: 'অতিরিক্ত কর ও পেনাল্টি (Additional Taxes)',
    shortRoleEn: 'Part I → 1040 Line 17 | Part II → 1040 Line 23',
    ircAuthority: 'IRC §55, §72(t), §1401, §1411, §3101(b)(2), §4973 · Form 1040 Schedule 2',
    primary1040Target: '1040 Line 17 & Line 23',
    purposeEn:
      'Reports all federal taxes and IRS penalties owed ON TOP OF the regular income tax bracket calculation—most famously Self-Employment Tax (from Schedule SE), Alternative Minimum Tax (AMT), IRA early-withdrawal penalties, Net Investment Income Tax (NIIT), Additional Medicare Tax, and Excess ACA premium repayments.',
    purposeBn:
      'সাধারণ আয়কর ব্র্যাকেটের বাইরে যে বাড়তি ট্যাক্স ও পেনাল্টি (যেমন Schedule SE-এর ১৫.৩% ট্যাক্স, ১০% আর্লি পেনাল্টি, AMT, NIIT বা বাড়তি Medicare ট্যাক্স) দিতে হয়, সবগুলো Schedule 2 হয়ে Form 1040-এ যোগ হয়।',
    whenRequiredEn: [
      'Net self-employment earnings >= $400 (Schedule SE automatically pushes 100% of SE tax here).',
      'Early IRA/401(k) withdrawal under age 59½ (10% penalty via Form 5329) or HSA non-qualified distribution (20% penalty via Form 8889).',
      'High-income surtaxes: 3.8% NIIT (Form 8960 >$200k/$250k MAGI), 0.9% Additional Medicare Tax (Form 8959), or Form 6251 AMT.',
      'Marketplace health insurance (Form 1095-A / Form 8962) excess Advance Premium Tax Credit repayment.',
    ],
    whenRequiredBn: [
      'Self-Employment নিট আয় $400+ হলেই Schedule SE থেকে ১৫.৩% ট্যাক্স এখানে আসে।',
      '৫৯.৫ বছর বয়সের আগে IRA/401(k) তুললে ১০% পেনাল্টি (Form 5329) বা চিকিৎসা ছাড়া HSA তুললে ২০% পেনাল্টি এখানে আসে।',
      'উচ্চ আয়ে 3.8% NIIT (Form 8960), 0.9% Additional Medicare (Form 8959), AMT (Form 6251) বা মার্কেটপ্লেস স্বাস্থ্য বীমার (Form 8962) বাড়তি ক্রেডিট ফেরত দিতে হলে লাগে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–3 → 1040 Line 17',
        titleEn: 'AMT & Excess Advance Premium Tax Credit',
        roleEn: 'Includes Alternative Minimum Tax (Form 6251) and ACA health credit repayment (Form 8962); flows into 1040 Line 17 BEFORE credits are subtracted.',
        roleBn: 'AMT ও ACA (1095-A) রি-পেমেন্ট ক্রেডিট বাদ দেওয়ার আগেই Form 1040 Line 17-এ যোগ হয়।',
      },
      {
        partOrLine: 'Part II · Line 4',
        titleEn: 'Self-Employment Tax (From Schedule SE Line 12)',
        roleEn: 'Carries 100% of Social Security (12.4% up to $184,500 combined wage base) + Medicare (2.9%) tax computed on Schedule SE.',
        roleBn: 'Schedule SE-তে হিসাব করা সম্পূর্ণ ১৫.৩% SE ট্যাক্স এই Line 4-এ বসে।',
      },
      {
        partOrLine: 'Part II · Lines 5–12',
        titleEn: 'Form 4137 / 8919 Uncollected Payroll & Form 5329 Retirement Penalties',
        roleEn: 'Captures Social Security/Medicare on unreported tips (1040 Line 1c / 4137), misclassified 1099-NEC worker FICA (1040 Line 1g / 8919), and 10% early retirement penalty (5329).',
        roleBn: 'অঘোষিত টিপসের FICA (4137), মিসক্লাসিফায়েড কর্মীর FICA (8919) এবং অবসর তহবিলের ১০% আর্লি পেনাল্টি এখানে বসে।',
      },
      {
        partOrLine: 'Part II · Lines 11–12 & 21',
        titleEn: '0.9% Additional Medicare (8959) & 3.8% NIIT (8960) → 1040 Line 23',
        roleEn: 'Adds high-earner surtaxes and totals Part II onto Line 21, flowing into Form 1040 Line 23 (added AFTER nonrefundable credits).',
        roleBn: 'উচ্চ আয়ের ০.৯% ও ৩.৮% সারট্যাক্সসহ Part II-এর মোট অঙ্ক 1040 Line 23-এ যোগ হয়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Schedule SE (Line 12)',
        targetScheduleId: 'sch-se',
        exactLine: 'Schedule 2 Line 4',
        detailEn: 'All Self-Employment tax flows straight from Schedule SE into Schedule 2.',
        detailBn: 'Schedule SE থেকে ১৫.৩% SE ট্যাক্স সরাসরি Schedule 2 Line 4-এ আসে।',
      },
      {
        label: 'Form 5329 / 8959 / 8960 / 8962 / 4137 / 8919',
        exactLine: 'Schedule 2 Lines 1–20',
        detailEn: 'Special penalty and surtax forms feed their calculated tax lines into Schedule 2.',
        detailBn: 'আর্লি পেনাল্টি, NIIT, Additional Medicare ও ACA রি-পেমেন্ট ফর্মগুলো Schedule 2-এ আসে।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 17 & Line 23',
        exactLine: 'Sch 2 Line 3 → 1040 L17 | Sch 2 Line 21 → 1040 L23',
        detailEn: 'Part I increases tax before credits (Line 17); Part II adds SE & penalty taxes after nonrefundable credits (Line 23).',
        detailBn: 'Part I ক্রেডিটের আগে (Line 17) এবং Part II Nonrefundable ক্রেডিটের পরে (Line 23) মোট ট্যাক্স বাড়ায়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Schedule SE', useEn: '15.3% SE tax (Line 4)', useBn: 'স্ব-কর্মসংস্থানের ১৫.৩% ট্যাক্স' },
      { doc: '1099-R (Code 1) + Form 5329', useEn: '10% Early withdrawal penalty (Line 8)', useBn: '৫৯.৫ বছরের আগে টাকা তোলার ১০% জরিমানা' },
      { doc: 'Form 1095-A + Form 8962', useEn: 'Excess APTC healthcare repayment (Line 2)', useBn: 'বেশি নেওয়া মার্কেটপ্লেস হেলথ ক্রেডিট ফেরত' },
    ],
    workedCase: {
      titleEn: 'Early 401(k) Withdrawal + Schedule C Freelance Tax',
      titleBn: 'অবসর তহবিল আগে তোলা + ফ্রিল্যান্সার SE ট্যাক্স',
      scenarioEn:
        'A 38-year-old taxpayer has $2,826 SE tax on Schedule SE and withdrew $10,000 early from a Traditional IRA (1099-R Code 1, no exception) triggering a 10% Form 5329 penalty ($1,000).',
      scenarioBn:
        '৩৮ বছর বয়সী এক করদাতার Schedule SE ট্যাক্স $2,826 এবং কোনো ছাড় ছাড়াই $10,000 IRA আগে তোলায় ১০% পেনাল্টি $1,000 এসেছে।',
      mathStepsEn: [
        'Schedule 2 Line 4 = $2,826 (from Schedule SE Line 12).',
        'Schedule 2 Line 8 = $1,000 (10% × $10,000 from Form 5329).',
        'Schedule 2 Line 21 = $3,826 → flows into Form 1040 Line 23 (cannot be wiped out by CTC/nonrefundable credits!).',
      ],
      mathStepsBn: [
        'Schedule 2 Line 4 = $2,826 (Schedule SE থেকে)।',
        'Schedule 2 Line 8 = $1,000 (Form 5329 থেকে ১০% পেনাল্টি)।',
        'মোট $3,826 সরাসরি Form 1040 Line 23-এ যোগ হবে।',
      ],
      finalPlacementEn: 'Schedule 2 Line 21 = $3,826 → Form 1040 Line 23',
      finalPlacementBn: 'Schedule 2 Line 21 = $3,826 → Form 1040 Line 23',
    },
    commonTrapsEn: [
      'Nonrefundable credits (like ODC or nonrefundable CTC) do NOT reduce Schedule 2 Part II taxes (like SE tax on Line 23)—clients still owe SE tax even when income tax before credits is $0.',
      'Checking 1099-R Code 1 does NOT always require paying 10%: check Form 5329 exceptions (first-time home $10k IRA, disability, qualified higher education, medical >7.5% AGI).',
    ],
    commonTrapsBn: [
      'Nonrefundable ক্রেডিট শুধু সাধারণ আয়কর (Line 16/18) কমায়—Schedule 2 Part II-এর SE ট্যাক্স কমাতে পারে না! তাই অনেক ফ্রি-আয়ের ক্লায়েন্টেরও SE ট্যাক্স বকেয়া থাকে।',
      '1099-R-এ Code 1 থাকলেই ১০% পেনাল্টি ধরে নেবেন না—Form 5329-এ শিক্ষা, প্রথম বাড়ি বা মেডিকেল ছাড় আছে কি না যাচাই করুন।',
    ],
    termNotes: [
      {
        term: 'Why Part I vs. Part II Split Matters on Schedule 2',
        meaningEn:
          'Part I (AMT / ACA repayment) adds to Form 1040 Line 17 BEFORE credits like Child Tax Credit apply, so credits can offset Part I. Part II (SE tax, 5329 penalties) sits on Line 23 AFTER nonrefundable credits, so only withholding or refundable credits can pay it.',
        meaningBn:
          'Part I (Line 17) ক্রেডিটের আগে যোগ হয় বলে Nonrefundable ক্রেডিট দিয়ে তা কমানো যায়; কিন্তু Part II (Line 23, যেমন SE ট্যাক্স) ক্রেডিটের পরে যোগ হওয়ায় ওয়ান-ওয়ে ওয়েলথ নয়—তা রিফান্ডেবল ক্রেডিট বা পেমেন্ট দিয়ে শোধ করতে হয়।',
      },
    ],
  },

  // =========================================================================
  // 3. SCHEDULE 3
  // =========================================================================
  {
    id: 'sch-3',
    code: 'Schedule 3',
    group: 'core-numbered',
    groupLabelEn: 'Form 1040 Core Numbered',
    officialTitleEn: 'Additional Credits and Payments',
    titleBn: 'অতিরিক্ত ট্যাক্স ক্রেডিট ও অগ্রিম পেমেন্ট',
    shortRoleEn: 'Part I → 1040 Line 20 | Part II → 1040 Line 31',
    ircAuthority: 'IRC §21, §25A, §25D, §27, §31(b), §36B · Form 1040 Schedule 3',
    primary1040Target: '1040 Line 20 & Line 31',
    purposeEn:
      'Consolidates all non-CTC individual tax credits (Part I: Foreign Tax Credit, Child & Dependent Care, Education LLC/AOTC nonrefundable part, Saver’s Credit, Home Energy) AND refundable payments/credits (Part II: Form 4868 extension payments, Excess Social Security withheld from multiple jobs, Net PTC).',
    purposeBn:
      'চাইল্ড ট্যাক্স ক্রেডিটের বাইরের অন্যান্য সব ট্যাক্স ক্রেডিট (যেমন বিদেশি ট্যাক্স ক্রেডিট, ডে-কেয়ার, শিক্ষা, সেভার্স, এনার্জি) Part I-এ এবং এক্সটেনশন পেমেন্ট বা বাড়তি কাটা Social Security ফেরত Part II-তে বসে।',
    whenRequiredEn: [
      'Taxpayer paid Child/Dependent Care (Form 2441), College Tuition (Form 8863 / 1098-T), Foreign Tax (Form 1116 or 1099-DIV Box 7), Retirement Saver’s Credit (8880), or Home Energy upgrades (5695).',
      'Taxpayer paid money with Form 4868 Extension, worked 2+ W-2 jobs with combined wages >$184,500 (Excess SS tax withheld), or claims Net Premium Tax Credit (Form 8962).',
    ],
    whenRequiredBn: [
      'সন্তানের ডে-কেয়ার (Form 2441), কলেজ টিউশন (Form 8863), বিদেশি ট্যাক্স ক্রেডিট (Form 1116), বা এনার্জি ক্রেডিট (Form 5695) থাকলে Part I লাগে।',
      'Form 4868 এক্সটেনশনের সাথে টাকা জমা দিলে, একাধিক W-2 চাকরিতে $184,500-এর বেশি বেতন হওয়ায় বাড়তি SS ট্যাক্স কাটা হলে, বা Net PTC (Form 8962) থাকলে Part II লাগে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–7 → Line 8 → 1040 Line 20',
        titleEn: 'Nonrefundable Credits (Reduce Tax to $0 Max)',
        roleEn: 'Line 1 Foreign Tax (1116), Line 2 Dependent Care (2441), Line 3 Education (8863), Line 4 Retirement Saver’s (8880), Line 5 Residential Energy (5695), Line 6 Other (Adoption 8839). Flows to 1040 Line 20.',
        roleBn: 'বিদেশি ট্যাক্স, ডে-কেয়ার, শিক্ষা, সেভার্স ও এনার্জি ক্রেডিট—সব মিলে Line 8 হয়ে 1040 Line 20-এ গিয়ে ট্যাক্স কমায়।',
      },
      {
        partOrLine: 'Part II · Line 9 & Line 10',
        titleEn: 'Net Premium Tax Credit (8962) & Form 4868 Extension Payment',
        roleEn: 'Reports extra refundable Marketplace health credit and any estimated payment made when filing an April 15 extension (Form 4868).',
        roleBn: 'কম পাওয়া ACA হেলথ ক্রেডিট এবং Form 4868 এক্সটেনশনের সময় জমা দেওয়া পেমেন্ট এখানে যোগ হয়।',
      },
      {
        partOrLine: 'Part II · Line 11',
        titleEn: 'Excess Social Security Tax Withheld (2026 Cap $184,500)',
        roleEn: 'If one person worked TWO employers totaling >$184,500 in W-2 Box 3, total Box 4 withheld minus $11,439 is refunded dollar-for-dollar via Line 11!',
        roleBn: 'একজন কর্মী ২টি কোম্পানিতে কাজ করায় মোট বেতন $184,500 পেরিয়ে গেলে $11,439-এর বেশি যেটুকু SS ট্যাক্স কাটা হয়েছে তা পুরো ফেরত আসে!',
      },
      {
        partOrLine: 'Part II · Line 15 → 1040 Line 31',
        titleEn: 'Total Other Payments & Refundable Credits',
        roleEn: 'Carries Part II total directly to Form 1040 Line 31 (treated just like cash payments toward tax or refund).',
        roleBn: 'Part II-এর মোট অঙ্ক 1040 Line 31-এ গিয়ে নগদ পেমেন্টের মতো ট্যাক্স মেটায় বা রিফান্ড বাড়ায়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Form 1116 / 2441 / 8863 / 8880 / 5695 / 8839',
        exactLine: 'Schedule 3 Part I (Lines 1–6)',
        detailEn: 'Nonrefundable credit worksheets transfer their allowed credit into Schedule 3 Part I.',
        detailBn: 'বিদেশি ট্যাক্স, ডে-কেয়ার, কলেজ ক্রেডিট ও এনার্জি ফর্ম থেকে ক্রেডিট Part I-এ আসে।',
      },
      {
        label: 'Form 4868 / Form 8962 / Multiple W-2 Box 4',
        exactLine: 'Schedule 3 Part II (Lines 9–13)',
        detailEn: 'Extension payments, Net PTC, and Excess Social Security feed Part II.',
        detailBn: 'এক্সটেনশন পেমেন্ট, Net PTC ও বাড়তি কাটা SS ট্যাক্স Part II-তে আসে।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 20 & Line 31',
        exactLine: 'Sch 3 Line 8 → 1040 L20 | Sch 3 Line 15 → 1040 L31',
        detailEn: 'Part I offsets regular income tax (Line 20); Part II adds to refundable payments (Line 31).',
        detailBn: 'Part I আয়কর কমায় (Line 20) এবং Part II রিফান্ডেবল পেমেন্ট হিসেবে Line 31-এ যোগ হয়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Form 1098-T + Receipts', useEn: 'Form 8863 AOTC/LLC → Schedule 3 Line 3', useBn: 'কলেজ টিউশন ক্রেডিট (Line 3)' },
      { doc: 'Daycare Receipt + Provider EIN/SSN', useEn: 'Form 2441 Dependent Care → Schedule 3 Line 2', useBn: 'সন্তানের ডে-কেয়ার খরচ (Line 2)' },
      { doc: '2+ W-2s (Box 4 > $11,439)', useEn: 'Excess SS refund → Schedule 3 Line 11', useBn: 'একাধিক চাকরিতে অতিরিক্ত SS ট্যাক্স ফেরত' },
    ],
    workedCase: {
      titleEn: 'Two W-2 Jobs Exceeding $184,500 SS Cap + Daycare Credit',
      titleBn: 'দুই চাকরিতে $184,500 ছাড়ানো SS ট্যাক্স ফেরত + ডে-কেয়ার ক্রেডিট',
      scenarioEn:
        'Single taxpayer worked Job A ($130,000, W-2 Box 4 = $8,060) and Job B ($80,000, W-2 Box 4 = $4,960), totaling $210,000 wages, plus paid $3,000 for daycare (Form 2441 credit = $600).',
      scenarioBn:
        'একজন কর্মী দুই অফিসে $130k ও $80k (মোট $210k) বেতনে মোট $13,020 SS ট্যাক্স দিয়েছেন এবং $3,000 ডে-কেয়ার খরচে $600 Form 2441 ক্রেডিট পান।',
      mathStepsEn: [
        '2026 SS max tax per employee = 6.2% × $184,500 = $11,439.',
        'Total withheld: $8,060 + $4,960 = $13,020 → Excess SS = $13,020 − $11,439 = $1,581 on Schedule 3 Line 11 (Part II → 1040 Line 31).',
        'Form 2441 credit ($600) goes to Schedule 3 Line 2 (Part I → 1040 Line 20).',
      ],
      mathStepsBn: [
        '২০২৬ সর্বোচ্চ SS ট্যাক্স = $11,439; কাটা হয়েছে $13,020 → বাড়তি $1,581 বসবে Schedule 3 Line 11 (1040 Line 31)-এ।',
        'Form 2441 ডে-কেয়ার ক্রেডিট $600 বসবে Schedule 3 Line 2 (1040 Line 20)-এ।',
      ],
      finalPlacementEn: '1040 Line 20 = $600 | 1040 Line 31 = $1,581 Refundable Credit',
      finalPlacementBn: '1040 Line 20 = $600 | 1040 Line 31 = $1,581',
    },
    commonTrapsEn: [
      'A SINGLE employer who accidentally over-withheld SS (> $11,439) CANNOT be claimed on Schedule 3 Line 11—the employer must refund it via W-2c.',
      'For AOTC (Form 8863), the refundable 40% (up to $1,000) goes directly to Form 1040 Line 29, while ONLY the nonrefundable 60% goes to Schedule 3 Line 3.',
    ],
    commonTrapsBn: [
      'একই অফিস ভুল করে $11,439-এর বেশি SS কেটে নিলে তা Schedule 3 Line 11-এ ক্লেইম করা যায় না—দুটি আলাদা অফিস থেকে মোট বেশি কাটলে তবেই হয়।',
      'AOTC-র রিফান্ডেবল ৪০% ($1,000 পর্যন্ত) যায় সরাসরি 1040 Line 29-এ, আর বাকি Nonrefundable অংশ যায় Schedule 3 Line 3-এ।',
    ],
    termNotes: [
      {
        term: 'Nonrefundable Part I vs. Refundable Part II',
        meaningEn:
          'Part I credits (1040 Line 20) can drop your regular tax to $0, with any leftover credit lost (except Form 1116 carryforward). Part II items (1040 Line 31) pay BOTH regular + SE tax and refund cash if overpaid.',
        meaningBn:
          'Part I কেবল আয়করকে $0 পর্যন্ত নামাতে পারে (বাড়তি টাকা ক্যাশ ফেরত দেয় না)। কিন্তু Part II নগদ টাকার মতো যেকোনো ট্যাক্স শোধ করে ও বাড়তি থাকলে রিফান্ড দেয়।',
      },
    ],
  },

  // =========================================================================
  // 4. SCHEDULE A
  // =========================================================================
  {
    id: 'sch-a',
    code: 'Schedule A',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Itemized Deductions',
    titleBn: 'আইটেমাইজড ডিডাকশন (Itemized Deductions)',
    shortRoleEn: 'Total Line 17 → 1040 Line 12 (vs. Standard Deduction)',
    ircAuthority: 'IRC §63, §163, §164, §165(d), §170, §213 · IRS Schedule A',
    primary1040Target: '1040 Line 12e',
    purposeEn:
      'Allows taxpayers to deduct actual eligible personal expenses—medical costs (>7.5% AGI), State & Local Taxes (SALT), home mortgage interest, charitable gifts, and 2026 casual gambling losses (90% limit)—when the total exceeds their filing-status Standard Deduction.',
    purposeBn:
      'ব্যক্তিগত বড় খরচ (মেডিকেল >৭.৫% AGI, স্টেট/প্রোপার্টি ট্যাক্স SALT, হোম মর্টগেজ সুদ, চ্যারিটি, ও ২০২৬ সালের জুয়ার লস ৯০% সীমায়) Standard Deduction-এর চেয়ে বেশি হলে ট্যাক্স কমানোর জন্য Schedule A ব্যবহার করা হয়।',
    whenRequiredEn: [
      'Total itemized deductions exceed 2026 Standard Deduction ($16,100 Single/MFS, $24,150 HOH, $32,200 MFJ/QSS).',
      'Mandatory even if lower than Standard Deduction when MFS spouse itemizes (MFS Lock Rule) or when filing Form 1040-NR without standard deduction eligibility.',
    ],
    whenRequiredBn: [
      'মোট খরচ ২০২৬ Standard Deduction ($16,100 / $24,150 / $32,200)-এর চেয়ে বেশি হলে।',
      'MFS ফাইলিংয়ে এক স্পাউস Schedule A নিলে অন্যজনের খরচ $0 হলেও বাধ্যতামূলকভাবে Itemize করতে হয় (এবং অনেক 1040-NR ফাইলারেরও Standard Deduction থাকে না)।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Lines 1–4 · Medical & Dental',
        titleEn: '7.5% AGI Floor Deduction',
        roleEn: 'Only unreimbursed out-of-pocket medical/dental expenses EXCEEDING 7.5% of Form 1040 Line 11a AGI are deductible.',
        roleBn: 'বীমা থেকে ফেরত না পাওয়া মেডিকেল খরচের মধ্যে কেবল AGI-এর ৭.৫%-এর অতিরিক্ত অংশটুকুই বাদ যায়।',
      },
      {
        partOrLine: 'Lines 5–7 · Taxes You Paid (SALT)',
        titleEn: 'State Income/Sales + Real Estate Property Tax',
        roleEn: 'Combines State/Local income tax (or general sales tax) + Property taxes up to the 2026 SALT cap ($40,000 MFJ/Single/HOH; $20,000 MFS; subject to $500k/$250k MAGI phaseout down toward $10k).',
        roleBn: 'স্টেট ইনকাম/সেলস ট্যাক্স ও বাড়ির প্রোপার্টি ট্যাক্স—২০২৬ নিয়মে SALT ক্যাপ ($40k; MFS $20k; উচ্চ MAGI-তে ফেজআউট) পর্যন্ত বাদ দেওয়া যায়।',
      },
      {
        partOrLine: 'Lines 8–10 · Interest You Paid',
        titleEn: 'Home Mortgage (Form 1098) & Investment Interest',
        roleEn: 'Mortgage interest on acquisition debt up to $750,000 ($375,000 MFS) on primary/second home + investment interest (Form 4952 up to net investment income).',
        roleBn: '$750,000 পর্যন্ত হোম লোনের সুদ (Form 1098) ও বিনিয়োগ লোনের সুদ এখানে বসে।',
      },
      {
        partOrLine: 'Lines 11–14 · Gifts to Charity',
        titleEn: '501(c)(3) Cash & Noncash Donations',
        roleEn: 'Requires bank/written acknowledgments ($250+ single gift receipt; Form 8283 if noncash >$500; cash limit 60% AGI).',
        roleBn: 'অনুমোদিত চ্যারিটিতে নগদ বা পণ্য দান ($250+ রসিদ বাধ্যতামূলক; পণ্য >$500 হলে Form 8283 লাগে)।',
      },
      {
        partOrLine: 'Line 16 · Other Itemized (2026 Gambling 90% & Educator Excess)',
        titleEn: 'Gambling Losses (90% Limit) & Excess Educator Expenses (>$350)',
        roleEn: 'Casual gamblers deduct verified gambling losses limited to the lesser of 90% of losses OR total winnings (Sch 1 L8b). Also in 2026 (OBBBA), Pre-K–12 educators & coaches deduct unreimbursed supplies EXCEEDING the $350 Schedule 1 Line 11 cap here without a dollar cap.',
        roleBn: '২০২৬ নিয়মে জুয়াড়িরা লসের সর্বোচ্চ ৯০% অথবা জেতা আয়—যেটি কম—তা বাদ দেন; পাশাপাশি Pre-K–12 শিক্ষক/কোচদের $350-এর অতিরিক্ত নিজ পকেটের খরচ কোনো সীমা ছাড়াই এখানে বসে।',
      },
    ],
    flowsFrom: [
      {
        label: 'Form 1098 (Mortgage) / W-2 State Tax / Schedule 1 Line 8b (Gambling Cap)',
        exactLine: 'Schedule A Lines 5a, 8a, 16',
        detailEn: 'Prior-year Schedule A SALT benefit also triggers Schedule 1 Line 1 State Refund calculations next year!',
        detailBn: 'এ বছর Schedule A-তে স্টেট ট্যাক্স বাদ দিয়ে সুবিধা নিলে পরের বছর সেই স্টেট রিফান্ড (1099-G) করযোগ্য হতে পারে (Schedule 1 Line 1)।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 12e',
        exactLine: 'Schedule A Line 17 → 1040 Line 12e',
        detailEn: 'Reduces AGI (Line 11a) alongside QBI deduction (Form 8995 / Line 13a) to calculate Taxable Income.',
        detailBn: 'AGI থেকে Schedule A বিয়োগ করে (এবং প্রযোজ্য হলে QBI বাদ দিয়ে) চূড়ান্ত Taxable Income বের হয়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Form 1098 + Property Tax Bills', useEn: 'Mortgage interest (Line 8a) & Real estate taxes (Line 5b)', useBn: 'হোম লোন সুদ ও সম্পত্তি কর' },
      { doc: 'W-2 Box 17 / 1099-G / Est. State Tax', useEn: 'State & Local income tax paid (Line 5a)', useBn: 'স্টেট ইনকাম ট্যাক্স জমা' },
      { doc: '501(c)(3) Receipts & Form 8283', useEn: 'Charitable gifts (Lines 11–12)', useBn: 'চ্যারিটি দানের রসিদ' },
    ],
    workedCase: {
      titleEn: 'Single Homeowner Choosing Schedule A + Tax Benefit Rule Check',
      titleBn: 'সিঙ্গেল বাড়ির মালিকের Schedule A বনাম Standard Deduction ($16,100)',
      scenarioEn:
        'Nadia (Single, AGI $100,000) paid $11,000 mortgage interest (Form 1098), $8,500 state/property SALT, $2,500 charity cash gifts, and $9,000 medical bills.',
      scenarioBn:
        'নাদিয়ার (Single, AGI $100k) মর্টগেজ সুদ $11,000, SALT $8,500, চ্যারিটি $2,500 এবং মেডিকেল বিল $9,000।',
      mathStepsEn: [
        'Medical floor = 7.5% × $100,000 = $7,500 → Deductible Medical = $9,000 − $7,500 = $1,500.',
        'Total Schedule A = $1,500 (Medical) + $8,500 (SALT) + $11,000 (Mortgage) + $2,500 (Charity) = $23,500.',
        'Compare to 2026 Single Standard Deduction ($16,100): Schedule A saves tax on an extra $7,400 ($23,500 − $16,100)!',
      ],
      mathStepsBn: [
        'মেডিকেল ছাড়: $9,000 − (৭.৫% × $100,000 = $7,500) = $1,500।',
        'মোট Schedule A = $1,500 + $8,500 + $11,000 + $2,500 = $23,500।',
        'Standard Deduction $16,100-এর চেয়ে $7,400 বেশি ছাড় পাওয়া গেল।',
      ],
      finalPlacementEn: 'Schedule A Line 17 = $23,500 → Form 1040 Line 12e',
      finalPlacementBn: 'Schedule A Line 17 = $23,500 → Form 1040 Line 12e',
    },
    commonTrapsEn: [
      'MFS Itemizing Lock: If Husband itemizes on Schedule A, Wife gets $0 Standard Deduction—forcing both onto Schedule A even if Wife has $0 expenses.',
      'Checking State vs. Federal: Sometimes taking Federal Standard Deduction ($32,200) saves federal tax while still tracking Schedule A items for states like NY/CA.',
    ],
    commonTrapsBn: [
      'MFS ফাইলিংয়ে একজন Schedule A নিলে অন্যজন বাধ্যতামূলকভাবে $0 Standard Deduction পাবেন।',
      'মেডিকেল, মর্টগেজ বা চ্যারিটি কখনোই Schedule 1 Part II-এর Adjustments (Line 24z)-এ বসাবেন না—এগুলো শুধু Schedule A-তেই যায়।',
    ],
    termNotes: [
      {
        term: 'Tax Benefit Rule Link (Schedule A → Next Year Schedule 1 Line 1)',
        meaningEn:
          'Only if you took Schedule A last year AND deducting state income tax actually lowered federal tax (given the SALT cap) does next year’s 1099-G state refund become taxable.',
        meaningBn:
          'আগের বছর Schedule A নিয়ে স্টেট ট্যাক্স ছাড়ের কারণে আসলেই ফেডারেল ট্যাক্স কমে থাকলে তবেই এ বছরের 1099-G স্টেট রিফান্ড Schedule 1 Line 1-এ করযোগ্য হয়।',
      },
    ],
  },

  // =========================================================================
  // 5. SCHEDULE B
  // =========================================================================
  {
    id: 'sch-b',
    code: 'Schedule B',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Interest and Ordinary Dividends',
    titleBn: 'সুদ, সাধারণ ডিভিডেন্ড ও বিদেশি অ্যাকাউন্ট ঘোষণা',
    shortRoleEn: 'Part I → 1040 Line 2b | Part II → 1040 Line 3b | Part III → FBAR Flag',
    ircAuthority: 'IRC §61(a)(4), §61(a)(7), §135 · 31 USC §5314 (FBAR) · Schedule B',
    primary1040Target: '1040 Lines 2b, 3b & Foreign Account Disclosure',
    purposeEn:
      'Lists payer-by-payer bank/brokerage/foreign interest and ordinary dividends whenever either exceeds $1,500 (or nominee/Series EE bond rules apply), AND requires mandatory Yes/No disclosure of foreign financial accounts and foreign trusts in Part III.',
    purposeBn:
      'করযোগ্য সুদ বা সাধারণ ডিভিডেন্ড $1,500-এর বেশি হলে প্রতিটি ব্যাংক/ব্রোকারের নামসহ তালিকা দিতে হয় এবং Part III-এ বিদেশি ব্যাংক অ্যাকাউন্ট বা ট্রাস্ট আছে কি না তা বাধ্যতামূলকভাবে জানাতে হয়।',
    whenRequiredEn: [
      'Taxable interest (Form 1040 Line 2b) > $1,500 OR Ordinary dividends (Form 1040 Line 3b) > $1,500.',
      'Had signature authority over or interest in any foreign financial account (Part III), received interest/dividends as a Nominee, accrued market discount, or excluded Series EE/I savings bond interest (Form 8815).',
    ],
    whenRequiredBn: [
      'করযোগ্য সুদ (Line 2b) বা সাধারণ ডিভিডেন্ড (Line 3b) $1,500 পেরোলে।',
      'বিদেশে ব্যাংক অ্যাকাউন্ট বা সাইনিং অথরিটি থাকলে (Part III), Nominee হিসেবে সুদ/ডিভিডেন্ড পেলে, অথবা Series EE/I বন্ড এক্সক্লুশন নিলে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–4',
        titleEn: 'Interest Income Payer List → 1040 Line 2b',
        roleEn: 'Lists every 1099-INT, seller-financed mortgage interest (with buyer SSN!), and foreign bank interest (even without 1099); subtracts nominee/accrued interest before flowing to 1040 Line 2b.',
        roleBn: 'ব্যাংক সুদ, প্রাইভেট মর্টগেজ সুদ ও বিদেশি ব্যাংকের সুদ (1099 ছাড়াও) তালিকাভুক্ত করে 1040 Line 2b-তে পাঠায়।',
      },
      {
        partOrLine: 'Part II · Lines 5–6',
        titleEn: 'Ordinary Dividends Payer List → 1040 Line 3b',
        roleEn: 'Lists every 1099-DIV Box 1a ordinary dividend (remember: Qualified Dividends go ONLY to 1040 Line 3a for rate math, never added on top of 3b).',
        roleBn: 'প্রতিটি 1099-DIV-এর মোট Ordinary Dividend এখানে বসে Line 3b-তে যায় (Qualified অংশ শুধু 3a-তে আলাদা থাকে)।',
      },
      {
        partOrLine: 'Part III · Lines 7a, 7b & 8',
        titleEn: 'Foreign Accounts (FBAR Trigger) & Foreign Trusts (Form 3520)',
        roleEn: 'Line 7a asks about ANY foreign financial account; 7b asks if combined aggregate exceeded $10,000 at ANY moment (requiring separate FinCEN Form 114 FBAR & possibly Form 8938).',
        roleBn: 'বিদেশি অ্যাকাউন্টে বছরের কোনো একদিনও মোট $10,000+ থাকলে এখানে "Yes" দিতে হয় এবং আলাদা FBAR (FinCEN 114) ও প্রয়োজনে Form 8938 ফাইল করতে হয়।',
      },
    ],
    flowsFrom: [
      {
        label: '1099-INT, 1099-DIV, Foreign Bank Statements & Schedule K-1',
        targetScheduleId: 'sch-k1',
        exactLine: 'Schedule B Parts I & II',
        detailEn: 'Interest and dividends from K-1 Box 5/6 also flow onto Schedule B when Schedule B is required.',
        detailBn: 'ব্যাংক/ব্রোকারেজ 1099 এবং K-1 থেকে পাওয়া সুদ/ডিভিডেন্ড এখানে জমা হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 2b & Line 3b + FinCEN 114 (FBAR) / Form 8938',
        exactLine: 'Sch B Line 4 → 1040 L2b | Sch B Line 6 → 1040 L3b',
        detailEn: 'Part I totals to 1040 Line 2b; Part II totals to 1040 Line 3b; Part III links to BSA E-Filing FBAR.',
        detailBn: 'Part I যায় 1040 Line 2b-তে, Part II যায় Line 3b-তে, এবং Part III বিদেশি অ্যাকাউন্ট কমপ্লায়েন্স নিশ্চিত করে।',
      },
    ],
    sourceDocuments: [
      { doc: 'Form 1099-INT & 1099-OID', useEn: 'Part I taxable, U.S. Treasury & early penalty boxes', useBn: 'ব্যাংক ও বন্ড সুদের বিবরণী' },
      { doc: 'Form 1099-DIV', useEn: 'Part II Box 1a Ordinary Dividends (plus Box 1b to 3a)', useBn: 'শেয়ার ও মিউচুয়াল ফান্ড ডিভিডেন্ড' },
      { doc: 'Foreign Bank Statements (Max Balance)', useEn: 'Report foreign interest on Part I + answer Part III Yes/No', useBn: 'বিদেশি ব্যাংকের সুদ ও সর্বোচ্চ ব্যালেন্স যাচাই' },
    ],
    workedCase: {
      titleEn: 'Domestic Bank + Foreign Savings Interest + Aggregate $12k FBAR Trigger',
      titleBn: 'দেশি-বিদেশি ব্যাংক সুদ + $10k ছাড়ানো বিদেশি অ্যাকাউন্ট',
      scenarioEn:
        'Kamal (Resident Alien) earned $1,200 on a U.S. Chase 1099-INT and $450 interest across two Bangladeshi bank accounts whose combined peak balance was $12,000 in June (each $6,000, no 1099 issued).',
      scenarioBn:
        'কামাল আমেরিকার ব্যাংকে $1,200 ও বাংলাদেশের ২টি ব্যাংকে $450 সুদ পেয়েছেন এবং জুনে দুই বিদেশি অ্যাকাউন্ট মিলে সর্বোচ্চ ব্যালেন্স ছিল $12,000।',
      mathStepsEn: [
        'Total taxable interest = $1,200 + $450 = $1,650 (even with no 1099 from Bangladesh!).',
        'Because $1,650 > $1,500 (AND because of foreign accounts), Schedule B is mandatory → Line 4 = $1,650 → 1040 Line 2b.',
        'Schedule B Part III Line 7a = Yes, 7b = Yes (aggregate $12k > $10k) → Must file separate FBAR (FinCEN Form 114) by April 15 (auto-extended Oct 15)!',
      ],
      mathStepsBn: [
        'মোট করযোগ্য সুদ = $1,200 + $450 = $1,650 ($1,500-এর বেশি, তাই Schedule B বাধ্যতামূলক)।',
        'Part III-এ 7a ও 7b দুটিতেই "Yes" হবে (সম্মিলিত ব্যালেন্স $12k > $10k) এবং আলাদা FBAR ফাইল করতে হবে।',
      ],
      finalPlacementEn: 'Schedule B Part I = $1,650 → 1040 Line 2b + FinCEN 114 FBAR Required',
      finalPlacementBn: '1040 Line 2b = $1,650 + আলাদা FBAR (FinCEN 114) বাধ্যতামূলক',
    },
    commonTrapsEn: [
      'Leaving Schedule B Part III "No" or blank when a Resident Alien holds $10k+ in home-country accounts is treated by the IRS as a willful compliance red flag ($10,000+ minimum penalty per violation!).',
      'Counting Qualified Dividends (1099-DIV Box 1b) separately on top of Ordinary Dividends (Box 1a) — 1b is already INSIDE 1a.',
    ],
    commonTrapsBn: [
      'Resident Alien-এর দেশের অ্যাকাউন্টের কথা না জেনে Part III-এ "No" দিয়ে রাখলে বড় অঙ্কের FBAR পেনাল্টির ঝুঁকি তৈরি হয়।',
      '1099-INT-এ U.S. Treasury (Box 3) সুদ থাকলে ফেডারেল Schedule B-তে বসলেও স্টেট রিটার্নে সেটি করমুক্ত থাকে—স্টেট অ্যাডজাস্টমেন্ট মিস করবেন না।',
    ],
    termNotes: [
      {
        term: 'Schedule B Part III vs. FBAR vs. Form 8938',
        meaningEn:
          'Schedule B Part III is just the disclosure checkbox on Form 1040; FBAR (FinCEN 114) is filed separately with Treasury above $10,000 aggregate; Form 8938 (FATCA) attaches to Form 1040 only at higher asset thresholds ($50k+ Single / $100k+ MFJ year-end).',
        meaningBn:
          'Schedule B Part III কেবল ১০৪০-এর ঘোষণা; $10k পেরোলে FBAR আলাদাভাবে BSA-তে যায়, আর সম্পদ অনেক বেশি ($50k/$100k+) হলে Form 8938 সরাসরি ১০৪০-এ যুক্ত হয়।',
      },
    ],
  },

  // =========================================================================
  // 6. SCHEDULE C
  // =========================================================================
  {
    id: 'sch-c',
    code: 'Schedule C',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Profit or Loss From Business (Sole Proprietorship)',
    titleBn: 'একক মালিকানা বা ফ্রিল্যান্সিং ব্যবসার লাভ-ক্ষতি',
    shortRoleEn: 'Line 31 → Sch 1 Line 3 (1040 L8) & Schedule SE (15.3%) + QBI',
    ircAuthority: 'IRC §162, §179, §183 (Hobby), §199A (QBI), §280A, §761(f) · Pub. 334',
    primary1040Target: 'Schedule 1 Line 3 (→ 1040 Line 8) & Schedule SE',
    purposeEn:
      'Reports gross receipts, cost of goods sold, and ordinary & necessary business expenses for sole proprietors, freelancers, independent contractors (1099-NEC / 1099-K / cash), Single-Member LLCs (Disregarded Entities), and Qualified Joint Ventures.',
    purposeBn:
      'একক মালিকানাধীন ব্যবসা, ফ্রিল্যান্সার (1099-NEC), SMLLC (Disregarded Entity) এবং স্বামী-স্ত্রীর QJV-র মোট আয়, বিক্রিত পণ্যের ব্যয় (COGS) ও ব্যবসার খরচ বাদ দিয়ে নিট লাভ-ক্ষতি বের করার ফর্ম।',
    whenRequiredEn: [
      'Self-employed worker, gig driver (Uber/DoorDash), consultant, or 1099-NEC contractor operating for profit.',
      'Single-Member LLC that has NOT elected corporate taxation via Form 8832 or Form 2553.',
      'Two separate businesses owned by one taxpayer (or husband & wife QJV) require TWO separate Schedule Cs!',
    ],
    whenRequiredBn: [
      'লাভের উদ্দেশ্যে ফ্রিল্যান্সিং, রাইডশেয়ার (Uber/DoorDash), কন্ট্রাক্টর বা দোকান চালালে।',
      'SMLLC যদি Form 8832 বা 2553 দিয়ে কর্পোরেশন না হয়ে থাকে (Disregarded Entity)।',
      'একই ব্যক্তির ২টি ভিন্ন ব্যবসা থাকলে বা স্বামী-স্ত্রী QJV নিলে ২টি আলাদা Schedule C তৈরি করতে হয়।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–7',
        titleEn: 'Gross Receipts & Cost of Goods Sold → Gross Income',
        roleEn: 'Reconciles 1099-NEC ($2,000+ in 2026), 1099-K (>$20k & >200 txns), cash/Zelle receipts, minus returns and Part III COGS.',
        roleBn: '1099-NEC, 1099-K ও নগদ/Zelle আয় যোগ করে পণ্যের ক্রয়মূল্য (COGS) বাদ দিয়ে মোট মুনাফা বের করে।',
      },
      {
        partOrLine: 'Part II · Lines 8–27a',
        titleEn: 'Ordinary & Necessary Operating Expenses',
        roleEn: 'Deducts advertising, car/truck mileage (Form 4562 / standard rate), commissions/1099 contractors paid, Sec. 179/Bonus depreciation, insurance, supplies, and utilities.',
        roleBn: 'বিজ্ঞাপন, গাড়ির মাইলেজ, যন্ত্রপাতি অবচয় (Form 4562), কন্ট্রাক্টর খরচ ও অফিস ব্যয় বাদ দেয়।',
      },
      {
        partOrLine: 'Line 30 · Home Office (Form 8829)',
        titleEn: 'Business Use of Home (Regular vs. Simplified $5/sq ft)',
        roleEn: 'Deducts exclusive & regular business space at home (max 300 sq ft = $1,500 Simplified, or actual % via Form 8829). Cannot create a Schedule C loss.',
        roleBn: 'বাসায় ব্যবসার জন্য নির্দিষ্ট রুম থাকলে Form 8829 বা প্রতি বর্গফুটে $5 (সর্বোচ্চ $1,500) হিসাবে খরচ বাদ যায়।',
      },
      {
        partOrLine: 'Line 31 · Net Profit or (Loss)',
        titleEn: 'Dual Output: Schedule 1 Line 3 + Schedule SE + Form 8995 QBI',
        roleEn: 'Positive profit triggers 15.3% SE tax (Schedule SE), 50% SE deduction (Schedule 1 L15), up to 20% QBI deduction (Form 8995), and SE Health/SEP IRA limits.',
        roleBn: 'Line 31 নিট লাভ একই সাথে Schedule 1 (Line 3), Schedule SE (১৫.৩% ট্যাক্স) এবং ২০% QBI (Form 8995) ট্রিগার করে।',
      },
    ],
    flowsFrom: [
      {
        label: '1099-NEC, 1099-K, Form 4562 (Depreciation) & Form 8829 (Home Office)',
        exactLine: 'Schedule C Lines 1, 13, 30',
        detailEn: 'Only business 1099-K receipts go here; personal-item 1099-K goes to Schedule 1 "Before Line 1".',
        detailBn: 'ব্যবসায়িক 1099-NEC/1099-K ও অবচয়/হোম অফিস ফর্ম থেকে হিসাব এখানে আসে।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule 1 Line 3 (Income)',
        targetScheduleId: 'sch-1',
        exactLine: 'Sch C Line 31 → Sch 1 Line 3 → 1040 Line 8',
        detailEn: 'Carries net profit or loss into Form 1040 Total Income.',
        detailBn: 'নিট লাভ-ক্ষতি Schedule 1 Line 3 হয়ে Form 1040 Line 8-এ যায়।',
      },
      {
        label: 'Schedule SE (15.3% SE Tax) & Form 8995 (20% QBI)',
        targetScheduleId: 'sch-se',
        exactLine: 'Sch C Line 31 → Sch SE Line 2 (if >= $400)',
        detailEn: 'Calculates Social Security & Medicare tax AND eligible 20% QBI deduction on Form 1040 Line 13a.',
        detailBn: '১৫.৩% SE ট্যাক্সের জন্য Schedule SE-তে এবং ২০% QBI ছাড়ের জন্য Form 8995-এ যায়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Forms 1099-NEC / 1099-K / P&L', useEn: 'Line 1 gross business revenue', useBn: 'ব্যবসার মোট বিক্রয় ও কন্ট্রাক্ট আয়' },
      { doc: 'Mileage Log / Form 4562', useEn: 'Part II Line 9 Car & Line 13 Depreciation', useBn: 'ব্যবসায়িক গাড়ি ও সম্পদের অবচয়' },
      { doc: 'Home Sq Ft / Form 8829', useEn: 'Line 30 Home Office expense', useBn: 'হোম অফিস খরচ' },
    ],
    workedCase: {
      titleEn: '1099-NEC Designer: Complete Chain Through 1040',
      titleBn: '1099-NEC ফ্রিল্যান্সারের পুরো ট্যাক্স চেইন',
      scenarioEn:
        'Tariq earned $50,000 on 1099-NEC and spent $10,000 on software, laptop Sec. 179, and business mileage.',
      scenarioBn:
        'তারেক 1099-NEC-তে $50,000 আয় করেছেন এবং সফটওয়্যার, ল্যাপটপ ও মাইলেজে $10,000 খরচ করেছেন।',
      mathStepsEn: [
        'Schedule C Line 31 Net Profit = $50,000 − $10,000 = $40,000 → goes to Schedule 1 Line 3 (→ 1040 Line 8).',
        'Schedule SE: $40,000 × 92.35% = $36,940 × 15.3% = $5,652 total SE tax → 100% ($5,652) to Schedule 2 Line 4; 50% ($2,826) to Schedule 1 Part II Line 15.',
        'QBI Deduction (Form 8995): 20% × ($40,000 − $2,826 − any SE health/SEP) = ~$7,435 off taxable income on 1040 Line 13a!',
      ],
      mathStepsBn: [
        'Schedule C নিট লাভ = $40,000 → Schedule 1 Line 3 (1040 Line 8)।',
        'Schedule SE ট্যাক্স = $5,652 (Schedule 2 Line 4), আর অর্ধেক ছাড় = $2,826 (Schedule 1 Line 15)।',
        'এর সাথে ২০% QBI ডিডাকশন (~$7,435) মিলে করযোগ্য আয় আরও কমে।',
      ],
      finalPlacementEn: 'Sch 1 L3 (+$40k), Sch 2 L4 ($5,652), Sch 1 L15 (-$2,826), 1040 L13a (~-$7,435 QBI)',
      finalPlacementBn: 'একই Schedule C থেকে ৪টি জায়গায় সংখ্যা যায়: Sch 1 L3, Sch 2 L4, Sch 1 L15, ও 1040 QBI।',
    },
    commonTrapsEn: [
      'Putting 1099-NEC income on Form 1040 Line 1a instead of Schedule C loses all business deductions and fails to compute Schedule SE tax.',
      'Deducting Owner Draws (money moved to personal checking) as a Schedule C expense—owner draws are NEVER a business expense.',
    ],
    commonTrapsBn: [
      'কখনোই 1099-NEC আয় সরাসরি 1040 Line 1a-তে বসাবেন না—Schedule C ছাড়া খরচ কাটা যাবে না ও SE ট্যাক্স ভুল হবে।',
      'মালিক নিজের পার্সোনাল অ্যাকাউন্টে টাকা তুললে (Owner Draw) তা ব্যবসার খরচ নয়—Schedule C-তে বাদ দেওয়া যাবে না।',
    ],
    termNotes: [
      {
        term: 'Qualified Joint Venture (QJV — IRC §761(f))',
        meaningEn:
          'When spouses co-own an unincorporated business (NO state LLC/Partnership, or community-property SMLLC), they can elect QJV and split profits onto TWO Schedule Cs on a joint Form 1040 instead of filing Form 1065.',
        meaningBn:
          'স্বামী-স্ত্রী মিলে আন-ইনকর্পোরেটেড ব্যবসা করলে আলাদা Form 1065 না করে দুটি Schedule C-তে ভাগ করে QJV হিসেবে ফাইল করা যায় (যাতে দুজনেরই সোশ্যাল সিকিউরিটি ক্রেডিট জমা হয়)।',
      },
    ],
  },

  // =========================================================================
  // 7. SCHEDULE D
  // =========================================================================
  {
    id: 'sch-d',
    code: 'Schedule D',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Capital Gains and Losses',
    titleBn: 'মূলধনী সম্পদ বিক্রির লাভ-ক্ষতি (স্টক, ক্রিপ্টো, প্রোপার্টি)',
    shortRoleEn: 'Line 16 / 21 → Form 1040 Line 7a (0%/15%/20% LTCG | -$3k Limit)',
    ircAuthority: 'IRC §1(h), §1091 (Wash Sale), §1211, §1212, §1222 · Schedule D',
    primary1040Target: '1040 Line 7a',
    purposeEn:
      'Summarizes Short-Term (held ≤1 year, ordinary tax rates) and Long-Term (held >1 year, preferential 0%/15%/20% rates) capital asset dispositions from Form 8949, Form 1099-B, Form 1099-DA (Digital Assets), Schedule K-1, and Form 4797 Sec. 1231 gains.',
    purposeBn:
      'স্টক, মিউচুয়াল ফান্ড, ETF, ক্রিপ্টোকারেন্সি (1099-DA) এবং দ্বিতীয় বাড়ি বা ব্যবসার মূলধনী সম্পদ বিক্রির Short-Term ও Long-Term লাভ-ক্ষতি হিসাব করে Form 1040 Line 7a-তে পাঠায়।',
    whenRequiredEn: [
      'Sold stocks, ETFs, crypto/NFTs (1099-B or 2026 Form 1099-DA), real estate/second home (Form 1099-S or taxable portion over IRC §121 exclusion).',
      'Had a capital loss carryforward from prior years or received capital gain boxes on Schedule K-1 or Form 4797.',
    ],
    whenRequiredBn: [
      'স্টক, ETF, ক্রিপ্টো (1099-B / 1099-DA) বা দ্বিতীয় বাড়ি বিক্রি করলে।',
      'আগের বছরের Capital Loss Carryforward ব্যবহার করতে হলে বা K-1/Form 4797 থেকে ক্যাপিটাল গেইন এলে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–7',
        titleEn: 'Short-Term Capital Gains & Losses (Held ≤ 1 Year)',
        roleEn: 'Transfers short-term sales from Form 8949 (and 1099-B Box A direct), K-1 short-term boxes, and prior-year short-term loss carryforwards; net ST gains are taxed at regular ordinary brackets.',
        roleBn: '১ বছর বা কম সময়ের মধ্যে কেনা-বেচা হওয়া সম্পদের লাভ-ক্ষতি এখানে বসে (যাতে সাধারণ ইনকাম ট্যাক্স রেট প্রযোজ্য)।',
      },
      {
        partOrLine: 'Part II · Lines 8–15',
        titleEn: 'Long-Term Capital Gains & Losses (Held > 1 Year)',
        roleEn: 'Combines Form 8949 long-term sales, 1099-DIV Box 2a capital gain distributions, K-1 long-term boxes, and Form 4797 Sec. 1231 gains—eligible for 0% / 15% / 20% tax rates.',
        roleBn: '১ বছর ১ দিন+ ধরে রাখা সম্পদের লাভ, মিউচুয়াল ফান্ড ডিস্ট্রিবিউশন ও Form 4797 গেইন এখানে বসে (কম ০%/১৫%/২০% রেট)।',
      },
      {
        partOrLine: 'Part III · Lines 16–21',
        titleEn: 'Summary, $3,000 ($1,500 MFS) Annual Loss Cap & Carryforward',
        roleEn: 'Combines ST + LT. Net gain flows to 1040 Line 7a (and Qualified Dividends/Cap Gain Worksheet). Net loss is capped at -$3,000/yr (-$1,500 MFS) on Line 7a; excess carries forward indefinitely.',
        roleBn: 'মোট গেইন হলে Line 7a-তে বসে কম রেটে ট্যাক্স হয়; আর নিট লস হলে বছরে সর্বোচ্চ -$3,000 (MFS -$1,500) Line 7a-তে কমে ও বাকিটা পরের বছরে Carry forward হয়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Form 8949 (1099-B / 1099-DA), 1099-DIV Box 2a, Form 4797 & Schedule K-1',
        targetScheduleId: 'sch-k1',
        exactLine: 'Schedule D Lines 1–13',
        detailEn: 'Brokerage Wash Sales, Crypto (1099-DA), K-1 Boxes 8/9a, and Sec. 1231 gains from Form 4797 all merge here.',
        detailBn: 'Form 8949 (স্টক/ক্রিপ্টো), 1099-DIV ক্যাপ গেইন, K-1 এবং Form 4797-এর লং-টার্ম লাভ এখানে জমা হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 7a',
        exactLine: 'Schedule D Line 16 / 21 → 1040 Line 7a',
        detailEn: 'Directly enters 1040 Line 9 Total Income and triggers the Qualified Dividends & Capital Gain Tax Worksheet (or Schedule D Tax Worksheet).',
        detailBn: 'সরাসরি 1040 Line 7a হয়ে মোট আয়ে যোগ/বিয়োগ হয় এবং কম ট্যাক্স রেটের ওয়ার্কশিটে যায়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Form 1099-B & 2026 Form 1099-DA', useEn: 'Stock, ETF, and Digital Asset proceeds/cost basis via Form 8949', useBn: 'স্টক, ফান্ড ও ক্রিপ্টো ক্রয়-বিক্রয় হিসাব' },
      { doc: 'Form 1099-S / Closing Disclosure', useEn: 'Second-home or investment property sales', useBn: 'দ্বিতীয় বাড়ি বা জমির বিক্রি' },
      { doc: 'Prior Return Capital Loss Carryforward', useEn: 'Schedule D Line 6 (ST) & Line 14 (LT)', useBn: 'আগের বছরের অব্যবহৃত লস ক্যারিফরোয়ার্ড' },
    ],
    workedCase: {
      titleEn: 'Net Stock + Crypto Capital Loss Capped at $3,000 ($1,500 MFS)',
      titleBn: 'স্টক ও ক্রিপ্টো লস $3,000 সীমা এবং বাকি লস Carryforward',
      scenarioEn:
        'Sam (Single) had +$2,000 short-term gain from crypto (1099-DA) and -$10,000 long-term loss from tech stock (1099-B, no wash sales).',
      scenarioBn:
        'স্যাম (Single) ক্রিপ্টোতে +$2,000 শর্ট-টার্ম লাভ করেছেন এবং স্টকে -$10,000 লং-টার্ম লোকসান করেছেন।',
      mathStepsEn: [
        'Part I Net ST = +$2,000; Part II Net LT = -$10,000 → Combined Line 16 Net Loss = -$8,000.',
        'Line 21 (Single limit): Deduct only -$3,000 this year on Form 1040 Line 7a against W-2 income.',
        'Capital Loss Carryover Worksheet: Remaining $5,000 ($8,000 − $3,000) long-term loss carries forward to 2027!',
      ],
      mathStepsBn: [
        'সম্মিলিত নিট লস = +$2,000 − $10,000 = -$8,000।',
        'এ বছর 1040 Line 7a-তে সর্বোচ্চ -$3,000 বাদ যাবে (MFS হলে -$1,500)।',
        'বাকি $5,000 লস পরবর্তী বছরগুলোতে আজীবন ক্যারিফরোয়ার্ড হবে।',
      ],
      finalPlacementEn: '1040 Line 7a = -$3,000 | Carryforward to 2027 = $5,000 LT Loss',
      finalPlacementBn: '1040 Line 7a = -$3,000 | পরের বছরের ক্যারিফরোয়ার্ড = $5,000',
    },
    commonTrapsEn: [
      'Wash Sale Rule (IRC §1091): Buying the exact same stock within 30 days BEFORE or AFTER a loss sale disallows that loss immediately on Form 8949 (Code W) and adds it to the new basis.',
      'Entering 0 cost basis on crypto/RSU sales when Form 1099-B/1099-DA reports "Noncovered" basis as blank overtaxes the entire gross proceeds!',
    ],
    commonTrapsBn: [
      'লোকসানে স্টক বিক্রির ৩০ দিন আগে বা পরে একই স্টক কিনলে Wash Sale (Code W)-এর কারণে ওই বছরের লস কাটা যায় না।',
      'Noncovered বা ক্রিপ্টো 1099-এ কেনার দাম (Cost Basis) ফাঁকা থাকলে $0 ধরে পুরো বিক্রয়মূল্যের ওপর ট্যাক্স বসাবেন না—কেনার প্রমাণ খুঁজে Basis বসান।',
    ],
    termNotes: [
      {
        term: 'Personal Asset Loss Rule (Car / Primary Home)',
        meaningEn:
          'Gains on personal-use property (over the $250k/$500k §121 home exclusion) are taxable on Schedule D, but LOSSES on personal-use property (like selling your personal car or primary residence for less than cost) are NEVER deductible.',
        meaningBn:
          'ব্যক্তিগত গাড়ি বা নিজের বাসা বিক্রি করে লাভ হলে (সীমার বেশি) ট্যাক্স লাগে, কিন্তু ব্যক্তিগত জিনিস লোকসানে বিক্রি করলে Schedule D-তে কোনো লস বাদ দেওয়া যায় না।',
      },
    ],
  },

  // =========================================================================
  // 8. SCHEDULE E
  // =========================================================================
  {
    id: 'sch-e',
    code: 'Schedule E',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Supplemental Income and Loss',
    titleBn: 'ভাড়া (Rental), রয়্যালটি এবং K-1 / REMIC আয়-ব্যয়',
    shortRoleEn: 'Line 26 / 41 → Schedule 1 Line 5 → 1040 Line 8 (+ SE if Active 1065)',
    ircAuthority: 'IRC §167/168 (27.5 yr Depr.), §469 (Passive), §702, §1366 · Pub. 527',
    primary1040Target: 'Schedule 1 Line 5 (→ 1040 Line 8)',
    purposeEn:
      'Reports passive and flow-through income outside sole-prop Schedule C: Rental Real Estate & Royalties (Part I), Partnerships & S-Corporations from Schedule K-1 (Part II), Estates/Trusts from Schedule K-1 (Part III), and REMICs from Schedule Q (Part IV).',
    purposeBn:
      'বাড়িভাড়া ও রয়্যালটি (Part I), Partnership/S-Corp K-1 (Part II), Estate/Trust K-1 (Part III), এবং REMIC Schedule Q (Part IV)-এর নিট আয়-ক্ষতি একত্র করে Schedule 1 Line 5 হয়ে Form 1040 Line 8-এ পাঠায়।',
    whenRequiredEn: [
      'Taxpayer rents out a house, condo, room, commercial building, or earns oil/book/patent royalties.',
      'Taxpayer owns shares or units in a Partnership/MMLLC (Form 1065 K-1), S-Corp (Form 1120-S K-1), Estate/Trust (Form 1041 K-1), or REMIC (Schedule Q).',
    ],
    whenRequiredBn: [
      'বাড়ি, অ্যাপার্টমেন্ট বা জমি ভাড়া দিয়ে আয় হলে বা রয়্যালটি পেলে।',
      'Form 1065 (Partnership), Form 1120-S (S-Corp), Form 1041-এর Schedule K-1 অথবা Schedule Q থাকলে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1–26',
        titleEn: 'Rental Real Estate & Royalties (27.5-Year Residential Depreciation)',
        roleEn: 'Tracks rents received minus mortgage interest, property taxes, repairs, insurance, management fees, and 27.5-yr depreciation (Form 4562). Losses hit Form 8582 Passive Activity Limits ($25k mom-and-pop allowance if MAGI <$100k–$150k).',
        roleBn: 'ভাড়া আয় থেকে মেরামত, সুদ, ট্যাক্স ও ২৭.৫ বছরের ভবন অবচয় বাদ দেয়; লস হলে Form 8582 প্যাসিভ লস নিয়ম ($25k ছাড়, MAGI >$150k হলে স্থগিত) প্রযোজ্য হয়।',
      },
      {
        partOrLine: 'Part II · Lines 27–32',
        titleEn: 'Income or Loss From Partnerships (1065) & S-Corps (1120-S)',
        roleEn: 'Separates Passive vs. Nonpassive K-1 columns, checks Basis (Form 7203 for S-Corp), At-Risk (Form 6198), and unreimbursed partner expenses (UPE).',
        roleBn: '1065 ও 1120-S K-1-এর পাসিভ বনাম নন-প্যাসিভ লাভ-ক্ষতি আলাদা করে এবং Basis (Form 7203) ও At-Risk (Form 6198) সীমা যাচাই করে।',
      },
      {
        partOrLine: 'Part III & Part IV · Lines 33–41',
        titleEn: 'Estates/Trusts (1041 K-1) & REMICs (Schedule Q) → Line 41',
        roleEn: 'Reports Form 1041 K-1 ordinary income and Schedule Q REMIC residual income; sums Parts I–IV onto Line 41 → Schedule 1 Line 5.',
        roleBn: 'Form 1041 K-1 এবং Schedule Q-এর আয় যোগ করে মোট Line 41 তৈরি করে যা Schedule 1 Line 5-এ যায়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Schedule K-1 (1065, 1120-S, 1041) & Schedule Q + Form 4562 / 8582 / 7203',
        targetScheduleId: 'sch-k1',
        exactLine: 'Schedule E Parts I–IV',
        detailEn: 'K-1 ordinary income (Box 1) & guaranteed payments (1065 Box 4) flow here; Form 8582 suspends excess passive rental losses.',
        detailBn: 'K-1 (1065/1120-S/1041) এবং Schedule Q-এর সাধারণ আয় এখানে প্রবাহিত হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule 1 Line 5 (Income)',
        targetScheduleId: 'sch-1',
        exactLine: 'Sch E Line 26 / 41 → Sch 1 Line 5 → 1040 Line 8',
        detailEn: 'Feeds Form 1040 Total Income (Line 8) and qualifies eligible business K-1s/rentals for Form 8995 QBI.',
        detailBn: 'নিট আয় Schedule 1 Line 5 হয়ে 1040 Line 8-এ যায় এবং যোগ্য K-1/ভাড়া ২০% QBI ছাড় পেতে পারে।',
      },
      {
        label: 'Schedule SE (Only Active 1065 K-1 Box 14A)',
        targetScheduleId: 'sch-se',
        exactLine: '1065 K-1 Box 14A → Schedule SE Line 2',
        detailEn: 'S-Corp K-1 (1120-S) & Rental real estate do NOT pay SE tax; ONLY General/Active 1065 Partnership K-1 Box 14A flows to Schedule SE.',
        detailBn: 'ভাড়া ও S-Corp K-1-এ SE ট্যাক্স নেই—কেবল অ্যাক্টিভ Partnership (1065 Box 14A) থাকলে তা Schedule SE-তে যায়!',
      },
    ],
    sourceDocuments: [
      { doc: 'Schedule K-1 (1065 / 1120-S / 1041)', useEn: 'Part II & III flow-through income/loss', useBn: 'ব্যবসা ও ট্রাস্টের K-1 স্টেটমেন্ট' },
      { doc: 'Schedule Q (REMIC) & 1099-MISC Royalties', useEn: 'Part I Royalties & Part IV REMIC income', useBn: 'রয়্যালটি ও REMIC আয়' },
      { doc: 'Closing Statement + Form 1098 (Rental)', useEn: 'Sets depreciable building basis (exclude Land!) & mortgage interest', useBn: 'ভাড়া বাড়ির দাম (জমি বাদে অবচয়) ও সুদ' },
    ],
    workedCase: {
      titleEn: 'Rental Property + Mixed K-1 (1065 Active + 1120-S) on Single Return',
      titleBn: 'সিঙ্গেল ফাইলারের বাড়িভাড়া + K-1 (1065) + K-1 (1120-S)',
      scenarioEn:
        'Parker (Single) owns a rental ($24,000 rent − $18,000 expenses/depr = +$6,000), an active 1065 K-1 (Box 1 = +$15,000, Box 14A = $15,000), and an 1120-S S-Corp K-1 (Box 1 = +$25,000, plus separate W-2 $40k).',
      scenarioBn:
        'সিঙ্গেল ফাইলার পার্কারের বাড়িভাড়া নিট লাভ $6,000, অ্যাক্টিভ 1065 K-1 $15,000 (Box 14A সহ) এবং S-Corp 1120-S K-1 $25,000।',
      mathStepsEn: [
        'Schedule E Part I Rental = +$6,000.',
        'Schedule E Part II = +$15,000 (1065 K-1) + $25,000 (1120-S K-1) = +$40,000.',
        'Total Schedule E (Line 41) = $6,000 + $40,000 = $46,000 → Schedule 1 Line 5 → 1040 Line 8.',
        'Schedule SE applies ONLY to the $15,000 from 1065 K-1 Box 14A ($2,119 SE tax) — NOT the $6k rental and NOT the $25k S-Corp K-1!',
      ],
      mathStepsBn: [
        'Schedule E মোট আয় = $6,000 (ভাড়া) + $15,000 (1065) + $25,000 (1120-S) = $46,000 → Schedule 1 Line 5।',
        'Schedule SE ট্যাক্স বসবে শুধু 1065 K-1 Box 14A ($15,000)-এর ওপর (~$2,119)—ভাড়া বা 1120-S K-1-এ SE ট্যাক্স বসবে না!',
      ],
      finalPlacementEn: 'Sch 1 L5 = $46,000 | Schedule SE Base = $15,000 only (1065 K-1)',
      finalPlacementBn: 'Sch 1 Line 5 = $46,000 | SE ট্যাক্স কেবল $15,000 (1065)-এ',
    },
    commonTrapsEn: [
      'Depreciating LAND on a rental property—ONLY the structure/building depreciates over 27.5 years (residential) or 39 years (commercial); land NEVER depreciates.',
      'Forgetting Form 7203 (S-Corp Stock & Debt Basis) when claiming an S-Corp K-1 loss—losses above basis are suspended!',
    ],
    commonTrapsBn: [
      'ভাড়া বাড়ির অবচয় (Depreciation) হিসাব করার সময় জমির (Land) দাম বাদ দিতে হয়—জমির ওপর কখনোই Depreciation হয় না।',
      'S-Corp K-1-এ লস থাকলে Form 7203 দিয়ে মালিকের Stock/Debt Basis যাচাই না করলে অডিটে লস বাতিল হয়।',
    ],
    termNotes: [
      {
        term: 'Passive Activity Loss Limit (Form 8582 — $25,000 Allowance)',
        meaningEn:
          'Rental real estate is automatically passive, so net losses usually offset ONLY other passive income—except "active participants" with MAGI ≤$100,000 can deduct up to $25,000 against W-2 wages (phasing out completely at $150,000 MAGI).',
        meaningBn:
          'বাড়িভাড়ার লস সাধারণত প্যাসিভ লস; তবে মালিক নিজে ব্যবস্থাপনায় যুক্ত থাকলে ও MAGI $100k-এর নিচে হলে বছরে সর্বোচ্চ $25,000 পর্যন্ত W-2 আয় থেকে বাদ দেওয়া যায় ($150k+ হলে সুযোগটি বন্ধ হয়)।',
      },
    ],
  },

  // =========================================================================
  // 9. SCHEDULE F
  // =========================================================================
  {
    id: 'sch-f',
    code: 'Schedule F',
    group: 'lettered-source',
    groupLabelEn: 'Income & Deduction Lettered',
    officialTitleEn: 'Profit or Loss From Farming',
    titleBn: 'কৃষি, খামার ও গবাদিপশুর ব্যবসার লাভ-ক্ষতি',
    shortRoleEn: 'Line 34 → Schedule 1 Line 6 (1040 L8) & Schedule SE (Line 1a/1b)',
    ircAuthority: 'IRC §61, §162, §175, §1301 (Schedule J Averaging) · IRS Pub. 225',
    primary1040Target: 'Schedule 1 Line 6 (→ 1040 Line 8) & Schedule SE',
    purposeEn:
      'Reports agricultural, livestock, dairy, poultry, fish, fruit, or timber-farm revenues, government agricultural subsidies (1099-G), crop insurance proceeds, and farm operating costs for individual farmers.',
    purposeBn:
      'কৃষি খামার, ডেইরি, পোল্ট্রি, মৎস্য বা ফলের বাগান ব্যবসার আয়, সরকারি কৃষি ভর্তুকি ও ফসলের বিমা থেকে প্রাপ্ত টাকা এবং খামারের খরচ বাদ দিয়ে নিট লাভ-ক্ষতি বের করে।',
    whenRequiredEn: [
      'Operating a farm as a sole proprietorship or Single-Member LLC (or farming QJV) growing/raising agricultural products for profit.',
      'Do NOT use Schedule F for cash farm rental where landlord does not materially participate (that goes on Form 4835 / Schedule E!).',
    ],
    whenRequiredBn: [
      'একক মালিকানা বা SMLLC হিসেবে লাভের উদ্দেশ্যে কৃষি/খামার ব্যবসা পরিচালনা করলে।',
      'জমি শুধু নগদ ভাড়ায় দিয়ে রাখলে ও চাষে সরাসরি যুক্ত না থাকলে Schedule F নয়, বরং Form 4835 বা Schedule E ব্যবহার করতে হয়।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I / Part III · Income',
        titleEn: 'Cash vs. Accrual Farm Sales, Subsidies & Crop Insurance',
        roleEn: 'Reports sales of livestock, produce, grains, cooperative distributions (1099-PATR), USDA payments (1099-G), and crop insurance payouts.',
        roleBn: 'ফসল ও পশু বিক্রয়, সমবায় লভ্যাংশ (1099-PATR), সরকারি কৃষি অনুদান (1099-G) ও ফসল বিমার আয় এখানে বসে।',
      },
      {
        partOrLine: 'Part II · Lines 10–33',
        titleEn: 'Farm Deductions (Feed, Seed, Fertilizer, Labor, Depr.)',
        roleEn: 'Deducts feed, seeds, chemicals, custom hire, fuel, repairs, veterinary costs, and farm equipment depreciation (Form 4562).',
        roleBn: 'পশুখাদ্য, বীজ, সার, কীটনাশক, শ্রমিক মজুরি, ট্র্যাক্টর জ্বালানি ও যন্ত্রের অবচয় বাদ দেওয়া হয়।',
      },
      {
        partOrLine: 'Line 34 · Net Farm Profit or (Loss)',
        titleEn: 'Flows to Schedule 1 Line 6 + Schedule SE (Line 1a/1b)',
        roleEn: 'Routes net farm earnings to Form 1040 (via Schedule 1 Line 6) and to Schedule SE (with special Farm Optional Method if gross/net is low) plus optional Schedule J averaging.',
        roleBn: 'নিট লাভ-ক্ষতি Schedule 1 Line 6 হয়ে 1040-এ যায় এবং Schedule SE-তে (কৃষকদের বিশেষ Optional Method সহ) প্রবাহিত হয়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Form 1099-PATR, Form 1099-G (USDA), & Form 4562 (Farm Assets)',
        exactLine: 'Schedule F Parts I & II',
        detailEn: 'Farm equipment depreciation, livestock sales (4797 for breeding stock), and USDA payments feed Schedule F.',
        detailBn: 'কৃষি সমবায় 1099-PATR, ভর্তুকি 1099-G ও যন্ত্রের অবচয় এখানে যুক্ত হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule 1 Line 6 (Income)',
        targetScheduleId: 'sch-1',
        exactLine: 'Sch F Line 34 → Sch 1 Line 6 → 1040 Line 8',
        detailEn: 'Adds net farm income/loss to Form 1040 Line 9 Total Income.',
        detailBn: 'নিট কৃষি লাভ-ক্ষতি Schedule 1 Line 6 হয়ে 1040 Line 8-এ যায়।',
      },
      {
        label: 'Schedule SE (Line 1a / 1b)',
        targetScheduleId: 'sch-se',
        exactLine: 'Sch F Line 34 → Sch SE Line 1a / 1b',
        detailEn: 'Subject to 15.3% SE tax (and allows Farm Optional Method to earn SS credits even in low-profit years).',
        detailBn: 'খামারের লাভে ১৫.৩% SE ট্যাক্স হয়; এমনকি লাভ কম বা লস হলেও Farm Optional Method-এ সোশ্যাল সিকিউরিটি ক্রেডিট অর্জন করা যায়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Forms 1099-PATR & 1099-G (Ag)', useEn: 'Co-op patronage dividends & USDA farm program payments', useBn: 'সমবায় ও সরকারি কৃষি ভর্তুকি ফর্ম' },
      { doc: 'Farm Ledger & Form 4562', useEn: 'Feed, seed, fertilizer, repairs, and tractor depreciation', useBn: 'বীজ-সার-খাদ্য ও যন্ত্রের অবচয় হিসাব' },
    ],
    workedCase: {
      titleEn: 'Family Dairy & Crop Farm Flowing Through Sch 1 & Sch SE',
      titleBn: 'পারিবারিক খামারের আয় Schedule 1 ও Schedule SE ফ্লো',
      scenarioEn:
        'A farmer had $65,000 crop/milk sales and $5,000 USDA payment ($70,000 gross), with $50,000 feed, seed, fuel, and equipment depreciation.',
      scenarioBn:
        'একজন কৃষকের ফসল ও দুধ বিক্রি $65,000 এবং সরকারি ভর্তুকি $5,000 (মোট $70,000), আর বীজ-খাদ্য-জ্বালানি ও অবচয় খরচ $50,000।',
      mathStepsEn: [
        'Schedule F Line 34 Net Farm Profit = $70,000 − $50,000 = $20,000.',
        'Schedule 1 Line 6 = +$20,000 → Form 1040 Line 8.',
        'Schedule SE Line 1a = +$20,000 → $20,000 × 92.35% × 15.3% = $2,826 SE tax (Schedule 2 L4) and $1,413 half deduction (Schedule 1 L15).',
      ],
      mathStepsBn: [
        'Schedule F নিট লাভ = $20,000 → Schedule 1 Line 6 (1040 Line 8)।',
        'Schedule SE ট্যাক্স = $2,826 (Schedule 2) এবং অর্ধেক ছাড় = $1,413 (Schedule 1 Line 15)।',
      ],
      finalPlacementEn: 'Sch 1 L6 = +$20,000 | Sch 2 L4 = $2,826 | Sch 1 L15 = -$1,413',
      finalPlacementBn: 'Sch 1 L6 = +$20,000 | Sch 2 L4 = $2,826 | Sch 1 L15 = -$1,413',
    },
    commonTrapsEn: [
      'Mixing Schedule F (active farming) with cash-rent farm leasing (Form 4835 / Schedule E, which does NOT trigger SE tax).',
      'Putting dairy/breeding livestock sales on Schedule F instead of Form 4797 (which loses capital gain treatment and pays extra SE tax!).',
    ],
    commonTrapsBn: [
      'জমি নগদ ভাড়ায় দিলে তা Schedule F নয়—Schedule E বা Form 4835-এ যায় (যেখানে SE ট্যাক্স নেই)।',
      'প্রজনন বা দুগ্ধবতী পশু বিক্রি করলে Schedule F নয়, বরং Form 4797 ব্যবহার করতে হয়—নাহলে অযথা SE ট্যাক্স দিতে হবে।',
    ],
    termNotes: [
      {
        term: 'Farm Optional Method (Schedule SE Part II)',
        meaningEn:
          'Even if a farm had a bad year with tiny profit or a net loss, farmers with enough gross farm income can opt into the Farm Optional Method on Schedule SE to pay a small SE tax and keep earning Social Security work credits and EITC.',
        meaningBn:
          'কোনো বছর খামারে লোকসান হলেও কৃষক চাইলে Schedule SE-তে Optional Method নিয়ে সামান্য SE ট্যাক্স দিয়ে নিজের সোশ্যাল সিকিউরিটি ক্রেডিট ও EITC চালু রাখতে পারেন।',
      },
    ],
  },

  // =========================================================================
  // 10. SCHEDULE SE
  // =========================================================================
  {
    id: 'sch-se',
    code: 'Schedule SE',
    group: 'se-family-credits',
    groupLabelEn: 'SE Tax & Family Credits',
    officialTitleEn: 'Self-Employment Tax',
    titleBn: 'স্ব-কর্মসংস্থান কর (১৫.৩% সোশ্যাল সিকিউরিটি ও মেডিকেয়ার ট্যাক্স)',
    shortRoleEn: '100% → Sch 2 Line 4 (Tax) & 50% → Sch 1 Line 15 (AGI Deduction)',
    ircAuthority: 'IRC §1401, §1402, §164(f) · 2026 SS Wage Base $184,500',
    primary1040Target: 'Schedule 2 Line 4 & Schedule 1 Line 15',
    purposeEn:
      'Computes Social Security (12.4% up to the 2026 combined $184,500 cap) and Medicare (2.9%, no cap) for self-employed individuals because they act as both employee and employer. Simultaneously sends 100% of the tax to Schedule 2 AND 50% back as an above-the-line deduction to Schedule 1 Part II Line 15.',
    purposeBn:
      'নিজের ব্যবসায় বা ফ্রিল্যান্সিংয়ে কর্মী ও মালিক উভয় অংশই নিজের হওয়ায় ১৫.৩% (১২.৪% SS + ২.৯% Medicare) ট্যাক্স হিসাব করে। এর ১০০% কর যায় Schedule 2-তে, আর অর্ধেক (৫০%) ছাড় হিসেবে যায় Schedule 1 Line 15-এ।',
    whenRequiredEn: [
      'Net earnings from self-employment (combined Schedule C + Schedule F + Active 1065 K-1 Box 14A) are $400 or more (or church employee wages >= $108.28).',
      'NOT required for S-Corp K-1 distributions, rental properties, interest, dividends, or capital gains.',
    ],
    whenRequiredBn: [
      'Schedule C + Schedule F + অ্যাক্টিভ 1065 K-1 মিলে নিট আয় $400 বা তার বেশি হলেই বাধ্যতামূলক।',
      'S-Corp K-1 (1120-S), বাড়িভাড়া, সুদ, ডিভিডেন্ড বা স্টক গেইনে Schedule SE লাগে না।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Lines 1a, 1b & 2',
        titleEn: 'Combine Farm (Sch F) + Nonfarm (Sch C + Active 1065 K-1 Box 14A)',
        roleEn: 'Brings net profit from Schedule F (Line 1a) and Schedule C / active 1065 K-1 (Line 2); losses from one business offset profits from another here.',
        roleBn: 'খামার, ব্যবসা ও অ্যাক্টিভ পার্টনারশিপের আয়-ক্ষতি একত্র করে। এক ব্যবসার লস অন্য ব্যবসার SE ট্যাক্স কমায়।',
      },
      {
        partOrLine: 'Line 4a · 92.35% Adjustment Factor',
        titleEn: 'Equivalent Employer-Half Reduction Before Taxing',
        roleEn: 'Multiplies net SE profit by 92.35% (1 − 7.65%) so self-employed individuals aren’t taxed on the employer half—mirroring W-2 employees. If result < $400, SE tax = $0 (Line 3 threshold: $400 gross net profit / $433.13 before 92.35%).',
        roleBn: 'নিট আয়কে ৯২.৩৫%-এ নামিয়ে এনে ট্যাক্স হিসাব করা হয় যেন কর্মীদের মতো মালিকের অংশের ওপর বাড়তি ট্যাক্স না বসে।',
      },
      {
        partOrLine: 'Lines 7–11 · 2026 SS Cap Coordination ($184,500)',
        titleEn: 'Coordinates W-2 Social Security Wages + SE Earnings',
        roleEn: 'Applies 12.4% SS tax ONLY on the remaining cap room ($184,500 minus W-2 Box 3 wages!). The 2.9% Medicare rate applies to ALL 92.35% earnings with NO cap.',
        roleBn: 'আগে W-2 চাকরির বেতন $184,500 থেকে বাদ দিয়ে বাকি অংশেই কেবল ১২.৪% SS ট্যাক্স বসে; কিন্তু ২.৯% Medicare পুরো আয়েই বসে।',
      },
      {
        partOrLine: 'Line 12 & Line 13 · Dual Split Output',
        titleEn: 'Line 12 (100% Tax → Sch 2) & Line 13 (50% Ded. → Sch 1 L15)',
        roleEn: 'Line 12 sends 100% of SE tax to Schedule 2 Line 4; Line 13 sends half (50%) to Schedule 1 Line 15 to lower AGI!',
        roleBn: 'Line 12 পুরো ট্যাক্স পাঠায় Schedule 2-তে, আর Line 13 ঠিক তার অর্ধেক পাঠায় Schedule 1 Line 15-এ AGI কমাতে।',
      },
    ],
    flowsFrom: [
      {
        label: 'Schedule C (Line 31), Schedule F (Line 34) & Active 1065 K-1 (Box 14A)',
        targetScheduleId: 'sch-c',
        exactLine: 'Schedule SE Lines 1a & 2',
        detailEn: 'Also pulls W-2 Box 3 Social Security wages onto Line 8a to avoid over-paying the $184,500 SS cap.',
        detailBn: 'Schedule C, F ও 1065 K-1 থেকে আয় আনে এবং W-2 Box 3 বেতন দেখে $184,500 সীমা সমন্বয় করে।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule 2 Line 4 (100% SE Tax)',
        targetScheduleId: 'sch-2',
        exactLine: 'Sch SE Line 12 → Sch 2 Line 4 → 1040 Line 23',
        detailEn: 'Adds full SE tax onto Form 1040 Line 23.',
        detailBn: 'সম্পূর্ণ SE ট্যাক্স Schedule 2 হয়ে Form 1040 Line 23-এ যোগ হয়।',
      },
      {
        label: 'Schedule 1 Part II Line 15 (50% AGI Adjustment)',
        targetScheduleId: 'sch-1',
        exactLine: 'Sch SE Line 13 → Sch 1 Line 15 → 1040 Line 10',
        detailEn: 'Subtracts half of SE tax above-the-line to lower AGI (and QBI base).',
        detailBn: 'অর্ধেক SE ট্যাক্স Schedule 1 Line 15 হয়ে AGI কমায়।',
      },
    ],
    sourceDocuments: [
      { doc: 'Schedule C / F & 1065 K-1 (Box 14A)', useEn: 'Net self-employment earnings', useBn: 'স্ব-কর্মসংস্থানের নিট আয়' },
      { doc: 'Form W-2 (Box 3 & Box 7)', useEn: 'Checks how much of $184,500 SS cap was already used at a W-2 job', useBn: 'চাকরি থেকে কতটুকু SS সীমা ব্যবহৃত হয়েছে তা দেখা' },
    ],
    workedCase: {
      titleEn: 'High-Earner with W-2 ($160,000) + Side Schedule C ($50,000) in 2026',
      titleBn: '২০২৬-এ $160k W-2 চাকরি + $50k সাইড বিজনেসের SS ক্যাপ হিসাব',
      scenarioEn:
        'A software engineer has W-2 Box 3 = $160,000 and side consulting net profit on Schedule C = $50,000.',
      scenarioBn:
        'একজন ইঞ্জিনিয়ারের W-2 Box 3 বেতন $160,000 এবং সাইড কনসাল্টিংয়ের Schedule C নিট লাভ $50,000।',
      mathStepsEn: [
        'Line 4a SE base = $50,000 × 92.35% = $46,175.',
        '2026 Remaining SS cap room = $184,500 − $160,000 (W-2 Box 3) = $24,500 ONLY!',
        'SS portion = 12.4% × $24,500 = $3,038 | Medicare portion = 2.9% × $46,175 = $1,339.',
        'Total SE Tax (Line 12 → Sch 2 L4) = $4,377 | Deductible 50% (Line 13 → Sch 1 L15) = $2,189!',
      ],
      mathStepsBn: [
        'SE ভিত্তি = $50,000 × ৯২.৩৫% = $46,175।',
        '২০২৬-এর অবশিষ্ট SS ক্যাপ = $184,500 − $160,000 = মাত্র $24,500!',
        'SS ট্যাক্স = ১২.৪% × $24,500 ($3,038) + Medicare = ২.৯% × $46,175 ($1,339) = মোট $4,377 (Schedule 2) এবং অর্ধেক ছাড় $2,189 (Schedule 1 L15)।',
      ],
      finalPlacementEn: 'Saved ~$2,688 in SS tax by coordinating W-2 Box 3 with the $184,500 cap!',
      finalPlacementBn: 'W-2 Box 3 ও $184,500 সীমা সমন্বয়ে ~$2,688 বাড়তি SS ট্যাক্স থেকে বাঁচা গেল।',
    },
    commonTrapsEn: [
      'Each spouse on a Joint Return (MFJ) with SE income MUST file their OWN separate Schedule SE (up to $184,500 cap per person, NOT shared!).',
      'Forgetting 1065 K-1 Box 14 Code A (Guaranteed Payments & Active Partner share) on Schedule SE causes IRS CP2000 underpayment notices.',
    ],
    commonTrapsBn: [
      'জয়েন্ট রিটার্নে (MFJ) স্বামী ও স্ত্রী দুজনেরই SE আয় থাকলে দুজনের জন্য ২টি আলাদা Schedule SE তৈরি করতে হবে ($184,500 সীমা ব্যক্তিপ্রতি)।',
      'অ্যাক্টিভ 1065 K-1 (Box 14A) Schedule SE-তে দিতে ভুলে গেলে IRS থেকে বকেয়া ট্যাক্স ও জরিমানার নোটিশ আসে।',
    ],
    termNotes: [
      {
        term: 'Why Multiply by 92.35% First?',
        meaningEn:
          'W-2 employers don’t pay FICA on the 7.65% employer match they pay on your behalf. Multiplying net profit by 92.35% (100% − 7.65%) puts self-employed taxpayers on equal footing before applying the 15.3% rate.',
        meaningBn:
          'চাকরিতে মালিকের দেওয়া ৭.৬৫% অংশের ওপর কর্মীকে FICA দিতে হয় না। সেই সমতা আনতেই ব্যবসার লাভকে আগে ৯২.৩৫% করে তারপর ১৫.৩% ধরা হয়।',
      },
    ],
  },

  // =========================================================================
  // 11. SCHEDULE 8812
  // =========================================================================
  {
    id: 'sch-8812',
    code: 'Schedule 8812',
    group: 'se-family-credits',
    groupLabelEn: 'SE Tax & Family Credits',
    officialTitleEn: 'Credits for Qualifying Children and Other Dependents',
    titleBn: 'চাইল্ড ট্যাক্স ক্রেডিট ($2,200), ACTC ($1,700) ও ODC ($500)',
    shortRoleEn: 'Nonrefundable → 1040 Line 19 | Refundable ACTC → 1040 Line 28',
    ircAuthority: 'IRC §24, §24(h) · 2026 OBBBA CTC $2,200 · Form 8867 Due Diligence',
    primary1040Target: '1040 Line 19 & Line 28',
    purposeEn:
      'Computes the 2026 Child Tax Credit (up to $2,200 per qualifying child under age 17 with a valid SSN), the Credit for Other Dependents ($500 nonrefundable for dependents 17+ or ITIN/ATIN dependents), high-income phaseouts ($200k / $400k MFJ), and the refundable Additional Child Tax Credit (ACTC up to $1,700/child).',
    purposeBn:
      '১৭ বছরের কম বয়সী ও valid SSN-ধারী প্রতি সন্তানের জন্য সর্বোচ্চ $2,200 CTC, রিফান্ডেবল অংশ ACTC (সর্বোচ্চ $1,700), এবং ১৭+ বয়সী বা ITIN-ধারী ডিপেন্ডেন্টদের জন্য $500 ODC হিসাব করে Form 1040 Line 19 ও Line 28-এ পাঠায়।',
    whenRequiredEn: [
      'Claiming ANY dependent on Form 1040 for Child Tax Credit ($2,200), Credit for Other Dependents ($500), or Additional Child Tax Credit (up to $1,700 refundable).',
      'Mandatory paid-preparer Form 8867 Due Diligence attachment whenever CTC/ACTC/ODC is claimed.',
    ],
    whenRequiredBn: [
      'Form 1040-এ যেকোনো যোগ্য সন্তান বা ডিপেন্ডেন্টের জন্য CTC ($2,200), ACTC ($1,700) অথবা ODC ($500) ক্লেইম করলে।',
      'প্রিপেয়ারারের জন্য এই ক্রেডিটগুলোর সাথে Form 8867 (Due Diligence) জমা ও নথি সংরক্ষণ বাধ্যতামূলক।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Part I · Nonrefundable CTC & ODC → 1040 Line 19',
        titleEn: '$2,200/Child (<17 SSN) + $500/Other Dependent − Phaseout',
        roleEn: 'Calculates $2,200 × qualifying children under 17 (must have valid work-eligible SSN issued on/before return due date) + $500 × other dependents (age 17+, parents, ITIN kids), reduced by $50 per $1,000 (or fraction) MAGI over $200,000 ($400,000 MFJ).',
        roleBn: 'প্রতি যোগ্য শিশু (<১৭ ও SSN) $2,200 + অন্য ডিপেন্ডেন্ট $500 হিসাব করে; MAGI $200k ($400k MFJ)-এর বেশি হলে প্রতি $1,000-এ $50 করে কমায়।',
      },
      {
        partOrLine: 'Part II-A · Additional Child Tax Credit (ACTC) → 1040 Line 28',
        titleEn: 'Refundable Cash Portion (15% of Earned Income Over $2,500, Max $1,700/Child)',
        roleEn: 'If tax liability is too low to use the full $2,200 CTC, up to $1,700 per qualifying child under 17 can be refunded as cash: 15% × (Earned Income − $2,500). (3+ children can also use SS tax minus EITC formula).',
        roleBn: 'আয়কর কম হওয়ায় পুরো $2,200 ব্যবহৃত না হলে, $2,500-এর উপরের Earned Income-এর ১৫% হারে প্রতি শিশুর জন্য সর্বোচ্চ $1,700 পর্যন্ত ক্যাশ রিফান্ড (ACTC) দেয়।',
      },
      {
        partOrLine: 'Part II-B / Bona Fide Residents & Form 2555 Block',
        titleEn: 'FEIE (Form 2555) Disables ACTC',
        roleEn: 'Filing Form 2555 (Foreign Earned Income Exclusion) completely disqualifies the taxpayer from claiming ANY refundable ACTC on Schedule 8812 Part II-A!',
        roleBn: 'মনে রাখবেন: Form 2555 (FEIE) ব্যবহার করলে রিফান্ডেবল ACTC সম্পূর্ণ বাতিল হয়ে যায় (প্রবাসী হলে Form 1116 বিবেচনা করুন)।',
      },
    ],
    flowsFrom: [
      {
        label: '1040 Dependents Table, Form 8332 & Form 1040 Line 18 Tax / Earned Income',
        exactLine: 'Schedule 8812 Lines 1–27',
        detailEn: 'Pulls tax liability from Line 18 (to split nonrefundable vs. refundable), SSN check, and Form 8332 noncustodial release.',
        detailBn: 'ডিপেন্ডেন্টের বয়স ও SSN চেক, Earned Income এবং 1040 Line 18 ট্যাক্স থেকে ডেটা নিয়ে হিসাব করে।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 19 (Nonrefundable) & Line 28 (Refundable ACTC)',
        exactLine: 'Sch 8812 Line 14 → 1040 L19 | Sch 8812 Line 27 → 1040 L28',
        detailEn: 'Also requires Paid Preparer Form 8867 compliance checklist.',
        detailBn: 'Nonrefundable অংশ যায় 1040 Line 19-এ এবং রিফান্ডেবল ACTC অংশ যায় Line 28-এ।',
      },
    ],
    sourceDocuments: [
      { doc: 'Valid SSN Cards (Taxpayer, Spouse & Child <17)', useEn: 'Mandatory for $2,200 CTC & $1,700 ACTC (ITIN child gets $500 ODC only)', useBn: 'CTC-র জন্য বৈধ SSN; ITIN থাকলে শুধু $500 ODC' },
      { doc: 'Form 8332 (Divorced Parents)', useEn: 'Allows noncustodial parent to claim CTC/ODC on Schedule 8812', useBn: 'ডিভোর্স কেসে Custodial পিতার/মাতার লিখিত ছাড়পত্র' },
      { doc: 'Form 8867 (Due Diligence)', useEn: 'Mandatory attachment ($635+ preparer penalty per error)', useBn: 'প্রিপেয়ারারের বাধ্যতামূলক যাচাই ফর্ম' },
    ],
    workedCase: {
      titleEn: '2 Kids Under 17 + Low Tax Liability Splitting CTC (1040 L19) & ACTC (L28)',
      titleBn: 'দুই সন্তান (<১৭) নিয়ে CTC (Line 19) ও ACTC রিফান্ড (Line 28) হিসাব',
      scenarioEn:
        'A Head of Household parent earned $28,500 W-2 wages, has 2 children ages 6 and 9 (both valid SSNs), and regular tax on 1040 Line 18 is $435.',
      scenarioBn:
        'একজন HOH অভিভাবকের W-2 বেতন $28,500, বয়স ৬ ও ৯ বছরের ২ সন্তান (valid SSN) এবং সাধারণ আয়কর Line 18 হলো $435।',
      mathStepsEn: [
        'Total potential 2026 CTC = 2 × $2,200 = $4,400.',
        'Nonrefundable Part I (Line 19): Only uses $435 to drop regular tax to $0! Remaining unused credit = $3,965.',
        'Refundable ACTC Cap: Lesser of remaining $3,965, $3,400 (2 × $1,700 max cap), or 15% × ($28,500 − $2,500 = $26,000) = $3,900 → Refundable ACTC on 1040 Line 28 = $3,400!',
      ],
      mathStepsBn: [
        'মোট ২০২৬ CTC = ২ × $2,200 = $4,400।',
        'Nonrefundable (Line 19): আয়কর $435-কে $0 করে দেয়; বাকি থাকে $3,965।',
        'রিফান্ডেবল ACTC (Line 28): ১৫% × ($28,500 − $2,500) = $3,900 হলেও প্রতি সন্তান সর্বোচ্চ $1,700 ক্যাপ অনুযায়ী ২ জনে $3,400 ক্যাশ রিফান্ড পাবেন!',
      ],
      finalPlacementEn: '1040 Line 19 = $435 (Tax → $0) | 1040 Line 28 = $3,400 Cash Refund',
      finalPlacementBn: '1040 Line 19 = $435 | 1040 Line 28 = $3,400 ক্যাশ রিফান্ড',
    },
    commonTrapsEn: [
      'A child turning 17 ON December 31 fails the "under age 17" test for the ENTIRE year and switches from $2,200 CTC to $500 ODC.',
      '2026 Taxpayer SSN Requirement: Ensure both the qualifying child AND at least one taxpayer on the return hold a valid SSN (ITIN-only child gets $500 ODC, not $2,200 CTC).',
    ],
    commonTrapsBn: [
      'সন্তান ৩১ ডিসেম্বর তারিখে ১৭ বছর পূর্ণ করলেই সে $2,200 CTC হারায় এবং শুধু $500 ODC পায়।',
      'শিশুর শুধু ITIN থাকলে CTC $2,200 দেওয়া যাবে না—Resident হলে কেবল $500 ODC হতে পারে।',
    ],
    termNotes: [
      {
        term: 'CTC ($2,200) vs. ACTC ($1,700 Cap) vs. ODC ($500)',
        meaningEn:
          'CTC offsets tax liability first up to $2,200/child. Whatever couldn’t reduce tax can refund up to $1,700/child as ACTC (15% above $2,500 earned income). ODC is strictly nonrefundable ($500) for dependents 17+ or ITIN/ATIN dependents.',
        meaningBn:
          'CTC আগে ট্যাক্স কমায় ($2,200 পর্যন্ত); ট্যাক্স কম থাকলে বাকি অংশ থেকে প্রতি সন্তানে সর্বোচ্চ $1,700 পর্যন্ত নগদ ফেরত আসে (ACTC)। আর ODC ($500) কখনোই ক্যাশ রিফান্ড হয় না।',
      },
    ],
  },

  // =========================================================================
  // 12. SCHEDULE EIC
  // =========================================================================
  {
    id: 'sch-eic',
    code: 'Schedule EIC',
    group: 'se-family-credits',
    groupLabelEn: 'SE Tax & Family Credits',
    officialTitleEn: 'Earned Income Credit (Qualifying Child Information)',
    titleBn: 'আর্নড ইনকাম ট্যাক্স ক্রেডিট (EITC) যোগ্য সন্তানের তথ্য',
    shortRoleEn: 'Qualifying Child Schedule → Form 1040 Line 27 (Refundable EITC)',
    ircAuthority: 'IRC §32 · 2026 Investment Income Limit ~$12,200 · Form 8867',
    primary1040Target: '1040 Line 27',
    purposeEn:
      'Supplies IRS verification details (SSN, birth year, relationship, months lived in the U.S. home) for up to 3 qualifying children so low-to-moderate-income workers can claim the refundable Earned Income Tax Credit (EITC) on Form 1040 Line 27.',
    purposeBn:
      'সল্প ও মাঝারি আয়ের চাকরিজীবী বা ফ্রিল্যান্সাররা যখন যোগ্য সন্তানসহ রিফান্ডেবল Earned Income Tax Credit (EITC) ক্লেইম করেন, তখন সর্বোচ্চ ৩ সন্তানের SSN, জন্মসাল, সম্পর্ক ও বাসস্থানের তথ্য দিতে Schedule EIC ব্যবহার হয়।',
    whenRequiredEn: [
      'Taxpayer claims EITC on Form 1040 Line 27 WITH at least one qualifying child.',
      '(Childless EITC under age 25–64 does NOT attach Schedule EIC, just Form 1040 Line 27 + Form 8867 if paid preparer).',
    ],
    whenRequiredBn: [
      'অন্তত ১ জন যোগ্য সন্তানসহ Form 1040 Line 27-এ EITC ক্লেইম করলে।',
      '(সন্তানহীন EITC নিলে Schedule EIC লাগে না, সরাসরি Line 27 হয়; তবে প্রিপেয়ারার হলে Form 8867 সবসময় লাগে)।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Line 1–3 · Child Name, Valid SSN & Birth Year',
        titleEn: 'Up to 3 Qualifying Children Listed',
        roleEn: 'Taxpayer, Spouse (if MFJ), AND every listed child must have a work-valid SSN issued on or before the return due date (including extensions).',
        roleBn: 'সর্বোচ্চ ৩ জন যোগ্য সন্তানের নাম, বৈধ SSN ও জন্মসাল বসে (সবারই ডেডলাইনের আগে ইস্যুকৃত SSN থাকতে হয়)।',
      },
      {
        partOrLine: 'Lines 4a–4b · Age <19, <24 Student, or Permanently Disabled',
        titleEn: 'Age & Full-Time Student Verification',
        roleEn: 'Must be under 19 (or under 24 if full-time student for 5+ months) and younger than taxpayer/spouse—no age cap if permanently and totally disabled.',
        roleBn: 'বয়স ১৯-এর কম (বা ৫+ মাস ফুল-টাইম ছাত্র হলে ২৪-এর কম) হতে হবে, অথবা স্থায়ীভাবে অক্ষম হতে হবে।',
      },
      {
        partOrLine: 'Lines 5–6 · Relationship & >6 Months U.S. Residency',
        titleEn: 'Strict Residency Test (Over Half Year in Main U.S. Home)',
        roleEn: 'Child MUST live with the taxpayer inside the U.S. for MORE than half the year (>6 months). NOTE: Form 8332 NEVER transfers EITC to a noncustodial parent!',
        roleBn: 'সন্তানকে আমেরিকায় করদাতার মূল বাসায় বছরে ৬ মাসের বেশি (>অর্ধেক বছর) থাকতে হবে। Form 8332 দিয়ে কখনোই EITC হস্তান্তর করা যায় না!',
      },
    ],
    flowsFrom: [
      {
        label: 'Form W-2 (1a) / Schedule C or F Net Profit / Line 1i Combat Pay Election',
        targetScheduleId: 'sch-c',
        exactLine: 'Feeds Earned Income Base + AGI (1040 L11a) + Investment Cap Check',
        detailEn: 'Requires positive Earned Income, AGI below 2026 ceilings, and Investment Income (Line 2b/3b/7a/rentals) ≤ ~$12,200.',
        detailBn: 'বৈধ Earned Income থাকতে হবে এবং বিনিয়োগ আয় (~$12,200) সীমার নিচে থাকতে হবে।',
      },
    ],
    flowsInto: [
      {
        label: 'Form 1040 Line 27 (Refundable EITC)',
        exactLine: 'Schedule EIC + EIC Worksheet → 1040 Line 27',
        detailEn: 'Produces one of the largest refundable tax credits for working families—audited heavily via Form 8867.',
        detailBn: 'সরাসরি 1040 Line 27-এ গিয়ে বড় অঙ্কের ক্যাশ রিফান্ড তৈরি করে।',
      },
    ],
    sourceDocuments: [
      { doc: 'School / Medical / Lease Residency Proof', useEn: 'Proves child lived in U.S. >6 months for Form 8867 audit shield', useBn: '৬+ মাস একসাথে বসবাসের স্কুল/মেডিকেল প্রমাণ' },
      { doc: 'Valid SSN Cards for All', useEn: 'ITIN taxpayer, spouse, or child disqualifies EITC ($0)', useBn: 'সবার বৈধ SSN থাকা বাধ্যতামূলক' },
      { doc: 'Form 8867 Due Diligence', useEn: 'Required preparer checklist ($635+ penalty per violation)', useBn: 'প্রিপেয়ারারের বাধ্যতামূলক চেকলিস্ট' },
    ],
    workedCase: {
      titleEn: 'HOH vs. NRA Spouse Trap on Schedule EIC (IRC §32(d))',
      titleBn: 'NRA স্পাউস বা Form 8332 কেসে Schedule EIC-এর মারাত্মক ফাঁদ',
      scenarioEn:
        'Arif (U.S. Citizen) lives together ALL year with his wife (Nonresident Alien holding an ITIN, no SSN) and their 3-year-old U.S. citizen child (valid SSN). He earns $26,000 W-2 wages.',
      scenarioBn:
        'আরিফ (U.S. নাগরিক) তাঁর স্ত্রী (NRA/ITIN-ধারী, SSN নেই) ও ৩ বছর বয়সী সন্তানের (SSN আছে) সাথে পুরো বছর একসাথে থাকেন; আয় $26,000।',
      mathStepsEn: [
        'Under IRC §2(b)(2)(C), Arif CAN file Head of Household ($24,150 std ded) and claim $2,200 CTC / ACTC on Schedule 8812 for the child.',
        'HOWEVER, because he lived with an NRA spouse who lacks an SSN (did not live apart the last 6 months), IRC §32(d) DISALLOWS Schedule EIC!',
        'Correct Return: Claim HOH + Schedule 8812 ($2,200 CTC/ACTC), Leave Schedule EIC / Line 27 = $0, Document Form 8867.',
      ],
      mathStepsBn: [
        'আরিফ §2(b)(2)(C) নিয়মে HOH এবং সন্তানের জন্য Schedule 8812-এ CTC/ACTC পাবেন।',
        'কিন্তু স্ত্রীর SSN না থাকায় ও বছরের শেষ ৬ মাস আলাদা না থাকায় তিনি EITC (Schedule EIC / Line 27) পাবেন না ($0)!',
      ],
      finalPlacementEn: 'HOH + Schedule 8812 Allowed | Schedule EIC / 1040 Line 27 = $0',
      finalPlacementBn: 'HOH ও Schedule 8812 প্রযোজ্য | Schedule EIC / Line 27 = $0',
    },
    commonTrapsEn: [
      'Noncustodial parents claiming Schedule EIC using Form 8332—Form 8332 ONLY transfers CTC/ODC (Schedule 8812), NEVER Head of Household or EITC!',
      'Using Form 2555 (FEIE) or having passive investment income > ~$12,200 wipes out EITC to $0 completely.',
    ],
    commonTrapsBn: [
      'ডিভোর্সের পর Form 8332 থাকলে শুধু CTC দেওয়া যায়—কখনোই Noncustodial অভিভাবককে Schedule EIC বা HOH দেবেন না!',
      'Schedule C-তে কোনো খরচ বা প্রমাণ ছাড়া ঠিক EITC-এর সর্বোচ্চ সীমায় আয় বসিয়ে দিলে Form 8867 অডিট ও প্রিপেয়ারার পেনাল্টি আসে।',
    ],
    termNotes: [
      {
        term: 'MFS Separated Spouse Exception (IRC §32(d))',
        meaningEn:
          'Normally MFS filers get $0 EITC. Under ARPA §32(d), a married person filing MFS CAN claim Schedule EIC if a qualifying child lived with them >6 months AND they either have a formal separation decree OR lived completely apart from their spouse for the last 6 months (Jul 1–Dec 31).',
        meaningBn:
          'সাধারণত MFS হলে EITC পাওয়া যায় না; তবে সন্তান ৬+ মাস সাথে থাকলে এবং স্বামী-স্ত্রী বছরের শেষ ৬ মাস (১ জুলাই–৩১ ডিসেম্বর) সম্পূর্ণ আলাদা থাকলে MFS-এও EITC পাওয়া যায়।',
      },
    ],
  },

  // =========================================================================
  // 13. SCHEDULE K-1
  // =========================================================================
  {
    id: 'sch-k1',
    code: 'Schedule K-1',
    group: 'flow-through',
    groupLabelEn: 'Third-Party Flow-Through',
    officialTitleEn: 'Partner’s / Shareholder’s / Beneficiary’s Share of Income, Deductions, Credits',
    titleBn: 'পার্টনারশিপ (1065), S-Corp (1120-S) ও ট্রাস্ট (1041)-এর আয় বণ্টন ফর্ম',
    shortRoleEn: 'Splits by Character → Sch E (Box 1), Sch B (5/6), Sch D (8/9a) & Sch SE',
    ircAuthority: 'IRC §702, §704(d), §1366, §652/§662 · Forms 1065, 1120-S, 1041',
    primary1040Target: 'Schedule E + Schedule B + Schedule D + Schedule SE',
    purposeEn:
      'Third-party pass-through tax form issued by Partnerships/MMLLCs (Form 1065), S-Corporations (Form 1120-S), and Estates/Trusts (Form 1041) reporting each owner’s exact share of business profit, rentals, interest, dividends, capital gains, guaranteed payments, and distributions.',
    purposeBn:
      'Partnership (1065), S-Corp (1120-S) ও Estate/Trust (1041) কোম্পানিগুলো কর না দিয়ে নিজেদের লাভ-ক্ষতি মালিকদের মাঝে ভাগ করে এই Schedule K-1 দেয়—যা মালিকের ব্যক্তিগত Form 1040-এর বিভিন্ন শিডিউলে প্রবাহিত হয়।',
    whenRequiredEn: [
      'Taxpayer is a partner/member of an MMLLC/Partnership (Form 1065, original due Mar 15), shareholder of an S-Corp (Form 1120-S, due Mar 15), or beneficiary of an Estate/Trust (Form 1041).',
      'WAIT to file personal Form 1040 until all K-1s arrive (or file Form 4868 extension) because K-1 items route into multiple 1040 schedules.',
    ],
    whenRequiredBn: [
      'ক্লায়েন্ট কোনো Partnership/MMLLC (1065), S-Corp (1120-S) বা Estate/Trust (1041)-এর মালিক বা বেনিফিশিয়ারি হলে।',
      'K-1 না পাওয়া পর্যন্ত ব্যক্তিগত Form 1040 ফাইল করবেন না (প্রয়োজনে Form 4868 এক্সটেনশন নিন), কারণ এতে ১০৪০-এর একাধিক শিডিউল যুক্ত থাকে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: '1065 K-1 (Partnership / MMLLC)',
        titleEn: 'Box 1 Ordinary + Box 4 Guaranteed Payments + Box 14A SE Earnings',
        roleEn: 'Box 1 & Box 4 go to Schedule E Part II (1040 L8), AND active general partners/guarantees pay 15.3% SE tax via Box 14 Code A → Schedule SE!',
        roleBn: 'Box 1 (লাভ) ও Box 4 (Guaranteed Pay) যায় Schedule E-তে; আর Box 14A-র অঙ্ক যায় Schedule SE-তে (১৫.৩% ট্যাক্সের জন্য)।',
      },
      {
        partOrLine: '1120-S K-1 (S-Corporation)',
        titleEn: 'Box 1 Ordinary + Box 16D Cash Distributions + No SE Tax',
        roleEn: 'Box 1 goes to Schedule E Part II (NO Box 14 SE tax!), while Box 16D cash distributions reduce stock basis tax-free (checked on Form 7203). Active owners ALSO must receive a Form W-2!',
        roleBn: 'S-Corp K-1-এর Box 1 যায় Schedule E-তে কিন্তু এতে SE ট্যাক্স নেই; তবে সক্রিয় মালিকের জন্য আলাদা W-2 বেতন (Reasonable Comp) থাকা বাধ্যতামূলক ও Box 16D Basis যাচাই করতে হয় (Form 7203)।',
      },
      {
        partOrLine: 'Character-Split Boxes (Both 1065 & 1120-S)',
        titleEn: 'Interest (Box 5), Dividends (Box 6), Rental (Box 2), Cap Gain (8/9a), Sec. 179 (12)',
        roleEn: 'Pass-through preserves income character! K-1 Interest → 1040 L2b/Sch B; Dividends → 1040 L3a/3b; Cap Gains → Schedule D; QBI info (Box 20Z/17V) → Form 8995.',
        roleBn: 'K-1-এর ভেতরের সুদ (Box 5) যায় Line 2b/Sch B-তে, ডিভিডেন্ড (Box 6) যায় 3a/3b-তে, স্টক/সম্পদ লাভ (8/9a) যায় Schedule D-তে ও QBI তথ্য যায় Form 8995-এ।',
      },
      {
        partOrLine: '1041 K-1 (Estate / Trust)',
        titleEn: 'Beneficiary Income Share → Schedule E Part III',
        roleEn: 'Reports distributable income received after death/from a trust; preserves character across Schedule E Part III, Line 2b/3b, and Schedule D.',
        roleBn: 'মৃত্যু-পরবর্তী এস্টেট বা ট্রাস্ট থেকে পাওয়া অংশের আয় Schedule E Part III ও সংশ্লিষ্ট লাইনে যায়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Entity Tax Returns: Form 1065 (Mar 15), Form 1120-S (Mar 15), Form 1041 (Apr 15)',
        exactLine: 'Received BY owner/beneficiary from the entity return',
        detailEn: 'You do NOT prepare a K-1 inside Form 1040; you enter the received K-1 into ProSeries K-1 input screens.',
        detailBn: 'ব্যক্তিগত ১০৪০-এ K-1 তৈরি করা হয় না; বিজনেস/এস্টেট রিটার্ন থেকে পাওয়া K-1 সফটওয়্যারে ইনপুট দেওয়া হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule E (Parts II & III)',
        targetScheduleId: 'sch-e',
        exactLine: 'K-1 Boxes 1, 2, 3 & Guaranteed Pay → Schedule E',
        detailEn: 'Ordinary business income and rentals flow to Schedule E → Schedule 1 Line 5 → 1040 Line 8.',
        detailBn: 'সাধারণ ব্যবসার লাভ-ক্ষতি ও ভাড়া যায় Schedule E হয়ে Schedule 1 Line 5-এ।',
      },
      {
        label: 'Schedule SE (1065 Box 14A Only) + Schedule B + Schedule D',
        targetScheduleId: 'sch-se',
        exactLine: '1065 Box 14A → Sch SE | Box 5/6 → Sch B | Box 8/9a → Sch D',
        detailEn: 'Each separate box routes strictly to its matching individual Form 1040 schedule.',
        detailBn: 'প্রতিটি আলাদা কোড/বক্স অনুযায়ী Schedule SE, Schedule B ও Schedule D-তে ভাগ হয়ে বসে।',
      },
    ],
    sourceDocuments: [
      { doc: 'Form 1065 Schedule K-1', useEn: 'Partnership income, guaranteed pay & Box 14 SE earnings', useBn: 'পার্টনারশিপ বা MMLLC-এর K-1' },
      { doc: 'Form 1120-S Schedule K-1 (+ Owner W-2)', useEn: 'S-Corp flow-through + Form 7203 basis tracking', useBn: 'S-Corp-এর K-1 ও মালিকের W-2 বেতন' },
      { doc: 'Form 1041 Schedule K-1', useEn: 'Estate/Trust beneficiary distributions', useBn: 'এস্টেট/ট্রাস্ট বেনিফিশিয়ারির K-1' },
    ],
    workedCase: {
      titleEn: 'Single Filer Receiving BOTH Form 1065 K-1 and Form 1120-S K-1',
      titleBn: 'সিঙ্গেল ফাইলারের হাতে একইসাথে K-1 (1065) ও K-1 (1120-S) থাকলে করণীয়',
      scenarioEn:
        'Parker (Single) hands you BOTH a 1065 K-1 (Box 1 = $18,000, Box 14A = $18,000, Box 5 Interest = $400) AND an 1120-S K-1 (Box 1 = $30,000, Box 16D cash distribution = $12,000, plus a W-2 for $45,000).',
      scenarioBn:
        'পার্কার একসাথে 1065 K-1 ($18k লাভ + $400 সুদ, Box 14A $18k) এবং 1120-S K-1 ($30k লাভ + $12k ডিস্ট্রিবিউশন + $45k W-2) এনেছেন।',
      mathStepsEn: [
        'Enter W-2 ($45,000) on 1040 Line 1a (Reasonable Comp already taxed on payroll!).',
        '1065 K-1 Box 1 ($18k) + 1120-S K-1 Box 1 ($30k) BOTH go to Schedule E Part II = $48,000 → Schedule 1 Line 5 → 1040 Line 8.',
        '1065 Box 5 Interest ($400) goes to 1040 Line 2b (and Schedule B if total > $1,500).',
        'Schedule SE receives ONLY the $18,000 from 1065 Box 14A (NOT the $30k 1120-S Box 1 and NOT the $12k tax-free return of basis in Box 16D, checked via Form 7203)!',
      ],
      mathStepsBn: [
        'S-Corp W-2 ($45k) যাবে 1040 Line 1a-তে; আর 1065 ($18k) + 1120-S ($30k) মিলে $48k যাবে Schedule E Part II → Schedule 1 Line 5-এ।',
        '1065 Box 5-এর $400 সুদ যাবে 1040 Line 2b-তে; এবং Schedule SE ট্যাক্স হবে শুধু 1065 Box 14A ($18k)-এর ওপর!',
        '1120-S Box 16D-এর $12k ডিস্ট্রিবিউশনে নতুন করে আয়কর বা SE ট্যাক্স লাগবে না যদি Form 7203 অনুযায়ী পর্যাপ্ত Basis থাকে।',
      ],
      finalPlacementEn: '1040 L1a ($45k), L2b ($400), Sch E/Sch 1 L5 ($48k), Sch SE ($18k base)',
      finalPlacementBn: 'দুটি K-1 একত্রে Schedule E-তে বসে, কিন্তু SE ট্যাক্স হয় শুধু 1065 Box 14A-তে।',
    },
    commonTrapsEn: [
      'Taxing S-Corp Box 16D Cash Distributions as income twice! You pay tax on S-Corp Box 1 profits when earned—distributions up to Stock Basis (Form 7203) are tax-free.',
      'Treating a limited/passive 1065 partner’s Box 1 profit as subject to Schedule SE when Box 14A is $0 (or forgetting Box 14A when it IS populated!).',
    ],
    commonTrapsBn: [
      'S-Corp K-1-এর Box 1 (লাভ) এবং Box 16D (নগদ উত্তোলন) দুটোর ওপরই ট্যাক্স বসিয়ে দেবেন না—Basis-এর ভেতর থাকলে 16D ডিস্ট্রিবিউশন করমুক্ত!',
      '1065 K-1 ও 1120-S K-1 একসাথে থাকলে প্যাসিভ/অ্যাক্টিভ আলাদা রেখে শুধু 1065 Box 14A-তে SE ট্যাক্স দিন।',
    ],
    termNotes: [
      {
        term: 'Why Box 16D Distributions Aren’t Double-Taxed on an S-Corp',
        meaningEn:
          'S-Corp owners pay tax on Box 1 profit each year, which INCREASES their Stock Basis on Form 7203. Taking that already-taxed cash out (Box 16 Code D) simply reduces Basis back down tax-free—it is only a Capital Gain (Schedule D) if distributions exceed Basis.',
        meaningBn:
          'S-Corp মালিকের Box 1 লাভে ট্যাক্স দেওয়ার সাথে সাথে তাঁর Basis বাড়ে; পরে যখন তিনি নগদ টাকা তোলেন (Box 16D), তা Basis থেকে কমে করমুক্ত থাকে (শুধু Basis-এর বেশি তুলে ফেললে তবেই Schedule D গেইন হয়)।',
      },
    ],
  },

  // =========================================================================
  // 14. SCHEDULE Q
  // =========================================================================
  {
    id: 'sch-q',
    code: 'Schedule Q',
    group: 'flow-through',
    groupLabelEn: 'Third-Party Flow-Through',
    officialTitleEn: 'Quarterly Notice to Residual Interest Holder of REMIC Taxable Income',
    titleBn: 'মর্টগেজ-সমর্থিত REMIC বিনিয়োগের প্রান্তিক আয় বিবরণী',
    shortRoleEn: '4 Quarters Summed → Schedule E Part IV → Schedule 1 Line 5 → 1040 L8',
    ircAuthority: 'IRC §860E, §860F · Form 1066 Schedule Q',
    primary1040Target: 'Schedule E Part IV (→ Schedule 1 Line 5 → 1040 Line 8)',
    purposeEn:
      'Quarterly third-party notice issued by a Real Estate Mortgage Investment Conduit (Form 1066) reporting a residual interest holder’s share of quarterly taxable income or net loss and any "Excess Inclusion" minimum taxable floor.',
    purposeBn:
      'রিয়েল এস্টেট মর্টগেজ-সমর্থিত বিনিয়োগ ট্রাস্ট (REMIC / Form 1066)-এর Residual Interest হোল্ডাররা প্রতি তিন মাস পরপর যে আয় বা ক্ষতির স্টেটমেন্ট পান, তার ৪টি কোয়ার্টার যোগ করে Schedule E Part IV-এ রিপোর্ট করতে হয়।',
    whenRequiredEn: [
      'Client invests in a REMIC residual interest (typically inside a specialized brokerage or mortgage-backed account) and receives up to 4 quarterly Form 1066 Schedule Q notices for the tax year.',
    ],
    whenRequiredBn: [
      'ক্লায়েন্ট কোনো REMIC ট্রাস্টের Residual Interest-এ বিনিয়োগ করে Form 1066-এর অধীনে ত্রৈমাসিক Schedule Q পেলে।',
    ],
    keyPartsAndLines: [
      {
        partOrLine: 'Line 1b · Taxable Income or (Net Loss) for Calendar Quarter',
        titleEn: 'Sum All 4 Quarterly Notices Into Schedule E Part IV Col. (d)',
        roleEn: 'Combine Q1 + Q2 + Q3 + Q4 Line 1b amounts on Schedule E Line 38 column (d); net losses are subject to basis limits under IRC §860C(e).',
        roleBn: 'সারা বছরের ৪টি কোয়ার্টারের Line 1b যোগ করে Schedule E Part IV (Line 38 কলাম d)-তে বসাতে হয়।',
      },
      {
        partOrLine: 'Line 2c · Excess Inclusion Floor',
        titleEn: 'Minimum Taxable Income Floor (Cannot Be Offset by NOL/Losses!)',
        roleEn: 'Line 2c enters Schedule E Line 38 column (c). Under IRC §860E, your total taxable income on Form 1040 generally CANNOT drop below your total Excess Inclusion!',
        roleBn: 'Line 2c হলো সর্বনিম্ন করযোগ্য ফ্লোর—এটি Schedule E কলাম (c)-তে বসে এবং সাধারণত অন্য কোনো লস বা NOL দিয়ে একে শূন্য করা যায় না।',
      },
      {
        partOrLine: 'Line 3b · Sec. 212 Investment Expenses',
        titleEn: 'Informational Under Current Rules / AMT Check',
        roleEn: 'Historically miscellaneous 2% itemized expenses suspended/disallowed for individuals; check Form 1040 Schedule E instructions for residual holder basis.',
        roleBn: 'সাধারণ ব্যক্তিগত রিটার্নে ২% মিসেলেনিয়াস খরচ বর্তমানে বাদ দেওয়া যায় না; নির্দেশনা অনুযায়ী কলাম মিলিয়ে নিতে হয়।',
      },
    ],
    flowsFrom: [
      {
        label: 'Form 1066 (REMIC Trust) Quarterly Schedule Q Notices (Q1–Q4)',
        exactLine: 'Lines 1b & 2c summed across 4 quarters',
        detailEn: 'Issued quarterly rather than once annually like 1099s or K-1s—must collect all 4 quarters held during the year.',
        detailBn: 'অন্য ফর্মের মতো বছরে একবার নয়, বরং প্রতি কোয়ার্টারে আসে—তাই বছরের সব কোয়ার্টার একসাথে সংগ্রহ করতে হয়।',
      },
    ],
    flowsInto: [
      {
        label: 'Schedule E Part IV (Line 38 / 39)',
        targetScheduleId: 'sch-e',
        exactLine: 'Sch Q → Sch E Part IV → Sch 1 Line 5 → 1040 Line 8',
        detailEn: 'Flows through Schedule E Total (Line 41) onto Schedule 1 Line 5 and Form 1040 Line 8.',
        detailBn: 'Schedule E Part IV হয়ে মোট আয় Schedule 1 Line 5 ও Form 1040 Line 8-এ যোগ হয়।',
      },
    ],
    sourceDocuments: [
      { doc: '4 Quarterly Schedule Q Slips (Form 1066)', useEn: 'Line 1b taxable income/(loss) and Line 2c excess inclusion', useBn: 'Q1 থেকে Q4 পর্যন্ত প্রাপ্ত Schedule Q স্লিপ' },
    ],
    workedCase: {
      titleEn: '4 Quarters of REMIC Schedule Q With Excess Inclusion Floor',
      titleBn: '৪ কোয়ার্টারের Schedule Q যোগ করে Schedule E Part IV-এ এন্ট্রি',
      scenarioEn:
        'A brokerage client holds a REMIC residual interest all 4 quarters of 2026: Q1 Line 1b = $250, Q2 = $300, Q3 = $200, Q4 = $250 (total $1,000), with total Line 2c Excess Inclusion = $600.',
      scenarioBn:
        'একজন বিনিয়োগকারীর ৪ কোয়ার্টারের Schedule Q Line 1b যথাক্রমে $250, $300, $200 ও $250 (মোট $1,000) এবং মোট Line 2c Excess Inclusion = $600।',
      mathStepsEn: [
        'Sum all 4 quarters of Line 1b = $250 + $300 + $200 + $250 = $1,000 → enter in Schedule E Line 38 Col. (d).',
        'Enter total Line 2c Excess Inclusion ($600) in Schedule E Line 38 Col. (c) so tax software enforces the IRC §860E minimum taxable floor.',
        'Net $1,000 flows via Schedule E Line 39 / 41 → Schedule 1 Line 5 → Form 1040 Line 8.',
      ],
      mathStepsBn: [
        '৪ কোয়ার্টারের Line 1b যোগ করলে $1,000 হয়, যা Schedule E Line 38 কলাম (d)-তে বসে।',
        'Excess Inclusion $600 বসে কলাম (c)-তে এবং নিট $1,000 যায় Schedule 1 Line 5 হয়ে 1040 Line 8-এ।',
      ],
      finalPlacementEn: 'Schedule E Part IV Line 39 = $1,000 → Schedule 1 Line 5 → 1040 Line 8',
      finalPlacementBn: 'Schedule E Part IV = $1,000 → Schedule 1 Line 5 → 1040 Line 8',
    },
    commonTrapsEn: [
      'Entering only Q4’s Schedule Q instead of adding all 4 quarters (Q1–Q4) held during the tax year!',
      'Using an NOL (Schedule 1 Line 8a) or business loss to drop taxable income below Schedule Q Line 2c Excess Inclusion.',
    ],
    commonTrapsBn: [
      'ভুল করে শুধু বছরের শেষ কোয়ার্টারের (Q4) স্লিপ না বসিয়ে পুরো বছরের Q1–Q4 সব স্লিপ যোগ করুন।',
      'Line 2c Excess Inclusion-এর নিচে করযোগ্য আয় নামানো যায় না—এমনকি বড় NOL থাকলেও নয়।',
    ],
    termNotes: [
      {
        term: 'REMIC & Excess Inclusion (IRC §860E)',
        meaningEn:
          'A REMIC pools residential/commercial mortgages into classes. Residual holders report "phantom income" that hasn’t paid out cash yet, and the Excess Inclusion box acts as a hard floor under taxable income that losses/NOLs cannot erase.',
        meaningBn:
          'REMIC হলো মর্টগেজ লোন ভিত্তিক বিনিয়োগ পুল; এর Residual হোল্ডাররা হাতে নগদ না পেলেও কাগজে-কলমে যে আয় হয় (বিশেষ করে Excess Inclusion অংশ) তার ওপর অবশ্যই ট্যাক্স দিতে হয়।',
      },
    ],
  },
];

export interface ScheduleChainRow {
  schedule: string;
  targetId: string;
  layer: 'Flow-Through' | 'Lettered Source' | 'SE & Credits' | '1040 Core';
  inputsEn: string;
  outputsToEn: string;
  effectEn: string;
  effectBn: string;
  key2026RuleEn: string;
}

export const SCHEDULE_INTERCONNECTION_MATRIX: ScheduleChainRow[] = [
  {
    schedule: 'Schedule K-1',
    targetId: 'sch-k1',
    layer: 'Flow-Through',
    inputsEn: 'Forms 1065, 1120-S, 1041',
    outputsToEn: 'Sch E (Box 1/2/3), Sch B (5/6), Sch D (8/9a), Sch SE (1065 Box 14A)',
    effectEn: 'Splits entity profit, interest, cap gains & SE earnings by character',
    effectBn: 'ব্যবসা/ট্রাস্টের আয়কে চরিত্র অনুযায়ী Sch E, B, D ও SE-তে ভাগ করে দেয়',
    key2026RuleEn: '1120-S needs W-2 & Form 7203; SE tax ONLY on active 1065 Box 14A',
  },
  {
    schedule: 'Schedule Q',
    targetId: 'sch-q',
    layer: 'Flow-Through',
    inputsEn: 'Form 1066 REMIC Quarterly Q1–Q4',
    outputsToEn: 'Schedule E Part IV (Line 38/39)',
    effectEn: 'Flows REMIC residual income & enforces Excess Inclusion floor',
    effectBn: '৪ কোয়ার্টারের REMIC আয় ও ন্যূনতম কর ফ্লোর Schedule E-তে পাঠায়',
    key2026RuleEn: 'Sum all 4 quarters; NOL cannot wipe out Line 2c Excess Inclusion',
  },
  {
    schedule: 'Schedule C',
    targetId: 'sch-c',
    layer: 'Lettered Source',
    inputsEn: '1099-NEC, 1099-K, P&L, Form 4562, 8829',
    outputsToEn: 'Schedule 1 Line 3 (1040 L8), Schedule SE, Form 8995 (QBI)',
    effectEn: 'Computes sole-prop / SMLLC net profit or loss',
    effectBn: 'ব্যবসা/ফ্রিল্যান্সিংয়ের নিট লাভ বের করে Sch 1, Sch SE ও QBI-তে পাঠায়',
    key2026RuleEn: '2026 1099-NEC $2,000+; QJV allows 2 Sch Cs for married co-owners',
  },
  {
    schedule: 'Schedule E',
    targetId: 'sch-e',
    layer: 'Lettered Source',
    inputsEn: 'Rentals, Royalties, K-1s, Schedule Q, Form 8582',
    outputsToEn: 'Schedule 1 Line 5 (1040 L8) & Form 8995 (eligible QBI)',
    effectEn: 'Aggregates rentals (27.5 yr depr.) & K-1/Q flow-through totals',
    effectBn: 'ভাড়া ও K-1/Q আয় একত্র করে Schedule 1 Line 5 হয়ে 1040 Line 8-এ নেয়',
    key2026RuleEn: 'Land never depreciates; Form 8582 passive loss $25k allowance ($100k–$150k MAGI)',
  },
  {
    schedule: 'Schedule F',
    targetId: 'sch-f',
    layer: 'Lettered Source',
    inputsEn: '1099-PATR, 1099-G (Ag), Farm Ledger',
    outputsToEn: 'Schedule 1 Line 6 (1040 L8) & Schedule SE (Line 1a)',
    effectEn: 'Computes net farming profit/loss for income & SE tax',
    effectBn: 'কৃষি ব্যবসার লাভ-ক্ষতি Schedule 1 Line 6 ও Schedule SE-তে পাঠায়',
    key2026RuleEn: 'Breeding livestock sales use Form 4797; Optional SE Method available',
  },
  {
    schedule: 'Schedule B',
    targetId: 'sch-b',
    layer: 'Lettered Source',
    inputsEn: '1099-INT, 1099-DIV, Foreign Bank, K-1 (5/6)',
    outputsToEn: 'Form 1040 Lines 2b & 3b + Part III FBAR Disclosure',
    effectEn: 'Lists payers over $1,500 & flags >$10,000 foreign accounts',
    effectBn: 'সুদ/ডিভিডেন্ড $1,500+ হলে তালিকা ও Part III-এ বিদেশি অ্যাকাউন্ট ঘোষণা দেয়',
    key2026RuleEn: '>$10k aggregate foreign peak triggers separate FinCEN 114 FBAR',
  },
  {
    schedule: 'Schedule D',
    targetId: 'sch-d',
    layer: 'Lettered Source',
    inputsEn: 'Form 8949 (1099-B / 1099-DA), Form 4797, K-1 (8/9a)',
    outputsToEn: 'Form 1040 Line 7a (+ LTCG Rate Worksheet)',
    effectEn: 'Nets Short-Term vs. Long-Term capital gains/losses',
    effectBn: 'স্টক, ক্রিপ্টো ও সম্পদ বিক্রির লাভ-ক্ষতি 1040 Line 7a-তে পাঠায়',
    key2026RuleEn: 'Net capital loss capped at -$3,000/yr (-$1,500 MFS); 30-day Wash Sale rule',
  },
  {
    schedule: 'Schedule A',
    targetId: 'sch-a',
    layer: 'Lettered Source',
    inputsEn: 'Form 1098, State/Prop Tax, Medical, Charity, Gambling Loss',
    outputsToEn: 'Form 1040 Line 12e (Alternative to Standard Deduction)',
    effectEn: 'Lowers Taxable Income when higher than Standard Deduction',
    effectBn: 'Standard Deduction-এর চেয়ে বেশি হলে Taxable Income কমায়',
    key2026RuleEn: '2026 SALT $40k ($20k MFS) cap; Gambling 90% cap; Excess Educator >$350; MFS Itemize lock',
  },
  {
    schedule: 'Schedule SE',
    targetId: 'sch-se',
    layer: 'SE & Credits',
    inputsEn: 'Sch C + Sch F + Active 1065 K-1 (14A) + W-2 Box 3',
    outputsToEn: 'Schedule 2 Line 4 (100% Tax) & Schedule 1 Line 15 (50% Adj.)',
    effectEn: 'Splits SE tax into tax bill (Sch 2) + above-the-line relief (Sch 1)',
    effectBn: '১৫.৩% SE ট্যাক্সের ১০০% পাঠায় Schedule 2-তে ও অর্ধেক ছাড় Schedule 1 Line 15-এ',
    key2026RuleEn: '92.35% factor; 2026 SS cap $184,500; >=$400 net earnings trigger',
  },
  {
    schedule: 'Schedule 8812',
    targetId: 'sch-8812',
    layer: 'SE & Credits',
    inputsEn: 'Dependents (<17 SSN / Other), 1040 Line 18 Tax, Earned Income',
    outputsToEn: '1040 Line 19 (Nonrefundable) & Line 28 (Refundable ACTC)',
    effectEn: 'Delivers $2,200 CTC, up to $1,700 ACTC & $500 ODC',
    effectBn: 'CTC ($2,200), রিফান্ডেবল ACTC ($1,700) ও ODC ($500) হিসাব করে',
    key2026RuleEn: '2026 $2,200 CTC; Form 8867 mandatory; Form 2555 FEIE blocks ACTC',
  },
  {
    schedule: 'Schedule EIC',
    targetId: 'sch-eic',
    layer: 'SE & Credits',
    inputsEn: 'Up to 3 Qualifying Children (<19 / <24 student), Earned Inc & AGI',
    outputsToEn: 'Form 1040 Line 27 (Refundable EITC)',
    effectEn: 'Verifies child residency (>6 mos) & SSNs for EITC cash refund',
    effectBn: 'যোগ্য সন্তানসহ কর্মজীবীদের বড় রিফান্ডেবল EITC নিশ্চিত করে',
    key2026RuleEn: 'Inv. inc cap ~$12,200; Form 8332 NEVER transfers EITC; Form 8867 req.',
  },
  {
    schedule: 'Schedule 1',
    targetId: 'sch-1',
    layer: '1040 Core',
    inputsEn: 'Sch C/E/F, 1099-G/K/C, W-2G, Sch SE 50%, HSA, IRA, 1098-E',
    outputsToEn: '1040 Line 8 (Part I Total) & 1040 Line 10 (Part II Total)',
    effectEn: 'Adds extra income (L8) and subtracts above-the-line adjustments (L10 → AGI)',
    effectBn: 'অতিরিক্ত আয় (L8) যোগ করে ও Above-the-line ছাড় (L10) বাদ দিয়ে AGI বের করে',
    key2026RuleEn: 'Before Line 1 backs out non-taxable 1099-K; Line 11 Educator $350 (Pre-K–12); Line 26 sets AGI',
  },
  {
    schedule: 'Schedule 2',
    targetId: 'sch-2',
    layer: '1040 Core',
    inputsEn: 'Schedule SE (100%), Form 5329, 8959, 8960, 8962, 4137, 8919',
    outputsToEn: '1040 Line 17 (Part I AMT/ACA) & 1040 Line 23 (Part II SE/Penalties)',
    effectEn: 'Adds SE tax, early retirement penalties & surtaxes onto 1040 tax',
    effectBn: 'SE ট্যাক্স, ১০% আর্লি পেনাল্টি ও উচ্চ আয়ের সারট্যাক্স মূল করের সাথে যোগ করে',
    key2026RuleEn: 'Part II (Line 23) cannot be offset by nonrefundable credits',
  },
  {
    schedule: 'Schedule 3',
    targetId: 'sch-3',
    layer: '1040 Core',
    inputsEn: 'Forms 1116, 2441, 8863, 8880, 5695, 4868, 2+ W-2 Excess SS',
    outputsToEn: '1040 Line 20 (Part I Credits) & 1040 Line 31 (Part II Payments)',
    effectEn: 'Applies extra credits (L20) & extension/excess-SS payments (L31)',
    effectBn: 'ডে-কেয়ার/শিক্ষা/বিদেশি ক্রেডিট (L20) ও এক্সটেনশন/বাড়তি SS ফেরত (L31) আনে',
    key2026RuleEn: 'Excess SS refund triggers above $184,500 across 2+ separate employers',
  },
];

export interface RouterRuleTrigger {
  id: string;
  labelEn: string;
  labelBn: string;
  category: 'Income & Business' | 'Investments & Foreign' | 'Deductions & Adjustments' | 'Family & Payroll';
  schedulesTriggered: string[];
  chainSummaryEn: string;
  chainSummaryBn: string;
}

export const SCHEDULE_ROUTER_TRIGGERS: RouterRuleTrigger[] = [
  {
    id: 'tr-1099nec',
    labelEn: '1099-NEC / Freelance ($2,000+ in 2026)',
    labelBn: '1099-NEC বা ফ্রিল্যান্সিং আয় ($400+ নিট)',
    category: 'Income & Business',
    schedulesTriggered: ['sch-c', 'sch-1', 'sch-se', 'sch-2'],
    chainSummaryEn: '1099-NEC → Schedule C (Net) → Schedule 1 Line 3 (1040 L8) + Schedule SE (15.3%) → Schedule 2 Line 4 (100% tax) & Schedule 1 Line 15 (50% adj.)',
    chainSummaryBn: 'Schedule C → Schedule 1 Line 3 (আয়) + Schedule SE → Schedule 2 Line 4 (ট্যাক্স) ও Schedule 1 Line 15 (অর্ধেক ছাড়)',
  },
  {
    id: 'tr-k1-1065',
    labelEn: 'Schedule K-1 (1065 Partnership Active)',
    labelBn: 'Schedule K-1 (1065 অ্যাক্টিভ পার্টনারশিপ)',
    category: 'Income & Business',
    schedulesTriggered: ['sch-k1', 'sch-e', 'sch-1', 'sch-se', 'sch-2'],
    chainSummaryEn: '1065 K-1 (Box 1/4) → Schedule E Part II → Schedule 1 Line 5 (1040 L8), PLUS Box 14A → Schedule SE → Schedule 2 L4 & Schedule 1 L15',
    chainSummaryBn: 'K-1 (1065) → Schedule E Part II → Schedule 1 L5, এবং Box 14A থাকলে Schedule SE → Schedule 2 L4 + Schedule 1 L15',
  },
  {
    id: 'tr-k1-1120s',
    labelEn: 'Schedule K-1 (1120-S S-Corporation + W-2)',
    labelBn: 'Schedule K-1 (1120-S S-Corp + মালিকের W-2)',
    category: 'Income & Business',
    schedulesTriggered: ['sch-k1', 'sch-e', 'sch-1'],
    chainSummaryEn: 'S-Corp W-2 → 1040 Line 1a | 1120-S K-1 Box 1 → Schedule E Part II → Schedule 1 Line 5 (1040 L8) — NO Schedule SE!',
    chainSummaryBn: 'W-2 যাবে 1040 L1a-তে এবং K-1 Box 1 যাবে Schedule E → Schedule 1 L5-এ (কিন্তু 1120-S-এ কোনো Schedule SE নেই!)',
  },
  {
    id: 'tr-rental',
    labelEn: 'Rental Real Estate Property',
    labelBn: 'বাড়িভাড়া বা রয়্যালটি আয়',
    category: 'Income & Business',
    schedulesTriggered: ['sch-e', 'sch-1'],
    chainSummaryEn: 'Rent − Expenses − 27.5yr Depr (Form 4562 / 8582) → Schedule E Part I → Schedule 1 Line 5 (1040 L8)',
    chainSummaryBn: 'ভাড়া ও খরচ/অবচয় → Schedule E Part I → Schedule 1 Line 5 (1040 L8)',
  },
  {
    id: 'tr-remic',
    labelEn: 'REMIC Quarterly Residual Income',
    labelBn: 'REMIC ত্রৈমাসিক বিনিয়োগ আয়',
    category: 'Income & Business',
    schedulesTriggered: ['sch-q', 'sch-e', 'sch-1'],
    chainSummaryEn: '4 Quarters of Schedule Q (1066) → Schedule E Part IV → Schedule 1 Line 5 (1040 L8)',
    chainSummaryBn: 'Q1–Q4 Schedule Q → Schedule E Part IV → Schedule 1 Line 5 (1040 L8)',
  },
  {
    id: 'tr-int-div',
    labelEn: 'Interest / Dividends > $1,500 OR Foreign Account',
    labelBn: 'সুদ/ডিভিডেন্ড > $1,500 বা বিদেশি ব্যাংক অ্যাকাউন্ট',
    category: 'Investments & Foreign',
    schedulesTriggered: ['sch-b'],
    chainSummaryEn: '1099-INT / 1099-DIV / Foreign Bank → Schedule B Parts I–II → 1040 Lines 2b & 3b (+ Part III FBAR check >$10k)',
    chainSummaryBn: '1099-INT/DIV ও বিদেশি সুদ → Schedule B → 1040 Line 2b/3b (+ >$10k হলে Part III & FBAR)',
  },
  {
    id: 'tr-stocks',
    labelEn: 'Stocks, ETFs, Crypto (1099-B / 1099-DA)',
    labelBn: 'স্টক, মিউচুয়াল ফান্ড বা ক্রিপ্টো বিক্রয়',
    category: 'Investments & Foreign',
    schedulesTriggered: ['sch-d'],
    chainSummaryEn: '1099-B / 1099-DA → Form 8949 → Schedule D (ST vs LT; max -$3k/-$1.5k MFS loss) → 1040 Line 7a',
    chainSummaryBn: 'Form 8949 → Schedule D (সর্বোচ্চ -$3,000 লস সীমা) → Form 1040 Line 7a',
  },
  {
    id: 'tr-itemized',
    labelEn: 'Mortgage + SALT + Charity > Std Deduction',
    labelBn: 'মর্টগেজ সুদ, SALT ও চ্যারিটি > Standard Deduction',
    category: 'Deductions & Adjustments',
    schedulesTriggered: ['sch-a'],
    chainSummaryEn: 'Form 1098 + SALT (2026 cap $40k/$20k MFS) + Charity + Medical (>7.5% AGI) → Schedule A → 1040 Line 12e',
    chainSummaryBn: 'Form 1098 + SALT + চ্যারিটি + মেডিকেল (>৭.৫% AGI) → Schedule A → 1040 Line 12e',
  },
  {
    id: 'tr-gambling',
    labelEn: 'Gambling Winnings (W-2G) + Losses',
    labelBn: 'জুয়া বা লটারি জেতা (W-2G) ও হারার লস',
    category: 'Deductions & Adjustments',
    schedulesTriggered: ['sch-1', 'sch-a'],
    chainSummaryEn: 'Gross W-2G winnings → Schedule 1 Line 8b (1040 L8); Verified losses (90% 2026 limit) ONLY on Schedule A Line 16 if itemizing!',
    chainSummaryBn: 'মোট জেতা টাকা Schedule 1 Line 8b-তে; আর লস (২০২৬-এ ৯০% সীমা) কেবল Itemize করলে Schedule A-তে!',
  },
  {
    id: 'tr-ctc',
    labelEn: 'Child Under Age 17 (Valid SSN) or Other Dependent',
    labelBn: '১৭-র কম বয়সী সন্তান (SSN) বা অন্যান্য ডিপেন্ডেন্ট',
    category: 'Family & Payroll',
    schedulesTriggered: ['sch-8812'],
    chainSummaryEn: 'Dependents + Form 8867 → Schedule 8812 → 1040 Line 19 (Nonrefundable CTC/ODC) & Line 28 (Refundable ACTC up to $1,700)',
    chainSummaryBn: 'Schedule 8812 → $2,200 CTC / $500 ODC (1040 Line 19) ও রিফান্ডেবল $1,700 ACTC (Line 28)',
  },
  {
    id: 'tr-eitc',
    labelEn: 'Working Parent with Qualifying Child (EITC)',
    labelBn: 'স্বল্প/মাঝারি আয়ের কর্মজীবী বাবা-মা (সন্তানসহ EITC)',
    category: 'Family & Payroll',
    schedulesTriggered: ['sch-eic'],
    chainSummaryEn: 'Qualifying Child (>6 mos U.S. + valid SSN) + Form 8867 → Schedule EIC → 1040 Line 27 Refundable EITC',
    chainSummaryBn: 'Schedule EIC + Form 8867 → সরাসরি Form 1040 Line 27-এ ক্যাশ রিফান্ড',
  },
  {
    id: 'tr-2w2-ext',
    labelEn: 'Daycare (2441), College (8863), Form 4868 Paid, or 2+ W-2 >$184.5k',
    labelBn: 'ডে-কেয়ার, কলেজ টিউশন, 4868 পেমেন্ট বা ২+ চাকরিতে বাড়তি SS',
    category: 'Family & Payroll',
    schedulesTriggered: ['sch-3'],
    chainSummaryEn: 'Form 2441/8863/1116 → Schedule 3 Part I (1040 L20) | Excess SS / 4868 Payment → Schedule 3 Part II (1040 L31)',
    chainSummaryBn: 'ডে-কেয়ার/কলেজ/বিদেশি ক্রেডিট → Sch 3 Part I (1040 L20) | বাড়তি SS / 4868 পেমেন্ট → Sch 3 Part II (L31)',
  },
];
