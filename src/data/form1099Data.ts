export type Form1099CategoryId =
  | 'business-payments'
  | 'investments-property'
  | 'gov-debt-distress'
  | 'retirement-benefits'
  | 'health-edu-insurance';

export interface Form1099BoxRow {
  box: string;
  boxNameEn: string;
  destinationLine: string;
  targetScheduleId?: string;
  ruleEn: string;
  ruleBn: string;
}

export interface Form1099Connection {
  targetFormLabel: string;
  targetScheduleId?: string;
  exactLine: string;
  whyEn: string;
  whyBn: string;
}

export interface Form1099Item {
  id: string;
  code: string;
  isOfficial1099Series: boolean;
  category: Form1099CategoryId;
  categoryLabelEn: string;
  officialTitleEn: string;
  titleBn: string;
  threshold2026En: string;
  threshold2026Bn: string;
  primaryDestLabel: string;
  primaryScheduleIds: string[];
  supportingForms: string[];
  ircAuthority: string;
  purposeEn: string;
  purposeBn: string;
  whenReceivedEn: string;
  whenReceivedBn: string;
  keyBoxes: Form1099BoxRow[];
  connections: Form1099Connection[];
  workedCase: {
    titleEn: string;
    titleBn: string;
    scenarioEn: string;
    scenarioBn: string;
    mathStepsEn: string[];
    mathStepsBn: string[];
    finalResultEn: string;
    finalResultBn: string;
  };
  trapsEn: string[];
  trapsBn: string[];
  termNotes: { term: string; meaningEn: string; meaningBn: string }[];
}

export const FORM_1099_CATEGORIES: {
  id: Form1099CategoryId;
  labelEn: string;
  labelBn: string;
  summaryEn: string;
  summaryBn: string;
}[] = [
  {
    id: 'business-payments',
    labelEn: '1. Business, Gig & Co-ops (NEC, K, MISC, PATR)',
    labelBn: '১. ব্যবসা, ফ্রিল্যান্সিং ও সমবায় (NEC, K, MISC, PATR)',
    summaryEn:
      'Income paid to independent contractors, gig drivers, payment-app sellers, landlords/creators, and farm cooperative members—mostly routed to Schedule C, E, F, or Schedule 1.',
    summaryBn:
      'ফ্রিল্যান্সার, পেমেন্ট অ্যাপ বিক্রেতা, রয়্যালটি ও কৃষি সমবায়ের আয় যা Schedule C, E, F বা Schedule 1-এ যায়।',
  },
  {
    id: 'investments-property',
    labelEn: '2. Bank, Stocks, Crypto & Property (INT, DIV, OID, B, DA, S, CAP)',
    labelBn: '২. ব্যাংক, স্টক, ক্রিপ্টো ও সম্পত্তি (INT, DIV, OID, B, DA, S, CAP)',
    summaryEn:
      'Interest, dividends, bond OID, stock/ETF sales, 2026 digital asset (crypto) proceeds, real estate sales, and corporate capital-structure payouts.',
    summaryBn:
      'ব্যাংক সুদ, ডিভিডেন্ড, বন্ড, স্টক, ২০২৬ ক্রিপ্টো (1099-DA) ও বাড়ি/জমি বিক্রির ফর্ম যা Schedule B বা Form 8949/Schedule D-তে যায়।',
  },
  {
    id: 'gov-debt-distress',
    labelEn: '3. Government, Debt & Foreclosure (G, C, A)',
    labelBn: '৩. সরকারি পেমেন্ট, ঋণ মওকুফ ও ফোরক্লোজার (G, C, A)',
    summaryEn:
      'Unemployment, state tax refunds, canceled credit card/loan debt, and foreclosed/abandoned property transfers.',
    summaryBn:
      'বেকারত্ব ভাতা, স্টেট ট্যাক্স রিফান্ড, ঋণ মওকুফ (1099-C) এবং ফোরক্লোজার সম্পত্তির (1099-A) ফর্ম।',
  },
  {
    id: 'retirement-benefits',
    labelEn: '4. Retirement & Social Security (R, SSA-1099, RRB-1099)',
    labelBn: '৪. রিটায়ারমেন্ট ও সোশ্যাল সিকিউরিটি (R, SSA-1099, RRB-1099)',
    summaryEn:
      'IRA, 401(k), pension/annuity payouts, rollovers, Roth conversions, plus Social Security & Railroad Retirement statements.',
    summaryBn:
      '401(k), IRA, পেনশন ও সোশ্যাল সিকিউরিটি/রেলওয়ে রিটায়ারমেন্ট ভাতার ফর্ম যা সরাসরি 1040 Lines 4–6-এ যায়।',
  },
  {
    id: 'health-edu-insurance',
    labelEn: '5. Health, 529, ABLE & Life Insurance (SA, QA, Q, LTC, LS, SB, H)',
    labelBn: '৫. হেলথ, ৫২৯ শিক্ষা, ABLE ও লাইফ ইনস্যুরেন্স (SA, QA, Q, LTC, LS, SB, H)',
    summaryEn:
      'Specialized account distributions for medical expenses (HSA/MSA), ABLE disability accounts, 529 college plans, long-term care, and life settlement contracts.',
    summaryBn:
      'HSA, ABLE, 529 কলেজ প্ল্যান, Long-Term Care এবং লাইফ ইনস্যুরেন্স বিক্রির বিশেষায়িত ফর্ম।',
  },
];

export const ALL_FORM_1099S: Form1099Item[] = [
  // =========================================================================
  // 1. 1099-NEC
  // =========================================================================
  {
    id: 'f1099-nec',
    code: 'Form 1099-NEC',
    isOfficial1099Series: true,
    category: 'business-payments',
    categoryLabelEn: 'Business, Gig & Co-ops',
    officialTitleEn: 'Nonemployee Compensation',
    titleBn: 'অ-কর্মচারী বা স্বাধীন কন্ট্রাক্টরের পারিশ্রমিক',
    threshold2026En: '$2,000+ payer threshold in 2026 (up from $600)',
    threshold2026Bn: '২০২৬-এ পেয়ারের জন্য $2,000+ (আগে $600 ছিল); তবে করদাতার সব আয় দেখাতে হয়',
    primaryDestLabel: 'Schedule C → Schedule 1 Line 3 & Schedule SE',
    primaryScheduleIds: ['sch-c', 'sch-1', 'sch-se', 'sch-2'],
    supportingForms: ['Form 8995 (20% QBI Deduction)', 'Form 4562', 'Form 8829'],
    ircAuthority: 'IRC §6041A · IRS Form 1099-NEC Instructions (2026 OBBBA Threshold)',
    purposeEn:
      'Reports payments made in the course of a trade or business to non-employees such as freelancers, Uber/DoorDash drivers, gig workers, independent agents, or solo LLCs (not S-Corps/C-Corps except attorneys).',
    purposeBn:
      'চাকরি (W-2) না করে স্বাধীন কন্ট্রাক্টর, ফ্রিল্যান্সার বা রাইডশেয়ার ড্রাইভার হিসেবে ব্যবসা প্রতিষ্ঠান থেকে যে পারিশ্রমিক পাওয়া যায় তা এখানে থাকে।',
    whenReceivedEn:
      'A business paid you $2,000+ in 2026 for services (or withheld federal backup tax in Box 4). Even under $2,000 without a form, all net income is taxable from dollar $1.',
    whenReceivedBn:
      '২০২৬ সালে কোনো ব্যবসা আপনাকে $2,000 বা বেশি সার্ভিস ফি দিলে এটি ইস্যু করবে। ফর্ম না পেলেও আয় $1 থেকেই দেখাতে হবে এবং নিট লাভ >=$400 হলে SE ট্যাক্স বসবে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Nonemployee Compensation',
        destinationLine: 'Schedule C Line 1 (Gross Receipts)',
        targetScheduleId: 'sch-c',
        ruleEn: 'Enter gross Box 1 on Schedule C Line 1, subtract ordinary & necessary business expenses, and carry Net Profit to Schedule 1 Line 3 and Schedule SE.',
        ruleBn: 'মোট টাকা Schedule C Line 1-এ বসিয়ে খরচ বাদ দেওয়ার পর নিট লাভ যায় Schedule 1 Line 3 এবং Schedule SE-তে।',
      },
      {
        box: 'Box 2',
        boxNameEn: 'Direct Sales of $5,000+ Checkbox',
        destinationLine: 'Schedule C Gross Receipts Check',
        targetScheduleId: 'sch-c',
        ruleEn: 'Checked if payer sold $5,000+ of consumer goods to you for resale; verify inventory/COGS in Schedule C Part III.',
        ruleBn: 'বিক্রির জন্য $5,000+ পণ্য কিনলে এটি চিহ্নিত থাকে—Schedule C Part III (COGS) চেক করুন।',
      },
      {
        box: 'Box 4',
        boxNameEn: 'Federal Income Tax Withheld',
        destinationLine: 'Form 1040 Line 25b',
        ruleEn: 'Backup withholding (24%) if TIN was missing/wrong; credit it on Form 1040 Line 25b alongside 1099 withholding!',
        ruleBn: 'ব্যাকআপ উইথহোল্ডিং কাটা থাকলে অবশ্যই Form 1040 Line 25b-তে ক্রেডিট হিসেবে দেখাতে হবে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule C (Profit or Loss From Business)',
        targetScheduleId: 'sch-c',
        exactLine: 'Box 1 → Schedule C Line 1',
        whyEn: 'All 1099-NEC income is reported first as gross business receipts so deductions (mileage, supplies, home office) reduce taxable profit.',
        whyBn: 'প্রথমে Schedule C-তে গ্রস আয় বসে, যাতে ব্যবসার বৈধ খরচ বাদ দেওয়া যায়।',
      },
      {
        targetFormLabel: 'Schedule SE (Self-Employment Tax)',
        targetScheduleId: 'sch-se',
        exactLine: 'Schedule C Line 31 → Schedule SE (if net >= $400)',
        whyEn: 'Since no FICA was withheld by the payer, net profit >= $400 triggers 15.3% SE tax (Schedule 2) and 50% adjustment (Schedule 1 Line 15).',
        whyBn: 'W-2 না হওয়ায় নিট লাভ $400+ হলে ১৫.৩% SE ট্যাক্স হিসাব করতে Schedule SE লাগে।',
      },
    ],
    workedCase: {
      titleEn: 'Freelance Designer With 1099-NEC + Cash Client Under $2,000',
      titleBn: '1099-NEC ও ছোট নগদ কাজের সমন্বিত হিসাব',
      scenarioEn:
        'Tariq gets one 2026 Form 1099-NEC for $18,000 (Box 4 = $0) plus $1,400 from a small business client who did not issue a 1099-NEC (below the $2,000 threshold). He has $3,400 in valid software/supplies.',
      scenarioBn:
        'তারিক একটি $18,000-এর 1099-NEC এবং আরেক ক্লায়েন্ট থেকে $1,400 নগদ পান ($2,000-এর নিচে হওয়ায় ফর্ম দেননি)। ব্যবসার খরচ $3,400।',
      mathStepsEn: [
        'Schedule C Line 1 Gross Receipts = $18,000 + $1,400 = $19,400 (report ALL income even without a 1099!).',
        'Schedule C Line 31 Net Profit = $19,400 - $3,400 = $16,000 → goes to Schedule 1 Line 3 (1040 Line 8).',
        'Schedule SE: Net earnings = $16,000 × 92.35% = $14,776; SE Tax = $14,776 × 15.3% = $2,261 (Sch 2 Line 4); 50% adj = $1,131 (Sch 1 Line 15).',
      ],
      mathStepsBn: [
        'Schedule C Line 1 মোট আয় = $18,000 + $1,400 = $19,400 (1099 না থাকলেও সব আয় দেখাতে হবে)।',
        'খরচ $3,400 বাদে নিট লাভ = $16,000 (Schedule 1 Line 3)।',
        'SE ট্যাক্স = $2,261 (Schedule 2) এবং অর্ধেক ছাড় = $1,131 (Schedule 1 Line 15)।',
      ],
      finalResultEn: 'Sch C Net = $16,000 | Sch 2 Tax = $2,261 | Sch 1 Ded = $1,131',
      finalResultBn: 'Sch C নিট লাভ = $16,000 | Sch 2 ট্যাক্স = $2,261 | Sch 1 ছাড় = $1,131',
    },
    trapsEn: [
      'Putting Box 1 straight onto Schedule 1 Line 8z as "other income" to dodge SE tax—IRS CP2000 systems match 1099-NEC to Schedule C/SE!',
      'Assuming income under the 2026 $2,000 issuer threshold is tax-free—the $2,000 rule only governs whether the payer must mail a 1099-NEC.',
    ],
    trapsBn: [
      'SE ট্যাক্স বাঁচাতে 1099-NEC ভুল করে Schedule 1 Line 8z-তে বসাবেন না—এতে IRS অটো নোটিশ (CP2000) পাঠাবে।',
      '২০২৬-এ $2,000-এর কম আয়ে ফর্ম না পেলেও আয় করমুক্ত নয়—সব আয় Schedule C-তে দেখাতে হবে।',
    ],
    termNotes: [
      {
        term: 'Backup Withholding (Box 4)',
        meaningEn: '24% federal tax withheld from a contractor when the payer lacks a valid Form W-9 TIN. Must be entered on Form 1040 Line 25b so the client does not pay twice.',
        meaningBn: 'সঠিক W-9 বা SSN না দিলে পেয়ার ২৪% ট্যাক্স কেটে রাখে—তা Form 1040 Line 25b-তে ক্রেডিট নিতে হয়।',
      },
    ],
  },

  // =========================================================================
  // 2. 1099-K
  // =========================================================================
  {
    id: 'f1099-k',
    code: 'Form 1099-K',
    isOfficial1099Series: true,
    category: 'business-payments',
    categoryLabelEn: 'Business, Gig & Co-ops',
    officialTitleEn: 'Payment Card and Third Party Network Transactions',
    titleBn: 'পেমেন্ট কার্ড ও ডিজিটাল অ্যাপ (PayPal/Venmo/Uber) লেনদেন',
    threshold2026En: 'TPSOs: >$20,000 AND >200 transactions (Cards: $0 minimum)',
    threshold2026Bn: 'পেমেন্ট অ্যাপের ক্ষেত্রে >$20,000 ও >২০০ লেনদেন (কার্ড প্রসেসরে কোনো ন্যূনতম সীমা নেই)',
    primaryDestLabel: 'Schedule C Line 1 OR Schedule 1 "Before Line 1"',
    primaryScheduleIds: ['sch-c', 'sch-1', 'sch-d'],
    supportingForms: ['Form 8949 (Personal Items Sold at Gain)', 'Schedule 1 Top Entry Line'],
    ircAuthority: 'IRC §6050W · IRS Form 1099-K & Schedule 1 "Before Line 1" Instructions',
    purposeEn:
      'Reports gross dollar volume processed by payment apps (PayPal, Venmo, Cash App, eBay, Etsy, Uber) or credit-card merchant processors—including both business revenue and sometimes personal sales or friend reimbursements.',
    purposeBn:
      'কার্ড মেশিন বা PayPal, Venmo, Cash App, eBay, Etsy-এর মতো থার্ড-পার্টি অ্যাপের মাধ্যমে মোট কত টাকা এসেছে তা এখানে থাকে (যেখানে ব্যবসায়িক আয় ছাড়াও কখনো ব্যক্তিগত লেনদেন থাকতে পারে)।',
    whenReceivedEn:
      'You accepted credit/debit cards (any dollar amount) OR crossed >$20,000 AND >200 transactions on a TPSO app (or lower state thresholds).',
    whenReceivedBn:
      'দোকানে কার্ড মেশিন ব্যবহার করলে কিংবা PayPal/Venmo/eBay-তে $20,000 ও ২০০+ লেনদেন ছাড়ালে (অথবা কিছু স্টেটের কম সীমায়) ফর্মটি আসে।',
    keyBoxes: [
      {
        box: 'Box 1a',
        boxNameEn: 'Gross Amount of Payment Card / Third Party Transactions',
        destinationLine: 'Schedule C Line 1 OR Sch 1 Top Line / Form 8949',
        targetScheduleId: 'sch-1',
        ruleEn: 'Gross unadjusted total BEFORE merchant fees, refunds, or personal splits. Business portion → Sch C; Personal loss/reimbursement → Sch 1 "Before Line 1"; Personal gain → Form 8949/Sch D.',
        ruleBn: 'এটি ফি বা রিফান্ড বাদ দেওয়ার আগের গ্রস অঙ্ক। ব্যবসার অংশ Sch C-তে, ব্যক্তিগত লস/ধার ফেরত Schedule 1 Before Line 1-এ, আর ব্যক্তিগত লাভ Form 8949-এ যায়।',
      },
      {
        box: 'Box 4',
        boxNameEn: 'Federal Income Tax Withheld',
        destinationLine: 'Form 1040 Line 25b',
        ruleEn: 'Claim any 24% backup withholding as federal tax withheld on 1040 Line 25b.',
        ruleBn: 'ট্যাক্স কাটা হয়ে থাকলে Form 1040 Line 25b-তে ক্রেডিট দিন।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 (Before Line 1 & Line 3)',
        targetScheduleId: 'sch-1',
        exactLine: 'Before Line 1 (Personal loss/reimbursement) · Line 3 (via Sch C)',
        whyEn: 'Schedule 1 specifically has an adjustment line above Line 1 to back out personal items sold at a loss or non-taxable reimbursements included on 1099-K.',
        whyBn: 'ব্যক্তিগত ব্যবহৃত জিনিস লোকসানে বিক্রি করলে বা বন্ধুর ধারের টাকা 1099-K-তে ঢুকলে তা বাদ দেওয়ার লাইন Schedule 1-এর একদম ওপরে (Before Line 1) আছে।',
      },
      {
        targetFormLabel: 'Schedule C (Business Gross Receipts)',
        targetScheduleId: 'sch-c',
        exactLine: 'Business 1099-K → Schedule C Line 1',
        whyEn: 'Active online store, rideshare, or service payments go to Schedule C Line 1, with merchant fees deducted in Expenses.',
        whyBn: 'অনলাইন ব্যবসা বা সার্ভিসের টাকা Schedule C Line 1-এ যায় এবং প্ল্যাটফর্ম ফি খরচে বাদ পড়ে।',
      },
    ],
    workedCase: {
      titleEn: 'Mixed 1099-K: Business Sales + Used Couch Sold at a Loss',
      titleBn: 'একই 1099-K-তে ব্যবসার আয় ও পুরনো সোফা লসে বিক্রির সমন্বয়',
      scenarioEn:
        'Nadia gets a $5,000 Form 1099-K: $3,800 is Etsy craft sales (with $400 Etsy fees/supplies) and $1,200 is from selling her personal couch that originally cost $2,000 (a $800 personal loss).',
      scenarioBn:
        'নাদিয়ার $5,000-এর 1099-K এসেছে: এর মধ্যে $3,800 Etsy-র ব্যবসার বিক্রি (খরচ $400) এবং $1,200 নিজের পুরনো সোফা বিক্রি করে পাওয়া (যেটির কেনা দাম ছিল $2,000)।',
      mathStepsEn: [
        'Report $3,800 on Schedule C Line 1 minus $400 expenses = $3,400 net profit (flows to Schedule 1 Line 3 & Schedule SE).',
        'Because the $1,200 couch sold for less than its $2,000 cost, the $800 personal loss is nondeductible, and the $1,200 proceeds are NOT taxable income.',
        'Enter $1,200 on the Schedule 1 "Before Line 1" adjustment line so the IRS computer reconciles the full $5,000 1099-K without taxing the $1,200.',
      ],
      mathStepsBn: [
        'ব্যবসার $3,800 বসবে Schedule C Line 1-এ ($400 খরচ বাদে নিট লাভ $3,400)।',
        'সোফা $2,000-এ কিনে $1,200-এ বেচায় কোনো লাভ হয়নি (ব্যক্তিগত লস বাদ যায় না)।',
        'Schedule 1-এর Before Line 1 ঘরে $1,200 লিখলে IRS সফটওয়্যার $5,000 মিলিয়ে নেবে কিন্তু $1,200-এ ট্যাক্স ধরবে না।',
      ],
      finalResultEn: 'Sch C Net = $3,400 | Sch 1 Before Line 1 Offset = $1,200',
      finalResultBn: 'Sch C নিট = $3,400 | Sch 1 Before Line 1 সমন্বয় = $1,200',
    },
    trapsEn: [
      'Double-counting! Never enter BOTH a 1099-NEC and a 1099-K for the exact same income if a gig platform sent both, and never ignore a 1099-K that contains personal transfers.',
      'Deducting a personal-item loss (like selling a used couch at a loss)—Before Line 1 zeroes out the gain to $0, it does NOT give a negative tax deduction.',
    ],
    trapsBn: [
      'একই আয়ের জন্য 1099-NEC ও 1099-K দুটোই যোগ করে ডাবল কাউন্ট করবেন না।',
      'পুরনো ব্যক্তিগত জিনিস লসে বিক্রি করলে কেবল লাভ $0 হয়—Before Line 1 থেকে নেগেটিভ লস ডিডাকশন নেওয়া যায় না।',
    ],
    termNotes: [
      {
        term: 'TPSO (Third-Party Settlement Organization)',
        meaningEn: 'Apps like PayPal, Venmo, Cash App, eBay, or Airbnb that settle payments between buyers and sellers.',
        meaningBn: 'PayPal, Venmo, eBay বা Airbnb-এর মতো পেমেন্ট মধ্যস্থতাকারী অ্যাপ।',
      },
    ],
  },

  // =========================================================================
  // 3. 1099-MISC
  // =========================================================================
  {
    id: 'f1099-misc',
    code: 'Form 1099-MISC',
    isOfficial1099Series: true,
    category: 'business-payments',
    categoryLabelEn: 'Business, Gig & Co-ops',
    officialTitleEn: 'Miscellaneous Information',
    titleBn: 'রয়্যালটি, ভাড়া, পুরস্কার ও অন্যান্য বিবিধ আয়',
    threshold2026En: '$2,000+ general in 2026 ($10+ for royalties)',
    threshold2026Bn: 'রয়্যালটি $10+ এবং সাধারণ ভাড়া/পুরস্কার ২০২৬ নিয়মে $2,000+ (আগে $600)',
    primaryDestLabel: 'Schedule E Part I OR Schedule 1 Line 8i / 8z',
    primaryScheduleIds: ['sch-e', 'sch-1', 'sch-c'],
    supportingForms: ['Form 4136 / 8919 (if misclassified employee)'],
    ircAuthority: 'IRC §6041 · IRS Form 1099-MISC Instructions',
    purposeEn:
      'Reports non-wage miscellaneous payments OTHER than contractor pay (which moved to 1099-NEC)—most commonly commercial rents, book/oil/music royalties, prizes/awards, punitive damages, and fishing boat proceeds.',
    purposeBn:
      'কন্ট্রাক্টরের পারিশ্রমিক (যা 1099-NEC-তে গেছে) বাদে বাড়ি/দোকানের ভাড়া, বই-গানের রয়্যালটি, র‍্যাফেল/প্রতিযোগিতার পুরস্কার ও বিবিধ আয় এখানে থাকে।',
    whenReceivedEn:
      'You received $10+ in royalties, rental payments via a property manager/commercial tenant, prizes/sweepstakes winnings, or lawsuit awards.',
    whenReceivedBn:
      'বাণিজ্যিক ভাড়া, রয়্যালটি, লটারি ছাড়া অন্য পুরস্কার (Prizes/Awards) বা মামলার ক্ষতিপূরণ পেলে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Rents (Real Estate, Equipment, Pasture)',
        destinationLine: 'Schedule E Line 3 (Real Estate) OR Sch 1 Line 8l / Sch C',
        targetScheduleId: 'sch-e',
        ruleEn: 'Real estate/landlord rent goes to Schedule E Part I; personal-property rental in a business goes to Schedule C, or non-business personal-property rent to Schedule 1 Line 8l.',
        ruleBn: 'বাড়ি/দোকানের ভাড়া হলে Schedule E Part I-এ; আর যন্ত্রপাতি বা ব্যক্তিগত জিনিস ভাড়া হলে Sch C বা Schedule 1 Line 8l-এ যায়।',
      },
      {
        box: 'Box 2',
        boxNameEn: 'Royalties (Books, Music, Oil/Gas)',
        destinationLine: 'Schedule E Line 4 (Passive) OR Schedule C (Active Author)',
        targetScheduleId: 'sch-e',
        ruleEn: 'Passive investors put Box 2 on Schedule E Line 4; active self-employed writers/creators report on Schedule C + Schedule SE.',
        ruleBn: 'বিনিয়োগ বা প্যাসিভ রয়্যালটি হলে Schedule E Line 4, আর পেশাদার লেখক/স্রষ্টা হলে Schedule C-তে বসে।',
      },
      {
        box: 'Box 3',
        boxNameEn: 'Other Income (Prizes, Awards, Punitive Damages)',
        destinationLine: 'Schedule 1 Line 8i (Prizes) or 8z (Other)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Typically NOT subject to SE tax unless earned in an active trade/business; enters Schedule 1 Line 8i or 8z.',
        ruleBn: 'সাধারণ পুরস্কার বা জরিমানা আয় হলে Schedule 1 Line 8i/8z-এ বসে এবং এতে SE ট্যাক্স লাগে না।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule E (Rents & Royalties)',
        targetScheduleId: 'sch-e',
        exactLine: 'Box 1 → Sch E Line 3 | Box 2 → Sch E Line 4',
        whyEn: 'Most real estate rent and passive royalty 1099-MISC slips land in Schedule E Part I before flowing to Schedule 1 Line 5.',
        whyBn: 'ভাড়া ও প্যাসিভ রয়্যালটি Schedule E Part I হয়ে Schedule 1 Line 5-এ যায়।',
      },
      {
        targetFormLabel: 'Schedule 1 Part I (Line 8i / 8z)',
        targetScheduleId: 'sch-1',
        exactLine: 'Box 3 → Schedule 1 Line 8i or 8z → 1040 Line 8',
        whyEn: 'Prizes, awards, sweepstakes, and taxable lawsuit settlements enter Schedule 1 Line 8 without Schedule SE tax.',
        whyBn: 'পুরস্কার ও বিবিধ আয় Schedule 1 Line 8 হয়ে 1040 Line 8-এ যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Car Won at Employer Sweepstakes + Oil Royalty',
      titleBn: 'পুরস্কার ও রয়্যালটির আলাদা ফর্ম পোস্টিং',
      scenarioEn:
        'Sam receives a 1099-MISC with Box 3 = $2,500 (contest prize, not his business) and a second 1099-MISC with Box 2 = $600 (inherited oil royalty).',
      scenarioBn:
        'স্যামের একটি 1099-MISC-তে Box 3 = $2,500 (কনটেস্ট পুরস্কার) এবং আরেকটিতে Box 2 = $600 (পৈতৃক তেল-খনি রয়্যালটি) আছে।',
      mathStepsEn: [
        'Report $2,500 Box 3 Prize on Schedule 1 Line 8i → flows to 1040 Line 8 (0% SE tax).',
        'Report $600 Box 2 Passive Royalty on Schedule E Line 4 (less depletion if applicable) → flows to Schedule 1 Line 5 → 1040 Line 8.',
        'Total added to Form 1040 Line 8 = $3,100.',
      ],
      mathStepsBn: [
        'Box 3 পুরস্কার $2,500 বসবে Schedule 1 Line 8i-তে (কোনো SE ট্যাক্স নেই)।',
        'Box 2 রয়্যালটি $600 বসবে Schedule E Line 4-এ → Schedule 1 Line 5।',
        'Form 1040 Line 8-এ মোট যোগ হবে $3,100।',
      ],
      finalResultEn: 'Sch 1 L8i = $2,500 + Sch E L4 = $600 → 1040 L8 = $3,100',
      finalResultBn: 'Sch 1 L8i = $2,500 + Sch E L4 = $600 → 1040 L8 = $3,100',
    },
    trapsEn: [
      'Blindly putting Box 3 prizes on Schedule C (charging the taxpayer 15.3% SE tax unnecessarily!) or putting Box 1 rent on 8z without taking depreciation/expenses on Schedule E.',
    ],
    trapsBn: [
      'পুরস্কার (Box 3) ভুল করে Schedule C-তে দিলে অযথা ১৫.৩% SE ট্যাক্স চলে আসে!',
    ],
    termNotes: [
      {
        term: 'Physical Injury vs. Punitive Damages (IRC §104)',
        meaningEn: 'Compensatory damages for physical injury/sickness are generally tax-free, whereas punitive damages, emotional distress (unrelated to physical injury), and interest on a settlement are taxable on Box 3 / Schedule 1 Line 8z.',
        meaningBn: 'শারীরিক আঘাতের ক্ষতিপূরণ সাধারণত করমুক্ত, কিন্তু Punitive Damages বা সুদ হলে তা 1099-MISC Box 3-তে করযোগ্য হয়।',
      },
    ],
  },

  // =========================================================================
  // 4. 1099-PATR
  // =========================================================================
  {
    id: 'f1099-patr',
    code: 'Form 1099-PATR',
    isOfficial1099Series: true,
    category: 'business-payments',
    categoryLabelEn: 'Business, Gig & Co-ops',
    officialTitleEn: 'Taxable Distributions Received From Cooperatives',
    titleBn: 'কৃষি বা ব্যবসা সমবায় থেকে প্রাপ্ত লভ্যাংশ',
    threshold2026En: '$10+ patronage dividends paid by a cooperative',
    threshold2026Bn: 'সমবায় থেকে $10 বা তার বেশি লভ্যাংশ পেলে ইস্যু হয়',
    primaryDestLabel: 'Schedule F Line 3a/3b (or Schedule C)',
    primaryScheduleIds: ['sch-f', 'sch-c', 'sch-1', 'sch-se'],
    supportingForms: ['Form 8995-A (Sec. 199A(g) Patron Deduction if passed through)'],
    ircAuthority: 'IRC §1385, §6044 · IRS Form 1099-PATR Instructions',
    purposeEn:
      'Reports patronage dividends and per-unit retain allocations paid by agricultural or supply cooperatives to farmer/business members.',
    purposeBn:
      'কৃষক বা ব্যবসায়ীরা সমবায় সমিতির (Cooperative) মাধ্যমে সার, বীজ বা ফসল কেনাবেচা করলে বছর শেষে যে লভ্যাংশ পান তা এই ফর্মে আসে।',
    whenReceivedEn:
      'A taxpayer belongs to a farm co-op (e.g., grain elevator, dairy/feed co-op) or REI-style business co-op and receives $10+ in dividends.',
    whenReceivedBn:
      'কোনো কৃষি বা ব্যবসায়িক সমবায়ের সদস্য হিসেবে $10+ লভ্যাংশ বা রিবেট পেলে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Patronage Dividends',
        destinationLine: 'Schedule F Line 3a / 3b',
        targetScheduleId: 'sch-f',
        ruleEn: 'Enter total on Schedule F Line 3a; taxable portion on Line 3b (unless dividends relate to personal living items like groceries/home heating, which are non-taxable!).',
        ruleBn: 'মোট অঙ্ক Schedule F Line 3a-তে ও করযোগ্য অংশ Line 3b-তে বসে। ব্যক্তিগত সংসারের কেনাকাটার ওপর ডিসকাউন্ট করযোগ্য নয়।',
      },
      {
        box: 'Box 3',
        boxNameEn: 'Per-Unit Retain Allocations',
        destinationLine: 'Schedule F Line 3b',
        targetScheduleId: 'sch-f',
        ruleEn: 'Taxable payouts based on quantity/value of crops marketed through the cooperative.',
        ruleBn: 'সমবায়ের মাধ্যমে ফসল বিক্রির পরিমাণের ওপর ভিত্তি করে পাওয়া করযোগ্য আয়।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule F (Profit or Loss From Farming)',
        targetScheduleId: 'sch-f',
        exactLine: 'Box 1/3 → Schedule F Lines 3a–3b → Schedule 1 Line 6',
        whyEn: 'Farm patronage dividends flow straight into Schedule F net farm income and SE tax.',
        whyBn: 'কৃষি সমবায়ের আয় Schedule F হয়ে Schedule 1 Line 6 ও Schedule SE-তে যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Dairy Farmer Patronage Rebate (Business vs. Personal Purchase)',
      titleBn: 'সমবায় লভ্যাংশের করযোগ্য অংশ হিসাব',
      scenarioEn:
        'A farmer receives a Form 1099-PATR Box 1 = $1,400 from his local co-op: $1,150 came from cattle feed rebates and $250 came from personal household propane.',
      scenarioBn:
        'একজন কৃষকের 1099-PATR Box 1-এ $1,400 আছে: যার $1,150 গরুর খাবারের রিবেট এবং $250 নিজের বাড়ির রান্নার গ্যাসের ওপর পাওয়া।',
      mathStepsEn: [
        'Enter total $1,400 on Schedule F Line 3a.',
        'Exclude the $250 personal-item patronage rebate (IRC §1385(b)(2)).',
        'Report $1,150 taxable on Schedule F Line 3b → flows into net farm profit → Schedule 1 Line 6 & Schedule SE.',
      ],
      mathStepsBn: [
        'Schedule F Line 3a-তে মোট $1,400 লিখুন।',
        'ব্যক্তিগত সংসারের গ্যাস বাবদ $250 বাদ দিন (করমুক্ত)।',
        'করযোগ্য $1,150 Line 3b-তে বসান, যা নিট কৃষি আয়ে যুক্ত হবে।',
      ],
      finalResultEn: 'Sch F Line 3a = $1,400 | Taxable Line 3b = $1,150',
      finalResultBn: 'Sch F Line 3a = $1,400 | করযোগ্য Line 3b = $1,150',
    },
    trapsEn: [
      'Taxing patronage dividends received on personal family/home items—personal rebates are merely purchase price discounts under §1385(b).',
    ],
    trapsBn: [
      'ব্যক্তিগত বা পারিবারিক কেনাকাটার রিবেটের ওপর অযথা ট্যাক্স ধরবেন না।',
    ],
    termNotes: [
      {
        term: 'Capital-Asset Patronage Dividend',
        meaningEn: 'If a co-op pays a rebate on depreciable farm equipment, subtract the rebate from the equipment’s cost basis rather than reporting immediate ordinary income.',
        meaningBn: 'কৃষি যন্ত্রপাতি কেনার ওপর সমবায় ডিসকাউন্ট দিলে সেটা আয় না ধরে যন্ত্রের Cost Basis কমিয়ে দিতে হয়।',
      },
    ],
  },

  // =========================================================================
  // 5. 1099-INT
  // =========================================================================
  {
    id: 'f1099-int',
    code: 'Form 1099-INT',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Interest Income',
    titleBn: 'ব্যাংক, সঞ্চয় ও বন্ড থেকে পাওয়া সুদের বিবরণী',
    threshold2026En: '$10+ interest paid (Schedule B required if total > $1,500)',
    threshold2026Bn: '$10+ সুদ হলে ব্যাংক ফর্ম দেয় (সব মিলিয়ে $1,500+ হলে Schedule B বাধ্যতামূলক)',
    primaryDestLabel: 'Form 1040 Line 2a/2b & Schedule B (Box 2 → Sch 1 Line 18)',
    primaryScheduleIds: ['sch-b', 'sch-1'],
    supportingForms: ['Form 1116 / Schedule 3 (Foreign Tax in Box 6)', 'Form 8815 (Savings Bond Education)'],
    ircAuthority: 'IRC §61(a)(4), §103, §6049 · IRS Form 1099-INT Instructions',
    purposeEn:
      'Reports taxable bank/CD interest, tax-exempt municipal bond interest, U.S. Treasury interest (taxable federally, usually state-exempt!), early CD withdrawal penalties, and foreign tax withheld.',
    purposeBn:
      'ব্যাংক সেভিংস, CD, বন্ড ও মিউনিসিপ্যাল বন্ডের সুদ, মেয়াদের আগে CD ভাঙার জরিমানা ও বিদেশি ট্যাক্স কাটার হিসাব এই ফর্মে থাকে।',
    whenReceivedEn:
      'Any bank, credit union, brokerage, or TreasuryDirect paid you $10+ in interest or forfeited CD interest.',
    whenReceivedBn:
      'ব্যাংক, ক্রেডিট ইউনিয়ন বা বন্ড থেকে বছরে $10 বা তার বেশি সুদ পেলে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Interest Income (Taxable)',
        destinationLine: '1040 Line 2b (or Schedule B Part I if total > $1,500)',
        targetScheduleId: 'sch-b',
        ruleEn: 'Taxable ordinary federal & state interest from banks, CDs, and corporate bonds.',
        ruleBn: 'সাধারণ করযোগ্য সুদ যা 1040 Line 2b-তে (এবং >$1,500 হলে Schedule B-তে) বসে।',
      },
      {
        box: 'Box 2',
        boxNameEn: 'Early Withdrawal Penalty',
        destinationLine: 'Schedule 1 Line 18 (Part II Adjustment)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Do NOT subtract Box 2 from Box 1! Report full Box 1 as income and deduct Box 2 above-the-line on Schedule 1 Line 18.',
        ruleBn: 'Box 1 থেকে ম্যানুয়ালি বাদ না দিয়ে পুরো সুদ দেখান, আর Box 2-র পেনাল্টি Schedule 1 Line 18-এ ছাড় নিন।',
      },
      {
        box: 'Box 3 & Box 8',
        boxNameEn: 'U.S. Savings Bonds/Treasury (Box 3) & Tax-Exempt Muni Interest (Box 8)',
        destinationLine: 'Box 3 → 1040 Line 2b | Box 8 → 1040 Line 2a',
        targetScheduleId: 'sch-b',
        ruleEn: 'Box 3 is federally taxable (exempt from state tax!); Box 8 is federally tax-exempt (1040 Line 2a) but still counts toward Social Security taxability (MAGI)!',
        ruleBn: 'Box 3 ফেডারেল ট্যাক্সেবল (স্টেট-ফ্রি); আর Box 8 ফেডারেল করমুক্ত (1040 Line 2a), তবে Social Security হিসাবের MAGI-তে যোগ হয়।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule B (Interest & Dividends)',
        targetScheduleId: 'sch-b',
        exactLine: 'Total Interest > $1,500 → Schedule B Part I → 1040 Line 2b',
        whyEn: 'Schedules B lists each bank payer individually whenever total taxable interest exceeds $1,500.',
        whyBn: 'মোট সুদ $1,500 ছাড়ালে প্রতিটি ব্যাংকের নাম আলাদা করে Schedule B Part I-এ দেখাতে হয়।',
      },
      {
        targetFormLabel: 'Schedule 1 Part II (Line 18)',
        targetScheduleId: 'sch-1',
        exactLine: 'Box 2 Early Penalty → Schedule 1 Line 18 → 1040 Line 10',
        whyEn: 'CD early withdrawal penalty gives a dollar-for-dollar above-the-line reduction of AGI.',
        whyBn: 'সময়ের আগে CD ভাঙার জরিমানা Schedule 1 Line 18 হয়ে সরাসরি AGI কমায়।',
      },
    ],
    workedCase: {
      titleEn: 'Savings Interest + CD Penalty + Tax-Exempt Muni Interest',
      titleBn: 'ব্যাংক সুদ, CD পেনাল্টি ও মিউনিসিপ্যাল বন্ডের হিসাব',
      scenarioEn:
        'A single filer gets two 1099-INTs: Bank A Box 1 = $1,800 and Box 2 Early Penalty = $150; Municipal Bond Box 8 = $900.',
      scenarioBn:
        'একজন ফাইলারের ব্যাংক থেকে Box 1 = $1,800 সুদ, Box 2 = $150 CD ভাঙার জরিমানা এবং মিউনিসিপ্যাল বন্ডের Box 8 = $900 করমুক্ত সুদ আছে।',
      mathStepsEn: [
        'Because taxable interest ($1,800) > $1,500, list Bank A on Schedule B Part I → flows to 1040 Line 2b = $1,800.',
        'Enter $900 Municipal Interest on 1040 Line 2a (tax-exempt; NOT added to Line 9 Total Income).',
        'Enter $150 Early Withdrawal Penalty on Schedule 1 Line 18 → lowers AGI via 1040 Line 10.',
      ],
      mathStepsBn: [
        'সুদ $1,500-এর বেশি হওয়ায় Schedule B Part I হয়ে 1040 Line 2b-তে $1,800 বসবে।',
        'করমুক্ত $900 বসবে 1040 Line 2a-তে (Line 9 মোট আয়ে যোগ হবে না)।',
        'Box 2 পেনাল্টি $150 বসবে Schedule 1 Line 18-এ, যা AGI কমাবে।',
      ],
      finalResultEn: '1040 L2a = $900 | L2b = $1,800 | Sch 1 L18 = -$150 AGI',
      finalResultBn: '1040 L2a = $900 | L2b = $1,800 | Sch 1 L18 = -$150 AGI',
    },
    trapsEn: [
      'Subtracting Box 2 directly from Box 1 instead of entering full Box 1 and putting Box 2 on Schedule 1 Line 18 (causes IRS CP2000 mismatch).',
      'Forgetting that Box 8 tax-exempt interest still increases Provisional Income for Social Security taxation and NIIT!',
    ],
    trapsBn: [
      'Box 1 থেকে সরাসরি Box 2 বিয়োগ করবেন না—ব্যাংক IRS-কে পুরো Box 1 রিপোর্ট করেছে, তাই Box 2 আলাদাভাবে Schedule 1 Line 18-এ বসান।',
    ],
    termNotes: [
      {
        term: 'Tax-Exempt Interest (Line 2a) & Provisional Income',
        meaningEn: 'Even though municipal bond interest is excluded from income tax on Line 2a, the Social Security worksheet adds Line 2a back in to test whether 50% or 85% of SS benefits become taxable.',
        meaningBn: 'Line 2a-র সুদ করমুক্ত হলেও Social Security ট্যাক্সযোগ্য কিনা সেই ফর্মুলায় এটি যোগ করে হিসাব করা হয়।',
      },
    ],
  },

  // =========================================================================
  // 6. 1099-DIV
  // =========================================================================
  {
    id: 'f1099-div',
    code: 'Form 1099-DIV',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Dividends and Distributions',
    titleBn: 'শেয়ার ও মিউচুয়াল ফান্ডের ডিভিডেন্ড বিবরণী',
    threshold2026En: '$10+ dividends/distributions ($1,500+ total → Schedule B)',
    threshold2026Bn: '$10+ ডিভিডেন্ড পেলে ফর্ম আসে ($1,500+ হলে Schedule B লাগে)',
    primaryDestLabel: 'Form 1040 Line 3a/3b, Schedule B & Schedule D',
    primaryScheduleIds: ['sch-b', 'sch-d', 'sch-3'],
    supportingForms: ['Form 1116 (Box 7 Foreign Tax)', 'Qualified Dividends & Cap Gain Worksheet'],
    ircAuthority: 'IRC §1(h), §301, §6042 · IRS Form 1099-DIV Instructions',
    purposeEn:
      'Reports Ordinary Dividends, Qualified Dividends (taxed at lower 0%/15%/20% LTCG rates), Capital Gain Distributions (even if you did NOT sell any shares!), Section 199A REIT dividends, and Foreign Tax paid.',
    purposeBn:
      'শেয়ার ও মিউচুয়াল ফান্ডের সাধারণ ও কোয়ালিফায়েড ডিভিডেন্ড (কম ০%/১৫%/২০% হারে ট্যাক্স), ক্যাপিটাল গেইন ডিস্ট্রিবিউশন ও বিদেশি ট্যাক্স কাটার হিসাব থাকে।',
    whenReceivedEn:
      'You own stocks, ETFs, or mutual funds in a taxable brokerage account paying $10+ in dividends or fund distributions.',
    whenReceivedBn:
      'ট্যাক্সেবল ব্রোকারেজ অ্যাকাউন্টে স্টক, ETF বা মিউচুয়াল ফান্ড থেকে $10+ ডিভিডেন্ড পেলে।',
    keyBoxes: [
      {
        box: 'Box 1a & Box 1b',
        boxNameEn: 'Total Ordinary (1a) & Qualified Dividends (1b)',
        destinationLine: '1040 Line 3b (1a) & Line 3a (1b) · Schedule B if >$1,500',
        targetScheduleId: 'sch-b',
        ruleEn: 'Box 1b is a SUBSET already included inside Box 1a! Never add 1a + 1b together; 1040 Line 3b gets Box 1a and Line 3a triggers lower 0%/15%/20% tax rates.',
        ruleBn: 'মনে রাখবেন Box 1b হলো Box 1a-এর ভেতরের অংশ—দুটো যোগ করবেন না! মোট 1a বসে Line 3b-তে আর কোয়ালিফায়েড 1b বসে Line 3a-তে (কম ট্যাক্স হারের জন্য)।',
      },
      {
        box: 'Box 2a',
        boxNameEn: 'Total Capital Gain Distributions',
        destinationLine: 'Schedule D Line 13 (or 1040 Line 7a directly if no Sch D)',
        targetScheduleId: 'sch-d',
        ruleEn: 'Long-term capital gains distributed internally by a mutual fund. Flows to Schedule D Line 13 (or straight to 1040 Line 7a if no stock sales).',
        ruleBn: 'মিউচুয়াল ফান্ড নিজে শেয়ার বেচে যে দীর্ঘমেয়াদী লাভ দেয় তা Schedule D Line 13 (বা অন্য বিক্রি না থাকলে সরাসরি 1040 Line 7a)-তে বসে।',
      },
      {
        box: 'Box 5 & Box 7',
        boxNameEn: 'Section 199A REIT Dividends (5) & Foreign Tax Paid (7)',
        destinationLine: 'Box 5 → Form 8995 | Box 7 → 1040 Sch 3 Line 1 / Form 1116',
        targetScheduleId: 'sch-3',
        ruleEn: 'Box 5 qualifies for the 20% QBI deduction (Form 8995); Box 7 gives a Foreign Tax Credit on Schedule 3 Line 1 (up to $300/$600 MFJ without Form 1116!).',
        ruleBn: 'Box 5 REIT ডিভিডেন্ডে ২০% QBI ছাড় মেলে, আর Box 7 বিদেশি ট্যাক্স থাকলে Schedule 3 Line 1-এ ফরেন ট্যাক্স ক্রেডিট পাওয়া যায়।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule B Part II (Dividends)',
        targetScheduleId: 'sch-b',
        exactLine: 'Box 1a > $1,500 → Schedule B Line 5 → 1040 Line 3b',
        whyEn: 'Payer-by-payer dividend listing is triggered whenever total ordinary dividends cross $1,500.',
        whyBn: 'মোট সাধারণ ডিভিডেন্ড $1,500-এর বেশি হলে প্রতিটি পেয়ারকে Schedule B Part II-তে তালিকা করতে হয়।',
      },
      {
        targetFormLabel: 'Schedule D (Capital Gain Distributions)',
        targetScheduleId: 'sch-d',
        exactLine: 'Box 2a → Schedule D Line 13 → 1040 Line 7a',
        whyEn: 'Capital gain distributions automatically get favorable Long-Term Capital Gain tax rates.',
        whyBn: 'Box 2a অঙ্ক স্বয়ংক্রিয়ভাবে কম লং-টার্ম ক্যাপিটাল গেইন হারে ট্যাক্স হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Subset Rule + Capital Gain Distribution + Foreign Tax',
      titleBn: 'Box 1a/1b সাবসেট নিয়ম ও ফরেন ট্যাক্স ক্রেডিট',
      scenarioEn:
        'A brokerage 1099-DIV shows Box 1a = $2,400, Box 1b = $1,600, Box 2a = $500, and Box 7 Foreign Tax = $120 (MFJ filer).',
      scenarioBn:
        'একটি ব্রোকারেজ 1099-DIV-তে Box 1a = $2,400, Box 1b = $1,600, Box 2a = $500 এবং Box 7 ফরেন ট্যাক্স = $120 (MFJ)।',
      mathStepsEn: [
        'Total Ordinary Dividends = $2,400 (>$1,500 → Schedule B Part II → 1040 Line 3b).',
        'Qualified Dividends = $1,600 → 1040 Line 3a (already INSIDE $2,400! Only $800 is taxed at ordinary rates).',
        'Capital Gain Distribution $500 → Schedule D Line 13 → 1040 Line 7a; Foreign Tax $120 (<= $600 MFJ limit) → Schedule 3 Line 1 directly without Form 1116.',
      ],
      mathStepsBn: [
        'মোট ডিভিডেন্ড $2,400 (>$1,500 তাই Schedule B হয়ে 1040 Line 3b)।',
        'কোয়ালিফায়েড $1,600 বসবে Line 3a-তে ($2,400-এর সাথে যোগ হবে না!)।',
        'Box 2a $500 যাবে Schedule D Line 13-এ ও $120 বিদেশি ট্যাক্স যাবে Schedule 3 Line 1-এ।',
      ],
      finalResultEn: '1040 L3a = $1,600 | L3b = $2,400 | L7a = $500 | Sch 3 L1 = $120',
      finalResultBn: '1040 L3a = $1,600 | L3b = $2,400 | L7a = $500 | Sch 3 L1 = $120',
    },
    trapsEn: [
      'Adding Box 1a + Box 1b ($2,400 + $1,600 = $4,000)—Box 1b is ALWAYS already inside Box 1a!',
      'Using Form 1116 when foreign tax in Box 7 is <= $300 Single / $600 MFJ—software can claim it directly on Schedule 3 Line 1.',
    ],
    trapsBn: [
      'ভুলেও Box 1a ও Box 1b যোগ করে ডাবল ইনকাম দেখাবেন না—Box 1b সবসময় Box 1a-এর ভেতরেই থাকে।',
    ],
    termNotes: [
      {
        term: 'Qualified vs. Nonqualified Dividends',
        meaningEn: 'Qualified dividends (held >60 days from U.S. or treaty corporations) get 0%/15%/20% capital-gain rates; ordinary/nonqualified dividends (money market, REITs) are taxed at normal brackets.',
        meaningBn: 'Qualified ডিভিডেন্ডে সাধারণ ট্যাক্সের বদলে কম হারে (০%/১৫%/২০%) ট্যাক্স বসে।',
      },
    ],
  },

  // =========================================================================
  // 7. 1099-OID
  // =========================================================================
  {
    id: 'f1099-oid',
    code: 'Form 1099-OID',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Original Issue Discount',
    titleBn: 'ডিসকাউন্ট বন্ডের বার্ষিক অর্জিত সুদ (OID)',
    threshold2026En: '$10+ OID accrued during the tax year',
    threshold2026Bn: 'বছরে $10 বা তার বেশি OID সুদ জমলে বন্ড ইস্যুকারী ফর্ম দেয়',
    primaryDestLabel: '1040 Line 2b / Schedule B Part I',
    primaryScheduleIds: ['sch-b', 'sch-1'],
    supportingForms: ['Form 1099-INT Rules (Box 3 Early Penalty → Sch 1 L18)'],
    ircAuthority: 'IRC §1272, §6049 · IRS Form 1099-OID Instructions',
    purposeEn:
      'Reports imputed "phantom interest" each year on zero-coupon or discounted bonds bought for less than face value at maturity—even if you receive no cash until years later.',
    purposeBn:
      'ফেস ভ্যালুর চেয়ে কম দামে কেনা ডিসকাউন্ট বন্ড বা জিরো-কুপন বন্ডে মেয়াদপূর্তির আগেই প্রতি বছর কাগজে-কলমে যে সুদ বাড়ে তা এখানে রিপোর্ট হয়।',
    whenReceivedEn:
      'You hold a zero-coupon corporate bond, Treasury STRIP, or long-term CD issued at a discount earning $10+ OID.',
    whenReceivedBn:
      'জিরো-কুপন বন্ড বা ডিসকাউন্ট বন্ড থাকলে প্রতি বছর হাতে নগদ না পেলেও এই ফর্ম আসতে পারে।',
    keyBoxes: [
      {
        box: 'Box 1 & Box 8',
        boxNameEn: 'Taxable OID (1) & U.S. Treasury OID (8)',
        destinationLine: 'Schedule B Part I → 1040 Line 2b',
        targetScheduleId: 'sch-b',
        ruleEn: 'Combine Box 1/8 OID with other interest on Schedule B / 1040 Line 2b (increase bond cost basis by reported OID so you are not taxed twice at sale!).',
        ruleBn: 'Box 1 বা Box 8-এর OID সাধারণ সুদের সাথে Schedule B হয়ে 1040 Line 2b-তে বসে (এবং বন্ডের কস্ট বেসিস সমপরিমাণ বাড়ে)।',
      },
      {
        box: 'Box 6',
        boxNameEn: 'Acquisition Premium',
        destinationLine: 'Subtracts from Box 1 on Schedule B',
        targetScheduleId: 'sch-b',
        ruleEn: 'If you bought the bond above its adjusted issue price, Box 6 reduces taxable OID on Schedule B.',
        ruleBn: 'বন্ড প্রিমিয়ামে কিনে থাকলে Box 6-এর অঙ্কটি Schedule B-তে OID থেকে কমানো যায়।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule B (Interest Line 1)',
        targetScheduleId: 'sch-b',
        exactLine: '1099-OID → Schedule B Part I → 1040 Line 2b',
        whyEn: 'OID counts as taxable interest just like 1099-INT and raises the bond’s basis on future Schedule D sale.',
        whyBn: 'OID সাধারণ সুদের মতোই Schedule B-তে যোগ হয় এবং ভবিষ্যতে বন্ড বিক্রি করলে Schedule D-তে Basis বাড়ায়।',
      },
    ],
    workedCase: {
      titleEn: 'Zero-Coupon Bond Phantom Interest + Basis Step-Up',
      titleBn: 'জিরো-কুপন বন্ডের OID ও Basis সমন্বয়',
      scenarioEn:
        'A retiree holds a zero-coupon corporate bond bought for $8,500 (maturity $10,000) and gets a 2026 Form 1099-OID with Box 1 = $420 and Box 6 = $0.',
      scenarioBn:
        'একজন বিনিয়োগকারীর জিরো-কুপন বন্ডের ওপর 1099-OID Box 1 = $420 এসেছে, যদিও হাতে নগদ ডলার পাননি।',
      mathStepsEn: [
        'Include $420 in taxable interest on Schedule B Part I → flows to 1040 Line 2b.',
        'Add that same $420 to the bond’s tax basis ($8,500 → $8,920) to prevent double taxation upon sale or maturity.',
      ],
      mathStepsBn: [
        'Schedule B Part I হয়ে 1040 Line 2b-তে $420 করযোগ্য সুদ হিসেবে বসাতে হবে।',
        'একইসাথে বন্ডের Basis $420 বাড়িয়ে $8,920 হিসাব রাখতে হবে যাতে বিক্রির সময় ডাবল ট্যাক্স না হয়।',
      ],
      finalResultEn: '1040 L2b = +$420 | Bond Tax Basis = $8,920',
      finalResultBn: '1040 L2b = +$420 | বন্ডের নতুন Basis = $8,920',
    },
    trapsEn: [
      'Forgetting to add yearly taxed OID into the bond’s cost basis when it is later sold on Form 8949/Schedule D!',
    ],
    trapsBn: [
      'ভবিষ্যতে বন্ড বিক্রি করলে আগে ট্যাক্স দেওয়া OID টাকা Basis-এ যোগ করতে ভুলবেন না।',
    ],
    termNotes: [
      {
        term: 'OID Phantom Income & Basis Rule',
        meaningEn: 'The IRS taxes bond discount accretion annually rather than waiting until maturity; each taxed dollar increases your cost basis.',
        meaningBn: 'হাতে টাকা না পেলেও বন্ডের ডিসকাউন্ট প্রতি বছর একটু একটু করে অর্জিত হয় ও ট্যাক্স বসে, ফলে Basis-ও সমানতালে বাড়ে।',
      },
    ],
  },

  // =========================================================================
  // 8. 1099-B
  // =========================================================================
  {
    id: 'f1099-b',
    code: 'Form 1099-B',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Proceeds From Broker and Barter Exchange Transactions',
    titleBn: 'স্টক, মিউচুয়াল ফান্ড ও ব্রোকারেজ বিক্রির বিবরণী',
    threshold2026En: 'Issued for ANY sale/exchange of stocks, ETFs, options, or bonds',
    threshold2026Bn: 'যেকোনো পরিমাণ স্টক, ETF বা মিউচুয়াল ফান্ড বিক্রি করলে ফর্মটি আসে',
    primaryDestLabel: 'Form 8949 → Schedule D → 1040 Line 7a',
    primaryScheduleIds: ['sch-d', 'sch-2'],
    supportingForms: ['Form 8949 (Transaction-level Worksheet)', 'Form 6781 (Section 1256 Contracts)'],
    ircAuthority: 'IRC §1001, §1091 (Wash Sale), §1222 · IRS Form 1099-B / 8949 Instructions',
    purposeEn:
      'Reports sales proceeds, cost basis, acquisition/sale dates, short-term vs. long-term holding status, and disallowed Wash Sale losses from brokerage accounts.',
    purposeBn:
      'শেয়ারবাজারে স্টক, বন্ড, অপশন বা ETF বিক্রি করলে বিক্রয়মূল্য, কেনা দাম (Basis), স্বল্প/দীর্ঘমেয়াদ ও Wash Sale সমন্বয় এই ফর্মে থাকে।',
    whenReceivedEn:
      'You sold stocks, ETFs, mutual fund shares, options, or exchanged goods via a barter exchange during 2026.',
    whenReceivedBn:
      '২০২৬ সালে ব্রোকারেজ অ্যাকাউন্ট থেকে যেকোনো শেয়ার, মিউচুয়াল ফান্ড বা অপশন বিক্রি করলে।',
    keyBoxes: [
      {
        box: 'Box 1d & Box 1e',
        boxNameEn: 'Proceeds (1d) & Cost or Other Basis (1e)',
        destinationLine: 'Form 8949 Col. (d) & (e) → Schedule D',
        targetScheduleId: 'sch-d',
        ruleEn: 'Covered securities (Box A/D) go straight to Schedule D if no adjustments exist; noncovered or adjusted trades (Box B/E or Wash Sales) MUST go through Form 8949 first!',
        ruleBn: 'Covered (Box A/D) ও কোনো সমন্বয় না থাকলে সরাসরি Schedule D-তে যেতে পারে; কিন্তু Noncovered বা Wash Sale থাকলে অবশ্যই আগে Form 8949-এ বসাতে হবে।',
      },
      {
        box: 'Box 1g',
        boxNameEn: 'Wash Sale Loss Disallowed',
        destinationLine: 'Form 8949 Col. (g) Code W → Schedule D',
        targetScheduleId: 'sch-d',
        ruleEn: 'Cannot deduct a loss if identical shares were bought within 30 days before or after the sale; disallowed loss is added to the replacement shares’ basis.',
        ruleBn: 'লসে শেয়ার বেচার ৩০ দিন আগে বা পরে আবার একই শেয়ার কিনলে ওই লস এখন বাদ দেওয়া যাবে না (Code W দিয়ে সমন্বয় হয় ও নতুন শেয়ারের Basis-এ যোগ হয়)।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D (via Form 8949)',
        targetScheduleId: 'sch-d',
        exactLine: '1099-B → Form 8949 → Schedule D → 1040 Line 7a',
        whyEn: 'Combines Short-Term vs. Long-Term gains/losses and enforces the -$3,000/yr (-$1,500 MFS) ordinary deduction limit on net capital losses.',
        whyBn: 'Form 8949 হয়ে Schedule D-তে লাভ-ক্ষতি সমন্বয় হয় (নিট লস থাকলে বছরে সর্বোচ্চ -$3,000)।',
      },
    ],
    workedCase: {
      titleEn: 'Wash Sale Adjustment + Basis Missing Entry',
      titleBn: 'Wash Sale (Box 1g) সমন্বয় ও নেট গেইন হিসাব',
      scenarioEn:
        'A trader sells Stock X (bought 4 months ago for $10,000) for $7,500 proceeds and buys it back 12 days later. Form 1099-B shows Proceeds = $7,500, Basis = $10,000, Box 1g Wash Sale = $2,500.',
      scenarioBn:
        'একজন ট্রেডার $10,000-এর শেয়ার $7,500-এ লসে বিক্রি করে ১২ দিন পরেই আবার কিনে নেন। 1099-B-তে Proceeds $7,500, Basis $10,000 এবং Box 1g = $2,500।',
      mathStepsEn: [
        'Enter on Form 8949 Part I Box A: Proceeds $7,500, Basis $10,000.',
        'Enter Code "W" in column (f) and +$2,500 adjustment in column (g) so recognized loss = $0 today.',
        'Replacement shares purchased 12 days later get a stepped-up basis (+$2,500 added to their purchase price).',
      ],
      mathStepsBn: [
        'Form 8949-এ Proceeds $7,500 ও Basis $10,000 লিখুন।',
        'কলাম (f)-তে Code W ও কলাম (g)-তে +$2,500 বসালে বর্তমান বছরের স্বীকৃত লস $0 হবে।',
        '১২ দিন পর কেনা নতুন শেয়ারের কস্ট বেসিসের সাথে এই $2,500 যোগ হয়ে থাকবে।',
      ],
      finalResultEn: 'Form 8949 Net Loss = $0 | Disallowed $2,500 shifts to new basis',
      finalResultBn: 'Form 8949 নিট লস = $0 | বাদ যাওয়া $2,500 নতুন শেয়ারের Basis-এ যুক্ত',
    },
    trapsEn: [
      'Reporting ONLY Net Gain instead of Gross Proceeds (Box 1d) and Basis—if Basis box is blank ($0) on a noncovered trade, IRS treats the ENTIRE proceeds as taxable gain until Form 8949 fixes it!',
    ],
    trapsBn: [
      '1099-B-তে Basis ফাঁকা থাকলে কখনো ফাঁকা রাখবেন না—না হলে IRS পুরো বিক্রয়মূল্যকেই (Proceeds) ১০০% লাভ ধরে নেবে!',
    ],
    termNotes: [
      {
        term: '30-Day Wash Sale Rule (IRC §1091)',
        meaningEn: 'Applies 30 days BEFORE and 30 days AFTER a loss sale (61-day window), including purchases inside an IRA (which permanently destroys the basis step-up!).',
        meaningBn: 'লসে বিক্রির আগের ৩০ ও পরের ৩০ দিনের মধ্যে একই শেয়ার কিনলে লস আপাতত স্থগিত থাকে (তবে IRA-তে কিনলে Basis-ও চিরতরে হারায়)।',
      },
    ],
  },

  // =========================================================================
  // 9. 1099-DA (2026 Digital Assets!)
  // =========================================================================
  {
    id: 'f1099-da',
    code: 'Form 1099-DA',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Digital Asset Proceeds From Broker Transactions',
    titleBn: 'ক্রিপ্টো ও ডিজিটাল অ্যাসেট বিক্রয় বিবরণী (২০২৬)',
    threshold2026En: 'Issued for crypto/NFT sales & swaps; 2026 adds covered cost-basis tracking',
    threshold2026Bn: 'ক্রিপ্টো/NFT বিক্রি বা সোয়্যাপের নতুন ফর্ম—২০২৬ থেকে Covered অ্যাসেটে Cost Basis থাকা শুরু হয়েছে',
    primaryDestLabel: 'Form 8949 → Schedule D → 1040 Line 7a (Check Digital Assets "Yes")',
    primaryScheduleIds: ['sch-d', 'sch-1'],
    supportingForms: ['Form 8949 (Boxes G/H/I or Legacy)', '1040 Page 1 Digital Assets Question'],
    ircAuthority: 'IRC §6045 · IRS Form 1099-DA (2025–2026 Broker Regulations)',
    purposeEn:
      'Dedicated IRS form for digital asset brokers (Coinbase, Kraken, etc.) reporting crypto, stablecoin, and NFT sales/swaps. In 2026, brokers begin reporting cost basis for newly acquired covered digital assets.',
    purposeBn:
      'ক্রিপ্টো এক্সচেঞ্জ ও ব্রোকারদের জন্য নতুন ফর্ম—বিটকয়েন, ইথেরিয়াম, NFT বা এক কয়েন থেকে আরেক কয়েনে সোয়্যাপ করলে তার বিক্রয়মূল্য ও ২০২৬ থেকে কেনা Covered কয়েনের Basis এখানে আসে।',
    whenReceivedEn:
      'You sold crypto for USD, traded one crypto for another (e.g., BTC → ETH), paid for goods with crypto, or sold an NFT through a broker.',
    whenReceivedBn:
      'ক্রিপ্টো বিক্রি করলে, এক ক্রিপ্টো দিয়ে আরেক ক্রিপ্টো কিনলে (Swap) বা ক্রিপ্টো দিয়ে কিছু কিনলে এই ফর্ম পাবেন।',
    keyBoxes: [
      {
        box: 'Box 1f & Box 1g',
        boxNameEn: 'Proceeds (1f) & Cost or Other Basis (1g)',
        destinationLine: 'Form 8949 → Schedule D → 1040 Line 7a',
        targetScheduleId: 'sch-d',
        ruleEn: 'Sales/swaps MUST go on Form 8949 / Schedule D—NEVER Schedule 1 Line 8v! If Box 1g is blank (noncovered coins bought before 2026 or transferred in), supply wallet basis on Form 8949.',
        ruleBn: 'বিক্রি ও সোয়্যাপ অবশ্যই Form 8949/Schedule D-তে বসবে (কখনো 8v-তে নয়)। পুরনো Noncovered কয়েনে Basis ফাঁকা থাকলে ওয়ালেট থেকে বসাতে হবে।',
      },
      {
        box: 'Box 12a/b',
        boxNameEn: 'Noncovered / Wallet-Transferred Checkbox',
        destinationLine: 'Form 8949 Reconciliation Check',
        targetScheduleId: 'sch-d',
        ruleEn: 'Flags assets whose basis the broker could not verify (e.g., transferred from cold hardware wallet or bought pre-2026).',
        ruleBn: 'বাইরের ওয়ালেট থেকে ট্রান্সফার করে আনা বা ২০২৬-এর আগে কেনা কয়েনের Basis এখানে ভেরিফাই করা থাকে না।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D / Form 8949 (Sales & Swaps)',
        targetScheduleId: 'sch-d',
        exactLine: '1099-DA Proceeds/Basis → Form 8949 → Schedule D → 1040 Line 7a',
        whyEn: 'Every crypto sale, swap, or spend is a property disposition producing short-term or long-term capital gain/loss.',
        whyBn: 'ক্রিপ্টো বিক্রি বা সোয়্যাপ সম্পদ বিক্রি হিসেবে Schedule D-তে ক্যাপিটাল গেইন/লস তৈরি করে।',
      },
      {
        targetFormLabel: 'Schedule 1 Line 8v (Rewards Only)',
        targetScheduleId: 'sch-1',
        exactLine: 'Staking / Airdrop / Mining FMV → Schedule 1 Line 8v',
        whyEn: 'While 1099-DA sales go to Schedule D, staking rewards and airdrops are taxed as ordinary income at FMV on Schedule 1 Line 8v upon receipt!',
        whyBn: 'বিক্রি যাবে Schedule D-তে, কিন্তু Staking রিওয়ার্ড বা Airdrop পেলে তার বাজারমূল্য যাবে Schedule 1 Line 8v-তে!',
      },
    ],
    workedCase: {
      titleEn: 'Crypto Swap on 1099-DA (Missing Noncovered Basis) + Staking',
      titleBn: '1099-DA-তে Basis ছাড়া ক্রিপ্টো সোয়্যাপ ও Staking আলাদা করা',
      scenarioEn:
        'A client swapped ETH (originally bought on another wallet in 2023 for $4,000) for SOL worth $9,000, triggering a 2026 1099-DA showing Proceeds = $9,000 and Basis = blank. She also received $500 in staking rewards.',
      scenarioBn:
        '২০২৩-এ অন্য ওয়ালেটে $4,000-এ কেনা ETH বদলে (Swap) $9,000 মূল্যের SOL নেওয়ায় 1099-DA-তে Proceeds $9,000 কিন্তু Basis ফাঁকা এসেছে; আর $500 Staking রিওয়ার্ড মিলেছে।',
      mathStepsEn: [
        'Answer "Yes" to the Form 1040 Page 1 Digital Assets question.',
        'On Form 8949 (Long-Term Noncovered), enter Proceeds = $9,000 and prove $4,000 basis from wallet records → $5,000 LTCG on Schedule D → 1040 Line 7a.',
        'Enter $500 Staking FMV separately on Schedule 1 Line 8v → 1040 Line 8 (and that $500 becomes her cost basis in those staked coins).',
      ],
      mathStepsBn: [
        'Form 1040-এর প্রথম পাতার Digital Assets প্রশ্নে "Yes" দিন।',
        'Form 8949-এ Proceeds $9,000 ও ওয়ালেট থেকে $4,000 Basis দেখিয়ে নিট $5,000 LTCG বসান Schedule D-তে।',
        'আলাদা $500 Staking রিওয়ার্ড বসবে Schedule 1 Line 8v-তে।',
      ],
      finalResultEn: 'Form 8949/Sch D = $5,000 LTCG | Sch 1 Line 8v = $500 Ordinary',
      finalResultBn: 'Sch D লং-টার্ম লাভ = $5,000 | Sch 1 Line 8v সাধারণ আয় = $500',
    },
    trapsEn: [
      'Putting 1099-DA crypto sales on Schedule 1 Line 8v—this loses favorable Long-Term Capital Gain tax rates and causes IRS mismatches.',
      'Checking "No" on Form 1040’s Digital Assets question when a 1099-DA exists in the client’s IRS transcript!',
    ],
    trapsBn: [
      '1099-DA-এর ক্রিপ্টো বিক্রি কখনো Schedule 1 Line 8v-তে দেবেন না—এটি Form 8949 / Schedule D-এর বিষয়।',
      '1099-DA থাকলে 1040 Page 1-এর Digital Assets প্রশ্নে "No" দিয়ে দিলে অডিট নোটিশ আসে।',
    ],
    termNotes: [
      {
        term: 'Covered vs. Noncovered 1099-DA (2026)',
        meaningEn: 'Starting Jan 1, 2026, brokers track basis for newly acquired covered digital assets; older or transferred coins are noncovered so preparers must obtain wallet history to avoid $0 basis.',
        meaningBn: '২০২৬-এ কেনা নতুন কয়েনের Basis ব্রোকারের 1099-DA-তে থাকলেও পুরনো বা ট্রান্সফার করা কয়েনের Basis ক্লায়েন্টের ওয়ালেট থেকে বের করতে হয়।',
      },
    ],
  },

  // =========================================================================
  // 10. 1099-S
  // =========================================================================
  {
    id: 'f1099-s',
    code: 'Form 1099-S',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Proceeds From Real Estate Transactions',
    titleBn: 'বাড়ি, জমি বা রিয়েল এস্টেট বিক্রির বিবরণী',
    threshold2026En: 'Generally >$600 real estate closing (unless primary home exclusion certified)',
    threshold2026Bn: 'বাড়ি, জমি, কন্ডো বা বিনিয়োগ প্রপার্টি বিক্রি করলে ক্লোজিং এজেন্ট এটি ইস্যু করে',
    primaryDestLabel: 'Form 8949 → Schedule D (or Form 4797 if Rental/Business)',
    primaryScheduleIds: ['sch-d', 'sch-e'],
    supportingForms: ['Form 8949 (with Code H for §121 Home Exclusion)', 'Form 4797 (Depreciated Rental)'],
    ircAuthority: 'IRC §121, §1001, §6045(e) · IRS Form 1099-S Instructions',
    purposeEn:
      'Reports gross proceeds from selling real property (land, second home, primary residence above §121 exclusion, or rental building) before commissions and mortgage payoffs.',
    purposeBn:
      'বাড়ি, জমি বা প্লট বিক্রি করলে গ্রস বিক্রয়মূল্য (লোন ও কমিশন বাদ দেওয়ার আগের মূল্য) এখানে থাকে।',
    whenReceivedEn:
      'Title/escrow company issued Form 1099-S at closing when selling land, investment property, or a personal residence.',
    whenReceivedBn:
      'জমি, সেকেন্ড হোম, ভাড়া বাড়ি বা মূল বাড়ি বিক্রি করার সময় ক্লোজিংয়ে ফর্মটি পেলে।',
    keyBoxes: [
      {
        box: 'Box 2',
        boxNameEn: 'Gross Proceeds',
        destinationLine: 'Form 8949 Col. (d) OR Form 4797 (if Rental)',
        targetScheduleId: 'sch-d',
        ruleEn: 'CRITICAL: Even if the taxpayer’s primary home sale is 100% excluded under IRC §121 ($250k Single / $500k MFJ), if a 1099-S was issued, you MUST report the sale on Form 8949 + exclude the gain with Code "H"!',
        ruleBn: 'জরুরি: মূল বাড়ি বিক্রির লাভ $250k/$500k সীমার নিচে হওয়ায় ট্যাক্স $0 হলেও যদি 1099-S ইস্যু হয়ে থাকে, অবশ্যই Form 8949-এ Code H দিয়ে দেখাতে হবে!',
      },
      {
        box: 'Box 6',
        boxNameEn: 'Buyer’s Part of Real Estate Tax',
        destinationLine: 'Schedule A Property Tax Check',
        targetScheduleId: 'sch-a',
        ruleEn: 'Reconciles prorated closing-year property taxes between seller and buyer.',
        ruleBn: 'বিক্রির বছরে ক্রেতা-বিক্রেতার প্রপার্টি ট্যাক্সের ভাগ এখানে থাকে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D (Personal Home / Land Sale)',
        targetScheduleId: 'sch-d',
        exactLine: 'Box 2 → Form 8949 → Schedule D → 1040 Line 7a',
        whyEn: 'Personal residence (excess over §121 or Code H exclusion reporting) and vacant land flow through Form 8949 into Schedule D.',
        whyBn: 'বসতবাড়ি বা ফাঁকা জমির বিক্রি Form 8949 হয়ে Schedule D-তে যায়।',
      },
      {
        targetFormLabel: 'Schedule E / Form 4797 (Rental Sale)',
        targetScheduleId: 'sch-e',
        exactLine: 'Prior Schedule E Depreciation → Form 4797 Recapture → Sch D',
        whyEn: 'Selling a property previously depreciated on Schedule E requires recapturing depreciation (Section 1250 up to 25% rate) on Form 4797.',
        whyBn: 'আগে Schedule E-তে ভাড়া দিয়ে অবচয় কেটে থাকলে বিক্রির সময় Form 4797-এ Depreciation Recapture হিসাব করতে হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Primary Residence Sold Under §121 With 1099-S Issued',
      titleBn: '1099-S থাকলে মূল বাড়ি বিক্রিতেও Form 8949 Code H এন্ট্রি',
      scenarioEn:
        'A Single filer sells her lived-in 10-year primary home for $420,000 (basis + selling commissions = $240,000; gain = $180,000 < $250k §121 exclusion). Title company issued a Form 1099-S.',
      scenarioBn:
        '১০ বছর বসবাস করা বাড়ি $420,000-এ বিক্রি করে (খরচ ও কেনা দাম $240,000 বাদে লাভ $180,000, যা $250k সীমার নিচে) ক্লোজিংয়ে Form 1099-S পাওয়া গেছে।',
      mathStepsEn: [
        'Because Form 1099-S exists in IRS computers, do NOT leave it off the return!',
        'Report $420,000 proceeds and $240,000 basis on Form 8949 Part II Box F.',
        'Enter Code "H" in col. (f) and -$180,000 exclusion in col. (g) → Net Taxable Gain on Schedule D = $0.',
      ],
      mathStepsBn: [
        '1099-S থাকায় রিটার্ন থেকে এটি বাদ দিলে IRS নোটিশ পাঠাবে।',
        'Form 8949-এ Proceeds $420,000 ও Basis $240,000 বসান।',
        'কলাম (f)-তে Code H ও (g)-তে -$180,000 ছাড় দেখালে নিট করযোগ্য লাভ হবে $0।',
      ],
      finalResultEn: 'Form 8949 Code H Used → Net Gain on Schedule D = $0',
      finalResultBn: 'Form 8949 Code H ব্যবহার করে নিট গেইন = $0',
    },
    trapsEn: [
      'Omitting a 1099-S home sale just because it qualifies for §121—if IRS received a 1099-S, omitting it triggers an automatic $420,000 gross-proceeds notice!',
      'Using net cash wired from closing instead of Box 2 Gross Proceeds (before mortgage payoff)!',
    ],
    trapsBn: [
      'লাভ না হলেও বা §121-এ করমুক্ত হলেও 1099-S থাকলে তা Form 8949-এ Code H দিয়ে অবশ্যই দেখাতে হবে।',
    ],
    termNotes: [
      {
        term: 'IRC §121 Primary Home Exclusion ($250k / $500k)',
        meaningEn: 'Owned & lived in the home 2 of the last 5 years: exclude up to $250,000 gain Single / $500,000 MFJ.',
        meaningBn: 'শেষ ৫ বছরের মধ্যে কমপক্ষে ২ বছর মালিকানা ও বসবাস করলে সিঙ্গেলে $250k ও MFJ-তে $500k পর্যন্ত বাড়ি বিক্রির লাভ করমুক্ত।',
      },
    ],
  },

  // =========================================================================
  // 11. 1099-CAP
  // =========================================================================
  {
    id: 'f1099-cap',
    code: 'Form 1099-CAP',
    isOfficial1099Series: true,
    category: 'investments-property',
    categoryLabelEn: 'Bank, Stocks, Crypto & Property',
    officialTitleEn: 'Changes in Corporate Control and Capital Structure',
    titleBn: 'কর্পোরেট মার্জার বা মালিকানা বদলে প্রাপ্ত নগদ/শেয়ার',
    threshold2026En: '>$1,000 cash/stock/property received in a taxable corporate acquisition',
    threshold2026Bn: 'কোম্পানি মার্জার বা অধিগ্রহণে $1,000+ নগদ বা শেয়ার পেলে ইস্যু হয়',
    primaryDestLabel: 'Form 8949 → Schedule D → 1040 Line 7a',
    primaryScheduleIds: ['sch-d'],
    supportingForms: ['Form 8949'],
    ircAuthority: 'IRC §6043(c) · IRS Form 1099-CAP Instructions',
    purposeEn:
      'Sent directly by a corporation (when not reported on 1099-B) to shareholders who received cash, stock, or property when a company underwent an acquisition or major recapitalization.',
    purposeBn:
      'একটি কোম্পানি আরেকটিকে কিনে নিলে বা বড় মূলধনী কাঠামো বদলালে (যদি 1099-B না আসে) শেয়ারহোল্ডাররা যে নগদ বা নতুন শেয়ার পান তা এখানে থাকে।',
    whenReceivedEn:
      'You held direct shares (outside a broker or reported outside 1099-B) in a corporation that went through a taxable buyout or merger.',
    whenReceivedBn:
      'কারো সরাসরি কেনা কোম্পানির শেয়ার মার্জার বা বাইআউটের আওতায় পড়লে।',
    keyBoxes: [
      {
        box: 'Box 2',
        boxNameEn: 'Aggregate Amount Received (Cash + FMV)',
        destinationLine: 'Form 8949 → Schedule D',
        targetScheduleId: 'sch-d',
        ruleEn: 'Compare Box 2 against your original stock basis on Form 8949; Note: losses are generally NOT deductible on certain corporate control exchanges—check Box 4.',
        ruleBn: 'মূল শেয়ারের Basis বাদ দিয়ে লাভ হলে Form 8949 / Schedule D-তে দেখান (Box 4-এ লস নিষিদ্ধের নিয়ম আছে কিনা দেখে নিন)।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D (via Form 8949)',
        targetScheduleId: 'sch-d',
        exactLine: 'Box 2 − Stock Basis → Form 8949 → Schedule D',
        whyEn: 'Any taxable gain recognized on the buyout/merger flows to Schedule D and Form 1040 Line 7a.',
        whyBn: 'বাইআউটে করযোগ্য লাভ থাকলে তা Schedule D হয়ে 1040 Line 7a-তে যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Taxable Corporate Buyout Cash Payout',
      titleBn: 'কোম্পানি অধিগ্রহণে শেয়ারের নগদ লাভের হিসাব',
      scenarioEn:
        'A shareholder bought direct stock years ago for $3,000. After a takeover, she gets Form 1099-CAP showing Box 2 = $5,200 cash received.',
      scenarioBn:
        'আগে $3,000-এ কেনা শেয়ারের বিপরীতে মার্জারের কারণে 1099-CAP Box 2 = $5,200 নগদ পাওয়া গেছে।',
      mathStepsEn: [
        'Enter Proceeds = $5,200 and original cost basis = $3,000 on Form 8949 Part II.',
        'Net Long-Term Capital Gain = $2,200 → flows to Schedule D → Form 1040 Line 7a.',
      ],
      mathStepsBn: [
        'Form 8949-এ Proceeds $5,200 ও কেনা দাম $3,000 বসান।',
        'নিট লং-টার্ম লাভ $2,200 যাবে Schedule D হয়ে 1040 Line 7a-তে।',
      ],
      finalResultEn: 'Form 8949 / Schedule D = $2,200 LTCG',
      finalResultBn: 'Schedule D দীর্ঘমেয়াদী লাভ = $2,200',
    },
    trapsEn: [
      'Double-reporting if your brokerage already included the exact same merger proceeds on Form 1099-B!',
    ],
    trapsBn: [
      'ব্রোকার একই লেনদেন ইতিমধ্যে 1099-B-তে দিয়ে থাকলে দুবার দেখাবেন না।',
    ],
    termNotes: [
      {
        term: 'Recognized Gain on Corporate Reorganization',
        meaningEn: 'In a "cash + stock" merger ("boot"), only gain up to the cash received is taxed immediately; losses usually aren’t recognized if you still hold stock.',
        meaningBn: 'মার্জারে শেয়ারের সাথে নগদ টাকা (Boot) পেলে সাধারণত নগদ অংশ পর্যন্ত লাভের ওপর ট্যাক্স বসে।',
      },
    ],
  },

  // =========================================================================
  // 12. 1099-G
  // =========================================================================
  {
    id: 'f1099-g',
    code: 'Form 1099-G',
    isOfficial1099Series: true,
    category: 'gov-debt-distress',
    categoryLabelEn: 'Government, Debt & Foreclosure',
    officialTitleEn: 'Certain Government Payments',
    titleBn: 'সরকারি বেকারত্ব ভাতা, স্টেট ট্যাক্স রিফান্ড ও কৃষি অনুদান',
    threshold2026En: 'Issued for any $1+ unemployment or $10+ state tax refund / ag grant',
    threshold2026Bn: 'বেকারত্ব ভাতা বা স্টেট রিফান্ড ও সরকারি কৃষি ভর্তুকি পেলে আসে',
    primaryDestLabel: 'Schedule 1 Line 1 (Box 2), Line 7 (Box 1) & Schedule F (Box 7)',
    primaryScheduleIds: ['sch-1', 'sch-f', 'sch-a'],
    supportingForms: ['State Refund Worksheet (IRC §111 Tax Benefit Rule)'],
    ircAuthority: 'IRC §85, §111 (Tax Benefit Rule), §6050E · IRS Form 1099-G Instructions',
    purposeEn:
      'Reports payments from federal, state, or local governments—most frequently Unemployment Compensation (Box 1), State/Local Income Tax Refunds (Box 2), and USDA Agricultural Subsidies (Box 7).',
    purposeBn:
      'সরকারি সংস্থা থেকে পাওয়া বেকারত্ব ভাতা (Box 1), গত বছরের স্টেট ট্যাক্স রিফান্ড (Box 2) বা কৃষি অনুদান (Box 7) এখানে থাকে।',
    whenReceivedEn:
      'You received state unemployment benefits, got a state tax refund after itemizing the year before, or received a government farm grant.',
    whenReceivedBn:
      'বেকারত্ব ভাতা নিলে, আগের বছরের স্টেট ট্যাক্স ফেরত পেলে বা কৃষি ভর্তুকি পেলে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Unemployment Compensation',
        destinationLine: 'Schedule 1 Line 7 → 1040 Line 8',
        targetScheduleId: 'sch-1',
        ruleEn: '100% taxable at the federal level! Watch out for unemployment identity theft (1099-G sent for benefits never claimed).',
        ruleBn: 'ফেডারেল রিটার্নে ১০০% করযোগ্য এবং সরাসরি Schedule 1 Line 7-এ বসে। আইডেন্টিটি চুরির ভুয়া 1099-G এলে স্টেটে রিপোর্ট করতে হবে।',
      },
      {
        box: 'Box 2',
        boxNameEn: 'State or Local Income Tax Refunds',
        destinationLine: 'Schedule 1 Line 1 (ONLY if itemized last year!)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Tax Benefit Rule (IRC §111): If you took the Standard Deduction last year, Box 2 is $0 taxable! Even if you itemized, test SALT-cap benefit.',
        ruleBn: 'গত বছর Standard Deduction নিয়ে থাকলে Box 2-র ট্যাক্স হবে $0! কেবল আগে Itemize করে বাড়তি ছাড় পেয়ে থাকলে তবেই Line 1-এ বসে।',
      },
      {
        box: 'Box 4 & Box 7',
        boxNameEn: 'Federal Tax Withheld (4) & Ag Grants (7)',
        destinationLine: 'Box 4 → 1040 L25b | Box 7 → Schedule F Line 4b',
        targetScheduleId: 'sch-f',
        ruleEn: 'Unemployment federal tax withheld goes to 1040 Line 25b; USDA farm grants go to Schedule F.',
        ruleBn: 'Box 4-এ ট্যাক্স কাটা থাকলে 1040 Line 25b এবং Box 7 কৃষি অনুদান হলে Schedule F-এ বসে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 Part I (Line 1 & Line 7)',
        targetScheduleId: 'sch-1',
        exactLine: 'Box 2 → Sch 1 Line 1 (if benefited) | Box 1 → Sch 1 Line 7',
        whyEn: 'Both taxable refunds and unemployment compensation route through Schedule 1 Part I to 1040 Line 8.',
        whyBn: 'করযোগ্য রিফান্ড (Line 1) ও বেকারত্ব ভাতা (Line 7) Schedule 1 হয়ে 1040 Line 8-এ যায়।',
      },
      {
        targetFormLabel: 'Schedule A Prior-Year Check',
        targetScheduleId: 'sch-a',
        exactLine: 'Prior-Year Schedule A Line 5a/5d governs Box 2 taxability',
        whyEn: 'Must inspect prior year’s Schedule A to see if deducting state tax actually lowered last year’s federal tax.',
        whyBn: 'আগের বছরের Schedule A না দেখে কখনো Box 2-তে ট্যাক্স বসানো যাবে না।',
      },
    ],
    workedCase: {
      titleEn: 'Unemployment Compensation + Standard-Deduction State Refund Trap',
      titleBn: 'বেকারত্ব ভাতা ও Standard Deduction ক্লায়েন্টের 1099-G রিফান্ড',
      scenarioEn:
        'A Single filer brings two 1099-Gs: Box 1 Unemployment = $4,200 (Box 4 Fed Withheld = $420) and Box 2 State Refund = $1,100. Last year he took the Standard Deduction.',
      scenarioBn:
        'ক্লায়েন্ট দুটি 1099-G এনেছেন: Box 1 বেকারত্ব ভাতা = $4,200 (Box 4 ট্যাক্স কাটা = $420) ও Box 2 স্টেট রিফান্ড = $1,100। তিনি গত বছর Standard Deduction নিয়েছিলেন।',
      mathStepsEn: [
        'Schedule 1 Line 7 = $4,200 taxable unemployment; Form 1040 Line 25b = +$420 federal withholding credit.',
        'Schedule 1 Line 1 = $0 because he took the Standard Deduction last year (zero tax benefit from state tax!).',
      ],
      mathStepsBn: [
        'Schedule 1 Line 7-এ $4,200 বসবে এবং Form 1040 Line 25b-তে $420 ক্রেডিট যুক্ত হবে।',
        'গত বছর Standard Deduction নেওয়ায় Schedule 1 Line 1 হবে $0।',
      ],
      finalResultEn: 'Sch 1 Line 1 = $0 | Sch 1 Line 7 = $4,200 | 1040 L25b = +$420',
      finalResultBn: 'Sch 1 Line 1 = $0 | Sch 1 Line 7 = $4,200 | 1040 L25b = +$420',
    },
    trapsEn: [
      'Blindly entering Box 2 State Tax Refund into Schedule 1 Line 1 when ~85% of filers use Standard Deduction ($0 taxable)!',
      'Skipping Box 4 federal tax withholding on unemployment 1099-Gs!',
    ],
    trapsBn: [
      'আগের বছর Standard Deduction নেওয়া ক্লায়েন্টের 1099-G Box 2 ভুলেও ইনকামে বসাবেন না!',
    ],
    termNotes: [
      {
        term: 'Tax Benefit Rule (IRC §111)',
        meaningEn: 'A refund is only taxable this year to the extent that deducting it in the prior year actually reduced your prior-year federal tax.',
        meaningBn: 'গত বছর যে খরচের জন্য কোনো ফেডারেল ট্যাক্স কমেনি, এবছর তার রিফান্ড পেলে তাতে কোনো ট্যাক্স লাগে না।',
      },
    ],
  },

  // =========================================================================
  // 13. 1099-C
  // =========================================================================
  {
    id: 'f1099-c',
    code: 'Form 1099-C',
    isOfficial1099Series: true,
    category: 'gov-debt-distress',
    categoryLabelEn: 'Government, Debt & Foreclosure',
    officialTitleEn: 'Cancellation of Debt',
    titleBn: 'ব্যাংক ঋণ বা ক্রেডিট কার্ডের বকেয়া মওকুফ বিবরণী',
    threshold2026En: '$600+ canceled/forgiven principal debt',
    threshold2026Bn: '$600 বা তার বেশি ঋণ বা ক্রেডিট কার্ডের মূল টাকা মওকুফ করলে আসে',
    primaryDestLabel: 'Schedule 1 Line 8c (unless Form 982 Exclusion applies)',
    primaryScheduleIds: ['sch-1', 'sch-d'],
    supportingForms: ['Form 982 (Bankruptcy / Insolvency Exclusion)'],
    ircAuthority: 'IRC §61(a)(11), §108 · IRS Form 1099-C & Form 982 Instructions',
    purposeEn:
      'Reports forgiven debt (settled credit card balances, auto deficiency balances, personal loans, or recourse mortgage debt). Under IRC §61, canceled debt is taxable income UNLESS an IRC §108 exception (like Insolvency or Bankruptcy) applies via Form 982.',
    purposeBn:
      'ক্রেডিট কার্ড বা ব্যাংক লোন সেটেল করে কিছু টাকা মওকুফ পেলে (যেমন $10,000 ঋণ $4,000 দিয়ে মিটালে বাকি $6,000) তা সাধারণ নিয়মে করযোগ্য আয় হিসেবে Schedule 1 Line 8c-তে বসে—তবে দেউলিয়া বা Insolvency থাকলে Form 982 দিয়ে ট্যাক্স মওকুফ পাওয়া যায়।',
    whenReceivedEn:
      'A lender canceled, settled for less than owed, or discharged $600+ of debt.',
    whenReceivedBn:
      'কোনো ব্যাংক বা লেন্ডার $600+ ঋণ মওকুফ বা সেটেলমেন্ট করলে।',
    keyBoxes: [
      {
        box: 'Box 2 & Box 3',
        boxNameEn: 'Amount of Debt Discharged (2) & Interest Included (3)',
        destinationLine: 'Schedule 1 Line 8c OR Form 982 Exclusion',
        targetScheduleId: 'sch-1',
        ruleEn: 'Default rule: taxable on Schedule 1 Line 8c. Run an IRC §108 Insolvency Worksheet (Total Liabilities minus Total Assets FMV right before discharge) to see if Form 982 wipes it out!',
        ruleBn: 'সাধারণ নিয়মে Schedule 1 Line 8c-তে আয় হয়। তবে ঋণ মওকুফের ঠিক আগে ক্লায়েন্টের সম্পদের চেয়ে ঋণ বেশি (Insolvent) থাকলে Form 982 দিয়ে ট্যাক্স শূন্য করা যায়।',
      },
      {
        box: 'Box 5 & Box 7',
        boxNameEn: 'Personally Liable (Recourse) & Property FMV',
        destinationLine: 'Form 982 / Form 4797 / Schedule D Bifurcation',
        targetScheduleId: 'sch-d',
        ruleEn: 'If property was also surrendered (foreclosure/repo), compare FMV (Box 7) to basis for capital gain/loss (Sch D) PLUS debt exceeding FMV (Box 2) for ordinary COD income!',
        ruleBn: 'যদি বাড়ি/গাড়ি ফেরত দিয়ে ঋণ মওকুফ হয় (Recourse), তবে FMV বনাম Basis-এর গেইন/লস যাবে Schedule D-তে আর ঋণ মওকুফের অংশ যাবে 8c/982-তে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 Line 8c (Canceled Debt)',
        targetScheduleId: 'sch-1',
        exactLine: 'Taxable Box 2 → Schedule 1 Line 8c → 1040 Line 8',
        whyEn: 'Any non-excluded canceled debt enters Schedule 1 Line 8c as ordinary income (no SE tax).',
        whyBn: 'Form 982-তে বাদ না গেলে মওকুফ হওয়া ঋণ Schedule 1 Line 8c হয়ে 1040 Line 8-এ যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Credit Card Settlement With Partial Insolvency (Form 982)',
      titleBn: 'ক্রেডিট কার্ড সেটেলমেন্টে Form 982 Insolvency হিসাব',
      scenarioEn:
        'A single taxpayer settles a $12,000 credit card for $4,000, getting a 1099-C Box 2 = $8,000. Right before settlement, total liabilities = $25,000 and total assets FMV = $20,000.',
      scenarioBn:
        '$12,000 ক্রেডিট কার্ড ঋণ $4,000-এ সেটেল করায় $8,000-এর 1099-C এসেছে। সেটেলমেন্টের ঠিক আগে তার মোট ঋণ ছিল $25,000 ও মোট সম্পদ $20,000।',
      mathStepsEn: [
        'Insolvency Amount = Liabilities ($25,000) − Assets ($20,000) = $5,000.',
        'File Form 982 Line 1b + 2 to exclude $5,000 of canceled debt.',
        'Remaining $8,000 − $5,000 = $3,000 goes on Schedule 1 Line 8c → 1040 Line 8.',
      ],
      mathStepsBn: [
        'Insolvency সীমা = ঋণ ($25,000) − সম্পদ ($20,000) = $5,000।',
        'Form 982 দিয়ে $5,000 করমুক্ত করা যাবে।',
        'বাকি $8,000 − $5,000 = $3,000 বসবে Schedule 1 Line 8c-তে।',
      ],
      finalResultEn: 'Form 982 Excluded = $5,000 | Sch 1 Line 8c Taxable = $3,000',
      finalResultBn: 'Form 982-তে মওকুফ = $5,000 | Schedule 1 Line 8c করযোগ্য = $3,000',
    },
    trapsEn: [
      'Paying tax on the full 1099-C without running an Insolvency check or checking Chapter 7/11 Bankruptcy (Form 982)!',
    ],
    trapsBn: [
      'ক্লায়েন্টের সম্পদ ও ঋণের হিসাব (Insolvency Test) না করে পুরো 1099-C-র ওপর ট্যাক্স বসিয়ে দেওয়া সবচেয়ে বড় ভুল!',
    ],
    termNotes: [
      {
        term: 'Insolvency Exclusion (IRC §108(a)(1)(B))',
        meaningEn: 'Canceled debt is tax-free up to the exact dollar amount by which total debts exceeded fair market value of total assets (including retirement accounts!) immediately before cancellation.',
        meaningBn: 'ঋণ মওকুফের মুহূর্তে মোট সম্পদের চেয়ে মোট দায় যত টাকা বেশি ছিল, ততটুকু ঋণ মওকুফের ওপর Form 982-তে ট্যাক্স দিতে হয় না।',
      },
    ],
  },

  // =========================================================================
  // 14. 1099-A
  // =========================================================================
  {
    id: 'f1099-a',
    code: 'Form 1099-A',
    isOfficial1099Series: true,
    category: 'gov-debt-distress',
    categoryLabelEn: 'Government, Debt & Foreclosure',
    officialTitleEn: 'Acquisition or Abandonment of Secured Property',
    titleBn: 'বন্ধকি বাড়ি/সম্পত্তি ব্যাংক কর্তৃক দখল বা পরিত্যাগ (Foreclosure)',
    threshold2026En: 'Issued whenever a lender acquires secured property in foreclosure/repossession',
    threshold2026Bn: 'লোন খেলাপি হওয়ায় ব্যাংক বন্ধকি বাড়ি/জমি/গাড়ি দখল (Foreclosure) করলে ইস্যু হয়',
    primaryDestLabel: 'Form 8949 / Schedule D (or Form 4797 if Business/Rental)',
    primaryScheduleIds: ['sch-d', 'sch-e', 'sch-1'],
    supportingForms: ['Form 8949', 'Form 4797', 'Form 982 (if paired with 1099-C)'],
    ircAuthority: 'IRC §1001, Treas. Reg. §1.1001-2 · IRS Form 1099-A Instructions',
    purposeEn:
      'Reports a foreclosure, deed-in-lieu, or abandonment of property securing a loan. Treated by the IRS as a DEEMED SALE of that property by the borrower—even if you received $0 cash!',
    purposeBn:
      'ব্যাংক ঋণের দায়ে বাড়ি বা সম্পত্তি জব্দ করলে IRS একে "বিক্রি" হিসেবে ধরে নেয়—হাতে কোনো টাকা না পেলেও এখানে উল্লেখিত ঋণের বকেয়া বা বাজারমূল্য দিয়ে গেইন/লস হিসাব করতে হয়।',
    whenReceivedEn:
      'A mortgage lender foreclosed on your home/rental, or a lender repossessed business collateral.',
    whenReceivedBn:
      'মর্টগেজ বা ঋণের বিপরীতে রাখা সম্পত্তি ব্যাংক ফোরক্লোজার বা জব্দ করলে।',
    keyBoxes: [
      {
        box: 'Box 2 & Box 4',
        boxNameEn: 'Balance of Principal Outstanding (2) & Fair Market Value (4)',
        destinationLine: 'Deemed Sale Proceeds on Form 8949 / Form 4797',
        targetScheduleId: 'sch-d',
        ruleEn: 'CRITICAL Recourse vs. Nonrecourse (Box 5) rule: If Box 5 is CHECKED (Recourse = personally liable), Deemed Sale Proceeds = Box 4 FMV (and debt > FMV may trigger 1099-C!). If Box 5 is UNCHECKED (Nonrecourse), Deemed Sale Proceeds = Box 2 Debt Balance (no separate 1099-C COD income)!',
        ruleBn: 'Box 5 টিক দেওয়া (Recourse) থাকলে বিক্রয়মূল্য = Box 4 (FMV); আর টিক না থাকলে (Nonrecourse) বিক্রয়মূল্য = পুরো Box 2 ঋণের টাকা।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D / Form 8949 (Deemed Property Sale)',
        targetScheduleId: 'sch-d',
        exactLine: 'Box 4 or Box 2 − Basis → Form 8949 → Schedule D',
        whyEn: 'Personal residence foreclosure gains (if > §121) go to Schedule D; personal losses on a home are nondeductible.',
        whyBn: 'ফোরক্লোজারে লাভ হলে (এবং §121-এ বাদ না গেলে) Schedule D-তে যায়; ব্যক্তিগত বাড়িতে লস হলে তা বাদ যায় না।',
      },
      {
        targetFormLabel: 'Schedule 1 Line 8c (If 1099-C Follows Recourse Foreclosure)',
        targetScheduleId: 'sch-1',
        exactLine: 'Forgiven Deficiency → 1099-C → Sch 1 Line 8c / Form 982',
        whyEn: 'If the lender cancels remaining recourse debt after taking the property, a 1099-C may arrive the same or following year.',
        whyBn: 'সম্পত্তি নেওয়ার পর বাকি ঋণ ব্যাংক মওকুফ করলে সাথে 1099-C আসতে পারে।',
      },
    ],
    workedCase: {
      titleEn: 'Nonrecourse Rental Foreclosure (Box 5 Unchecked)',
      titleBn: 'Nonrecourse ফোরক্লোজারে Deemed Sale হিসাব',
      scenarioEn:
        'A lender forecloses on a rental condo (Nonrecourse: Box 5 UNCHECKED). 1099-A shows Box 2 Debt = $210,000 and Box 4 FMV = $170,000. Adjusted tax basis after depreciation = $150,000.',
      scenarioBn:
        'একটি ভাড়া দেওয়া কন্ডোর (Nonrecourse, Box 5 খালি) ওপর 1099-A এসেছে: Box 2 ঋণ = $210,000, Box 4 বাজারমূল্য = $170,000 ও অবচয় বাদে Basis = $150,000।',
      mathStepsEn: [
        'Because Nonrecourse (Box 5 unchecked), Deemed Sale Price = full $210,000 Debt (Box 2) — NOT $170,000 FMV.',
        'Taxable Gain = $210,000 − $150,000 adjusted basis = $60,000 → reported on Form 4797 → flows to Schedule D / 1040.',
        'Notice: Even though FMV dropped below the loan, there is $0 Canceled Debt (1099-C) income on a nonrecourse foreclosure.',
      ],
      mathStepsBn: [
        'Nonrecourse হওয়ায় বিক্রয়মূল্য ধরা হবে পুরো Box 2 ঋণ ($210,000)।',
        'করযোগ্য লাভ = $210,000 − $150,000 Basis = $60,000 (Form 4797 → Schedule D)।',
        'এক্ষেত্রে আলাদা কোনো 1099-C ঋণ মওকুফ আয় হবে না।',
      ],
      finalResultEn: 'Form 4797 / Sch D Taxable Gain = $60,000 | COD Income = $0',
      finalResultBn: 'Form 4797 / Sch D গেইন = $60,000 | 1099-C আয় = $0',
    },
    trapsEn: [
      'Ignoring Form 1099-A thinking "I lost my house so I made nothing"—IRS treats it as a sale on Form 8949 or Form 4797, which can even produce taxable gain if prior depreciation lowered basis!',
    ],
    trapsBn: [
      '"বাড়ি চলে গেছে, হাতে টাকা আসেনি" ভেবে 1099-A ফেলে রাখবেন না—IRS এটিকে বিক্রি ধরে Form 8949/4797 চায়।',
    ],
    termNotes: [
      {
        term: 'Recourse vs. Nonrecourse Debt (Box 5)',
        meaningEn: 'Recourse = lender can sue you personally beyond the collateral; Nonrecourse = lender can ONLY take the property and nothing else.',
        meaningBn: 'Recourse মানে সম্পত্তি বেচেও টাকা না মিটলে ব্যাংক আপনার বিরুদ্ধে বাকি টাকার দাবি রাখতে পারে; Nonrecourse মানে শুধু সম্পত্তিটাই নিতে পারবে।',
      },
    ],
  },

  // =========================================================================
  // 15. 1099-R
  // =========================================================================
  {
    id: 'f1099-r',
    code: 'Form 1099-R',
    isOfficial1099Series: true,
    category: 'retirement-benefits',
    categoryLabelEn: 'Retirement & Social Security',
    officialTitleEn: 'Distributions From Pensions, Annuities, Retirement Plans, IRAs, etc.',
    titleBn: 'পেনশন, IRA ও 401(k) রিটায়ারমেন্ট উত্তোলন বিবরণী',
    threshold2026En: '$10+ retirement distribution, rollover, or Roth conversion',
    threshold2026Bn: 'রিটায়ারমেন্ট অ্যাকাউন্ট থেকে $10+ তুললে, Rollover বা Roth Conversion করলে আসে',
    primaryDestLabel: '1040 Line 4a/4b (IRA) or Line 5a/5b (401k/Pension) + Sch 2',
    primaryScheduleIds: ['sch-2', 'sch-1'],
    supportingForms: ['Form 5329 (10% Early Penalty → Sch 2 L8)', 'Form 8606 (Nondeductible/Roth IRA)', 'Form 8880 (Saver’s Credit Check)'],
    ircAuthority: 'IRC §72(t), §402, §408 · IRS Form 1099-R Instructions',
    purposeEn:
      'Reports all payouts from Traditional/Roth IRAs, 401(k)s, 403(b)s, pensions, and annuities—including direct rollovers (Code G) and taxable early withdrawals (Code 1).',
    purposeBn:
      'Traditional/Roth IRA, 401(k), পেনশন বা অ্যানুইটি থেকে টাকা তুললে, রোলওভার (Code G) করলে বা Roth Conversion করলে এই ফর্ম আসে।',
    whenReceivedEn:
      'You took retirement money, completed an IRA rollover, did a Backdoor Roth conversion, or took a Required Minimum Distribution (RMD).',
    whenReceivedBn:
      'রিটায়ারমেন্ট থেকে টাকা তোলা, রোলওভার বা RMD নেওয়ার পর।',
    keyBoxes: [
      {
        box: 'Box 1 & Box 2a',
        boxNameEn: 'Gross Distribution (1) & Taxable Amount (2a)',
        destinationLine: '1040 Line 4a/4b (if Box 7 IRA/SEP/SIMPLE checked) OR Line 5a/5b',
        ruleEn: 'Gross goes on 4a/5a; taxable portion goes on 4b/5b. Watch Box 2b "Taxable amount not determined" (must track nondeductible basis on Form 8606!).',
        ruleBn: 'গ্রস টাকা বসে 4a/5a-তে আর করযোগ্য অংশ বসে 4b/5b-তে। IRA চেকবক্স টিক থাকলে লাইন 4, না থাকলে লাইন 5!',
      },
      {
        box: 'Box 7',
        boxNameEn: 'Distribution Code (1, 2, 7, G, Q, J, etc.)',
        destinationLine: 'Controls Taxability & Form 5329 → Schedule 2 Line 8',
        targetScheduleId: 'sch-2',
        ruleEn: 'Code 1 = Early (<59.5, triggers 10% penalty on Form 5329 → Sch 2 Line 8 unless exception!); Code 7 = Normal (>=59.5); Code G = Direct Rollover ($0 taxable on 4b/5b); Code Q = Tax-free Qualified Roth.',
        ruleBn: 'Code 1 = বয়স ৫৯.৫-এর আগে তোলা (১০% পেনাল্টি → Sch 2 L8); Code G = Rollover ($0 ট্যাক্স); Code 7 = স্বাভাবিক; Code Q = করমুক্ত Roth।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 2 Part II (Line 8 — Form 5329)',
        targetScheduleId: 'sch-2',
        exactLine: 'Box 7 Code 1 (10% Penalty) → Form 5329 → Schedule 2 Line 8 → 1040 L23',
        whyEn: 'Early distributions without an exception add a 10% additional tax on Schedule 2 Line 8.',
        whyBn: 'বয়সের আগে তোলা টাকায় কোনো ছাড় না থাকলে ১০% বাড়তি পেনাল্টি Schedule 2 Line 8-এ যোগ হয়।',
      },
      {
        targetFormLabel: 'Schedule 1 Part II (QCD vs. Line 20)',
        targetScheduleId: 'sch-1',
        exactLine: 'Taxable Rollover / IRA Deduction Rules Interact with Line 4b & Sch 1 Line 20',
        whyEn: 'Verify RMD/QCD charitable transfers (tax-free on 4b) and Form 8606 nondeductible basis when deducting IRAs.',
        whyBn: 'RMD থেকে সরাসরি চ্যারিটিতে দিলে (QCD) 4b করমুক্ত হয়—সবুজ চিহ্ন দিয়ে "QCD" লিখতে হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Early 401(k) Cash-Out + Direct Rollover 1099-R Pair',
      titleBn: 'আর্লি 401(k) উত্তোলন (Code 1) ও Rollover (Code G) তুলনা',
      scenarioEn:
        'At age 40, Leo rolls $25,000 from an old 401(k) directly to an IRA (1099-R #1: Box 7 = Code G, Box 2a = $0) AND cashes out $6,000 for living costs (1099-R #2: Box 7 = Code 1, Box 2a = $6,000, Box 4 Fed Tax = $1,200).',
      scenarioBn:
        '৪০ বছর বয়সে লিও $25,000 সরাসরি Rollover (Code G) করেন এবং $6,000 ক্যাশ তুলে নেন (Code 1, Fed Tax কাটা $1,200)।',
      mathStepsEn: [
        '1099-R #1: Report $25,000 on 1040 Line 5a and $0 on Line 5b (write "ROLLOVER" next to 5b).',
        '1099-R #2: Report $6,000 on Line 5a and $6,000 taxable on Line 5b; add $1,200 withholding to Line 25b.',
        'Because age 40 with Code 1 and no exception, compute 10% penalty = $600 on Form 5329 → Schedule 2 Line 8 → 1040 Line 23.',
      ],
      mathStepsBn: [
        'Code G $25,000 বসবে 5a-তে কিন্তু 5b হবে $0 (পাশে ROLLOVER)।',
        'Code 1 $6,000 বসবে 5a এবং 5b উভয়েই; কাটা $1,200 যাবে Line 25b-তে।',
        '৫৯.৫-এর নিচে হওয়ায় ১০% পেনাল্টি = $600 যাবে Schedule 2 Line 8-এ।',
      ],
      finalResultEn: '1040 L5a = $31k | L5b = $6k | Sch 2 L8 Penalty = $600 | L25b = +$1,200',
      finalResultBn: '1040 L5a = $31k | L5b = $6k | Sch 2 পেনাল্টি = $600 | L25b = +$1,200',
    },
    trapsEn: [
      'Taxing a Box 7 Code G Direct Rollover or missing Form 8606 on a Backdoor Roth conversion!',
      'Not screening early Code 1 withdrawals for penalty exceptions (up to $10k first home IRA, higher education, unreimbursed medical >7.5% AGI, Rule of 55 separation).',
    ],
    trapsBn: [
      'Code G Rollover-এ ভুলেও ট্যাক্স ধরবেন না, আর Code 1 হলে ১০% পেনাল্টি ছাড়ের নিয়ম (যেমন প্রথম বাড়ি/চিকিৎসা/শিক্ষা) চেক করুন।',
    ],
    termNotes: [
      {
        term: 'QCD (Qualified Charitable Distribution, Age 70½+)',
        meaningEn: 'IRA owners 70½+ can send up to $111,000 (2026 indexed) straight from IRA to charity; 1099-R still shows Code 7 taxable, so preparer manually lowers 4b and checks "QCD".',
        meaningBn: '৭০.৫+ বয়সীরা IRA থেকে সরাসরি চ্যারিটিতে দান করলে 1099-R Code 7 দেখালেও প্রিপেয়ারার 4b-তে QCD হিসেবে তা করমুক্ত করে দেবেন।',
      },
    ],
  },

  // =========================================================================
  // 16. SSA-1099
  // =========================================================================
  {
    id: 'f-ssa1099',
    code: 'Form SSA-1099',
    isOfficial1099Series: false,
    category: 'retirement-benefits',
    categoryLabelEn: 'Retirement & Social Security',
    officialTitleEn: 'Social Security Benefit Statement',
    titleBn: 'সোশ্যাল সিকিউরিটি পেনশন ও প্রতিবন্ধী ভাতার বিবরণী',
    threshold2026En: 'Issued for ALL Social Security retirement, survivor, or SSDI benefits',
    threshold2026Bn: 'যেকোনো পরিমাণ সোশ্যাল সিকিউরিটি (রিটায়ারমেন্ট/SSDI/সারভাইভার) ভাতা পেলে আসে',
    primaryDestLabel: 'Form 1040 Lines 6a (Gross) & 6b (0%, up to 50%, or up to 85% Taxable)',
    primaryScheduleIds: ['sch-1', 'sch-a'],
    supportingForms: ['Social Security Benefits Worksheet (in 1040 Instructions)'],
    ircAuthority: 'IRC §86 · IRS Form 1040 Lines 6a/6b Instructions',
    purposeEn:
      'Reports annual gross Social Security benefits, Medicare Part B/D premiums deducted (Box 3 description), repayments, and voluntary federal tax withheld (Box 6).',
    purposeBn:
      'সারা বছরে মোট কত সোশ্যাল সিকিউরিটি ভাতা পাওয়া গেছে (Medicare প্রিমিয়াম কাটার আগের পুরো টাকা), আর কত ফেডারেল ট্যাক্স কাটা হয়েছে তা এখানে থাকে।',
    whenReceivedEn:
      'You received Social Security retirement, survivor, or disability (SSDI) benefits—note SSI (need-based) does NOT issue SSA-1099 and is never taxable.',
    whenReceivedBn:
      'Social Security অবসর ভাতা, বিধবা ভাতা বা SSDI পেলে (মনে রাখবেন SSI এর মধ্যে পড়ে না ও করমুক্ত)।',
    keyBoxes: [
      {
        box: 'Box 5',
        boxNameEn: 'Net Benefits (Box 3 Paid minus Box 4 Repaid)',
        destinationLine: 'Form 1040 Line 6a (Taxable up to 85% on Line 6b)',
        ruleEn: 'Up to 85% of Box 5 becomes taxable based on Provisional Income = MAGI (including 1040 Line 2a tax-exempt interest!) + 50% of Box 5. Thresholds: $25k/$34k Single; $32k/$44k MFJ; $0 MFS if lived together!',
        ruleBn: 'অন্য আয় + বন্ডের করমুক্ত সুদ (Line 2a) + ভাতার অর্ধেক যোগ করে সিঙ্গেলে $25k বা MFJ-তে $32k ছাড়ালে ৫০%–৮৫% পর্যন্ত Line 6b-তে করযোগ্য হয়। MFS-এ একসাথে থাকলে $0 সীমা—শুরু থেকেই ৮৫% ট্যাক্সেবল!',
      },
      {
        box: 'Box 6',
        boxNameEn: 'Voluntary Federal Income Tax Withheld',
        destinationLine: 'Form 1040 Line 25b',
        ruleEn: 'Enter any voluntary W-4V federal withholding on Form 1040 Line 25b.',
        ruleBn: 'স্বেচ্ছায় ট্যাক্স কাটা হয়ে থাকলে Line 25b-তে বসান।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule A (Medicare Part B/D Deduction)',
        targetScheduleId: 'sch-a',
        exactLine: 'Box 3 Medicare B/D Premiums → Schedule A Line 1 (Medical >7.5% AGI)',
        whyEn: 'Medicare premiums subtracted before net check arrive can be claimed on Schedule A Line 1 (or SE Health Ins. on Sch 1 Line 17 if self-employed!).',
        whyBn: 'ভাতা থেকে কেটে নেওয়া Medicare প্রিমিয়াম Itemize করলে Schedule A-তে (বা ফ্রিল্যান্সার হলে Sch 1 Line 17-এ) বাদ দেওয়া যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Provisional Income Check With Municipal Bond Trap',
      titleBn: 'মিউনিসিপ্যাল সুদসহ Social Security করযোগ্যতা হিসাব',
      scenarioEn:
        'A Single retiree gets SSA-1099 Box 5 = $24,000, pension (1099-R) = $16,000, and tax-exempt muni interest (1040 L2a) = $4,000.',
      scenarioBn:
        'একজন সিঙ্গেল অবসরপ্রাপ্ত ব্যক্তির SSA-1099 Box 5 = $24,000, পেনশন = $16,000 এবং করমুক্ত মিউনিসিপ্যাল সুদ = $4,000 আছে।',
      mathStepsEn: [
        'Provisional Income = Pension ($16,000) + Tax-Exempt Interest ($4,000) + 50% of SS ($12,000) = $32,000.',
        'Because $32,000 sits between $25,000 and $34,000 Single thresholds, taxable SS = smaller of 50% of $24,000 ($12,000) or 50% of ($32,000 − $25,000) = $3,500.',
        'Enter $24,000 on 1040 Line 6a and $3,500 taxable on Line 6b (note: Line 6c Senior Deduction / 2026 rules may further apply in taxable income calculation!).',
      ],
      mathStepsBn: [
        'Provisional Income = $16,000 + $4,000 (করমুক্ত সুদ যোগ হবে!) + $12,000 (ভাতার অর্ধেক) = $32,000।',
        '$25,000 সীমা ছাড়ানোয় ৫০% হিসাবে $3,500 করযোগ্য হয়ে 1040 Line 6b-তে বসবে (Line 6a-তে থাকবে পুরো $24,000)।',
      ],
      finalResultEn: '1040 L6a = $24,000 | Taxable L6b = $3,500',
      finalResultBn: '1040 L6a = $24,000 | করযোগ্য L6b = $3,500',
    },
    trapsEn: [
      'Entering the net bank deposit after Medicare Part B premiums instead of full Box 5 Gross!',
      'Using MFS while living together—immediately forces 85% taxability starting at $0 Provisional Income!',
    ],
    trapsBn: [
      'ব্যাংকে আসা নেট টাকার বদলে Medicare প্রিমিয়াম কাটার আগের পুরো Box 5 সংখ্যাটি 1040 Line 6a-তে বসাতে হয়।',
    ],
    termNotes: [
      {
        term: 'SSDI vs. SSI',
        meaningEn: 'SSDI (Social Security Disability Insurance) issues Form SSA-1099 and follows the 0%–85% IRC §86 tax test. SSI (Supplemental Security Income) is welfare—no SSA-1099 and never taxed.',
        meaningBn: 'SSDI-এর জন্য SSA-1099 আসে ও ট্যাক্স টেস্ট হয়; কিন্তু SSI সরকারি সহায়তা হওয়ায় কখনোই করযোগ্য নয়।',
      },
    ],
  },

  // =========================================================================
  // 17. RRB-1099 / RRB-1099-R
  // =========================================================================
  {
    id: 'f-rrb1099',
    code: 'Form RRB-1099 / 1099-R',
    isOfficial1099Series: false,
    category: 'retirement-benefits',
    categoryLabelEn: 'Retirement & Social Security',
    officialTitleEn: 'Railroad Retirement Tier 1 & Tier 2 Benefit Statements',
    titleBn: 'রেলওয়ে রিটায়ারমেন্ট (Tier 1 ও Tier 2) সুবিধা বিবরণী',
    threshold2026En: 'Issued to retired U.S. railroad workers & survivors',
    threshold2026Bn: 'আমেরিকান রেলওয়ের অবসরপ্রাপ্ত কর্মীরা Social Security-র বদলে এই দুই রঙের ফর্ম পান',
    primaryDestLabel: 'Blue RRB-1099 (Tier 1) → 1040 L6a/6b | Green RRB-1099-R (Tier 2) → 1040 L5a/5b',
    primaryScheduleIds: ['sch-a'],
    supportingForms: ['1040 SS Benefits Worksheet (Blue) · Simplified Method Worksheet (Green)'],
    ircAuthority: 'IRC §86(d), §72(r) · IRS Pub. 575 & Pub. 915',
    purposeEn:
      'Railroad employees pay Railroad Retirement tax instead of Social Security. Blue Form RRB-1099 is the Social Security Equivalent (Tier 1) taxed up to 85% on 1040 Lines 6a/6b; Green Form RRB-1099-R is the private pension-like benefit (Tier 2) taxed on 1040 Lines 5a/5b.',
    purposeBn:
      'রেলওয়ে কর্মীদের ভাতা দুটি ফর্মে আসে: নীল রঙের RRB-1099 (Tier 1 = Social Security-র মতো 1040 Line 6a/6b-তে) আর সবুজ রঙের RRB-1099-R (Tier 2 = পেনশনের মতো 1040 Line 5a/5b-তে)।',
    whenReceivedEn:
      'Taxpayer or spouse worked for a U.S. railroad (Amtrak, Union Pacific, BNSF, etc.) and draws Tier 1 / Tier 2 benefits.',
    whenReceivedBn:
      'ক্লায়েন্ট বা তাঁর স্বামী/স্ত্রী রেলওয়ে কোম্পানিতে চাকরি করে রিটায়ার করলে।',
    keyBoxes: [
      {
        box: 'RRB-1099 Box 5',
        boxNameEn: 'Net Social Security Equivalent Benefit (Tier 1 - Blue)',
        destinationLine: '1040 Line 6a / 6b',
        ruleEn: 'Treated identically to SSA-1099 Box 5 using the Social Security Benefits Worksheet.',
        ruleBn: 'SSA-1099-এর মতোই Provisional Income টেস্ট হয়ে 1040 Line 6a/6b-তে যায়।',
      },
      {
        box: 'RRB-1099-R Boxes 3 & 7',
        boxNameEn: 'Employee Contributions & Gross Distribution (Tier 2 - Green)',
        destinationLine: '1040 Line 5a / 5b',
        ruleEn: 'Taxed like a traditional employer pension using the Simplified Method (Pub. 575) to recover Box 3 after-tax contributions tax-free.',
        ruleBn: 'সাধারণ পেনশনের মতো 1040 Line 5a/5b-তে বসে এবং Box 3-এর নিজস্ব অবদান Simplified Method-এ করমুক্তভাবে ফেরত আসে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule A (Box 11 / Box 8 Medicare Withheld)',
        targetScheduleId: 'sch-a',
        exactLine: 'Medicare Premiums Deducted → Schedule A Line 1',
        whyEn: 'Just like SSA-1099, Medicare premiums shown on RRB forms are deductible medical expenses if itemizing.',
        whyBn: 'RRB ফর্ম থেকে কাটা Medicare প্রিমিয়ামও Itemize করলে Schedule A-তে বাদ দেওয়া যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Splitting Blue Tier 1 and Green Tier 2 onto Separate 1040 Lines',
      titleBn: 'নীল (Line 6) ও সবুজ (Line 5) আলাদা লাইনে এন্ট্রি',
      scenarioEn:
        'A retired railroader receives Blue RRB-1099 Box 5 = $20,000 and Green RRB-1099-R Box 7 = $18,000 (Simplified Method yields $17,200 taxable).',
      scenarioBn:
        'একজন রেলওয়ে কর্মীর নীল RRB-1099 Box 5 = $20,000 এবং সবুজ RRB-1099-R Box 7 = $18,000 (করযোগ্য অংশ $17,200)।',
      mathStepsEn: [
        'Enter Green Tier 2 ($18,000 gross / $17,200 taxable) on Form 1040 Lines 5a / 5b.',
        'Include Blue Tier 1 ($20,000) on 1040 Line 6a and compute Line 6b alongside pension income ($17,200 + $10,000 = $27,200 provisional → $1,100 taxable SS).',
      ],
      mathStepsBn: [
        'সবুজ Tier 2 ($18,000 / করযোগ্য $17,200) বসবে Form 1040 Line 5a/5b-তে।',
        'নীল Tier 1 ($20,000) বসবে Line 6a-তে এবং ওয়ার্কশিট অনুযায়ী $1,100 করযোগ্য হবে Line 6b-তে।',
      ],
      finalResultEn: '1040 L5a/5b = $18k / $17.2k | L6a/6b = $20k / $1.1k',
      finalResultBn: '1040 L5a/5b = $18k / $17.2k | L6a/6b = $20k / $1.1k',
    },
    trapsEn: [
      'Mixing up Blue RRB-1099 and Green RRB-1099-R onto the same 1040 line—Blue belongs on Line 6 (SS rules), Green belongs on Line 5 (Pension rules)!',
    ],
    trapsBn: [
      'নীল আর সবুজ দুটি ফর্ম একসাথে Line 5 বা Line 6-এ বসাবেন না—Tier 1 সবসময় Line 6 এবং Tier 2 সবসময় Line 5!',
    ],
    termNotes: [
      {
        term: 'Tier 1 vs. Tier 2 Railroad Benefits',
        meaningEn: 'Tier 1 mirrors Social Security; Tier 2 functions like a private defined-benefit pension funded by railroad employers and workers.',
        meaningBn: 'Tier 1 হলো Social Security সমতুল্য, আর Tier 2 হলো আলাদা কর্মচারী পেনশন।',
      },
    ],
  },

  // =========================================================================
  // 18. 1099-SA
  // =========================================================================
  {
    id: 'f1099-sa',
    code: 'Form 1099-SA',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Distributions From an HSA, Archer MSA, or Medicare Advantage MSA',
    titleBn: 'HSA বা মেডিকেল সেভিংস অ্যাকাউন্ট থেকে টাকা তোলার বিবরণী',
    threshold2026En: 'Issued for ANY distribution ($1+) from an HSA or MSA',
    threshold2026Bn: 'HSA বা MSA কার্ড থেকে চিকিৎসার জন্য বা যেকোনো কারণে $1+ খরচ/উত্তোলন করলেই আসে',
    primaryDestLabel: 'Form 8889 / 8853 → Schedule 1 Line 8f (if nonqualified) & Schedule 2',
    primaryScheduleIds: ['sch-1', 'sch-2'],
    supportingForms: ['Form 8889 (Health Savings Accounts)', 'Form 8853 (Archer MSAs)'],
    ircAuthority: 'IRC §223(f) · IRS Form 1099-SA & Form 8889 Instructions',
    purposeEn:
      'Reports withdrawals from a Health Savings Account (HSA) or Medical Savings Account (MSA). Withdrawals used for qualified medical expenses are 100% tax-free—but you MUST file Form 8889 to prove it to the IRS!',
    purposeBn:
      'HSA অ্যাকাউন্ট থেকে তোলা টাকা চিকিৎসার কাজে খরচ করলে একদমই করমুক্ত—কিন্তু 1099-SA পেলে অবশ্যই Form 8889 ফাইল করে তা প্রমাণ করতে হয়; তা না হলে IRS পুরো টাকাকেই করযোগ্য + ২০% পেনাল্টি ধরে নেয়!',
    whenReceivedEn:
      'You swiped your HSA debit card at a pharmacy/doctor, reimbursed yourself from an HSA, or rolled over an HSA.',
    whenReceivedBn:
      'HSA কার্ড দিয়ে ডাক্তার/ওষুধের বিল দিলে বা HSA থেকে টাকা তুললে।',
    keyBoxes: [
      {
        box: 'Box 1 & Box 3',
        boxNameEn: 'Gross Distribution (1) & Distribution Code (3)',
        destinationLine: 'Form 8889 Part II → Sch 1 Line 8f & Sch 2 Line 17c (if nonqualified)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Code 1 = Normal distribution (compare against qualified medical expenses on Form 8889); excess nonqualified portion goes to Schedule 1 Line 8f PLUS 20% penalty (if under age 65 & not disabled) onto Schedule 2 Line 17c!',
        ruleBn: 'Code 1 হলে Form 8889-এ বৈধ চিকিৎসার বিল বাদ দিন; অতিরিক্ত অযোগ্য টাকা থাকলে Schedule 1 Line 8f-এ আয় এবং (৬৫-র নিচে হলে) ২০% জরিমানা Schedule 2-তে বসে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 (Line 13 Contribution vs. Line 8f Excess)',
        targetScheduleId: 'sch-1',
        exactLine: 'Form 8889 Part I → Sch 1 Line 13 | Part II Excess → Sch 1 Line 8f',
        whyEn: 'Form 8889 handles both HSA contributions (Schedule 1 Line 13 deduction) and nonqualified distributions (Schedule 1 Line 8f income).',
        whyBn: 'Form 8889 একদিকে জমার ছাড় (Sch 1 Line 13) ও অন্যদিকে অযোগ্য উত্তোলনের করযোগ্য আয় (Sch 1 Line 8f) নিয়ন্ত্রণ করে।',
      },
      {
        targetFormLabel: 'Schedule 2 (20% Nonqualified HSA Penalty)',
        targetScheduleId: 'sch-2',
        exactLine: 'Form 8889 Line 17b → Schedule 2 Line 17c → 1040 Line 23',
        whyEn: 'Nonqualified HSA distributions before age 65 incur a steep 20% extra tax (twice as high as the 10% IRA penalty!).',
        whyBn: '৬৫-র আগে চিকিৎসার বাইরে HSA খরচ করলে ২০% বাড়তি জরিমানা Schedule 2-তে যুক্ত হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Partial Nonqualified HSA Withdrawal Under Age 65',
      titleBn: 'আংশিক অযোগ্য HSA উত্তোলন ও ২০% পেনাল্টি হিসাব',
      scenarioEn:
        'A 38-year-old taxpayer withdraws $3,000 from her HSA (1099-SA Box 1 = $3,000, Code 1), but only $2,200 was spent on qualified medical bills.',
      scenarioBn:
        '৩৮ বছর বয়সী এক করদাতা HSA থেকে $3,000 তুলেছেন (1099-SA Box 1), যার মধ্যে বৈধ চিকিৎসার বিল ছিল $2,200।',
      mathStepsEn: [
        'Form 8889 Line 14a = $3,000 distribution; Line 15 = $2,200 qualified medical expenses.',
        'Line 16 Taxable HSA Distribution = $3,000 − $2,200 = $800 → goes to Schedule 1 Line 8f (1040 Line 8).',
        '20% additional tax on $800 = $160 → Form 8889 Line 17b → Schedule 2 Line 17c (1040 Line 23).',
      ],
      mathStepsBn: [
        'Form 8889-এ মোট $3,000 থেকে চিকিৎসার $2,200 বাদ যাবে।',
        'অবশিষ্ট অযোগ্য $800 যাবে Schedule 1 Line 8f-এ সাধারণ আয় হিসেবে।',
        '২০% পেনাল্টি ($800 × ২০%) = $160 যোগ হবে Schedule 2-তে।',
      ],
      finalResultEn: 'Sch 1 L8f = $800 Income | Sch 2 Additional Tax = $160 (20%)',
      finalResultBn: 'Sch 1 L8f = $800 আয় | Sch 2 জরিমানা = $160 (২০%)',
    },
    trapsEn: [
      'Forgetting to attach Form 8889 whenever a Form 1099-SA exists—the IRS automatically sends a tax + 20% penalty bill if Form 8889 is omitted, even if every penny paid hospital bills!',
      'Using the same HSA medical bills as an itemized medical deduction on Schedule A (double-dipping is prohibited!).',
    ],
    trapsBn: [
      'পুরো টাকা চিকিৎসায় খরচ হলেও 1099-SA থাকলে অবশ্যই Form 8889 ফাইল করতে হবে—না হলে IRS জরিমানাসহ চিঠি পাঠাবে!',
    ],
    termNotes: [
      {
        term: 'HSA Triple Tax Advantage',
        meaningEn: 'Tax-deductible going in (Schedule 1 Line 13), tax-free growth, and tax-free coming out for qualified medical care (Form 8889).',
        meaningBn: 'HSA জমার সময় ট্যাক্স ছাড়, ভেতরে গ্রোথ করমুক্ত এবং চিকিৎসার কাজে তোলার সময়ও করমুক্ত।',
      },
    ],
  },

  // =========================================================================
  // 19. 1099-QA
  // =========================================================================
  {
    id: 'f1099-qa',
    code: 'Form 1099-QA',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Distributions From ABLE Accounts',
    titleBn: 'ABLE প্রতিবন্ধী সঞ্চয় অ্যাকাউন্ট থেকে উত্তোলন বিবরণী',
    threshold2026En: 'Issued for any ABLE distribution (2026 age-of-onset expanded to < Age 46!)',
    threshold2026Bn: 'ABLE অ্যাকাউন্ট থেকে টাকা তুললে আসে (২০২৬-এ বয়সসীমা ২৬ থেকে বেড়ে <৪৬ বছর হয়েছে)',
    primaryDestLabel: 'Schedule 1 Line 8q & Schedule 2 (10% penalty on taxable earnings)',
    primaryScheduleIds: ['sch-1', 'sch-2'],
    supportingForms: ['Form 5329 (10% Additional Tax on Earnings)'],
    ircAuthority: 'IRC §529A · IRS Form 1099-QA & Schedule 1 Line 8q Instructions (2026 Expansion)',
    purposeEn:
      'Reports distributions from a 529A ABLE account for individuals with disabilities. Starting in 2026, disability onset eligibility expands from before age 26 to before age 46! Only the EARNINGS portion (Box 3) of nonqualified withdrawals is taxed.',
    purposeBn:
      'প্রতিবন্ধী ব্যক্তিদের ABLE অ্যাকাউন্ট থেকে টাকা তুললে এই ফর্ম আসে (২০২৬ থেকে প্রতিবন্ধিতা শুরুর বয়সসীমা ২৬-এর বদলে ৪৬ বছর করা হয়েছে)। অযোগ্য খরচের কেবল মুনাফা (Box 3) অংশ করযোগ্য হয়।',
    whenReceivedEn:
      'An ABLE beneficiary withdrew funds or closed/rolled over an ABLE account.',
    whenReceivedBn:
      'ABLE অ্যাকাউন্ট থেকে কোনো উত্তোলন বা রোলওভার করা হলে।',
    keyBoxes: [
      {
        box: 'Box 1, 2 & 3',
        boxNameEn: 'Gross Distribution (1), Earnings (2), Basis (3)',
        destinationLine: 'Schedule 1 Line 8q (Nonqualified Earnings Only)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Taxable Amount = Box 2 Earnings × (Nonqualified Withdrawals ÷ Box 1 Gross). Qualified Disability Expenses (QDE: housing, food, transit, health, education) are 100% tax-free!',
        ruleBn: 'বৈধ প্রতিবন্ধী খরচ (বাসস্থান, যাতায়াত, চিকিৎসা, শিক্ষা) পুরো করমুক্ত; অযোগ্য অংশ থাকলে কেবল তার আনুপাতিক মুনাফা Schedule 1 Line 8q-তে বসে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 Line 8q & Schedule 2',
        targetScheduleId: 'sch-1',
        exactLine: 'Taxable Earnings → Schedule 1 Line 8q (+ 10% penalty on Form 5329 → Sch 2)',
        whyEn: 'Unqualified ABLE earnings go to Schedule 1 Line 8q and pay a 10% additional tax on Form 5329 / Schedule 2.',
        whyBn: 'অযোগ্য খরচের মুনাফা Schedule 1 Line 8q-তে আয় এবং Form 5329/Schedule 2-তে ১০% পেনাল্টি তৈরি করে।',
      },
    ],
    workedCase: {
      titleEn: 'Pro-Rata ABLE Nonqualified Earnings Formula',
      titleBn: 'ABLE অযোগ্য খরচের আনুপাতিক মুনাফা হিসাব',
      scenarioEn:
        'An ABLE holder (disability began at age 35 — newly eligible in 2026!) gets 1099-QA: Box 1 Gross = $4,000, Box 2 Earnings = $1,000, Box 3 Basis = $3,000. Qualified disability expenses = $3,000; nonqualified = $1,000.',
      scenarioBn:
        '৩৫ বছর বয়সে প্রতিবন্ধিতা শুরু হওয়া (২০২৬-এ নতুন যোগ্য) একজনের 1099-QA: মোট উত্তোলন $4,000 (এর মধ্যে মুনাফা $1,000)। বৈধ খরচ $3,000 ও অযোগ্য $1,000।',
      mathStepsEn: [
        'Nonqualified ratio = $1,000 ÷ $4,000 = 25%.',
        'Taxable Earnings on Schedule 1 Line 8q = 25% × $1,000 (Box 2 Earnings) = $250 (the $750 basis portion is NEVER taxed!).',
        '10% penalty on taxable earnings (Form 5329 → Schedule 2) = 10% × $250 = $25.',
      ],
      mathStepsBn: [
        'অযোগ্য খরচের অনুপাত = $1,000 ÷ $4,000 = ২৫%।',
        'Schedule 1 Line 8q করযোগ্য আয় = $1,000 মুনাফার ২৫% = $250 (মূল টাকা করমুক্ত)।',
        '১০% পেনাল্টি = $25 (Schedule 2)।',
      ],
      finalResultEn: 'Sch 1 L8q = $250 | Sch 2 Additional Tax = $25',
      finalResultBn: 'Sch 1 L8q = $250 আয় | Sch 2 পেনাল্টি = $25',
    },
    trapsEn: [
      'Taxing the entire gross distribution (Box 1) instead of ONLY the pro-rata Box 2 Earnings portion!',
      'Using the old pre-2026 "before age 26" cutoff—in 2026, onset before age 46 qualifies!',
    ],
    trapsBn: [
      'পুরো Box 1 টাকায় ট্যাক্স না ধরে শুধু অযোগ্য খরচের আনুপাতিক Box 2 মুনাফা অংশ ধরতে হয়।',
    ],
    termNotes: [
      {
        term: '2026 ABLE Age Adjustment Act (Age <46)',
        meaningEn: 'Expanded ABLE account eligibility from disability onset before age 26 to before age 46 starting Jan 1, 2026.',
        meaningBn: '২০২৬ সালের ১ জানুয়ারি থেকে ৪৬ বছরের কম বয়সে প্রতিবন্ধিতা শুরু হওয়া ব্যক্তিরাও ABLE অ্যাকাউন্টের সুবিধা পাচ্ছেন।',
      },
    ],
  },

  // =========================================================================
  // 20. 1099-Q
  // =========================================================================
  {
    id: 'f1099-q',
    code: 'Form 1099-Q',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Payments From Qualified Education Programs (529 & Coverdell ESA)',
    titleBn: '529 কলেজ সেভিংস বা Coverdell শিক্ষা অ্যাকাউন্ট উত্তোলন',
    threshold2026En: 'Issued for ANY distribution from a 529 Plan or Coverdell ESA (including Roth 529 rollovers)',
    threshold2026Bn: '529 কলেজ প্ল্যান বা শিক্ষা অ্যাকাউন্ট থেকে যেকোনো টাকা তুললে আসে',
    primaryDestLabel: 'Usually $0 Taxable | Excess Earnings → Schedule 1 Line 8z & Sch 2',
    primaryScheduleIds: ['sch-1', 'sch-2', 'sch-3'],
    supportingForms: ['Form 5329 (10% Penalty)', 'Form 8863 (Coordinate AOTC/LLC No Double-Dip!)'],
    ircAuthority: 'IRC §529, §530 · IRS Form 1099-Q & Pub. 970 Instructions',
    purposeEn:
      'Reports withdrawals from 529 college savings plans and Coverdell ESAs (college tuition, room & board if >=half-time, 2026 K–12 up to $20,000/yr [doubled from $10k] for Kindergarten–12 tuition, books, tutoring, SAT/ACT fees, dual enrollment & disability therapies, $10k lifetime student loans, or 529-to-Roth IRA rollovers). Note: 529 K–12 still starts at Kindergarten—standalone Pre-K/preschool is NOT 529-eligible.',
    purposeBn:
      'কলেজ টিউশন, বই, হোস্টেল (অর্ধেক-সময় ছাত্র হলে), ২০২৬ নিয়মে কিন্ডারগার্টেন–১২শ শ্রেণিতে (K–12) বছরে $20,000 পর্যন্ত টিউশন/বই/টিউটরিং/পরীক্ষার ফি বা 529-to-Roth রোলওভারে ফর্মটি আসে। সতর্কতা: ৫২৯ K–12 এখনো Kindergarten থেকেই শুরু হয়—শুধু Pre-K বা প্রি-স্কুল টিউশন ৫২৯-যোগ্য নয়।',
    whenReceivedEn:
      'Funds were withdrawn from a 529 plan or sent straight to a university on behalf of a student.',
    whenReceivedBn:
      '৫২৯ প্ল্যান থেকে কলেজ বা ছাত্রের নামে টাকা তোলা হলে।',
    keyBoxes: [
      {
        box: 'Box 1, 2 & 3',
        boxNameEn: 'Gross Distribution (1), Earnings (2), Basis (3)',
        destinationLine: 'Schedule 1 Line 8z (ONLY on nonqualified earnings)',
        targetScheduleId: 'sch-1',
        ruleEn: 'Do NOT report 1099-Q at all if Gross <= Adjusted Qualified Education Expenses (AQEE)! Remember to subtract expenses used for AOTC/LLC education credits (Form 8863) first so you don’t double-dip.',
        ruleBn: 'যোগ্য শিক্ষা খরচ (AQEE) মোট তোলা টাকার সমান বা বেশি হলে ট্যাক্স $0—রিটার্নেও বসাতে হয় না! তবে AOTC/LLC ক্রেডিটের (Form 8863) জন্য যে খরচ ব্যবহার হয়েছে তা বাদ দিয়ে হিসাব করতে হবে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 3 Line 3 (Form 8863 AOTC/LLC Coordination)',
        targetScheduleId: 'sch-3',
        exactLine: 'Form 8863 $4,000 AOTC Expenses Excluded From 529 Tax-Free Pool',
        whyEn: 'Usually allocate $4,000 of tuition to AOTC first (giving a huge $2,500 credit on Form 8863 / Sch 3), then cover remaining tuition/housing with 529 funds.',
        whyBn: 'প্রথমে $4,000 টিউশন AOTC ক্রেডিটের জন্য আলাদা করে বাকি টিউশন ও থাকা-খাওয়ার খরচ ৫২৯ প্ল্যান থেকে দেখানো সবচেয়ে লাভজনক।',
      },
      {
        targetFormLabel: 'Schedule 1 Line 8z & Schedule 2',
        targetScheduleId: 'sch-1',
        exactLine: 'Taxable Box 2 Ratio → Sch 1 Line 8z (+ 10% Form 5329 → Sch 2)',
        whyEn: 'Any earnings exceeding qualified education expenses go to Schedule 1 Line 8z plus 10% penalty (waived if scholarship covered the bill!).',
        whyBn: 'অতিরিক্ত অযোগ্য মুনাফা থাকলে Schedule 1 Line 8z এবং ১০% পেনাল্টি (স্কলারশিপের কারণে বাড়তি তুললে পেনাল্টি মওকুফ!) বসে Schedule 2-তে।',
      },
    ],
    workedCase: {
      titleEn: '529 Distribution Coordinated With $4,000 AOTC Tuition',
      titleBn: '529 উত্তোলন ও Form 8863 AOTC একসাথে সমন্বয়',
      scenarioEn:
        'Parents withdraw $16,000 from a 529 plan (1099-Q Box 1 = $16,000, Box 2 Earnings = $4,000). College tuition is $12,000 and dorm room/board is $8,000 (total $20,000). Parents claim AOTC using $4,000 of tuition.',
      scenarioBn:
        'কলেজের টিউশন $12,000 ও হোস্টেল $8,000 (মোট $20,000)। অভিভাবক 529 থেকে $16,000 তুলেছেন (মুনাফা $4,000) এবং Form 8863-তে $4,000 টিউশনের ওপর AOTC ক্রেডিট নিচ্ছেন।',
      mathStepsEn: [
        'Subtract the $4,000 tuition allocated to AOTC from total $20,000 expenses → Adjusted Qualified Education Expenses (AQEE) = $16,000.',
        'Because 529 distribution ($16,000) <= AQEE ($16,000), Taxable 1099-Q Earnings = $0!',
        'Parents get BOTH the full $2,500 AOTC (Form 8863 → 1040 Line 29 / Sch 3 Line 3) AND 100% tax-free 529 distribution!',
      ],
      mathStepsBn: [
        'মোট খরচ $20,000 থেকে AOTC-র $4,000 বাদ দিলে বাকি যোগ্য খরচ (AQEE) = $16,000।',
        '৫২৯ থেকে তোলা $16,000 <= $16,000 হওয়ায় 1099-Q একদম $0 করযোগ্য!',
        'ফলে একইসাথে $2,500 AOTC ক্রেডিট ও সম্পূর্ণ করমুক্ত ৫২৯ সুবিধা পাওয়া গেল।',
      ],
      finalResultEn: '1099-Q Taxable = $0 | Full $2,500 AOTC Preserved',
      finalResultBn: '1099-Q করযোগ্য = $0 | পুরো $2,500 AOTC ক্রেডিট বহাল',
    },
    trapsEn: [
      '2026 K–12 $20,000 Cap vs. Pre-K Trap: OBBBA doubled 529 K–12 withdrawals from $10k to $20k/yr (plus books, tutoring, SAT/ACT, dual enrollment & disability therapies—check state conformity!), BUT 529 K–12 still starts at Kindergarten. Standalone Pre-K/preschool is NOT 529-eligible (check Form 2441 Dependent Care Credit instead), even though Pre-K teachers DO qualify for 2026 Line 11 Educator Expenses!',
      'Double-dipping the exact same $4,000 tuition for both AOTC and tax-free 1099-Q—OR forgetting that room & board IS a valid 529 expense even though it does NOT count for AOTC!',
      'Using Form 1099-Q on the wrong taxpayer—if Box 1 went directly to the student/university, the student’s SSN is on the 1099-Q, not the parent’s.',
    ],
    trapsBn: [
      '২০২৬-এ ৫২৯ K–12 সীমা $10,000 থেকে বেড়ে $20,000/বছর হয়েছে (বই, টিউটরিং, SAT/ACT, ডুয়াল-এনরোলমেন্ট ও থেরাপিসহ; স্টেট নিয়ম আলাদা হতে পারে)। তবে ৫২৯ এখনো Kindergarten থেকেই শুরু হয়—Pre-K/ডে-কেয়ার খরচ ৫২৯-যোগ্য নয় (Form 2441 দেখুন), যদিও Pre-K শিক্ষকরা ২০২৬-এ Schedule 1 Line 11 পান!',
      'হোস্টেল ও খাবারের খরচ (Room & Board) AOTC-তে না বসলেও ৫২৯ প্ল্যানে বৈধ খরচ হিসেবে ধরা যায়—তাই সঠিক সমন্বয়ে ট্যাক্স শূন্য থাকে।',
    ],
    termNotes: [
      {
        term: '2026 529 K–12 Expansion ($20,000) vs. Pre-K',
        meaningEn: 'Starting in 2026, 529 K–12 annual cap doubles to $20,000/yr covering tuition, curriculum, tutoring, SAT/ACT, dual enrollment, and disability therapies—but eligibility STILL begins at Kindergarten (Pre-K/preschool does not qualify).',
        meaningBn: '২০২৬ থেকে ৫২৯ K–12 সীমা বছরে $20,000 (টিউশন, বই, টিউটরিং, SAT/ACT, ডুয়াল-এনরোলমেন্টসহ), তবে এটি এখনো Kindergarten থেকেই শুরু—Pre-K/প্রি-স্কুল যোগ্য নয়।',
      },
      {
        term: '529-to-Roth IRA Rollover (SECURE 2.0)',
        meaningEn: 'Up to $35,000 lifetime from a 15+ year old 529 plan can roll tax-free into the beneficiary’s Roth IRA (subject to annual IRA contribution limits).',
        meaningBn: '১৫+ বছর পুরনো ৫২৯ অ্যাকাউন্ট থেকে করমুক্তভাবে জীবনকালে সর্বোচ্চ $35,000 বেনিফিশিয়ারির Roth IRA-তে রোলওভার করা যায়।',
      },
    ],
  },

  // =========================================================================
  // 21. 1099-LTC
  // =========================================================================
  {
    id: 'f1099-ltc',
    code: 'Form 1099-LTC',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Long-Term Care and Accelerated Death Benefits',
    titleBn: 'লং-টার্ম কেয়ার বিমা ও গুরুতর অসুস্থতার ডেথ বেনিফিট বিবরণী',
    threshold2026En: 'Issued for ANY payout under a qualified LTC policy or accelerated death rider',
    threshold2026Bn: 'লং-টার্ম কেয়ার (নার্সিং হোম/হোম কেয়ার) বিমার টাকা পেলে ফর্মটি আসে',
    primaryDestLabel: 'Form 8853 Section C → Schedule 1 Line 8e / 8z (only if over daily cap)',
    primaryScheduleIds: ['sch-1'],
    supportingForms: ['Form 8853 Section C'],
    ircAuthority: 'IRC §7702B, §101(g) · IRS Form 1099-LTC & Form 8853 Instructions',
    purposeEn:
      'Reports benefits paid under a Long-Term Care insurance contract or accelerated death benefits paid to a terminally/chronically ill policyholder. Reimbursement policies are tax-free; per-diem policies must be checked against actual costs / IRS daily per-diem cap on Form 8853.',
    purposeBn:
      'বয়স্ক বা দীর্ঘমেয়াদী অসুস্থ রোগীর সেবা বা নার্সিং হোমের জন্য LTC বিমা থেকে টাকা পেলে আসে। প্রকৃত খরচ সমান হলে করমুক্ত, তবে প্রতিদিন ফিক্সড টাকা (Per Diem) পেলে Form 8853 দিয়ে হিসাব মেলাতে হয়।',
    whenReceivedEn:
      'Insured received LTC insurance reimbursements/per-diem checks or accelerated life insurance benefits.',
    whenReceivedBn:
      'LTC বিমা বা টার্মিনাল ইলনেস ডেথ বেনিফিট পাওয়া গেলে।',
    keyBoxes: [
      {
        box: 'Box 1, 2 & 3',
        boxNameEn: 'Gross Benefits (1), Accelerated Death (2), Per Diem vs. Reimbursed (3)',
        destinationLine: 'Form 8853 Section C → Sch 1 Line 8e/8z (Excess Only)',
        targetScheduleId: 'sch-1',
        ruleEn: 'File Form 8853 Section C whenever Box 3 = "Per diem" or Box 2 is checked! If Box 3 = "Reimbursed" and paid strictly for actual LTC bills, $0 is taxable.',
        ruleBn: 'Box 3-তে "Per diem" বা Box 2-তে টিক থাকলে অবশ্যই Form 8853 Section C পূরণ করতে হবে। অতিরিক্ত অংশ থাকলে Schedule 1 Line 8e/8z-এ বসে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 Line 8e / 8z (via Form 8853)',
        targetScheduleId: 'sch-1',
        exactLine: 'Form 8853 Line 26 Taxable Excess → Schedule 1 Line 8e / 8z',
        whyEn: 'Any per-diem payout exceeding BOTH actual LTC care expenses AND the IRS annual daily per-diem cap flows to Schedule 1.',
        whyBn: 'দৈনিক সরকারি সীমা ও প্রকৃত কেয়ার খরচের চেয়ে বেশি টাকা পেলে শুধু অতিরিক্তটুকুই Schedule 1-এ করযোগ্য হয়।',
      },
    ],
    workedCase: {
      titleEn: 'LTC Reimbursement vs. High Per-Diem Benefit Check',
      titleBn: 'LTC Per Diem সুবিধা ও প্রকৃত খরচের তুলনা',
      scenarioEn:
        'An elderly taxpayer receives $120,000 in 2026 per-diem LTC benefits (Form 1099-LTC Box 1 = $120,000, Box 3 = Per diem). The 2026 IRS daily per-diem limit × 365 days = $156,950 (approx. $430/day) and actual nursing care = $110,000.',
      scenarioBn:
        'একজন বয়স্ক ব্যক্তি LTC বিমা থেকে বছরে $120,000 Per-diem পান। ২০২৬ সালের বার্ষিক IRS দৈনিক সীমা (~$156,950) এর চেয়ে বেশি।',
      mathStepsEn: [
        'File Form 8853 Section C (required for per-diem payouts even when tax = $0!).',
        'Greater of IRS statutory cap ($156,950) or actual costs ($110,000) = $156,950.',
        'Because $120,000 received <= $156,950 exclusion limit, Taxable Amount = $0!',
      ],
      mathStepsBn: [
        'Per-diem হওয়ায় Form 8853 Section C ফাইল করা বাধ্যতামূলক।',
        'IRS বার্ষিক সীমা $156,950 > প্রাপ্ত $120,000 হওয়ায় করযোগ্য আয় = $0।',
      ],
      finalResultEn: 'Form 8853 Section C Filed → Taxable Amount = $0',
      finalResultBn: 'Form 8853 Section C ফাইল করে করযোগ্য = $0',
    },
    trapsEn: [
      'Omitting Form 8853 Section C on a per-diem 1099-LTC—even when $0 is taxable, Form 8853 must reconcile Box 1 against the daily limit!',
    ],
    trapsBn: [
      'Per-diem ট্যাক্স $0 হলেও রিটার্নের সাথে Form 8853 Section C যুক্ত না করলে IRS নোটিশ দেয়।',
    ],
    termNotes: [
      {
        term: 'Per Diem vs. Reimbursed LTC Policy',
        meaningEn: 'Reimbursed pays exact medical bills; Per Diem pays a flat daily amount once certified chronically ill regardless of exact receipts.',
        meaningBn: 'Reimbursed মানে প্রকৃত বিলের সমান টাকা দেয়; আর Per Diem মানে প্রতিদিনের হিসাবে একটি নির্দিষ্ট অঙ্ক দেয়।',
      },
    ],
  },

  // =========================================================================
  // 22. 1099-LS
  // =========================================================================
  {
    id: 'f1099-ls',
    code: 'Form 1099-LS',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Reportable Life Insurance Sale',
    titleBn: 'তৃতীয় পক্ষের কাছে লাইফ ইনস্যুরেন্স পলিসি বিক্রয়ের বিবরণী',
    threshold2026En: 'Issued by the buyer in ANY reportable policy sale (Life Settlement)',
    threshold2026Bn: 'কেউ নিজের লাইফ ইনস্যুরেন্স পলিসি থার্ড-পার্টি কোম্পানির কাছে বিক্রি করলে ক্রেতা এটি দেয়',
    primaryDestLabel: 'Form 8949 / Schedule D & Ordinary Gain (1040 Line 8z)',
    primaryScheduleIds: ['sch-d', 'sch-1'],
    supportingForms: ['Form 1099-SB (Seller’s Cost Basis Statement)', 'Form 8949', 'Schedule 1 Line 8z'],
    ircAuthority: 'IRC §101(a)(3), §6050Y(a), Rev. Rul. 2009-13 / TCJA Basis Rule',
    purposeEn:
      'Reports the purchase price paid to a policyholder who sells an existing life insurance policy to an outside investor ("life settlement")—paired with Form 1099-SB from the insurer showing total premiums paid (cost basis).',
    purposeBn:
      'মেয়াদ পূর্তির আগেই বা ডেথ বেনিফিটের বদলে কেউ নিজের লাইফ ইনস্যুরেন্স পলিসি বিনিয়োগকারী কোম্পানির কাছে বিক্রি করলে ক্রেতা যে টাকা দেন তা 1099-LS-এ থাকে।',
    whenReceivedEn:
      'Taxpayer sold a life insurance policy in a life settlement transaction (not a simple surrender back to the insurer, which uses 1099-R).',
    whenReceivedBn:
      'লাইফ সেটেলমেন্ট কোম্পানির কাছে লাইফ ইনস্যুরেন্স পলিসি বিক্রি করলে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Amount Paid to Policy Seller',
        destinationLine: 'Compare vs. Form 1099-SB Basis → Sch 1 Line 8z & Sch D',
        targetScheduleId: 'sch-d',
        ruleEn: 'Total Gain = 1099-LS Box 1 minus 1099-SB Investment in Contract (total premiums paid). Gain up to Cash Surrender Value = Ordinary Income (Sch 1 Line 8z); excess above Cash Surrender Value = Long-Term Capital Gain (Form 8949 / Schedule D)!',
        ruleBn: 'বিক্রয়মূল্য থেকে 1099-SB-এর প্রিমিয়াম (Basis) বাদ দিলে যে লাভ হয়: Cash Surrender Value পর্যন্ত অংশ সাধারণ আয় (Sch 1 Line 8z) এবং তার ওপরের অংশ ক্যাপিটাল গেইন (Schedule D)!',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 1 Line 8z & Schedule D',
        targetScheduleId: 'sch-d',
        exactLine: 'Gain Split: Ordinary (Sch 1 L8z) + Capital Excess (Form 8949 / Sch D)',
        whyEn: 'IRS Rev. Rul. 2009-13 splits life-settlement gain between ordinary income (inside buildup) and LTCG (above CSV).',
        whyBn: 'পলিসির সারেন্ডার ভ্যালু পর্যন্ত লাভ সাধারণ আয় এবং বাড়তি অংশ Schedule D-তে ক্যাপিটাল গেইন হিসেবে যায়।',
      },
    ],
    workedCase: {
      titleEn: 'Life Settlement Split Between Ordinary Income & Capital Gain',
      titleBn: 'লাইফ ইনস্যুরেন্স বিক্রিতে সাধারণ আয় ও ক্যাপিটাল গেইন ভাগ',
      scenarioEn:
        'A senior sells a life policy for $90,000 (1099-LS Box 1 = $90,000). Form 1099-SB shows cumulative premiums paid = $50,000, and Cash Surrender Value = $65,000.',
      scenarioBn:
        'একজন সিনিয়র তাঁর লাইফ পলিসি $90,000-এ বিক্রি করেন (1099-LS)। 1099-SB-তে জমা দেওয়া মোট প্রিমিয়াম = $50,000 এবং Cash Surrender Value ছিল $65,000।',
      mathStepsEn: [
        'Total Gain = $90,000 (1099-LS) − $50,000 (1099-SB basis) = $40,000.',
        'Ordinary Income portion = CSV ($65,000) − Basis ($50,000) = $15,000 → Schedule 1 Line 8z.',
        'Long-Term Capital Gain portion = Proceeds ($90,000) − CSV ($65,000) = $25,000 → Form 8949 / Schedule D → 1040 Line 7a.',
      ],
      mathStepsBn: [
        'মোট লাভ = $90,000 − $50,000 প্রিমিয়াম = $40,000।',
        'CSV ($65,000) − প্রিমিয়াম ($50,000) = $15,000 সাধারণ আয় (Schedule 1 Line 8z)।',
        'বাকি $90,000 − $65,000 = $25,000 লং-টার্ম ক্যাপিটাল গেইন (Form 8949 / Schedule D)।',
      ],
      finalResultEn: 'Sch 1 L8z = $15,000 Ordinary | Sch D = $25,000 LTCG',
      finalResultBn: 'Sch 1 L8z = $15,000 সাধারণ | Sch D = $25,000 LTCG',
    },
    trapsEn: [
      'Treating 100% of Form 1099-LS as taxable without deducting Form 1099-SB cumulative premiums paid, OR forgetting the ordinary vs. capital-gain split!',
    ],
    trapsBn: [
      '1099-SB থেকে মোট জমা দেওয়া প্রিমিয়াম (Basis) বাদ না দিয়ে পুরো $90,000-এ ট্যাক্স ধরবেন না!',
    ],
    termNotes: [
      {
        term: 'TCJA Cost Basis Rule for Life Policies',
        meaningEn: 'No reduction to basis is required for cost-of-insurance charges anymore—total cumulative premiums paid (shown on 1099-SB) equal basis.',
        meaningBn: 'বর্তমান আইনে মোট পরিশোধিত প্রিমিয়ামই পলিসির Basis হিসেবে গণ্য হয়।',
      },
    ],
  },

  // =========================================================================
  // 23. 1099-SB
  // =========================================================================
  {
    id: 'f1099-sb',
    code: 'Form 1099-SB',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Seller’s Investment in Life Insurance Contract',
    titleBn: 'বিক্রিত লাইফ ইনস্যুরেন্স পলিসির কস্ট বেসিস (প্রদত্ত প্রিমিয়াম)',
    threshold2026En: 'Issued by the insurance carrier whenever a 1099-LS sale occurs',
    threshold2026Bn: 'পলিসি বিক্রি (1099-LS) হলে বিমা কোম্পানি নিজে এই কস্ট-বেসিস ফর্ম পাঠায়',
    primaryDestLabel: 'Cost Basis Input Against Form 1099-LS (Form 8949 / Sch D)',
    primaryScheduleIds: ['sch-d', 'sch-1'],
    supportingForms: ['Form 1099-LS', 'Form 8949'],
    ircAuthority: 'IRC §6050Y(b) · IRS Form 1099-SB Instructions',
    purposeEn:
      'Pure basis-reporting information return issued by the insurance issuer after receiving notice of a reportable policy sale (Form 1099-LS) or foreign policy transfer, giving the seller their exact tax basis ("investment in the contract").',
    purposeBn:
      'এটি আলাদা কোনো আয়ের ফর্ম নয়, বরং 1099-LS-এ পলিসি বিক্রির লাভ হিসাব করার জন্য আপনি এতদিন মোট কত প্রিমিয়াম জমা দিয়েছিলেন (Basis) তার প্রমাণপত্র।',
    whenReceivedEn:
      'You sold a life insurance policy and received Form 1099-LS—the carrier follows up with Form 1099-SB.',
    whenReceivedBn:
      '1099-LS পেলে তার জোড়া হিসেবে বিমা কোম্পানি থেকে 1099-SB আসে।',
    keyBoxes: [
      {
        box: 'Box 1',
        boxNameEn: 'Investment in the Contract (Seller’s Tax Basis)',
        destinationLine: 'Form 8949 Cost Basis Against 1099-LS Proceeds',
        targetScheduleId: 'sch-d',
        ruleEn: 'Subtract Box 1 from Form 1099-LS Box 1 sale proceeds to determine total gain; never report Box 1 as income!',
        ruleBn: '1099-LS বিক্রয়মূল্য থেকে Box 1-এর টাকা বিয়োগ করে লাভ বের করতে হয়; Box 1 নিজে কখনো আয় নয়!',
      },
      {
        box: 'Box 2',
        boxNameEn: 'Surrender Amount',
        destinationLine: 'Helps Split Ordinary vs. Capital Gain',
        targetScheduleId: 'sch-1',
        ruleEn: 'Shows the cash surrender value at transfer so ordinary gain (Box 2 − Box 1) and LTCG (1099-LS − Box 2) are calculated accurately.',
        ruleBn: 'এতে Cash Surrender Value থাকে যা সাধারণ আয় ও ক্যাপিটাল গেইন আলাদা করতে সাহায্য করে।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule D / Form 8949 & Schedule 1 Line 8z',
        targetScheduleId: 'sch-d',
        exactLine: '1099-SB Box 1 = Cost Basis subtracted from 1099-LS Box 1',
        whyEn: 'Directly lowers taxable gain on the life settlement sale reported via 1099-LS.',
        whyBn: '1099-LS-এর বিক্রয়মূল্য থেকে এই Basis বাদ দিয়ে প্রকৃত লাভ বের করা হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Using 1099-SB Surrender & Basis Boxes Alongside 1099-LS',
      titleBn: '1099-SB দিয়ে 1099-LS-এর সঠিক Basis প্রমাণ',
      scenarioEn:
        'Accompanying a $90,000 Form 1099-LS, the insurer issues Form 1099-SB showing Box 1 Investment = $50,000 and Box 2 Surrender Amount = $65,000.',
      scenarioBn:
        '$90,000-এর 1099-LS-এর সাথে বিমা কোম্পানি 1099-SB দিয়েছে: Box 1 (প্রিমিয়াম) = $50,000 ও Box 2 (Surrender Value) = $65,000।',
      mathStepsEn: [
        'Take $50,000 (Box 1) as the seller’s nontaxable recovery of basis.',
        'Use $65,000 (Box 2) − $50,000 = $15,000 ordinary gain (Sch 1 Line 8z) and $90,000 − $65,000 = $25,000 LTCG (Sch D).',
      ],
      mathStepsBn: [
        '$50,000 হবে করমুক্ত মূল টাকা ফেরত (Basis)।',
        '$65,000 − $50,000 = $15,000 সাধারণ আয় এবং বাকি $25,000 ক্যাপিটাল গেইন।',
      ],
      finalResultEn: '1099-SB Basis = $50,000 nontaxable | Gain = $40,000 split',
      finalResultBn: '1099-SB Basis = $50,000 করমুক্ত | মোট লাভ = $40,000',
    },
    trapsEn: [
      'Entering Form 1099-SB Box 1 as an income item—it is a BASIS statement that REDUCES your taxable gain on 1099-LS!',
    ],
    trapsBn: [
      '1099-SB কোনো আয়ের ফর্ম নয়—এটি খরচ/Basis ফর্ম যা 1099-LS-এর লাভ কমায়!',
    ],
    termNotes: [
      {
        term: 'Companion Pair: 1099-LS + 1099-SB',
        meaningEn: 'The buyer sends 1099-LS (Proceeds); the insurance company sends 1099-SB (Basis & Cash Surrender Value).',
        meaningBn: 'ক্রেতা পাঠায় 1099-LS (বিক্রয়মূল্য) আর বিমা কোম্পানি পাঠায় 1099-SB (জমা দেওয়া প্রিমিয়াম/Basis)।',
      },
    ],
  },

  // =========================================================================
  // 24. 1099-H
  // =========================================================================
  {
    id: 'f1099-h',
    code: 'Form 1099-H',
    isOfficial1099Series: true,
    category: 'health-edu-insurance',
    categoryLabelEn: 'Health, 529, ABLE & Life Insurance',
    officialTitleEn: 'Health Coverage Tax Credit (HCTC) Advance Payments',
    titleBn: 'ঐতিহাসিক হেলথ কভারেজ ট্যাক্স ক্রেডিট অগ্রিম পেমেন্ট',
    threshold2026En: 'Expired legacy program (statutory authority expired after 2021; rare amended/late check)',
    threshold2026Bn: 'পুরনো মেয়াদোত্তীর্ণ প্রোগ্রাম (২০২১-এর পর সাধারণত নতুন ফর্ম ইস্যু হয় না)',
    primaryDestLabel: 'Legacy Form 8885 → Schedule 3 (Historical / Amended Returns)',
    primaryScheduleIds: ['sch-3'],
    supportingForms: ['Form 8885 (Historical Health Coverage Tax Credit)'],
    ircAuthority: 'IRC §35, §7527 · IRS Form 1099-H (Historical Reference)',
    purposeEn:
      'Historically reported advance monthly Health Coverage Tax Credit (72.5% subsidy) payments sent directly to health insurers for Trade Adjustment Assistance (TAA) or PBGC pension recipients. Statutory authorization expired after Dec 31, 2021 unless Congress retroactively renews it.',
    purposeBn:
      'আগে বিশেষ ট্রেড অ্যাডজাস্টমেন্ট বা পেনশন সুবিধাপ্রাপ্তরা হেলথ ইনস্যুরেন্সের অগ্রিম ক্রেডিট (Form 8885 → Schedule 3) পেলে এই ফর্ম আসত। ২০২১ সালের পর এটির মেয়াদ শেষ হয়েছে, তবে পুরনো রিটার্ন বা সংশোধনের (1040-X) পরীক্ষায় বা ফাইলে এর নাম জানতে হতে পারে।',
    whenReceivedEn:
      'Only seen on older pre-2022 returns, IRS audits/amendments, or if Congress re-enacts IRC §35 HCTC.',
    whenReceivedBn:
      'সাধারণত ২০২৬ সালের নতুন ফাইলে আসে না—শুধু পুরনো রিটার্ন সংশোধন (1040-X) বা EA পরীক্ষায় দেখা যায়।',
    keyBoxes: [
      {
        box: 'Box 1 & Box 2',
        boxNameEn: 'Total Advance HCTC Payments & Number of Months',
        destinationLine: 'Legacy Form 8885 → Schedule 3 Line 13c (if active)',
        targetScheduleId: 'sch-3',
        ruleEn: 'Reconciles advance payments against Form 8885 credit; confirm tax year applicability because statutory §35 expired after 2021 (unlike active ACA Premium Tax Credit Form 1095-A / Form 8962!).',
        ruleBn: 'অগ্রিম পেমেন্ট Form 8885 দিয়ে সমন্বয় হতো; বর্তমানে এর বদলে সাধারণ হেলথ ক্রেডিটের জন্য Form 1095-A ও Form 8962 ব্যবহৃত হয়।',
      },
    ],
    connections: [
      {
        targetFormLabel: 'Schedule 3 & Schedule 2 (Active Alternative: Form 1095-A / 8962)',
        targetScheduleId: 'sch-3',
        exactLine: 'Legacy HCTC: Sch 3 | Active Marketplace ACA: 1095-A → Form 8962 → Sch 3 L9 or Sch 2 L1a',
        whyEn: 'Helps preparers distinguish legacy 1099-H (Form 8885) from active ACA Marketplace reconciliation (Form 1095-A → Form 8962).',
        whyBn: 'বর্তমানে হেলথ মার্কেটপ্লেস ক্রেডিটের জন্য 1099-H নয় বরং Form 1095-A ও Form 8962 (Schedule 2 / Schedule 3) ব্যবহৃত হয়।',
      },
    ],
    workedCase: {
      titleEn: 'Identifying Legacy 1099-H vs. Active 1095-A Health Credit',
      titleBn: 'পুরনো 1099-H এবং বর্তমান 1095-A হেলথ ক্রেডিটের পার্থক্য',
      scenarioEn:
        'While reviewing a prior-year file alongside a 2026 client who bought Obamacare Marketplace insurance, a junior asks whether the Marketplace form is Form 1099-H.',
      scenarioBn:
        'একজন জুনিয়র প্রিপেয়ারার ২০২৬ সালের Obamacare মার্কেটপ্লেস হেলথ ইনস্যুরেন্সের জন্য 1099-H খুঁজছেন।',
      mathStepsEn: [
        'Explain that Form 1099-H covered the expired HCTC (IRC §35 / Form 8885) program—not active in 2026 unless retroactively extended.',
        'Active ACA Marketplace insurance sends Form 1095-A, which reconciles via Form 8962 onto Schedule 3 Line 9 (extra refund) or Schedule 2 Line 1a (excess APTC repayment).',
      ],
      mathStepsBn: [
        '1099-H হলো মেয়াদোত্তীর্ণ HCTC প্রোগ্রামের ফর্ম (২০২৬-এ সাধারণভাবে চালু নেই)।',
        'বর্তমান মার্কেটপ্লেস হেলথ ইনস্যুরেন্সের জন্য Form 1095-A আসে এবং তা Form 8962-এর মাধ্যমে Schedule 3 বা Schedule 2-তে যায়।',
      ],
      finalResultEn: '2026 Marketplace = Form 1095-A + Form 8962 (Not 1099-H)',
      finalResultBn: '২০২৬ মার্কেটপ্লেস = Form 1095-A + Form 8962 (1099-H নয়)',
    },
    trapsEn: [
      'Confusing expired Form 1099-H with active Form 1095-A (ACA Health Insurance Marketplace Statement)!',
    ],
    trapsBn: [
      'বর্তমান Form 1095-A-কে পুরনো Form 1099-H-এর সাথে গুলিয়ে ফেলবেন না!',
    ],
    termNotes: [
      {
        term: 'Complete 22 Official 1099s Inventory Check',
        meaningEn: 'Form 1099-H remains an official IRS series number even while HCTC is expired, bringing the complete official 1099 series count to 22 (plus SSA-1099 & RRB-1099 benefit equivalents = 24).',
        meaningBn: 'মেয়াদ শেষ হলেও IRS-এর অফিশিয়াল 1099 সিরিজে এখনো এর নাম থাকায় মোট অফিশিয়াল 1099 সংখ্যা ২২টি (এবং SSA ও RRB মিলিয়ে ২৪টি)।',
      },
    ],
  },
];

export interface Form1099MatrixRow {
  formId: string;
  code: string;
  layer:
    | 'Business & Gig'
    | 'Investments & Property'
    | 'Gov, Debt & Distress'
    | 'Retirement & Benefits'
    | 'Health, 529 & Insurance';
  payerOrIssuerEn: string;
  intermediateBridgeEn: string;
  targetScheduleIds: string[];
  final1040LinesEn: string;
  keyRuleEn: string;
  keyRuleBn: string;
}

export const FORM_1099_INTERCONNECTION_MATRIX: Form1099MatrixRow[] = [
  {
    formId: 'f1099-nec',
    code: 'Form 1099-NEC',
    layer: 'Business & Gig',
    payerOrIssuerEn: 'Clients / Gig Apps ($2,000+ in 2026)',
    intermediateBridgeEn: 'Schedule C + Schedule SE + Form 8995 (QBI)',
    targetScheduleIds: ['sch-c', 'sch-se', 'sch-1', 'sch-2'],
    final1040LinesEn: 'L8 (Income), L10 (50% SE), L13 (QBI), L23 (SE Tax), L25b (Box 4)',
    keyRuleEn: 'Gross enters Sch C L1; net >=$400 triggers 15.3% SE tax split to Sch 2 & Sch 1 L15',
    keyRuleBn: 'গ্রস বসে Sch C-তে; নিট >=$400 হলে ১৫.৩% SE ট্যাক্স ভাগ হয়ে Sch 2 ও Sch 1 L15-এ যায়',
  },
  {
    formId: 'f1099-k',
    code: 'Form 1099-K',
    layer: 'Business & Gig',
    payerOrIssuerEn: 'TPSO Apps (>$20k & >200 txns) / Card Processors',
    intermediateBridgeEn: 'Sch C L1 (Biz) | Sch 1 Before L1 (Loss) | Form 8949 (Personal Gain)',
    targetScheduleIds: ['sch-c', 'sch-1', 'sch-d'],
    final1040LinesEn: 'L8 (via Sch C) or L7a (Personal Profit) or $0 Offset',
    keyRuleEn: 'Split business sales vs. personal reimbursements/used items sold at a loss',
    keyRuleBn: 'ব্যবসায়িক বিক্রি Sch C-তে, ব্যক্তিগত লস Before Line 1-এ ও ব্যক্তিগত লাভ Form 8949-এ যায়',
  },
  {
    formId: 'f1099-misc',
    code: 'Form 1099-MISC',
    layer: 'Business & Gig',
    payerOrIssuerEn: 'Landlords, Publishers, Sweepstakes ($2k+ / $10+ Royalties)',
    intermediateBridgeEn: 'Schedule E Part I (Box 1/2) or Schedule 1 Line 8i/8z (Box 3)',
    targetScheduleIds: ['sch-e', 'sch-1', 'sch-c'],
    final1040LinesEn: 'L8 (via Sch E L41 or Sch 1 L8i/8z)',
    keyRuleEn: 'Passive rent/royalty uses Sch E; non-business prizes (Box 3) skip SE tax',
    keyRuleBn: 'ভাড়া ও রয়্যালটি Sch E-তে, আর অ-ব্যবসায়িক পুরস্কার Sch 1 L8i-তে (SE ট্যাক্স ছাড়া) যায়',
  },
  {
    formId: 'f1099-patr',
    code: 'Form 1099-PATR',
    layer: 'Business & Gig',
    payerOrIssuerEn: 'Agricultural / Supply Cooperatives ($10+)',
    intermediateBridgeEn: 'Schedule F Lines 3a–3b (+ Schedule SE)',
    targetScheduleIds: ['sch-f', 'sch-1', 'sch-se'],
    final1040LinesEn: 'L8 (via Sch F → Sch 1 L6) & L23 (SE Tax)',
    keyRuleEn: 'Personal living rebates ($1385(b)) excluded; farm rebates taxed on Sch F',
    keyRuleBn: 'ব্যক্তিগত কেনাকাটার রিবেট করমুক্ত; খামারের লভ্যাংশ Sch F হয়ে Sch 1 L6-এ যায়',
  },
  {
    formId: 'f1099-int',
    code: 'Form 1099-INT',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Banks, Credit Unions, Treasury ($10+)',
    intermediateBridgeEn: 'Schedule B Part I (if >$1,500) + Sch 1 L18 (Box 2 Penalty)',
    targetScheduleIds: ['sch-b', 'sch-1'],
    final1040LinesEn: 'L2a (Muni Exempt), L2b (Taxable), L10 (Box 2 Penalty Adj.)',
    keyRuleEn: 'Never net Box 2 out of Box 1; report Box 2 separately on Sch 1 Line 18',
    keyRuleBn: 'Box 1 ও Box 2 আলাদাভাবে দেখাতে হয়—পেনাল্টি বসে Sch 1 Line 18-এ',
  },
  {
    formId: 'f1099-div',
    code: 'Form 1099-DIV',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Brokerages, Mutual Funds, ETFs ($10+)',
    intermediateBridgeEn: 'Schedule B Part II (>$1,500) · Sch D L13 (Box 2a) · Form 1116 / Sch 3 (Box 7)',
    targetScheduleIds: ['sch-b', 'sch-d', 'sch-3'],
    final1040LinesEn: 'L3a (Qualified), L3b (Ordinary), L7a (Cap Gain Dist), L20 (FTC)',
    keyRuleEn: 'Box 1b is a subset INSIDE Box 1a (never add together!); Box 7 <=$300/$600 skips 1116',
    keyRuleBn: 'Box 1b সবসময় Box 1a-এর ভেতরেই থাকে (যোগ করবেন না); Box 7 যায় Sch 3 L1-এ',
  },
  {
    formId: 'f1099-oid',
    code: 'Form 1099-OID',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Zero-Coupon & Discount Bond Issuers ($10+)',
    intermediateBridgeEn: 'Schedule B Part I (Interest) & Bond Basis Tracking',
    targetScheduleIds: ['sch-b', 'sch-1'],
    final1040LinesEn: 'L2b (Taxable Interest)',
    keyRuleEn: 'Taxed yearly as phantom interest, increasing bond cost basis dollar-for-dollar',
    keyRuleBn: 'প্রতি বছর সুদ হিসেবে ট্যাক্স হয় এবং সমপরিমাণ কস্ট বেসিস বাড়ে',
  },
  {
    formId: 'f1099-b',
    code: 'Form 1099-B',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Stock Brokers & Barter Exchanges (Any Sale)',
    intermediateBridgeEn: 'Form 8949 (Wash Sale Code W / Basis Fixes) → Schedule D',
    targetScheduleIds: ['sch-d', 'sch-2'],
    final1040LinesEn: 'L7a (Net Gain or max -$3,000/-$1,500 MFS Loss) & NIIT L17',
    keyRuleEn: '61-day Wash Sale disallows loss (Box 1g) and shifts it into replacement basis',
    keyRuleBn: 'Form 8949 হয়ে Schedule D-তে যায়; ৬১-দিনের Wash Sale লস স্থগিত থাকে',
  },
  {
    formId: 'f1099-da',
    code: 'Form 1099-DA',
    layer: 'Investments & Property',
    payerOrIssuerEn: '2026 Crypto & Digital Asset Brokers (Sales/Swaps)',
    intermediateBridgeEn: 'Form 8949 → Schedule D (Check 1040 Page 1 Digital Assets "Yes")',
    targetScheduleIds: ['sch-d', 'sch-1'],
    final1040LinesEn: 'L7a (Sales/Swaps) vs. L8 via Sch 1 L8v (Staking/Airdrop Rewards)',
    keyRuleEn: '2026 adds covered basis; noncovered coins need wallet basis; never put sales on 8v',
    keyRuleBn: 'বিক্রি ও সোয়্যাপ যাবে Form 8949/Sch D-তে; কেবল Staking/Airdrop যাবে Sch 1 L8v-তে',
  },
  {
    formId: 'f1099-s',
    code: 'Form 1099-S',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Real Estate Title / Closing Companies',
    intermediateBridgeEn: 'Form 8949 (Code H for §121) or Form 4797 (if Rental)',
    targetScheduleIds: ['sch-d', 'sch-e', 'sch-a'],
    final1040LinesEn: 'L7a (or L8 via 4797 Recapture)',
    keyRuleEn: 'If 1099-S issued, report even $0-tax §121 home sales on 8949 with Code H',
    keyRuleBn: 'মূল বাড়িতে ট্যাক্স $0 হলেও 1099-S থাকলে Form 8949-এ Code H দিয়ে দেখাতেই হবে',
  },
  {
    formId: 'f1099-cap',
    code: 'Form 1099-CAP',
    layer: 'Investments & Property',
    payerOrIssuerEn: 'Acquiring Corporations (>$1,000 Control/Merger Payout)',
    intermediateBridgeEn: 'Form 8949 → Schedule D (unless already on 1099-B)',
    targetScheduleIds: ['sch-d'],
    final1040LinesEn: 'L7a (Recognized Gain)',
    keyRuleEn: 'Check Box 4 before claiming losses on reorganization exchanges; avoid 1099-B duplication',
    keyRuleBn: 'অধিগ্রহণ/মার্জারের লাভ Form 8949 হয়ে Schedule D-তে যায় (1099-B থাকলে ডাবল করবেন না)',
  },
  {
    formId: 'f1099-g',
    code: 'Form 1099-G',
    layer: 'Gov, Debt & Distress',
    payerOrIssuerEn: 'State Agencies / USDA',
    intermediateBridgeEn: 'Sch 1 L7 (Unemp) · Sch 1 L1 (State Refund Tax Benefit) · Sch F (Ag)',
    targetScheduleIds: ['sch-1', 'sch-f', 'sch-a'],
    final1040LinesEn: 'L8 (via Sch 1) & L25b (Box 4 Fed Withheld)',
    keyRuleEn: 'Prior-year Standard Deduction = $0 taxable Box 2 State Refund (IRC §111)',
    keyRuleBn: 'গত বছর Standard Deduction নিলে Box 2 স্টেট রিফান্ড $0 করযোগ্য (Tax Benefit Rule)',
  },
  {
    formId: 'f1099-c',
    code: 'Form 1099-C',
    layer: 'Gov, Debt & Distress',
    payerOrIssuerEn: 'Lenders / Credit Card Issuers ($600+ Canceled Debt)',
    intermediateBridgeEn: 'Form 982 (Bankruptcy / Insolvency Test) → Schedule 1 Line 8c',
    targetScheduleIds: ['sch-1', 'sch-d'],
    final1040LinesEn: 'L8 (Taxable Non-Excluded Canceled Debt)',
    keyRuleEn: 'Always run IRC §108 Insolvency check before letting Box 2 tax on Sch 1 Line 8c',
    keyRuleBn: 'Sch 1 Line 8c-তে বসানোর আগে অবশ্যই Form 982 Insolvency/Bankruptcy যাচাই করুন',
  },
  {
    formId: 'f1099-a',
    code: 'Form 1099-A',
    layer: 'Gov, Debt & Distress',
    payerOrIssuerEn: 'Mortgage Lenders (Foreclosure / Abandonment)',
    intermediateBridgeEn: 'Form 8949 / Form 4797 (Deemed Sale) + 1099-C if Recourse',
    targetScheduleIds: ['sch-d', 'sch-e', 'sch-1'],
    final1040LinesEn: 'L7a (Personal Gain) or L8 via Form 4797 (Rental/Business)',
    keyRuleEn: 'Box 5 Recourse uses FMV (Box 4) + COD; Nonrecourse uses full Debt (Box 2)',
    keyRuleBn: 'IRS একে সম্পত্তি বিক্রি ধরে: Nonrecourse-এ পুরো Box 2 এবং Recourse-এ Box 4 FMV বসে',
  },
  {
    formId: 'f1099-r',
    code: 'Form 1099-R',
    layer: 'Retirement & Benefits',
    payerOrIssuerEn: 'IRA Custodians, 401(k) Plans, Pensions ($10+)',
    intermediateBridgeEn: 'Form 8606 (Roth/Nondeductible Basis) & Form 5329 (Code 1 Penalty)',
    targetScheduleIds: ['sch-2', 'sch-1'],
    final1040LinesEn: 'L4a/4b (IRA), L5a/5b (401k/Pension), L23 (Sch 2 10% Penalty), L25b',
    keyRuleEn: 'Code G = $0 taxable Rollover; Code Q = Qualified Roth; Code 1 = 10% Form 5329 check',
    keyRuleBn: 'Code G রোলওভার করমুক্ত; Code 1 আর্লি উত্তোলনে Form 5329 → Schedule 2 Line 8 পেনাল্টি',
  },
  {
    formId: 'f-ssa1099',
    code: 'Form SSA-1099',
    layer: 'Retirement & Benefits',
    payerOrIssuerEn: 'Social Security Administration (Retirement/SSDI/Survivor)',
    intermediateBridgeEn: 'Social Security Benefits Worksheet (Provisional Income Test)',
    targetScheduleIds: ['sch-1', 'sch-a'],
    final1040LinesEn: 'L6a (Box 5 Gross), L6b (0%–85% Taxable), L25b (Box 6), Sch A (Medicare)',
    keyRuleEn: 'Line 2a muni interest increases Provisional Income; MFS living together = 85% from $0',
    keyRuleBn: 'MFS-এ একসাথে থাকলে $0 থেকেই ৮৫% ট্যাক্সেবল; Medicare প্রিমিয়াম Sch A-তে বাদ দেওয়া যায়',
  },
  {
    formId: 'f-rrb1099',
    code: 'Form RRB-1099 / 1099-R',
    layer: 'Retirement & Benefits',
    payerOrIssuerEn: 'U.S. Railroad Retirement Board',
    intermediateBridgeEn: 'SS Worksheet (Blue Tier 1) · Simplified Method (Green Tier 2)',
    targetScheduleIds: ['sch-a'],
    final1040LinesEn: 'L6a/6b (Blue Tier 1) & L5a/5b (Green Tier 2 Pension)',
    keyRuleEn: 'Keep Blue (Line 6) and Green (Line 5) strictly on separate Form 1040 lines',
    keyRuleBn: 'নীল RRB-1099 যাবে Line 6-এ আর সবুজ RRB-1099-R যাবে পেনশন হিসেবে Line 5-এ',
  },
  {
    formId: 'f1099-sa',
    code: 'Form 1099-SA',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: 'HSA / Archer MSA Custodians ($1+ Withdrawal)',
    intermediateBridgeEn: 'Form 8889 / Form 8853 → Sch 1 L8f & Sch 2 L17c',
    targetScheduleIds: ['sch-1', 'sch-2'],
    final1040LinesEn: 'L8 (Nonqualified Excess) & L23 (20% Penalty Under 65)',
    keyRuleEn: 'MUST file Form 8889 even if 100% medical—omission triggers IRS tax + 20% bill',
    keyRuleBn: 'পুরো টাকা চিকিৎসায় খরচ হলেও Form 8889 না দিলে IRS ২০% পেনাল্টিসহ নোটিশ দেয়',
  },
  {
    formId: 'f1099-qa',
    code: 'Form 1099-QA',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: '529A ABLE Disability Account Administrators',
    intermediateBridgeEn: 'Pro-Rata Nonqualified Earnings Calc → Form 5329 (10%)',
    targetScheduleIds: ['sch-1', 'sch-2'],
    final1040LinesEn: 'L8 (via Sch 1 Line 8q) & L23 (Sch 2 10% Penalty)',
    keyRuleEn: '2026 onset expanded to <Age 46; only earnings portion of nonqualified use is taxed',
    keyRuleBn: '২০২৬-এ বয়সসীমা ৪৬ বছর; কেবল অযোগ্য খরচের আনুপাতিক মুনাফা Schedule 1 Line 8q-তে বসে',
  },
  {
    formId: 'f1099-q',
    code: 'Form 1099-Q',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: '529 College Savings Plans & Coverdell ESAs',
    intermediateBridgeEn: 'AQEE Coordination w/ Form 8863 (AOTC) · Form 5329 if Excess',
    targetScheduleIds: ['sch-1', 'sch-2', 'sch-3'],
    final1040LinesEn: '$0 if <=AQEE | Excess Earnings → L8 (Sch 1 L8z) & L23',
    keyRuleEn: '2026 K–12 cap $20k (Kindergarten+, NO Pre-K); carve out $4k AOTC tuition first',
    keyRuleBn: '২০২৬-এ ৫২৯ K–12 সীমা $20k (Kindergarten+, Pre-K নয়); AOTC-র $4k আগে আলাদা রাখুন',
  },
  {
    formId: 'f1099-ltc',
    code: 'Form 1099-LTC',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: 'Long-Term Care Insurers',
    intermediateBridgeEn: 'Form 8853 Section C (Required for Per-Diem Box 3)',
    targetScheduleIds: ['sch-1'],
    final1040LinesEn: 'L8 (via Sch 1 L8e/8z ONLY if exceeding daily cap & actual care)',
    keyRuleEn: 'File Form 8853 Section C on per-diem policies even when taxable amount is $0',
    keyRuleBn: 'Per-diem পলিসিতে ট্যাক্স $0 হলেও রিটার্নে Form 8853 Section C যুক্ত করতেই হবে',
  },
  {
    formId: 'f1099-ls',
    code: 'Form 1099-LS',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: 'Life Settlement Policy Buyers',
    intermediateBridgeEn: 'Matched with 1099-SB → Sch 1 L8z (CSV Gain) + Form 8949/Sch D (LTCG)',
    targetScheduleIds: ['sch-d', 'sch-1'],
    final1040LinesEn: 'L8 (Inside Buildup Ordinary) & L7a (LTCG Excess Above CSV)',
    keyRuleEn: 'Subtract 1099-SB Box 1 basis; split gain between ordinary income and LTCG',
    keyRuleBn: '1099-SB Basis বাদ দিয়ে CSV পর্যন্ত সাধারণ আয় (Sch 1) ও বাকিটা LTCG (Sch D)',
  },
  {
    formId: 'f1099-sb',
    code: 'Form 1099-SB',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: 'Insurance Carrier (Upon Reportable Policy Sale)',
    intermediateBridgeEn: 'Cost Basis & CSV Input for Form 1099-LS Sale',
    targetScheduleIds: ['sch-d', 'sch-1'],
    final1040LinesEn: 'Reduces 1099-LS Gain on Form 8949 / Schedule D & Sch 1 L8z',
    keyRuleEn: 'Never report as income—Box 1 is seller’s nontaxable premium basis',
    keyRuleBn: 'এটি আয়ের ফর্ম নয়—Box 1 হলো প্রিমিয়াম Basis যা 1099-LS-এর করযোগ্য লাভ কমায়',
  },
  {
    formId: 'f1099-h',
    code: 'Form 1099-H',
    layer: 'Health, 529 & Insurance',
    payerOrIssuerEn: 'Legacy HCTC Advance Program (Expired Post-2021)',
    intermediateBridgeEn: 'Historical Form 8885 (Do not confuse with 1095-A / Form 8962)',
    targetScheduleIds: ['sch-3'],
    final1040LinesEn: 'Legacy Sch 3 (2026 Marketplace uses 1095-A → Sch 3 L9 / Sch 2 L1a)',
    keyRuleEn: 'Expired IRC §35 program; active 2026 Marketplace health uses Form 1095-A + Form 8962',
    keyRuleBn: '২০২১-এর পর মেয়াদ শেষ; বর্তমান ২০২৬ হেলথ মার্কেটপ্লেসে Form 1095-A ও Form 8962 চলে',
  },
];

export interface Form1099RouterTrigger {
  id: string;
  labelEn: string;
  labelBn: string;
  category:
    | 'Business, Gig & Apps'
    | 'Investments, Crypto & Real Estate'
    | 'Distress, Debt & Gov'
    | 'Retirement, Health & College';
  forms1099Triggered: string[];
  supportingForms: string[];
  schedulesTriggered: string[];
  lines1040: string[];
  chainSummaryEn: string;
  chainSummaryBn: string;
}

export const FORM_1099_ROUTER_TRIGGERS: Form1099RouterTrigger[] = [
  {
    id: 'r1099-gig',
    labelEn: 'Freelance / Rideshare + PayPal or Venmo Payments',
    labelBn: 'ফ্রিল্যান্সিং/উবার ও PayPal/Venmo অ্যাপ পেমেন্ট',
    category: 'Business, Gig & Apps',
    forms1099Triggered: ['f1099-nec', 'f1099-k'],
    supportingForms: ['Form 8995 (QBI)'],
    schedulesTriggered: ['sch-c', 'sch-1', 'sch-se', 'sch-2'],
    lines1040: ['Line 8', 'Line 10', 'Line 13', 'Line 23'],
    chainSummaryEn:
      '1099-NEC ($2k+ 2026) + business 1099-K → Schedule C L1 → Sch 1 L3 & Sch SE (if net >=$400); personal-loss 1099-K backs out on Sch 1 "Before Line 1".',
    chainSummaryBn:
      'ব্যবসায়িক 1099-NEC/K যাবে Schedule C ও SE-তে; আর 1099-K-তে ব্যক্তিগত লসে বিক্রি থাকলে তা Schedule 1 Before Line 1-এ বাদ যাবে।',
  },
  {
    id: 'r1099-royalty',
    labelEn: 'Book/Oil Royalties OR Contest Prize/Lawsuit Award',
    labelBn: 'বই/তেল রয়্যালটি অথবা পুরস্কার/মামলার ক্ষতিপূরণ',
    category: 'Business, Gig & Apps',
    forms1099Triggered: ['f1099-misc'],
    supportingForms: ['Royalty Depletion Check'],
    schedulesTriggered: ['sch-e', 'sch-1'],
    lines1040: ['Line 8'],
    chainSummaryEn:
      '1099-MISC Box 1/2 (Rent/Passive Royalty) → Schedule E Part I → Sch 1 L5 | Box 3 (Prize/Punitive Award) → Sch 1 L8i/8z (No SE tax).',
    chainSummaryBn:
      'Box 1/2 ভাড়া-রয়্যালটি যাবে Schedule E Part I-এ; আর Box 3 পুরস্কার/জরিমানা যাবে Schedule 1 Line 8i/8z-তে (SE ট্যাক্স নেই)।',
  },
  {
    id: 'r1099-farmcoop',
    labelEn: 'Farm Co-op Dividends + USDA Program Payment',
    labelBn: 'কৃষি সমবায়ের লভ্যাংশ ও সরকারি কৃষি ভর্তুকি',
    category: 'Business, Gig & Apps',
    forms1099Triggered: ['f1099-patr', 'f1099-g'],
    supportingForms: ['Form 4562 (Farm)'],
    schedulesTriggered: ['sch-f', 'sch-1', 'sch-se', 'sch-2'],
    lines1040: ['Line 8', 'Line 10', 'Line 23'],
    chainSummaryEn:
      '1099-PATR (farm rebates) + 1099-G Box 7 (USDA) → Schedule F → Sch 1 L6 & Schedule SE.',
    chainSummaryBn:
      'সমবায়ের 1099-PATR ও কৃষি অনুদানের 1099-G (Box 7) একসাথে Schedule F হয়ে Sch 1 L6 ও Schedule SE-তে যায়।',
  },
  {
    id: 'r1099-bankdiv',
    labelEn: 'High Bank Interest / CD Penalty + Stock Dividends & Foreign Tax',
    labelBn: 'ব্যাংক সুদ, CD ভাঙার জরিমানা, ডিভিডেন্ড ও বিদেশি ট্যাক্স',
    category: 'Investments, Crypto & Real Estate',
    forms1099Triggered: ['f1099-int', 'f1099-div', 'f1099-oid'],
    supportingForms: ['Form 1116 (if FTC >$300/$600)'],
    schedulesTriggered: ['sch-b', 'sch-1', 'sch-d', 'sch-3'],
    lines1040: ['Line 2a/2b', 'Line 3a/3b', 'Line 7a', 'Line 10', 'Line 20'],
    chainSummaryEn:
      'Interest/OID & Dividends >$1,500 → Schedule B → 1040 L2b/3b; INT Box 2 penalty → Sch 1 L18; DIV Box 2a → Sch D; Box 7 FTC → Sch 3 L1.',
    chainSummaryBn:
      'সুদ/OID/ডিভিডেন্ড $1,500+ হলে Schedule B; CD পেনাল্টি Sch 1 L18; Box 2a যাবে Sch D এবং ফরেন ট্যাক্স Sch 3 L1-এ।',
  },
  {
    id: 'r1099-stocks-crypto',
    labelEn: 'Stocks/ETFs Sold + 2026 Crypto Sales/Swaps',
    labelBn: 'স্টক/ETF বিক্রি এবং ২০২৬ সালে ক্রিপ্টো বিক্রি বা সোয়্যাপ',
    category: 'Investments, Crypto & Real Estate',
    forms1099Triggered: ['f1099-b', 'f1099-da'],
    supportingForms: ['Form 8949', 'Wallet Basis Log (Noncovered Crypto)'],
    schedulesTriggered: ['sch-d', 'sch-1'],
    lines1040: ['Digital Assets = Yes', 'Line 7a', 'Line 8 (Staking 8v)'],
    chainSummaryEn:
      '1099-B + 1099-DA sales/swaps → Form 8949 → Schedule D → 1040 L7a (answer Page 1 Digital Assets "Yes"); separate staking rewards → Sch 1 L8v.',
    chainSummaryBn:
      '1099-B ও 1099-DA-র বিক্রি যাবে Form 8949 → Schedule D (Line 7a)-তে; Staking থাকলে Sch 1 Line 8v-তে।',
  },
  {
    id: 'r1099-homesale',
    labelEn: 'Sold Primary Residence, Land, or Rental Property',
    labelBn: 'বসতবাড়ি, জমি বা ভাড়া দেওয়া প্রপার্টি বিক্রি',
    category: 'Investments, Crypto & Real Estate',
    forms1099Triggered: ['f1099-s'],
    supportingForms: ['Form 8949 (Code H for §121)', 'Form 4797 (if Rental)'],
    schedulesTriggered: ['sch-d', 'sch-e'],
    lines1040: ['Line 7a', 'Line 8 (4797 Recapture)'],
    chainSummaryEn:
      '1099-S issued on primary home → MUST report on Form 8949 + Code H even if $0 tax; rental sales recapture Sch E depreciation via Form 4797.',
    chainSummaryBn:
      '1099-S থাকলে মূল বাড়ির লাভ করমুক্ত হলেও Form 8949-এ Code H দিয়ে দেখাতে হবে; ভাড়াবাড়িতে Form 4797 লাগবে।',
  },
  {
    id: 'r1099-unemp',
    labelEn: 'Unemployment Benefits or Prior-Year State Tax Refund',
    labelBn: 'বেকারত্ব ভাতা অথবা গত বছরের স্টেট ট্যাক্স রিফান্ড',
    category: 'Distress, Debt & Gov',
    forms1099Triggered: ['f1099-g'],
    supportingForms: ['Prior-Year Schedule A Tax Benefit Check'],
    schedulesTriggered: ['sch-1', 'sch-a'],
    lines1040: ['Line 8', 'Line 25b (Withholding)'],
    chainSummaryEn:
      '1099-G Box 1 Unemployment → Sch 1 L7 (withheld tax → L25b); Box 2 State Refund → Sch 1 L1 ONLY if itemized last year w/ tax benefit.',
    chainSummaryBn:
      'Box 1 বেকারত্ব ভাতা বসে Sch 1 L7-এ; আর Box 2 স্টেট রিফান্ড কেবল আগের বছর Itemize করে ট্যাক্স কমে থাকলে Line 1-এ বসে।',
  },
  {
    id: 'r1099-foreclosure-debt',
    labelEn: 'Mortgage Foreclosure OR Settled/Canceled Credit Card Debt',
    labelBn: 'বাড়ি ফোরক্লোজার অথবা ক্রেডিট কার্ড/ব্যাংক ঋণ মওকুফ',
    category: 'Distress, Debt & Gov',
    forms1099Triggered: ['f1099-a', 'f1099-c'],
    supportingForms: ['Form 982 (Insolvency/Bankruptcy)', 'Form 8949 / 4797'],
    schedulesTriggered: ['sch-d', 'sch-1'],
    lines1040: ['Line 7a', 'Line 8'],
    chainSummaryEn:
      '1099-A = deemed sale on Form 8949/4797; 1099-C = taxable on Sch 1 L8c UNLESS Form 982 Insolvency or Bankruptcy excludes it.',
    chainSummaryBn:
      '1099-A হলো সম্পত্তি বিক্রির হিসাব (8949/4797), আর 1099-C যায় Sch 1 L8c-তে (যদি না Form 982-তে Insolvency মওকুফ মেলে)।',
  },
  {
    id: 'r1099-retire',
    labelEn: 'IRA / 401(k) Distribution, Rollover, or Social Security',
    labelBn: 'IRA / 401(k) থেকে উত্তোলন, রোলওভার বা সোশ্যাল সিকিউরিটি',
    category: 'Retirement, Health & College',
    forms1099Triggered: ['f1099-r', 'f-ssa1099'],
    supportingForms: ['Form 5329 (Code 1 Penalty)', 'Form 8606 (Roth Basis)'],
    schedulesTriggered: ['sch-2', 'sch-a'],
    lines1040: ['Line 4a/4b', 'Line 5a/5b', 'Line 6a/6b', 'Line 23', 'Line 25b'],
    chainSummaryEn:
      '1099-R feeds 1040 L4/L5 (+ Code 1 → Form 5329 → Sch 2 L8); SSA-1099 feeds L6a/6b (0%–85% taxable) & Medicare premiums → Sch A.',
    chainSummaryBn:
      '1099-R যায় 1040 L4/L5-এ (Code 1 হলে Sch 2 L8 পেনাল্টি); SSA-1099 যায় L6a/6b-তে ও Medicare প্রিমিয়াম Sch A-তে।',
  },
  {
    id: 'r1099-hsa-able',
    labelEn: 'HSA Medical Withdrawal OR 2026 ABLE Disability Account',
    labelBn: 'HSA মেডিকেল কার্ড খরচ বা ABLE প্রতিবন্ধী অ্যাকাউন্ট উত্তোলন',
    category: 'Retirement, Health & College',
    forms1099Triggered: ['f1099-sa', 'f1099-qa'],
    supportingForms: ['Form 8889 (HSA)', 'Form 5329'],
    schedulesTriggered: ['sch-1', 'sch-2'],
    lines1040: ['Line 8 (Sch 1 L8f/8q)', 'Line 10 (Sch 1 L13 HSA)', 'Line 23'],
    chainSummaryEn:
      '1099-SA requires Form 8889 (excess → Sch 1 L8f + 20% Sch 2); 1099-QA (<age 46 onset in 2026) nonqualified earnings → Sch 1 L8q + 10%.',
    chainSummaryBn:
      '1099-SA হলে Form 8889 ফাইল বাধ্যতামূলক (অযোগ্য খরচ → Sch 1 L8f + ২০% পেনাল্টি); 1099-QA অযোগ্য মুনাফা → Sch 1 L8q।',
  },
  {
    id: 'r1099-529-ltc',
    labelEn: '529 College Savings Withdrawal OR Long-Term Care Benefit',
    labelBn: '৫২৯ কলেজ অ্যাকাউন্ট উত্তোলন অথবা লং-টার্ম কেয়ার (LTC) বিমা',
    category: 'Retirement, Health & College',
    forms1099Triggered: ['f1099-q', 'f1099-ltc'],
    supportingForms: ['Form 8863 (AOTC Coordination)', 'Form 8853 Section C'],
    schedulesTriggered: ['sch-1', 'sch-2', 'sch-3'],
    lines1040: ['Line 20 / 29 (AOTC)', 'Line 8 (Excess Only)', 'Line 23'],
    chainSummaryEn:
      '1099-Q stays $0 taxable when <=AQEE (2026 K–12 cap $20k Kindergarten+ [no Pre-K]; carve out $4k AOTC); 1099-LTC reconciles on Form 8853 Section C.',
    chainSummaryBn:
      '৫২৯ (1099-Q) ২০২৬ K–12 ($20k, Kindergarten+ কিন্তু Pre-K নয়) বা কলেজ খরচে $0 ট্যাক্স; 1099-LTC-তে Form 8853 Section C লাগে।',
  },
  {
    id: 'r1099-lifesettle',
    labelEn: 'Sold a Life Insurance Policy (Life Settlement)',
    labelBn: 'তৃতীয় পক্ষের কাছে লাইফ ইনস্যুরেন্স পলিসি বিক্রি',
    category: 'Retirement, Health & College',
    forms1099Triggered: ['f1099-ls', 'f1099-sb'],
    supportingForms: ['Form 8949'],
    schedulesTriggered: ['sch-1', 'sch-d'],
    lines1040: ['Line 7a (LTCG Excess)', 'Line 8 (CSV Ordinary Gain)'],
    chainSummaryEn:
      'Subtract 1099-SB Box 1 (premiums paid) from 1099-LS Box 1 (proceeds): gain up to CSV → Sch 1 L8z; gain above CSV → Form 8949 / Sch D.',
    chainSummaryBn:
      '1099-LS বিক্রয়মূল্য থেকে 1099-SB-এর প্রিমিয়াম Basis বাদ দিয়ে CSV পর্যন্ত Sch 1 L8z ও বাকিটা Schedule D-তে যায়।',
  },
];

