export interface ForeignAmountRow {
  id: string;
  particularEn: string;
  particularBn: string;
  amount2026: string;
  noteEn: string;
  noteBn: string;
}

export interface FeieVsFtcRow {
  particularEn: string;
  particularBn: string;
  feieEn: string;
  feieBn: string;
  ftcEn: string;
  ftcBn: string;
}

export interface IncomeQualificationRow {
  incomeTypeEn: string;
  incomeTypeBn: string;
  eligibilityEn: string;
  eligibilityBn: string;
  qualifies: 'yes' | 'maybe' | 'no';
}

export interface ForeignTaxTreatmentRow {
  foreignTaxEn: string;
  foreignTaxBn: string;
  treatmentEn: string;
  treatmentBn: string;
  qualifies: 'yes' | 'no';
}

export interface FtcCategoryRow {
  id: string;
  categoryEn: string;
  categoryBn: string;
  examplesEn: string;
  examplesBn: string;
  noteEn: string;
  noteBn: string;
}

export interface DecisionSituationRow {
  situationEn: string;
  situationBn: string;
  methodEn: string;
  methodBn: string;
}

export interface ForeignCaseStudy {
  id: string;
  number: string;
  titleEn: string;
  titleBn: string;
  countryTag: string;
  recommendedMethod: 'FEIE' | 'FTC' | 'Compare Both' | 'Both (FEIE + FTC)';
  assumptionsEn: string[];
  assumptionsBn: string[];
  tableRows: { labelEn: string; labelBn: string; amount: string }[];
  analysisEn: string[];
  analysisBn: string[];
  keyTakeawayEn: string;
  keyTakeawayBn: string;
}

export interface ReportingRoutingRow {
  incomeOrItemEn: string;
  incomeOrItemBn: string;
  reportingFormEn: string;
  reportingFormBn: string;
}

export interface InternationalFormRow {
  id: string;
  formCode: string;
  purposeEn: string;
  purposeBn: string;
  thresholdOrTriggerEn: string;
  thresholdOrTriggerBn: string;
}

export interface ForeignDeadlineRow {
  particularsEn: string;
  particularsBn: string;
  deadline2026: string;
  detailEn: string;
  detailBn: string;
}

export interface CommonMistakeRow {
  no: number;
  mistakeEn: string;
  mistakeBn: string;
  correctEn: string;
  correctBn: string;
}

export const FOREIGN_2026_OVERVIEW = {
  titleEn: 'Foreign Income Exclusion & Foreign Tax Credit',
  titleBn: 'বিদেশি আয়ের ছাড় (FEIE) ও ফরেন ট্যাক্স ক্রেডিট (FTC) — ২০২৬',
  worldwideRuleEn:
    'U.S. citizens and resident aliens generally must report their worldwide income on Form 1040, even if they live abroad or earn money in another country.',
  worldwideRuleBn:
    'U.S. নাগরিক ও রেসিডেন্ট এলিয়েনদের (Green Card / Substantial Presence) পৃথিবীর যেকোনো দেশে অর্জিত বিশ্বব্যাপী আয় (Worldwide Income) Form 1040-এ দেখাতে হয়।',
  twoBenefits: [
    {
      id: 'feie-intro',
      code: 'Form 2555 → Schedule 1 Line 8d',
      titleEn: 'Foreign Earned Income Exclusion (FEIE)',
      titleBn: 'বিদেশি অর্জিত আয়ের ছাড় (FEIE)',
      summaryEn:
        'Allows qualifying expats working abroad to exclude up to $132,900 (2026) of qualifying foreign earned income from U.S. taxable income.',
      summaryBn:
        'বিদেশে বসবাস ও কাজ করা যোগ্য করদাতাদের ২০২৬ সালে সর্বোচ্চ $132,900 পর্যন্ত বিদেশি কর্মসংস্থানের আয় U.S. করযোগ্য আয় থেকে বাদ দেওয়ার সুযোগ দেয়।',
    },
    {
      id: 'ftc-intro',
      code: 'Form 1116 → Schedule 3 Line 1',
      titleEn: 'Foreign Tax Credit (FTC)',
      titleBn: 'ফরেন ট্যাক্স ক্রেডিট (FTC)',
      summaryEn:
        'Allows qualifying taxpayers (even living inside the U.S.) to claim a dollar-for-dollar credit for eligible foreign income taxes paid to another country.',
      summaryBn:
        'অন্য দেশে আগে থেকেই পরিশোধিত যোগ্য ইনকাম ট্যাক্সের বিপরীতে ডাবল ট্যাক্স ঠেকাতে U.S. ইনকাম ট্যাক্স কমানোর ক্রেডিট—আমেরিকায় বসবাস করলেও এটি পাওয়া যায়।',
    },
  ],
  noDoubleBenefitRuleEn:
    'Important Rule: A taxpayer CANNOT claim a Foreign Tax Credit (Form 1116) for foreign taxes related to income excluded under Form 2555 (FEIE). However, BOTH forms may be used on the same tax return when DIFFERENT income qualifies (e.g., FEIE on foreign salary + FTC on foreign bank interest).',
  noDoubleBenefitRuleBn:
    'গুরুত্বপূর্ণ নিয়ম: Form 2555-এ বাদ দেওয়া আয়ের ওপর দেওয়া বিদেশি ট্যাক্সের জন্য Form 1116 (FTC) নেওয়া যায় না। তবে একই রিটার্নে ভিন্ন ভিন্ন আয়ের জন্য দুটি ফর্ম একসাথে ব্যবহার করা যায় (যেমন—বেতনে FEIE এবং ব্যাংক সুদে FTC)।',
};

export const FOREIGN_2026_AMOUNTS: ForeignAmountRow[] = [
  {
    id: 'amt-feie-max',
    particularEn: 'Maximum Foreign Earned Income Exclusion (FEIE)',
    particularBn: 'সর্বোচ্চ বিদেশি অর্জিত আয়ের ছাড় (জনপ্রতি)',
    amount2026: '$132,900',
    noteEn: 'Full-year limit per qualifying individual; prorated by qualifying days if qualifying for part of the year.',
    noteBn: 'পুরো বছর যোগ্য হলে জনপ্রতি সর্বোচ্চ $132,900; বছরের আংশিক সময় যোগ্য হলে দিনের অনুপাতে কমে যায়।',
  },
  {
    id: 'amt-feie-mfj',
    particularEn: 'Married couple, both qualifying (Form 2555 × 2)',
    particularBn: 'দম্পতি উভয়েই বিদেশে কাজ ও শর্ত পূরণ করলে',
    amount2026: 'Up to $265,800 combined',
    noteEn: 'Each spouse must separately earn foreign income and separately file their own Form 2555 ($132,900 max each).',
    noteBn: 'স্বামী-স্ত্রী দুজনের আলাদা বিদেশি আয় ও যোগ্যতা থাকলে প্রত্যেকে নিজের Form 2555-এ $132,900 করে মোট $265,800 পর্যন্ত বাদ পান।',
  },
  {
    id: 'amt-housing-limit',
    particularEn: 'Standard foreign housing expense limit (30% of FEIE)',
    particularBn: 'সাধারণ বিদেশি আবাসন খরচের সর্বোচ্চ সীমা',
    amount2026: '$39,870',
    noteEn: 'Some designated high-cost foreign cities have higher IRS housing expense limits.',
    noteBn: 'নির্দিষ্ট ব্যয়বহুল বিদেশি শহরের জন্য IRS আরও বেশি আবাসন সীমা অনুমোদন করে।',
  },
  {
    id: 'amt-housing-base',
    particularEn: 'Annual base housing amount (16% of FEIE floor)',
    particularBn: 'বার্ষিক বেস হাউজিং অ্যামাউন্ট (ন্যূনতম সীমা)',
    amount2026: '$21,264',
    noteEn: 'Housing benefit only applies to qualifying housing expenses ABOVE this $21,264 floor (up to city/standard limit).',
    noteBn: 'বৈধ আবাসন খরচ $21,264-এর বেশি হলে কেবল সেই অতিরিক্ত অংশটুকুই (সর্বোচ্চ সীমা পর্যন্ত) হাউজিং বেনিফিট হিসেবে পাওয়া যায়।',
  },
];

export const FEIE_VS_FTC_COMPARISON: FeieVsFtcRow[] = [
  {
    particularEn: 'Purpose',
    particularBn: 'মূল উদ্দেশ্য',
    feieEn: 'Excludes qualifying foreign earned income',
    feieBn: 'যোগ্য বিদেশি কর্মসংস্থানের আয় কর থেকে বাদ দেয়',
    ftcEn: 'Reduces U.S. income tax',
    ftcBn: 'সরাসরি U.S. ইনকাম ট্যাক্স কমায়',
  },
  {
    particularEn: 'Foreign tax payment required?',
    particularBn: 'বিদেশে ট্যাক্স দেওয়া বাধ্যতামূলক?',
    feieEn: 'No (works even in 0% tax countries like UAE)',
    feieBn: 'না (দুবাইয়ের মতো ০% ট্যাক্সের দেশেও কাজ করে)',
    ftcEn: 'Generally yes (must have paid/accrued income tax)',
    ftcBn: 'সাধারণত হ্যাঁ (বিদেশি ইনকাম ট্যাক্স দিতে হয়)',
  },
  {
    particularEn: 'Must live abroad?',
    particularBn: 'বিদেশে বসবাস করতেই হবে?',
    feieEn: 'Yes — must meet foreign tax-home and PPT/Bona Fide tests',
    feieBn: 'হ্যাঁ — Foreign tax home ও ৩৩০ দিন বা পুরো বছর বিদেশে থাকা শর্ত',
    ftcEn: 'No (U.S. residents in Texas/NY can claim FTC)',
    ftcBn: 'না (আমেরিকায় বসবাস করলেও FTC নেওয়া যায়)',
  },
  {
    particularEn: 'Foreign salary',
    particularBn: 'বিদেশি চাকরি/বেতন',
    feieEn: 'May qualify (if physically performed abroad)',
    feieBn: 'যোগ্য হতে পারে (কাজ বিদেশে করলে)',
    ftcEn: 'May qualify (General category)',
    ftcBn: 'যোগ্য হতে পারে (General ক্যাটাগরি)',
  },
  {
    particularEn: 'Foreign bank interest',
    particularBn: 'বিদেশি ব্যাংকের সুদ',
    feieEn: 'No (unearned / passive)',
    feieBn: 'না (এটি উপার্জিত আয় নয়)',
    ftcEn: 'May qualify (Passive category)',
    ftcBn: 'যোগ্য হতে পারে (Passive ক্যাটাগরি)',
  },
  {
    particularEn: 'Foreign dividends',
    particularBn: 'বিদেশি ডিভিডেন্ড/লভ্যাংশ',
    feieEn: 'No',
    feieBn: 'না',
    ftcEn: 'May qualify (Passive category)',
    ftcBn: 'যোগ্য হতে পারে (Passive ক্যাটাগরি)',
  },
  {
    particularEn: 'Foreign rental income',
    particularBn: 'বিদেশি বাড়ি/সম্পত্তি ভাড়া',
    feieEn: 'Generally no',
    feieBn: 'সাধারণত না',
    ftcEn: 'May qualify (Passive / Active rules)',
    ftcBn: 'যোগ্য হতে পারে',
  },
];

export const FEIE_QUALIFYING_INCOME: IncomeQualificationRow[] = [
  {
    incomeTypeEn: 'Salary for work performed in Bangladesh',
    incomeTypeBn: 'বাংলাদেশে বসে কাজের বিপরীতে পাওয়া বেতন',
    eligibilityEn: 'Yes, if tax home & time tests are met',
    eligibilityBn: 'হ্যাঁ, অন্য শর্ত পূরণ করলে',
    qualifies: 'yes',
  },
  {
    incomeTypeEn: 'Salary for work performed in the UAE',
    incomeTypeBn: 'UAE/দুবাইতে কাজের বিপরীতে পাওয়া বেতন',
    eligibilityEn: 'Yes, if tax home & time tests are met',
    eligibilityBn: 'হ্যাঁ, অন্য শর্ত পূরণ করলে',
    qualifies: 'yes',
  },
  {
    incomeTypeEn: 'Foreign freelance income (performed abroad)',
    incomeTypeBn: 'বিদেশে বসে করা ফ্রিল্যান্সিং আয়',
    eligibilityEn: 'May qualify (watch SE tax still applies!)',
    eligibilityBn: 'যোগ্য হতে পারে (তবে SE ট্যাক্স বহাল থাকে!)',
    qualifies: 'maybe',
  },
  {
    incomeTypeEn: 'Foreign self-employment income',
    incomeTypeBn: 'বিদেশে স্ব-কর্মসংস্থানের আয়',
    eligibilityEn: 'May qualify (FEIE does not eliminate SE tax)',
    eligibilityBn: 'যোগ্য হতে পারে (SE ট্যাক্স বাদ যায় না)',
    qualifies: 'maybe',
  },
  {
    incomeTypeEn: 'Salary from a U.S. employer for work performed abroad',
    incomeTypeBn: 'আমেরিকান কোম্পানির হয়ে বিদেশে বসে কাজ করা বেতন',
    eligibilityEn: 'May qualify (physical work location governs sourcing!)',
    eligibilityBn: 'যোগ্য হতে পারে (শারীরিকভাবে কোথায় কাজ করেছেন সেটিই মুখ্য)',
    qualifies: 'maybe',
  },
  {
    incomeTypeEn: 'Salary for work performed in Texas (even if paid by foreign company)',
    incomeTypeBn: 'টেক্সাসে বসে রিমোট চাকরি (বিদেশি ব্যাংক/কোম্পানি দিলেও)',
    eligibilityEn: 'No — U.S.-source income because performed in Texas!',
    eligibilityBn: 'না — টেক্সাসে কাজ করলে বিদেশি ব্যাংক অ্যাকাউন্টে টাকা গেলেও U.S.-source আয়, $0 FEIE!',
    qualifies: 'no',
  },
  {
    incomeTypeEn: 'Foreign bank interest',
    incomeTypeBn: 'বিদেশি ব্যাংকের সুদ',
    eligibilityEn: 'No (passive / unearned)',
    eligibilityBn: 'না (প্যাসিভ আয়)',
    qualifies: 'no',
  },
  {
    incomeTypeEn: 'Foreign dividends',
    incomeTypeBn: 'বিদেশি ডিভিডেন্ড',
    eligibilityEn: 'No (passive / unearned)',
    eligibilityBn: 'না (প্যাসিভ আয়)',
    qualifies: 'no',
  },
  {
    incomeTypeEn: 'Foreign rental income',
    incomeTypeBn: 'বিদেশি ভাড়া আয়',
    eligibilityEn: 'Generally no',
    eligibilityBn: 'সাধারণত না',
    qualifies: 'no',
  },
  {
    incomeTypeEn: 'Pension and Social Security benefits',
    incomeTypeBn: 'পেনশন ও সোশ্যাল সিকিউরিটি সুবিধা',
    eligibilityEn: 'No (unearned)',
    eligibilityBn: 'না',
    qualifies: 'no',
  },
];

export const PART_A_FEIE_DETAILS = {
  threeRequirementsEn: [
    'Have a tax home in a foreign country (your main place of business/employment is outside the U.S.).',
    'Earn qualifying foreign earned income (for services physically performed abroad).',
    'Meet EITHER the Physical Presence Test OR the Bona Fide Residence Test.',
  ],
  threeRequirementsBn: [
    '১) বিদেশে Tax Home থাকা (মূল কর্মস্থল/ব্যবসায়িক ঠিকানা আমেরিকার বাইরে)।',
    '২) যোগ্য বিদেশি অর্জিত আয় (বিদেশে শারীরিকভাবে কাজ করে আয়)।',
    '৩) Physical Presence Test অথবা Bona Fide Residence Test-এর যেকোনো একটি পূরণ করা।',
  ],
  testAPhysicalEn:
    'Spend at least 330 FULL days outside the United States during a period of 12 consecutive months. Example: A U.S. citizen works in Bangladesh throughout 2026 and takes a 20-day vacation in the U.S. — if 330+ full days abroad are met, they qualify.',
  testAPhysicalBn:
    'টানা ১২ মাসের মধ্যে অন্তত ৩৩০ পূর্ণ দিন আমেরিকার বাইরে থাকতে হবে। যেমন—সারা ২০২৬ বাংলাদেশে কাজ করে আমেরিকায় ২০ দিনের ছুটি কাটালে ৩৩০+ দিন পূর্ণ হওয়ায় যোগ্য হবেন।',
  testBBonaFideEn:
    'Establish genuine residence in a foreign country for an uninterrupted period that includes an entire calendar tax year (Jan 1–Dec 31). Example: Living & working in Bangladesh since 2023 and throughout all of 2026. Note: Simply holding a foreign visa or visiting abroad does NOT automatically qualify.',
  testBBonaFideBn:
    'অন্তত পুরো একটি কর বছর (১ জানুয়ারি – ৩১ ডিসেম্বর) জুড়ে নিরবচ্ছিন্নভাবে বিদেশের প্রকৃত বাসিন্দা হওয়া। শুধু বিদেশি ভিসা থাকলেই যোগ্য হওয়া যায় না।',
  remoteWorkTrapEn:
    'Sourcing Trap (Work Location Controls): The location where the employee PHYSICALLY performs the work determines where the salary is sourced. A person living in Texas working remotely for a Bangladesh company that deposits $80,000 into a Bangladesh bank account has U.S.-source income — $0 FEIE!',
  remoteWorkTrapBn:
    'রিমোট কাজের বড় ফাঁদ: টাকা কোন দেশের ব্যাংক অ্যাকাউন্টে ঢুকল বা কোম্পানি কোন দেশের তা নয়—আপনি শারীরিকভাবে কোথায় বসে কাজ করেছেন সেটিই আয় কোন দেশের তা নির্ধারণ করে! টেক্সাসে বসে বাংলাদেশের কোম্পানিতে কাজ করে $80,000 পেলে তা U.S. আয়, FEIE পাবেন না।',
  taxStackingRuleEn:
    'Tax-Stacking Rule (Example: $180,000 salary − $132,900 FEIE = $47,100 remaining): Do NOT just apply the lowest 10%/12% tax brackets to $47,100! The IRS Foreign Earned Income Tax Worksheet stacks the $47,100 ON TOP of the excluded $132,900, taxing the remaining $47,100 at higher marginal rates.',
  taxStackingRuleBn:
    'Tax-Stacking নিয়ম ($180,000 থেকে $132,900 বাদ দিলে বাকি $47,100): বাকি $47,100-কে শুরু থেকে ১০%/১২% রেটে ট্যাক্স ধরবেন না! IRS-এর Foreign Earned Income Tax Worksheet অনুযায়ী $132,900-এর ওপরের স্তরের উচ্চ হারে ওই $47,100-এ ট্যাক্স বসবে।',
  housingQualifyingEn: [
    'Rent',
    'Utilities (EXCLUDING telephone charges)',
    'Residential parking',
    'Furniture rental',
    'Certain occupancy expenses',
  ],
  housingNonQualifyingEn: [
    'Home purchase costs & mortgage principal',
    'Domestic labor (housekeeping/maids)',
    'Purchased furniture / capital improvements',
    'Telephone & cable/internet entertainment charges',
  ],
  housingEmployeeVsSeEn:
    'Employees claim the Foreign Housing EXCLUSION (flows with FEIE on Form 2555 → Schedule 1 Line 8d). Self-employed taxpayers claim the Foreign Housing DEDUCTION (Form 2555 → Schedule 1 Part II Line 24j).',
  housingEmployeeVsSeBn:
    'চাকরিজীবীরা পান Foreign Housing Exclusion (Line 8d-তে FEIE-র সাথে); আর স্ব-কর্মসংস্থিতরা পান Foreign Housing Deduction (Schedule 1 Part II Line 24j)।',
  trapsSection8: [
    {
      ruleEn: 'FEIE does NOT eliminate Self-Employment (SE) tax (15.3%) on Schedule SE.',
      ruleBn: 'FEIE নিলেও স্ব-কর্মসংস্থিতদের Schedule SE (১৫.৩%) ট্যাক্স মাফ হয় না।',
    },
    {
      ruleEn: 'Foreign taxes paid on excluded Form 2555 income CANNOT be claimed as a Foreign Tax Credit.',
      ruleBn: 'Form 2555 দিয়ে বাদ দেওয়া আয়ের ওপর দেওয়া বিদেশি ট্যাক্স FTC হিসেবে নেওয়া যাবে না।',
    },
    {
      ruleEn: 'Claiming Form 2555 generally disqualifies the taxpayer from the Earned Income Tax Credit (EITC).',
      ruleBn: 'Form 2555 ব্যবহার করলে সাধারণত Earned Income Tax Credit (EITC) পাওয়া যায় না।',
    },
    {
      ruleEn: 'Claiming FEIE or housing benefits generally prevents claiming the refundable Additional Child Tax Credit (ACTC).',
      ruleBn: 'FEIE বা হাউজিং বেনিফিট নিলে সাধারণত রিফান্ডেবল Additional Child Tax Credit (ACTC) পাওয়া যায় না।',
    },
    {
      ruleEn: 'Business expenses allocable to excluded income generally cannot be deducted.',
      ruleBn: 'বাদ দেওয়া আয়ের আনুপাতিক ব্যবসার খরচ সাধারণত ডিডাক্ট করা যায় না।',
    },
    {
      ruleEn: 'REVOCATION TRAP: Revoking an FEIE election bars the taxpayer from re-electing FEIE for the next 5 tax years without IRS approval!',
      ruleBn: 'প্রত্যাহারের ফাঁদ: একবার FEIE বাতিল (Revoke) করলে IRS-এর বিশেষ অনুমতি ছাড়া পরবর্তী ৫ কর বছর আর FEIE নেওয়া যায় না!',
    },
  ],
};

export const QUALIFYING_FOREIGN_TAXES: ForeignTaxTreatmentRow[] = [
  {
    foreignTaxEn: 'Foreign individual income tax',
    foreignTaxBn: 'বিদেশি ব্যক্তিগত ইনকাম ট্যাক্স',
    treatmentEn: 'Generally qualifies',
    treatmentBn: 'সাধারণত যোগ্য',
    qualifies: 'yes',
  },
  {
    foreignTaxEn: 'Tax withheld from foreign salary',
    foreignTaxBn: 'বিদেশি বেতন থেকে কাটা আয়কর',
    treatmentEn: 'Generally qualifies',
    treatmentBn: 'সাধারণত যোগ্য',
    qualifies: 'yes',
  },
  {
    foreignTaxEn: 'Tax on foreign bank interest',
    foreignTaxBn: 'বিদেশি ব্যাংক সুদের ওপর কাটা ট্যাক্স',
    treatmentEn: 'Generally qualifies',
    treatmentBn: 'সাধারণত যোগ্য',
    qualifies: 'yes',
  },
  {
    foreignTaxEn: 'Tax on foreign dividends',
    foreignTaxBn: 'বিদেশি ডিভিডেন্ডের ওপর কাটা ট্যাক্স',
    treatmentEn: 'Generally qualifies',
    treatmentBn: 'সাধারণত যোগ্য',
    qualifies: 'yes',
  },
  {
    foreignTaxEn: 'Foreign property tax',
    foreignTaxBn: 'বিদেশি প্রোপার্টি ট্যাক্স',
    treatmentEn: 'Generally does not qualify',
    treatmentBn: 'সাধারণত অযোগ্য',
    qualifies: 'no',
  },
  {
    foreignTaxEn: 'Foreign VAT or sales tax',
    foreignTaxBn: 'বিদেশি VAT বা সেলস ট্যাক্স',
    treatmentEn: 'Does not qualify',
    treatmentBn: 'যোগ্য নয়',
    qualifies: 'no',
  },
  {
    foreignTaxEn: 'Foreign customs duties',
    foreignTaxBn: 'বিদেশি কাস্টমস শুল্ক',
    treatmentEn: 'Does not qualify',
    treatmentBn: 'যোগ্য নয়',
    qualifies: 'no',
  },
  {
    foreignTaxEn: 'Foreign Social Security contributions',
    foreignTaxBn: 'বিদেশি সোশ্যাল সিকিউরিটি চাঁদা',
    treatmentEn: 'Generally does not qualify (check Totalization Agreements)',
    treatmentBn: 'সাধারণত যোগ্য নয়',
    qualifies: 'no',
  },
];

export const FTC_INCOME_CATEGORIES: FtcCategoryRow[] = [
  {
    id: 'cat-passive',
    categoryEn: 'Passive Category',
    categoryBn: 'Passive ক্যাটাগরি',
    examplesEn: 'Foreign bank interest ($20k Bangladesh bank interest), dividends, royalties, certain capital gains',
    examplesBn: 'বিদেশি ব্যাংক সুদ (যেমন বাংলাদেশি ব্যাংকের $20k সুদ) ও ডিভিডেন্ড',
    noteEn: 'Needs a SEPARATE Form 1116 from General wages! (Eligible for $300/$600 direct election if ALL foreign income is passive.)',
    noteBn: 'বেতনের ফর্ম থেকে আলাদা Form 1116 লাগবে! (সব বিদেশি আয় কেবল Passive ও ট্যাক্স <=$300/$600 হলে Form 1116 ছাড়াই ক্রেডিট মেলে।)',
  },
  {
    id: 'cat-general',
    categoryEn: 'General Category',
    categoryBn: 'General ক্যাটাগরি',
    examplesEn: 'Foreign wages & salaries ($60k salary performed in Bangladesh), active earned income',
    examplesBn: 'বিদেশে কর্মসংস্থান বেতন (যেমন বাংলাদেশে কাজ করে পাওয়া $60k বেতন)',
    noteEn: 'Must NOT include taxes on wages already excluded under Form 2555 FEIE.',
    noteBn: 'Form 2555-এ বাদ দেওয়া বেতনের অংশের ট্যাক্স এখানে আনা যাবে না।',
  },
  {
    id: 'cat-branch',
    categoryEn: 'Foreign Branch Category',
    categoryBn: 'Foreign Branch ক্যাটাগরি',
    examplesEn: 'Qualifying foreign branch business income ($15k foreign branch profit)',
    examplesBn: 'বিদেশি ব্রাঞ্চ ব্যবসার আয় ($15k শাখা ব্যবসার লাভ)',
    noteEn: 'Separate Form 1116 basket introduced by TCJA; tracked independently for carryovers.',
    noteBn: 'আলাদা Form 1116 বাস্কেট; ক্যারীওভারও আলাদাভাবে হিসাব রাখতে হয়।',
  },
  {
    id: 'cat-treaty',
    categoryEn: 'Treaty-Resourced Category',
    categoryBn: 'Treaty-Resourced ক্যাটাগরি',
    examplesEn: 'Certain income re-sourced as foreign-source under a U.S. tax treaty',
    examplesBn: 'ট্যাক্স ট্রিটির আওতায় বিদেশি-উৎস হিসেবে গণ্য নির্দিষ্ট আয়',
    noteEn: 'Often paired with Form 8833 treaty disclosure.',
    noteBn: 'প্রয়োজনে Form 8833 ট্রিটি ডিসক্লোজার সংযুক্ত করতে হয়।',
  },
  {
    id: 'cat-951a',
    categoryEn: 'Section 951A Category',
    categoryBn: 'Section 951A (GILTI) ক্যাটাগরি',
    examplesEn: 'Certain controlled foreign corporation (CFC / GILTI) inclusions via Forms 8992 / 8993',
    examplesBn: 'বিদেশি কর্পোরেশনের নির্দিষ্ট আয় (Forms 8992 / 8993)',
    noteEn: 'Carryback/carryforward is NOT allowed for Section 951A unused foreign taxes.',
    noteBn: 'Section 951A বাস্কেটে সাধারণ ক্যারীব্যাক/ক্যারীফরওয়ার্ড প্রযোজ্য নয়।',
  },
];

export const PART_B_FTC_RULES = {
  formula: 'FTC Limit = U.S. Income Tax × (Foreign-Source Taxable Income ÷ Worldwide Taxable Income)',
  formulaBn: 'FTC সীমা = U.S. ইনকাম ট্যাক্স × (বিদেশি করযোগ্য আয় ÷ মোট বিশ্বব্যাপী করযোগ্য আয়)',
  allowedRuleEn: 'Allowed FTC = LESSER of (1) Qualifying Foreign Income Taxes Paid/Accrued OR (2) FTC Limitation.',
  allowedRuleBn: 'অনুমোদিত ক্রেডিট = (১) পরিশোধিত যোগ্য বিদেশি ট্যাক্স অথবা (২) FTC সীমা — এই দুইটির মধ্যে যেটি কম।',
  examples: [
    {
      titleEn: 'Example 1 — Foreign Tax Below Limit (Full Credit Allowed)',
      titleBn: 'উদাহরণ ১ — বিদেশি ট্যাক্স সীমার নিচে (পুরো $3,000 অনুমোদিত)',
      rows: [
        { labelEn: 'Foreign-source taxable income', amount: '$30,000' },
        { labelEn: 'Worldwide taxable income', amount: '$100,000' },
        { labelEn: 'U.S. income tax before FTC', amount: '$15,000' },
        { labelEn: 'FTC limitation ($15,000 × $30k ÷ $100k)', amount: '$4,500' },
        { labelEn: 'Foreign income tax paid', amount: '$3,000' },
        { labelEn: 'Allowed FTC', amount: '$3,000' },
      ],
    },
    {
      titleEn: 'Example 2 — Foreign Tax Above Limit (Carryover Generated)',
      titleBn: 'উদাহরণ ২ — বিদেশি ট্যাক্স সীমার বেশি ($2,500 ক্যারীওভার)',
      rows: [
        { labelEn: 'FTC limitation (same $15k × 30%)', amount: '$4,500' },
        { labelEn: 'Foreign income tax paid', amount: '$7,000' },
        { labelEn: 'Allowed FTC this year', amount: '$4,500' },
        { labelEn: 'Potential unused foreign tax (Carryback 1 yr / Carryforward 10 yrs)', amount: '$2,500' },
      ],
    },
  ],
  directElectionConditionsEn: [
    'All foreign-source gross income is qualifying PASSIVE-category income (e.g., 1099-DIV / 1099-INT).',
    'Total qualifying foreign taxes are NO MORE THAN $300 ($600 for Married Filing Jointly).',
    'All foreign income and foreign taxes are reported on qualified payee statements (e.g., Form 1099-DIV / 1099-INT).',
    'The taxpayer makes the required election directly on Schedule 3 Line 1 (no Form 1116 needed; note: carryovers not allowed under direct election).',
  ],
  directElectionConditionsBn: [
    '১) সব বিদেশি আয় কেবল Passive-category (সুদ/ডিভিডেন্ড) হতে হবে।',
    '২) মোট বিদেশি ট্যাক্স Single $300 বা MFJ $600 বা তার কম হতে হবে।',
    '৩) আয় ও ট্যাক্স বৈধ স্টেটমেন্টে (যেমন 1099-DIV/1099-INT) থাকতে হবে।',
    '৪) রিটার্নে ডাইরেক্ট ইলেকশন নিতে হবে (এতে Form 1116 লাগে না, তবে ক্যারীওভার পাওয়া যায় না)।',
  ],
  carryoverRuleEn:
    'Unused foreign taxes above the FTC limit can be carried BACK 1 year (e.g., 2026 unused $2,500 → amend 2025) and then carried FORWARD up to 10 years, tracked SEPARATELY by each Form 1116 income category!',
  carryoverRuleBn:
    'সীমার অতিরিক্ত অব্যবহৃত বিদেশি ট্যাক্স (যেমন ২০২৬-এর $2,500) ১ বছর পেছনে (২০২৫) ও পরবর্তীতে ১০ বছর সামনে নেওয়া যায় — প্রতিটি ক্যাটাগরি আলাদাভাবে ট্র্যাক করতে হয়।',
  paidVsAccruedEn:
    'Paid Method: Claim in the year actually paid/withheld using the exchange rate on the payment/withholding date. Accrued Method: Claim in the year tax liability accrues even if paid later (uses average exchange-rate rules; special binding election). EA Reminder: Do NOT pick a method simply because it produces a bigger credit!',
  paidVsAccruedBn:
    'Paid পদ্ধতি: যে বছর প্রকৃতপক্ষে ট্যাক্স জমা বা কাটা হয়েছে সেই দিনের বিনিময় হারে (Exchange Rate) হিসাব হয়। Accrued পদ্ধতি: ট্যাক্স দায় তৈরি হওয়ার বছরে গড় বিনিময় হারে হিসাব হয়। সতর্কতা: শুধু ক্রেডিট বেশি পাওয়ার জন্য ইচ্ছেমতো পদ্ধতি বদলানো যায় না।',
};

export const DECISION_MATRIX_ROWS: DecisionSituationRow[] = [
  {
    situationEn: 'Works in a country with 0% or very low income tax (e.g., UAE / Dubai)',
    situationBn: 'শূন্য বা অতি কম ইনকাম ট্যাক্সের দেশে কাজ (যেমন দুবাই/UAE)',
    methodEn: 'FEIE (Form 2555)',
    methodBn: 'FEIE — কোনো বিদেশি ট্যাক্স না থাকায় FTC মিলবে না',
  },
  {
    situationEn: 'Works in a high-tax foreign country (e.g., Canada, UK, Germany)',
    situationBn: 'বেশি ট্যাক্সের দেশে কাজ (যেমন কানাডা, যুক্তরাজ্য, জার্মানি)',
    methodEn: 'FTC (Form 1116) — test both!',
    methodBn: 'FTC প্রায়ই ভালো (তবে FEIE বনাম FTC উভয়ই হিসাব করে তুলনা করুন)',
  },
  {
    situationEn: 'Has high foreign housing expenses (> $21,264/yr rent/utilities)',
    situationBn: 'বিদেশে বাসাভাড়া ও ইউটিলিটি খরচ অনেক বেশি হলে (> $21,264)',
    methodEn: 'FEIE + Foreign Housing Exclusion/Deduction',
    methodBn: 'FEIE + হাউজিং এক্সক্লুশন/ডিডাকশন',
  },
  {
    situationEn: 'Lives in Texas (U.S.) and earns foreign bank interest',
    situationBn: 'আমেরিকায় (টেক্সাসে) থেকে বিদেশি ব্যাংকের সুদ আয় করলে',
    methodEn: 'FTC ONLY (No FEIE allowed)',
    methodBn: 'কেবল FTC (আমেরিকায় থাকা ও সুদ আয়ের জন্য FEIE মেলে না)',
  },
  {
    situationEn: 'Has foreign salary AND foreign investment/interest income',
    situationBn: 'বিদেশি বেতন ও বিদেশি বিনিয়োগ/সুদ একসাথে থাকলে',
    methodEn: 'Compare both / Use BOTH on different income',
    methodBn: 'উভয়ই তুলনা করুন অথবা ভিন্ন আয়ে একসাথে ব্যবহার করুন',
  },
  {
    situationEn: 'Is self-employed abroad (freelance / Schedule C)',
    situationBn: 'বিদেশে স্ব-কর্মসংস্থিত (Schedule C) হলে',
    methodEn: 'Compare both & review 15.3% SE tax separately',
    methodBn: 'উভয়ই দেখুন এবং আলাদাভাবে ১৫.৩% Self-Employment ট্যাক্স হিসাব করুন',
  },
  {
    situationEn: 'Has qualifying children (may claim CTC / refundable ACTC / EITC)',
    situationBn: 'সন্তান থাকলে এবং Child Tax Credit / ACTC / EITC পাওয়ার সম্ভাবনা থাকলে',
    methodEn: 'Compare carefully (FEIE can block ACTC & EITC!)',
    methodBn: 'খুব সাবধানে তুলনা করুন (FEIE নিলে EITC ও রিফান্ডেবল ACTC বন্ধ হয়ে যায়!)',
  },
];

export const FOREIGN_CASE_STUDIES: ForeignCaseStudy[] = [
  {
    id: 'case-1-dubai',
    number: 'Case Study 1',
    titleEn: 'U.S. Citizen Working in Dubai (0% Tax Jurisdiction)',
    titleBn: 'কেস ১ — দুবাইয়ে কর্মরত U.S. নাগরিক ($120k বেতন, ০% ট্যাক্স)',
    countryTag: 'UAE / Dubai',
    recommendedMethod: 'FEIE',
    assumptionsEn: [
      'Taxpayer qualifies for FEIE for all of 2026 (Foreign Tax Home + 330 days / Bona Fide).',
      'Foreign salary is $120,000.',
      'No foreign income tax was paid ($0).',
    ],
    assumptionsBn: [
      '২০২৬ পুরো বছর FEIE শর্ত পূরণ হয়েছে।',
      'বিদেশি বেতন $120,000 এবং দুবাইতে কোনো ইনকাম ট্যাক্স কাটা হয়নি ($0)।',
    ],
    tableRows: [
      { labelEn: 'Foreign salary (reported first on 1040)', labelBn: 'বিদেশি বেতন', amount: '$120,000' },
      { labelEn: 'FEIE exclusion (Form 2555 → Sch 1 Line 8d)', labelBn: 'FEIE বাদ (Form 2555)', amount: '($120,000)' },
      { labelEn: 'Remaining taxable salary after FEIE', labelBn: 'FEIE পরের অবশিষ্ট বেতন', amount: '$0' },
    ],
    analysisEn: [
      'Because $0 foreign tax was paid in Dubai, Form 1116 FTC produces $0 credit.',
      'FEIE wipes out the full $120,000 salary cleanly (well under the $132,900 limit).',
    ],
    analysisBn: [
      'দুবাইতে বিদেশি ট্যাক্স $0 হওয়ায় FTC দিয়ে কোনো লাভ নেই; তাই FEIE সেরা সমাধান এবং পুরো $120,000 বাদ যায়।',
    ],
    keyTakeawayEn: 'Method to consider: FEIE (Form 2555) — optimal for low/0% tax countries.',
    keyTakeawayBn: 'সেরা পদ্ধতি: FEIE (শূন্য বা কম করের দেশে সবচেয়ে কার্যকর)।',
  },
  {
    id: 'case-2-canada',
    number: 'Case Study 2',
    titleEn: 'U.S. Citizen Working in Canada ($150k Salary, $38k Tax Paid)',
    titleBn: 'কেস ২ — কানাডায় কর্মরত U.S. নাগরিক ($150k বেতন, $38k কানাডিয়ান ট্যাক্স)',
    countryTag: 'Canada',
    recommendedMethod: 'Compare Both',
    assumptionsEn: [
      'Foreign salary is $150,000 (above the $132,900 2026 FEIE cap).',
      'Eligible Canadian income taxes paid = $38,000.',
      'Taxpayer meets FEIE qualification tests.',
    ],
    assumptionsBn: [
      'বিদেশি বেতন $150,000 (যা ২০২৬ FEIE সীমা $132,900-এর বেশি)।',
      'কানাডায় পরিশোধিত আয়কর $38,000।',
    ],
    tableRows: [
      { labelEn: 'Foreign salary', labelBn: 'বিদেশি বেতন', amount: '$150,000' },
      { labelEn: 'Under FEIE ($132,900 max) → Remaining income', labelBn: 'FEIE নিলে বাকি আয় ($132,900 বাদে)', amount: '$17,100' },
      { labelEn: 'Eligible Canadian taxes available for FTC', labelBn: 'FTC-র জন্য যোগ্য কানাডিয়ান ট্যাক্স', amount: '$38,000' },
    ],
    analysisEn: [
      'Under FEIE, $132,900 is excluded leaving $17,100 subject to high U.S. tax-stacking rates (and disqualifying EITC/ACTC + blocking FTC on that $132,900).',
      'Under FTC, the $38,000 Canadian tax likely eliminates all U.S. income tax on the $150,000 AND builds an unused FTC carryover (1 yr back / 10 yrs forward) AND keeps IRA / ACTC / Roth eligibility intact!',
    ],
    analysisBn: [
      'FEIE নিলে $17,100 অবশিষ্ট থাকে যা Tax-stacking নিয়মে বেশি ট্যাক্সে পড়তে পারে, আর $38,000 ট্যাক্সও কাজে লাগে না। কিন্তু FTC নিলে পুরো U.S. ট্যাক্স শূন্য হতে পারে এবং বাড়তি ক্রেডিট ১০ বছর ক্যারীফরওয়ার্ডও থাকে!',
    ],
    keyTakeawayEn: 'Method to consider: Compare FEIE and FTC carefully — FTC frequently wins in high-tax countries!',
    keyTakeawayBn: 'কানাডার মতো উচ্চ-ট্যাক্সের দেশে উভয়ই তুলনা করুন—বেশিরভাগ ক্ষেত্রে FTC জয়ী হয়।',
  },
  {
    id: 'case-3-texas-bd',
    number: 'Case Study 3',
    titleEn: 'Texas Resident with Bangladesh Bank Interest ($80k W-2 + $10k BD Interest)',
    titleBn: 'কেস ৩ — টেক্সাসে বসবাসকারী ও বাংলাদেশ ব্যাংকের $10k সুদ ($1,500 ট্যাক্স কাটা)',
    countryTag: 'U.S. + Bangladesh',
    recommendedMethod: 'FTC',
    assumptionsEn: [
      'Taxpayer lives in Texas all of 2026 earning $80,000 U.S. W-2 wages.',
      'Earns $10,000 Bangladesh bank interest with $1,500 Bangladesh tax withheld.',
    ],
    assumptionsBn: [
      'করদাতা সারা বছর আমেরিকার টেক্সাসে থাকেন ($80,000 U.S. W-2 আয়)।',
      'বাংলাদেশের ব্যাংকে $10,000 সুদ পেয়েছেন এবং বাংলাদেশ $1,500 ট্যাক্স কেটে রেখেছে।',
    ],
    tableRows: [
      { labelEn: 'U.S. W-2 wages', labelBn: 'U.S. W-2 বেতন', amount: '$80,000' },
      { labelEn: 'Bangladesh bank interest (1040 Line 2b / Sch B)', labelBn: 'বাংলাদেশ ব্যাংক সুদ', amount: '$10,000' },
      { labelEn: 'Bangladesh tax withheld (Form 1116 Passive FTC)', labelBn: 'বাংলাদেশে কাটা ট্যাক্স (Passive FTC)', amount: '$1,500' },
    ],
    analysisEn: [
      'Bank interest does NOT qualify for FEIE (plus the taxpayer lives in Texas!).',
      'Even though the taxpayer never lived in Bangladesh in 2026, the $1,500 tax withheld qualifies for Foreign Tax Credit under the PASSIVE category (Form 1116 needed since $1,500 > $300/$600 direct threshold)! Also check FBAR/8938.',
    ],
    analysisBn: [
      'সুদ আয় ও টেক্সাসে বসবাসের কারণে FEIE হবে না। তবে আমেরিকায় বসেও Passive ক্যাটাগরিতে $1,500-এর জন্য Form 1116-এ FTC পাওয়া যাবে ($300/$600-এর বেশি হওয়ায় Form 1116 লাগবে ও FBAR চেক করতে হবে)।',
    ],
    keyTakeawayEn: 'Important: You do NOT need to live abroad to claim the Foreign Tax Credit (Form 1116).',
    keyTakeawayBn: 'মূল শিক্ষা: FTC পাওয়ার জন্য বিদেশে বসবাস করার কোনো প্রয়োজন নেই!',
  },
  {
    id: 'case-4-dual',
    number: 'Case Study 4',
    titleEn: 'Using BOTH FEIE + FTC on Different Income ($100k Salary + $15k Interest)',
    titleBn: 'কেস ৪ — একই রিটার্নে FEIE এবং FTC একসাথে ($100k বেতন + $15k ব্যাংক সুদ)',
    countryTag: 'Expat + Investments',
    recommendedMethod: 'Both (FEIE + FTC)',
    assumptionsEn: [
      'Qualifying expat earns $100,000 foreign salary abroad.',
      'Also earns $15,000 foreign bank interest with $2,000 foreign tax withheld on interest.',
    ],
    assumptionsBn: [
      'বিদেশে কর্মরত নাগরিকের $100,000 বিদেশি বেতন এবং পাশাপাশি $15,000 বিদেশি ব্যাংক সুদ ($2,000 ট্যাক্স কাটা)।',
    ],
    tableRows: [
      { labelEn: 'Foreign salary (Form 2555 FEIE → Sch 1 Line 8d)', labelBn: 'বিদেশি বেতন (Form 2555 FEIE)', amount: '$100,000' },
      { labelEn: 'Foreign bank interest (1040 Line 2b / Sch B)', labelBn: 'বিদেশি ব্যাংক সুদ (Form 1040)', amount: '$15,000' },
      { labelEn: 'Foreign tax on interest (Form 1116 Passive FTC)', labelBn: 'সুদের ট্যাক্স (Form 1116 FTC)', amount: '$2,000' },
    ],
    analysisEn: [
      'Because no FTC is being claimed on the excluded $100,000 salary, Form 2555 AND Form 1116 work legally together on the same 2026 Form 1040!',
      'Salary goes to 1040 then excludes on Form 2555/Sch 1 Line 8d; bank interest goes to Sch B/1040 and its $2,000 tax gets credited on Form 1116 (Passive basket) → Schedule 3 Line 1.',
    ],
    analysisBn: [
      'বাদ দেওয়া $100k বেতনের ওপর নয়, বরং ভিন্ন আয় ($15k ব্যাংক সুদ)-এর $2,000 ট্যাক্সের ওপর Form 1116 ব্যবহার করায় একই রিটার্নে Form 2555 এবং Form 1116 দুটোই বৈধ!',
    ],
    keyTakeawayEn: 'Form 2555 + Form 1116 CAN coexist on the same return when applied to SEPARATE income streams.',
    keyTakeawayBn: 'ভিন্ন ভিন্ন আয়ের উৎসের ক্ষেত্রে একই Form 1040 রিটার্নে FEIE ও FTC একসাথে ব্যবহার করা যায়।',
  },
];

export const FOREIGN_REPORTING_ROUTING: ReportingRoutingRow[] = [
  {
    incomeOrItemEn: 'Foreign employment salary',
    incomeOrItemBn: 'বিদেশি চাকরির বেতন',
    reportingFormEn: 'Form 1040 wage line (Line 1a / 1h), as applicable (even without a W-2!)',
    reportingFormBn: 'Form 1040 মজুরি লাইন (W-2 না থাকলেও প্রথমে আয় হিসেবে বসাতে হয়)',
  },
  {
    incomeOrItemEn: 'Foreign business / freelance income',
    incomeOrItemBn: 'বিদেশি ব্যবসা / ফ্রিল্যান্স আয়',
    reportingFormEn: 'Schedule C (+ Schedule SE unless Totalization Agreement exempt)',
    reportingFormBn: 'Schedule C (+ ১৫.৩% Schedule SE ট্যাক্স)',
  },
  {
    incomeOrItemEn: 'Foreign bank interest',
    incomeOrItemBn: 'বিদেশি ব্যাংক সুদ',
    reportingFormEn: 'Schedule B (+ Part III foreign account check!) → Form 1040 Line 2b',
    reportingFormBn: 'Schedule B (+ Part III বিদেশি অ্যাকাউন্ট প্রশ্ন!) → Form 1040 Line 2b',
  },
  {
    incomeOrItemEn: 'Foreign dividends',
    incomeOrItemBn: 'বিদেশি ডিভিডেন্ড',
    reportingFormEn: 'Schedule B → Form 1040 Lines 3a/3b',
    reportingFormBn: 'Schedule B → Form 1040 Lines 3a/3b',
  },
  {
    incomeOrItemEn: 'Foreign capital gains',
    incomeOrItemBn: 'বিদেশি মূলধনী লাভ (শেয়ার/সম্পত্তি বিক্রি)',
    reportingFormEn: 'Form 8949 and Schedule D → Form 1040 Line 7',
    reportingFormBn: 'Form 8949 ও Schedule D → Form 1040 Line 7',
  },
  {
    incomeOrItemEn: 'Foreign rental income',
    incomeOrItemBn: 'বিদেশি বাড়ি/সম্পত্তি ভাড়া আয়',
    reportingFormEn: 'Schedule E (watch 30/40-yr ADS depreciation for foreign real estate!)',
    reportingFormBn: 'Schedule E',
  },
  {
    incomeOrItemEn: 'Foreign partnership income',
    incomeOrItemBn: 'বিদেশি পার্টনারশিপ আয়',
    reportingFormEn: 'Applicable Schedule K-1 and schedule (+ watch Form 8865)',
    reportingFormBn: 'প্রযোজ্য K-1 ও Schedule E (+ Form 8865 চেক)',
  },
  {
    incomeOrItemEn: 'Foreign Earned Income Exclusion',
    incomeOrItemBn: 'বিদেশি অর্জিত আয়ের ছাড় (FEIE)',
    reportingFormEn: 'Form 2555 → Negative amount on Schedule 1 Line 8d',
    reportingFormBn: 'Form 2555 → Schedule 1 Part I Line 8d (ঋণাত্মক)',
  },
  {
    incomeOrItemEn: 'Foreign Tax Credit (FTC)',
    incomeOrItemBn: 'ফরেন ট্যাক্স ক্রেডিট',
    reportingFormEn: 'Form 1116 → Schedule 3 Line 1',
    reportingFormBn: 'Form 1116 → Schedule 3 Line 1',
  },
  {
    incomeOrItemEn: 'Foreign housing benefit',
    incomeOrItemBn: 'বিদেশি আবাসন ছাড় (Housing)',
    reportingFormEn: 'Form 2555 → Line 8d (Exclusion for Employees) OR Schedule 1 Line 24j (Deduction for SE)',
    reportingFormBn: 'Form 2555 → Line 8d (চাকরিজীবী) অথবা Schedule 1 Line 24j (স্ব-কর্মসংস্থিত)',
  },
];

export const FORM_2555_WORKFLOW_STEPS = [
  { step: 1, en: 'Confirm the taxpayer’s U.S. citizenship or resident alien status.', bn: 'করদাতার নাগরিকত্ব বা রেসিডেন্সি স্ট্যাটাস নিশ্চিত করুন।' },
  { step: 2, en: 'Identify the foreign tax home.', bn: 'বিদেশে Tax Home নির্ধারণ করুন।' },
  { step: 3, en: 'Check where the taxpayer physically performed the work.', bn: 'শারীরিকভাবে কোথায় বসে কাজ করেছেন তা যাচাই করুন।' },
  { step: 4, en: 'Review travel dates and exact U.S. entry/exit days spent outside the U.S.', bn: 'পাসপোর্ট/ভ্রমণের তারিখ ও আমেরিকার বাইরে থাকা পূর্ণ দিন গণনা করুন।' },
  { step: 5, en: 'Determine whether Physical Presence Test (330+ days) or Bona Fide Residence Test applies.', bn: 'Physical Presence নাকি Bona Fide Residence টেস্ট প্রযোজ্য তা ঠিক করুন।' },
  { step: 6, en: 'Collect foreign salary and self-employment income details (in USD).', bn: 'বিদেশি বেতন ও ব্যবসার আয় ডলারে রূপান্তর করে সংগ্রহ করুন।' },
  { step: 7, en: 'Review qualifying housing expenses (rent, utilities excl. phone, parking) vs $21,264 base.', bn: 'যোগ্য আবাসন খরচ ($21,264 বেস বাদে) যাচাই করুন।' },
  { step: 8, en: 'Calculate the allowable exclusion (max $132,900; prorated if partial year).', bn: 'সর্বোচ্চ $132,900 সীমা বা আনুপাতিক ছাড় হিসাব করুন।' },
  { step: 9, en: 'Complete Form 2555 (flows to Schedule 1 Line 8d & Foreign Earned Income Tax Worksheet).', bn: 'Form 2555 পূরণ করুন (Tax-Stacking ওয়ার্কশিট সহ)।' },
  { step: 10, en: 'Review side effects on other deductions & credits (SE tax, EITC, ACTC, IRA, FTC bar).', bn: 'SE ট্যাক্স, EITC, ACTC ও অন্যান্য ক্রেডিটের ওপর প্রভাব পরীক্ষা করুন।' },
];

export const FORM_1116_WORKFLOW_STEPS = [
  { step: 1, en: 'Identify ALL foreign-source income across bank, brokerage, salary, business, and rental.', bn: 'সব বিদেশি আয় (সুদ, ডিভিডেন্ড, বেতন, ব্যবসা, ভাড়া) শনাক্ত করুন।' },
  { step: 2, en: 'Determine the true source of each income item (work location / asset location).', bn: 'প্রতিটি আয়ের সঠিক উৎস নির্ধারণ করুন।' },
  { step: 3, en: 'Identify the exact FTC category (Passive, General, Foreign Branch, Treaty, 951A).', bn: 'প্রতিটি আয়ের সঠিক Form 1116 ক্যাটাগরি আলাদা করুন।' },
  { step: 4, en: 'Collect foreign tax payment receipts, returns, and withholding certificates.', bn: 'বিদেশি ট্যাক্স জমা ও উইথহোল্ডিং সার্টিফিকেট সংগ্রহ করুন।' },
  { step: 5, en: 'Confirm foreign taxes qualify (income tax YES; VAT, property tax, SS NO).', bn: 'ট্যাক্সটি আয়কর কি না নিশ্চিত হোন (VAT/প্রোপার্টি ট্যাক্স বাদ)।' },
  { step: 6, en: 'Convert foreign taxes into U.S. dollars using the applicable exchange-rate rules.', bn: 'নির্ধারিত বিনিময় হারে বিদেশি ট্যাক্স USD-তে রূপান্তর করুন।' },
  { step: 7, en: 'Allocate related deductions and expenses against foreign-source income.', bn: 'সংশ্লিষ্ট খরচ বিদেশি আয়ের বিপরীতে বণ্টন করুন।' },
  { step: 8, en: 'Calculate the FTC limitation separately for each Form 1116 category.', bn: 'প্রতিটি ক্যাটাগরির জন্য আলাদা FTC সীমা হিসাব করুন।' },
  { step: 9, en: 'Review any unused foreign tax carrybacks (1 yr) or carryforwards (10 yrs) by category.', bn: 'পূর্বের বছরের অব্যবহৃত ক্রেডিট ও নতুন ক্যারীওভার (১/১০ বছর) চেক করুন।' },
  { step: 10, en: 'Transfer the total allowable credit to Form 1040 Schedule 3 Line 1.', bn: 'মোট অনুমোদিত ক্রেডিট Form 1040 Schedule 3 Line 1-এ পাঠান।' },
];

export const OTHER_INTERNATIONAL_FORMS: InternationalFormRow[] = [
  {
    id: 'intl-fbar',
    formCode: 'FBAR — FinCEN Form 114',
    purposeEn: 'Reporting foreign bank & financial accounts',
    purposeBn: 'বিদেশি ব্যাংক ও আর্থিক অ্যাকাউন্ট রিপোর্ট',
    thresholdOrTriggerEn: 'Aggregate max balance > $10,000 AT ANY MOMENT in 2026 (filed separately via BSA E-Filing, NOT inside Form 1040)',
    thresholdOrTriggerBn: 'সব বিদেশি অ্যাকাউন্ট মিলিয়ে বছরের যেকোনো ১ দিন > $10,000 হলেই বাধ্যতামূলক (পৃথক FinCEN সাইটে ফাইল হয়; Schedule B Part III-তে চেক দিতে হয়)',
  },
  {
    id: 'intl-8938',
    formCode: 'Form 8938 (FATCA)',
    purposeEn: 'Reporting specified foreign financial assets (attached to Form 1040)',
    purposeBn: 'নির্দিষ্ট বিদেশি আর্থিক সম্পদ রিপোর্টিং (1040-এর সাথে সংযুক্ত)',
    thresholdOrTriggerEn: 'Higher thresholds ($50k yr-end / $75k anytime Single US resident; $200k/$300k expat) — NOT satisfied by FBAR or FEIE!',
    thresholdOrTriggerBn: 'উচ্চতর সীমা ($50k/$75k Single US বাসিন্দা); FBAR বা Form 2555 ফাইল করলেও এটি আলাদাভাবে প্রযোজ্য হতে পারে।',
  },
  {
    id: 'intl-5471',
    formCode: 'Form 5471',
    purposeEn: 'Certain foreign corporation ownership (10%+ / CFC)',
    purposeBn: 'বিদেশি কর্পোরেশনের মালিকানা',
    thresholdOrTriggerEn: 'U.S. persons who are officers, directors, or >=10% shareholders in certain foreign corporations (heavy $10k/form penalties!)',
    thresholdOrTriggerBn: 'বিদেশি কোম্পানির ১০%+ শেয়ার বা ডিরেক্টর হলে (ফাইল না করলে $10,000+ জরিমানা!)।',
  },
  {
    id: 'intl-8865',
    formCode: 'Form 8865',
    purposeEn: 'Certain foreign partnership interests',
    purposeBn: 'বিদেশি পার্টনারশিপ শেয়ার',
    thresholdOrTriggerEn: 'U.S. persons holding >=10% / controlling foreign partnerships or contributing property.',
    thresholdOrTriggerBn: 'বিদেশি পার্টনারশিপে ১০%+ বা নিয়ন্ত্রক অংশীদারিত্ব থাকলে।',
  },
  {
    id: 'intl-8858',
    formCode: 'Form 8858',
    purposeEn: 'Foreign branches & Foreign Disregarded Entities (FDE)',
    purposeBn: 'বিদেশি ব্রাঞ্চ ও ডিসরিগার্ডেড এন্টিটি',
    thresholdOrTriggerEn: 'U.S. persons operating a foreign disregarded entity or foreign branch.',
    thresholdOrTriggerBn: 'বিদেশে একক মালিকানাধীন ডিসরিগার্ডেড ব্যবসা বা শাখা পরিচালনা করলে।',
  },
  {
    id: 'intl-3520',
    formCode: 'Forms 3520 / 3520-A',
    purposeEn: 'Certain foreign trust transactions and large foreign gifts/inheritances',
    purposeBn: 'বিদেশি ট্রাস্ট ও বড় বিদেশি উপহার/উত্তরাধিকার',
    thresholdOrTriggerEn: 'Information return ONLY (e.g., receiving >$100,000 gift/inheritance from a nonresident alien individual — penalty if missed!).',
    thresholdOrTriggerBn: 'বিদেশি ট্রাস্ট লেনদেন বা অনাবাসী বিদেশি ব্যক্তির কাছ থেকে $100,000-এর বেশি উপহার/উত্তরাধিকার পেলে।',
  },
  {
    id: 'intl-8621',
    formCode: 'Form 8621 (PFIC)',
    purposeEn: 'Passive Foreign Investment Companies (e.g., foreign mutual funds / ETFs)',
    purposeBn: 'বিদেশি মিউচুয়াল ফান্ড বা প্যাসিভ বিনিয়োগ কোম্পানি (PFIC)',
    thresholdOrTriggerEn: 'U.S. shareholders owning foreign mutual funds or pooled investment trusts often face harsh PFIC rules.',
    thresholdOrTriggerBn: 'বিদেশি মিউচুয়াল ফান্ড/ETF কিনলে প্রায়ই জটিল PFIC নিয়ম ও Form 8621 প্রযোজ্য হয়।',
  },
  {
    id: 'intl-8833',
    formCode: 'Form 8833',
    purposeEn: 'Treaty-based return position disclosure',
    purposeBn: 'ট্যাক্স ট্রিটি ভিত্তিক অবস্থান ঘোষণা',
    thresholdOrTriggerEn: 'Required when claiming a U.S. tax treaty overrides or modifies an Internal Revenue Code rule.',
    thresholdOrTriggerBn: 'U.S. আইন পরিবর্তন করে কোনো দ্বিপাক্ষিক ট্যাক্স ট্রিটির সুবিধা নিলে।',
  },
  {
    id: 'intl-8992',
    formCode: 'Forms 8992 / 8993',
    purposeEn: 'Foreign corporation income calculations (Section 951A / GILTI & Sec. 250)',
    purposeBn: 'বিদেশি কর্পোরেশন আয় হিসাব (GILTI / Section 951A)',
    thresholdOrTriggerEn: 'U.S. shareholders of Controlled Foreign Corporations computing Section 951A inclusions.',
    thresholdOrTriggerBn: 'CFC শেয়ারহোল্ডারদের Section 951A আয় হিসাবের জন্য।',
  },
];

export const FOREIGN_2026_DEADLINES: ForeignDeadlineRow[] = [
  {
    particularsEn: 'Regular Form 1040 filing & payment deadline',
    particularsBn: 'সাধারণ Form 1040 ফাইল ও ট্যাক্স পরিশোধের শেষ তারিখ',
    deadline2026: 'April 15, 2027',
    detailEn: 'An extension to file does NOT extend the time to pay — unpaid tax accrues interest starting after April 15, 2027.',
    detailBn: 'এক্সটেনশন নিলেও ট্যাক্স দেওয়ার সময় বাড়ে না; ১৫ এপ্রিল ২০২৭-এর পর বকেয়া থাকলে সুদ শুরু হয়।',
  },
  {
    particularsEn: 'Automatic 2-month extension for eligible taxpayers living abroad',
    particularsBn: 'বিদেশে বসবাসরত যোগ্য করদাতাদের অটোমেটিক ২ মাস সময় বৃদ্ধি',
    deadline2026: 'June 15, 2027',
    detailEn: 'Must attach statement showing foreign tax home/residency abroad on the regular due date; interest on unpaid tax STILL runs from April 15!',
    detailBn: '১৫ এপ্রিল বিদেশে থাকলে অটোমেটিক ১৫ জুন পর্যন্ত ফাইল করার সময় মেলে (তবে বকেয়া ট্যাক্সে সুদ ১৫ এপ্রিল থেকেই গুনতে হয়)।',
  },
  {
    particularsEn: 'Extended filing deadline (Form 4868)',
    particularsBn: 'Form 4868 দিয়ে বর্ধিত শেষ তারিখ',
    deadline2026: 'October 15, 2027',
    detailEn: 'Standard 6-month filing extension for taxpayers worldwide (and FBAR automatic Oct 15 extension).',
    detailBn: 'বিশ্বজুড়ে সব করদাতার জন্য ১৫ অক্টোবর পর্যন্ত ফাইল করার বর্ধিত সময়।',
  },
  {
    particularsEn: 'Additional time to qualify for FEIE (330 days / Bona Fide period)',
    particularsBn: 'FEIE-র ৩৩০ দিন/১ বছর পূর্ণ করার জন্য বাড়তি সময়',
    deadline2026: 'Form 2350 (if eligible)',
    detailEn: 'Used when a taxpayer moved abroad late in 2026 and needs extra time past Oct 15 to finish the 330-day or 12-month qualifying period.',
    detailBn: '২০২৬-এর শেষ দিকে বিদেশে গেলে ৩৩০ দিনের টেস্ট পূর্ণ হওয়ার পর রিটার্ন ফাইল করার জন্য Form 2350 দিয়ে সময় নেওয়া যায়।',
  },
];

export const FOREIGN_10_MISTAKES: CommonMistakeRow[] = [
  {
    no: 1,
    mistakeEn: 'Excluding foreign bank interest using FEIE (Form 2555)',
    mistakeBn: 'বিদেশি ব্যাংকের সুদ FEIE দিয়ে বাদ দেওয়ার চেষ্টা',
    correctEn: 'Bank interest, dividends, pensions & passive rentals generally do NOT qualify for FEIE.',
    correctBn: 'সুদ, ডিভিডেন্ড ও প্যাসিভ আয়ে FEIE মেলে না—শুধু অর্জিত আয়ে মেলে।',
  },
  {
    no: 2,
    mistakeEn: 'Claiming FTC (Form 1116) on income excluded under Form 2555',
    mistakeBn: 'Form 2555-এ বাদ দেওয়া আয়ের বিদেশি ট্যাক্স দিয়ে FTC নেওয়া',
    correctEn: 'Zero double dipping: scale down foreign taxes allocable to excluded FEIE income.',
    correctBn: 'বাদ দেওয়া আয়ের আনুপাতিক বিদেশি ট্যাক্স দিয়ে Form 1116 ক্রেডিট নেওয়া নিষিদ্ধ।',
  },
  {
    no: 3,
    mistakeEn: 'Claiming the full $132,900 FEIE limit for a partial qualifying year',
    mistakeBn: 'বছরের আংশিক সময় বিদেশে থেকেও পুরো $132,900 বাদ দেওয়া',
    correctEn: 'Prorate the $132,900 cap based on exact qualifying days within 2026.',
    correctBn: 'পুরো ৩৬৫ দিন যোগ্য না হলে দিনের অনুপাতে সীমা কমবে।',
  },
  {
    no: 4,
    mistakeEn: 'Assuming a foreign employer or foreign bank deposit means foreign-source salary',
    mistakeBn: 'বিদেশি কোম্পানি বেতন দিলেই বা বিদেশি ব্যাংকে টাকা ঢুকলেই FEIE পাওয়া যাবে ভাবা',
    correctEn: 'Check where the employee PHYSICALLY sat while performing the work (work in Texas = U.S. source!).',
    correctBn: 'শারীরিকভাবে কোথায় বসে কাজ করেছেন তা দেখুন (আমেরিকায় বসে করলে U.S. আয়)।',
  },
  {
    no: 5,
    mistakeEn: 'Combining all foreign taxes onto a single Form 1116',
    mistakeBn: 'সব ধরনের বিদেশি ট্যাক্স একই Form 1116-এ মিশিয়ে দেওয়া',
    correctEn: 'Prepare SEPARATE Forms 1116 for Passive, General, Foreign Branch, Treaty, and 951A categories.',
    correctBn: 'Passive, General ও Foreign Branch ক্যাটাগরির জন্য আলাদা আলাদা Form 1116 তৈরি করুন।',
  },
  {
    no: 6,
    mistakeEn: 'Assuming FEIE eliminates 15.3% Self-Employment tax',
    mistakeBn: 'FEIE নিলে ফ্রিল্যান্সারদের Self-Employment ট্যাক্সও মাফ হবে ভাবা',
    correctEn: 'Calculate Schedule SE tax separately on full net profit (unless exempt via Totalization Agreement).',
    correctBn: 'FEIE শুধু ইনকাম ট্যাক্স বাদ দেয়; Schedule SE ট্যাক্স আলাদাভাবে হিসাব করতেই হবে।',
  },
  {
    no: 7,
    mistakeEn: 'Applying regular bottom 10%/12% tax brackets to unexcluded income after FEIE',
    mistakeBn: 'FEIE বাদ দিয়ে অবশিষ্ট আয়ে ১০%/১২% রেটে ট্যাক্স ধরা',
    correctEn: 'Use the IRS Foreign Earned Income Tax Worksheet (Tax-Stacking Rule!).',
    correctBn: 'সর্বদা IRS Foreign Earned Income Tax Worksheet (Tax-Stacking) ব্যবহার করুন।',
  },
  {
    no: 8,
    mistakeEn: 'Claiming every foreign government payment (VAT, property tax, refunded tax) on Form 1116',
    mistakeBn: 'বিদেশি VAT, প্রোপার্টি ট্যাক্স বা রিফান্ড পাওয়া ট্যাক্স FTC-তে বসানো',
    correctEn: 'Confirm the levy is an actual net income tax and subtract any foreign tax refunds received.',
    correctBn: 'কেবল নিট ইনকাম ট্যাক্সই যোগ্য; রিফান্ড, VAT ও প্রোপার্টি ট্যাক্স বাদ যাবে।',
  },
  {
    no: 9,
    mistakeEn: 'Forgetting unused FTC carrybacks (1 yr) and carryforwards (10 yrs)',
    mistakeBn: 'আগের বা বর্তমান বছরের অতিরিক্ত অব্যবহৃত FTC ক্যারীওভার ভুলে যাওয়া',
    correctEn: 'Track unused credits year-by-year and separately per Form 1116 category.',
    correctBn: 'প্রতিটি ক্যাটাগরির ১ বছর ব্যাক ও ১০ বছর ফরওয়ার্ড ক্যারীওভার শিডিউল সংরক্ষণ করুন।',
  },
  {
    no: 10,
    mistakeEn: 'Ignoring FBAR (FinCEN 114) and Form 8938 when claiming FEIE or filing 1040',
    mistakeBn: '1040 বা FEIE ফাইল করলেই FBAR / Form 8938 লাগবে না মনে করা',
    correctEn: 'Review foreign bank/asset thresholds ($10k FBAR / $50k+ Form 8938) independently — $0 tax does NOT exempt FBAR!',
    correctBn: 'ট্যাক্স $0 হলেও মোট বিদেশি অ্যাকাউন্ট >$10,000 হলেই FBAR বাধ্যতামূলক।',
  },
];

export const CLIENT_DOCUMENT_REQUEST_LIST = [
  { en: 'Prior-year Form 1040, Form 2555, and Form 1116, if applicable.', bn: 'পূর্ববর্তী বছরের Form 1040, Form 2555 এবং Form 1116।' },
  { en: 'Foreign salary statements and annual payroll summaries.', bn: 'বিদেশি বেতনের স্লিপ ও বার্ষিক পেরোল সামারি।' },
  { en: 'Foreign employer information and exact employment dates.', bn: 'বিদেশি নিয়োগকর্তার তথ্য ও চাকরির শুরু/শেষের তারিখ।' },
  { en: 'Travel history, including exact U.S. entry and exit dates (passport stamps / I-94).', bn: 'আমেরিকায় প্রবেশ ও প্রস্থানের সঠিক তারিখসহ ভ্রমণ ইতিহাস।' },
  { en: 'Foreign income tax returns and tax withholding certificates.', bn: 'বিদেশি ইনকাম ট্যাক্স রিটার্ন ও ট্যাক্স কাটার (Withholding) সনদ।' },
  { en: 'Foreign tax payment receipts and any foreign tax refund records.', bn: 'বিদেশি ট্যাক্স জমার রসিদ এবং রিফান্ড পাওয়া রেকর্ড।' },
  { en: 'Foreign bank statements and annual interest summaries.', bn: 'বিদেশি ব্যাংক স্টেটমেন্ট ও বার্ষিক সুদের হিসাব।' },
  { en: 'Foreign rental income and property expense details.', bn: 'বিদেশি বাড়ি ভাড়া আয় ও খরচের হিসাব।' },
  { en: 'Foreign business / freelance income and expense ledgers.', bn: 'বিদেশি ব্যবসা বা ফ্রিল্যান্স আয়ের ও খরচের খাতা।' },
  { en: 'Foreign housing rent lease and utility records (excluding phone).', bn: 'বিদেশি বাসা ভাড়া ও ইউটিলিটি খরচের রসিদ (টেলিফোন বাদে)।' },
  { en: 'Prior-year Foreign Tax Credit carryover schedules (by category).', bn: 'পূর্ববর্তী বছরের অব্যবহৃত FTC ক্যারীওভার শিডিউল।' },
  { en: 'Maximum balance records for ALL foreign financial accounts (for FBAR $10k & Form 8938 checks).', bn: 'বছরের সর্বোচ্চ ব্যালেন্সসহ সব বিদেশি ব্যাংক ও বিনিয়োগ অ্যাকাউন্টের তথ্য (FBAR/8938)।' },
];

export const EA_FINAL_COMPARISON_METHODS = {
  options: [
    {
      option: 'Option 1 — FEIE (Form 2555)',
      descEn: 'Exclude qualifying foreign earned income (up to $132,900) and claim any eligible housing exclusion/deduction.',
      descBn: 'Form 2555 দিয়ে যোগ্য বিদেশি কর্মসংস্থান আয় ($132,900 পর্যন্ত) ও আবাসন ছাড় বাদ দেওয়া।',
    },
    {
      option: 'Option 2 — FTC (Form 1116)',
      descEn: 'Report worldwide income and claim qualifying foreign income taxes on Form 1116 WITHOUT claiming FEIE (preserving ACTC, EITC, IRA & FTC carryovers).',
      descBn: 'FEIE না নিয়ে Form 1116 দিয়ে বিদেশি ট্যাক্স ক্রেডিট নেওয়া (উচ্চ-ট্যাক্সের দেশ ও ACTC/EITC থাকলে এটি প্রায়ই লাভজনক)।',
    },
    {
      option: 'Option 3 — Combined Method (Form 2555 + Form 1116)',
      descEn: 'Use FEIE for qualifying foreign earned income (e.g., $100k foreign salary) AND FTC for separate non-excluded foreign income (e.g., $15k foreign bank interest with $2k tax).',
      descBn: 'কর্মসংস্থানের আয়ে FEIE এবং ভিন্ন প্যাসিভ আয়ে (যেমন ব্যাংক সুদ/ডিভিডেন্ড) FTC একসাথে ব্যবহার করা।',
    },
  ],
  checklistEn: [
    'Total U.S. income tax (with Tax-Stacking Worksheet)',
    'Total foreign income taxes paid',
    'Available deductions & credits (EITC, ACTC, IRA eligibility)',
    'Self-employment tax (Schedule SE 15.3%)',
    'Unused FTC carryovers (1 yr back / 10 yrs forward) & 5-year FEIE revocation rule',
  ],
  checklistBn: [
    'মোট U.S. ইনকাম ট্যাক্স (Tax-Stacking ওয়ার্কশিটসহ)',
    'বিদেশে পরিশোধিত মোট ইনকাম ট্যাক্স',
    'EITC, রিফান্ডেবল ACTC ও IRA সুযোগ',
    'Schedule SE (১৫.৩% স্ব-কর্মসংস্থান ট্যাক্স)',
    'অব্যবহৃত FTC ক্যারীওভার এবং ৫ বছরের FEIE প্রত্যাহার নিষেধাজ্ঞা',
  ],
  goldenRuleEn:
    'Do not choose a method only because it gives the largest income exclusion or largest foreign tax credit — compare the COMPLETE bottom-line overall tax result!',
  goldenRuleBn:
    'কেবল বড় ছাড় বা বড় ক্রেডিট দেখেই পদ্ধতি বেছে নেবেন না — পুরো রিটার্নের নিট ট্যাক্স ও রিফান্ড তুলনা করে চূড়ান্ত সিদ্ধান্ত নিন!',
  traineeTakeawaysEn: [
    'Form 2555 = Foreign Earned Income Exclusion ($132,900 max in 2026 → Schedule 1 Line 8d).',
    'Form 1116 = Foreign Tax Credit (Schedule 3 Line 1).',
    'FEIE generally applies ONLY to earned income from physically working abroad.',
    'Foreign bank interest, dividends, pensions, and passive rentals generally do NOT qualify for FEIE.',
    'A taxpayer does NOT need to live abroad to claim FTC (e.g., Texas resident with Bangladesh bank tax).',
    'Foreign taxes allocable to FEIE-excluded income CANNOT be claimed as FTC.',
    'Report gross foreign income in its proper place on Form 1040 / Schedule B / C / D / E FIRST.',
    'Always check FBAR (FinCEN 114 > $10k), Form 8938, Form 3520, Form 5471 & other international reporting forms.',
  ],
  traineeTakeawaysBn: [
    '১. Form 2555 = বিদেশি অর্জিত আয়ের ছাড় ($132,900 সর্বোচ্চ → Sch 1 Line 8d)।',
    '২. Form 1116 = ফরেন ট্যাক্স ক্রেডিট (Sch 3 Line 1)।',
    '৩. FEIE কেবল বিদেশে কাজ করে অর্জিত আয়ে প্রযোজ্য।',
    '৪. বিদেশি ব্যাংক সুদ ও ডিভিডেন্ডে FEIE মেলে না।',
    '৫. FTC পেতে বিদেশে থাকা বাধ্যতামূলক নয় (আমেরিকায় থেকেও পাওয়া যায়)।',
    '৬. FEIE দিয়ে বাদ দেওয়া আয়ের ওপর FTC নেওয়া যায় না।',
    '৭. আগে Form 1040-এর সঠিক লাইনে পুরো বিদেশি আয় বসাতে হবে।',
    '৮. ট্যাক্স $0 হলেও FBAR ($10k+), Form 8938 ও অন্যান্য আন্তর্জাতিক ফর্ম সবসময় যাচাই করবেন।',
  ],
  irsReferences: [
    'IRS Form 2555 – Foreign Earned Income',
    'IRS Instructions for Form 2555',
    'IRS Form 1116 – Foreign Tax Credit',
    'IRS Publication 514 – Foreign Tax Credit for Individuals',
    'IRS Publication 54 – Tax Guide for U.S. Citizens and Resident Aliens Abroad',
  ],
};
