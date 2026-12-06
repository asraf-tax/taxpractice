export interface Schedule1Part2LineItem {
  id: string;
  lineNumber: string;
  titleEn: string;
  titleBn: string;
  category: 'Core Adjustment' | 'Self-Employed' | 'Retirement & Education' | 'Special / Info Only';
  shortHookEn: string;
  shortHookBn: string;
  whoQualifiesEn: string[];
  whoQualifiesBn: string;
  commonDocsEn: string[];
  keyRulesEn: string[];
  keyRulesBn: string;
  exampleEn?: string;
  exampleBn?: string;
  proSeriesTipEn: string;
  proSeriesTipBn: string;
  subItems?: {
    subLine: string;
    descriptionEn: string;
    descriptionBn: string;
  }[];
  termNotes?: {
    term: string;
    meaningEn: string;
    meaningBn: string;
  }[];
}

export interface Part2DocMapRow {
  adjustmentEn: string;
  adjustmentBn: string;
  line: string;
  commonDocument: string;
}

export interface Part2InterviewRow {
  questionEn: string;
  questionBn: string;
  lineRef: string;
  whatToCollectEn: string;
}

export const PART2_OVERVIEW_FACTS = {
  formulaEn: 'Gross Income (Form 1040 Line 9) − Adjustments to Income (Schedule 1, Line 26 → Form 1040 Line 10) = Adjusted Gross Income (AGI, Form 1040 Line 11)',
  formulaBn:
    'মোট আয় (Form 1040 Line 9) − Adjustments to Income (Schedule 1 Line 26 → Form 1040 Line 10) = Adjusted Gross Income বা AGI (Form 1040 Line 11)।',
  whyItMattersEn: [
    'Commonly called Above-the-Line Deductions because they reduce Gross Income before AGI is calculated — available even if you take the Standard Deduction.',
    'A lower AGI reduces taxable income and overall tax liability.',
    'A lower AGI increases eligibility or phase-out room for Education Credits, Traditional IRA deductions, Child Tax Credit phase-outs, Premium Tax Credit, and other income-based tax benefits.',
  ],
  whyItMattersBn:
    'এগুলোকে Above-the-Line Deduction বলা হয় কারণ Standard বা Itemized যা-ই নিন না কেন, এগুলো AGI কমিয়ে দেয়। AGI কমলে ট্যাক্স যেমন কমে, তেমনি Education Credit, IRA Deduction, Child Tax Credit ও Premium Tax Credit পাওয়ার সুযোগ বাড়ে।',
};

export const SCHEDULE_1_PART_2_LINES: Schedule1Part2LineItem[] = [
  {
    id: 'p2-line-11',
    lineNumber: 'Line 11',
    titleEn: 'Educator Expenses',
    titleBn: 'শিক্ষকদের শ্রেণিকক্ষের খরচ (Educator Expenses)',
    category: 'Core Adjustment',
    shortHookEn: 'Up to $300 per eligible K–12 teacher/counselor/principal/aide for unreimbursed classroom supplies & computer gear.',
    shortHookBn: 'যোগ্য K–12 শিক্ষক, কাউন্সেলর, প্রিন্সিপাল বা ক্লাসরুম এইডের নিজ পকেটের ক্লাসরুম সামগ্রীর খরচ (রিইমবার্সড অংশ বাদে)।',
    whoQualifiesEn: [
      'Eligible teachers, instructors, counselors, principals, or classroom aides working in a qualified K–12 school (900+ hours rule).',
    ],
    whoQualifiesBn: 'যোগ্য K–12 স্কুলের শিক্ষক, ইনস্ট্রাক্টর, কাউন্সেলর, প্রিন্সিপাল অথবা ক্লাসরুম এইড।',
    commonDocsEn: ['Store receipts', 'School reimbursement records'],
    keyRulesEn: [
      'Covers books, classroom supplies, educational materials, and computer equipment used in the classroom.',
      'Only qualified unreimbursed educator expenses are deductible (never claim expenses reimbursed by the school).',
      'Claimed above the line on Schedule 1 Line 11 regardless of whether the educator itemizes.',
    ],
    keyRulesBn:
      'বই, ক্লাসরুম সাপ্লাই, শিক্ষামূলক উপকরণ এবং ক্লাসরুমে ব্যবহৃত কম্পিউটার সরঞ্জাম গণ্য হয়। কেবল স্কুল থেকে ফেরত না পাওয়া (Unreimbursed) খরচই বাদ দেওয়া যায়।',
    exampleEn:
      'A K–12 high school teacher buys $420 of classroom books and software without school reimbursement; claim the allowable statutory cap on Line 11 ($300 per educator; up to $600 if MFJ and both spouses are eligible educators).',
    exampleBn:
      'একজন K–12 শিক্ষক নিজের টাকায় $420-এর বই ও ক্লাসরুম সাপ্লাই কিনলে স্কুল থেকে ফেরত না পাওয়া অংশ সীমা অনুযায়ী Line 11-এ বসাতে পারবেন।',
    proSeriesTipEn: 'In ProSeries, confirm the client teaches K–12 (not college/preschool) and subtract any school reimbursements before entering Line 11.',
    proSeriesTipBn: 'ProSeries-এ নিশ্চিত হোন ক্লায়েন্ট K–12 স্কুলের শিক্ষক (কলেজ নয়) এবং স্কুল থেকে পাওয়া রিইমবার্সমেন্ট বাদ দিয়েছেন।',
    termNotes: [
      {
        term: 'K–12 School',
        meaningEn: 'Kindergarten through 12th Grade in the U.S. school system (elementary, middle & high school, roughly ages 5–18). Preschool/daycare and college/university instructors do NOT qualify.',
        meaningBn: 'আমেরিকায় K–12 বলতে কিন্ডারগার্টেন থেকে ১২শ শ্রেণি (প্রাথমিক, মাধ্যমিক ও উচ্চ মাধ্যমিক স্কুল, বয়স ~৫–১৮ বছর) বোঝায়। প্রি-স্কুল/ডে-কেয়ার বা কলেজ/বিশ্ববিদ্যালয়ের শিক্ষকরা এখানে গণ্য হন না।',
      },
      {
        term: '900+ Hours Rule',
        meaningEn: 'The educator must work at least 900 hours during a school year in a state-certified elementary or secondary school.',
        meaningBn: 'যোগ্য হতে শিক্ষাবর্ষে অন্তত ৯০০ ঘণ্টা অনুমোদিত K–12 স্কুলে কাজ করতে হবে।',
      },
      {
        term: 'Unreimbursed Expenses',
        meaningEn: 'Only out-of-pocket spending that the school or employer did NOT pay back to the educator.',
        meaningBn: 'নিজের পকেটের সেই খরচ যা স্কুল থেকে ফেরত (রিইমবার্স) পাওয়া যায়নি।',
      },
    ],
  },
  {
    id: 'p2-line-12',
    lineNumber: 'Line 12',
    titleEn: 'Certain Business Expenses of Reservists, Performing Artists & Fee-Basis Govt Officials',
    titleBn: 'রিজার্ভিস্ট, পারফর্মিং আর্টিস্ট ও ফি-ভিত্তিক সরকারি কর্মকর্তার ব্যবসার খরচ (Form 2106)',
    category: 'Special / Info Only',
    shortHookEn: 'Requires Form 2106 — applies ONLY to Armed Forces Reservists, Qualified Performing Artists, and Fee-Basis Officials.',
    shortHookBn: 'Form 2106 সংযুক্ত করতে হয়—শুধু Armed Forces Reservists, Qualified Performing Artists ও Fee-Basis স্টেট/লোকাল সরকারি কর্মকর্তার জন্য।',
    whoQualifiesEn: [
      'Armed Forces Reservists (travel >100 miles from home).',
      'Qualified Performing Artists.',
      'Fee-Basis State or Local Government Officials.',
    ],
    whoQualifiesBn: 'সশস্ত্র বাহিনীর রিজার্ভিস্ট, যোগ্য পারফর্মিং আর্টিস্ট এবং ফি-ভিত্তিক স্টেট/লোকাল সরকারি কর্মকর্তা।',
    commonDocsEn: ['Form 2106', 'Expense receipts', 'Employer / assignment records'],
    keyRulesEn: [
      'Applies only to these three specific categories and is uncommon for regular W-2 employees.',
      'Requires attaching Form 2106 (Employee Business Expenses) to Form 1040.',
    ],
    keyRulesBn:
      'সাধারণ W-2 চাকরিজীবীরা কর্মক্ষেত্রের খরচ ফেডারেল রিটার্নে বাদ দিতে পারেন না; কেবল এই ৩টি বিশেষ শ্রেণির ক্ষেত্রেই Form 2106 দিয়ে Line 12-তে বাদ দেওয়া যায়।',
    proSeriesTipEn: 'Verify the taxpayer fits one of the 3 statutory Form 2106 Line 12 groups before allowing any W-2 employee business expense on Form 1040.',
    proSeriesTipBn: 'সাধারণ W-2 কর্মচারীর খরচ ভুল করে Form 2106 দিয়ে Line 12-তে বসাবেন না—শুধু ৩টি অনুমোদিত শ্রেণিতেই প্রযোজ্য।',
    termNotes: [
      {
        term: 'Armed Forces Reservist',
        meaningEn: 'Part-time military reserve or National Guard members traveling more than 100 miles away from home for reserve duty.',
        meaningBn: 'সশস্ত্র বাহিনীর রিজার্ভ বা ন্যাশনাল গার্ডের সদস্য যাঁরা ডিউটির জন্য বাসা থেকে ১০০ মাইলের বেশি দূরে ভ্রমণ করেন।',
      },
      {
        term: 'Qualified Performing Artist',
        meaningEn: 'Actors, musicians, or dancers who worked for 2+ employers in the performing arts, had expenses >10% of performing income, and AGI <= $16,000 before expenses.',
        meaningBn: 'কমপক্ষে ২টি প্রতিষ্ঠানে পারফর্ম করা এবং কঠোর নিম্ন-আয় (AGI <= $16,000) শর্ত পূরণকারী অভিনয়/সংগীতশিল্পী।',
      },
      {
        term: 'Fee-Basis Govt Official',
        meaningEn: 'State or local public officials paid wholly or partly via fees collected for individual services (rather than a fixed government salary).',
        meaningBn: 'নির্দিষ্ট সরকারি বেতনের বদলে প্রতিটি কাজের ফির (Fee basis) বিনিময়ে আয় করা স্টেট বা লোকাল সরকারি কর্মকর্তা।',
      },
    ],
  },
  {
    id: 'p2-line-13',
    lineNumber: 'Line 13',
    titleEn: 'Health Savings Account (HSA) Deduction',
    titleBn: 'হেলথ সেভিংস অ্যাকাউন্ট (HSA) ডিডাকশন (Form 8889)',
    category: 'Core Adjustment',
    shortHookEn: 'Attach Form 8889; deduct eligible direct HSA contributions only — NEVER double-deduct W-2 Box 12 Code W.',
    shortHookBn: 'Form 8889 সংযুক্ত হয়; শুধু নিজের জমা দেওয়া যোগ্য HSA অবদান বাদ যায়—W-2 Box 12 Code W পুনরায় বাদ দেবেন না!',
    whoQualifiesEn: [
      'Taxpayers covered by an eligible High-Deductible Health Plan (HDHP) who contribute personally to an HSA.',
    ],
    whoQualifiesBn: 'যোগ্য HDHP হেলথ প্ল্যানের আওতায় নিজের HSA অ্যাকাউন্টে সরাসরি অবদান রাখা করদাতা।',
    commonDocsEn: ['Form 5498-SA', 'Form 1099-SA', 'Direct contribution records', 'W-2 Box 12 Code W (employer/cafeteria records)'],
    keyRulesEn: [
      'Only eligible HSA contributions made out-of-pocket (not already excluded via payroll Box 12 Code W) are deductible on Line 13 via Form 8889.',
      'Even if only employer/payroll Code W contributions exist ($0 deduction on Line 13), Form 8889 must still be completed.',
    ],
    keyRulesBn:
      'কর্মক্ষেত্রের বেতন থেকে কাটা (W-2 Box 12 Code W) HSA টাকা আগেই Box 1 থেকে বাদ থাকে—তাই Line 13-এ শুধু নিজের পকেট থেকে জমা দেওয়া যোগ্য অংশই ডিডাক্ট করা যায়।',
    exampleEn:
      'Client has W-2 Box 12 Code W = $2,500 and also contributes $1,500 directly from personal savings to their HSA (individual HDHP). Only the $1,500 personal contribution deducts on Schedule 1 Line 13 via Form 8889.',
    exampleBn:
      'W-2 Box 12 Code W-তে $2,500 থাকলে এবং ক্লায়েন্ট নিজ ব্যাংক থেকে আরও $1,500 HSA-তে রাখলে, কেবল নিজ ব্যাংকের $1,500 Line 13-এ ডিডাকশন পাবেন।',
    proSeriesTipEn: 'In ProSeries, always open Form 8889 whenever Form 5498-SA, 1099-SA, or W-2 Code W is present so Line 13 and any Schedule 1 Line 8f taxable distribution match.',
    proSeriesTipBn: 'ProSeries-এ W-2 Code W, 5498-SA বা 1099-SA থাকলেই Form 8889 খুলুন যাতে ডাবল ডিডাকশন না হয়।',
    termNotes: [
      {
        term: 'HDHP (High-Deductible Health Plan)',
        meaningEn: 'Special health insurance with lower monthly premiums and higher annual deductibles — you MUST be enrolled in an HDHP to contribute to an HSA.',
        meaningBn: 'কম মাসিক প্রিমিয়াম কিন্তু বেশি বার্ষিক ডিডাক্টিবলযুক্ত বিশেষ হেলথ প্ল্যান—এটি থাকলেই কেবল HSA-তে টাকা রাখা যায়।',
      },
      {
        term: 'W-2 Box 12 Code W (Cafeteria Plan)',
        meaningEn: 'Employer HSA contributions plus pre-tax payroll deductions; already excluded from W-2 Box 1 wages, so NEVER deduct it again on Line 13.',
        meaningBn: 'বেতন থেকে প্রি-ট্যাক্স কাটা ও অফিসের দেওয়া HSA টাকা; এটি আগেই W-2 Box 1 থেকে বাদ থাকায় Line 13-এ দ্বিতীয়বার বাদ দেবেন না।',
      },
      {
        term: '5498-SA vs 1099-SA vs Form 8889',
        meaningEn: 'Form 5498-SA reports money put IN; Form 1099-SA reports money taken OUT; Form 8889 reconciles both on Form 1040.',
        meaningBn: '5498-SA হলো অ্যাকাউন্টে জমা (IN), 1099-SA হলো উত্তোলন (OUT), আর Form 8889 দিয়ে রিটার্নে দুটোই হিসাব করা হয়।',
      },
    ],
  },
  {
    id: 'p2-line-14',
    lineNumber: 'Line 14',
    titleEn: 'Moving Expenses for Members of the Armed Forces (Form 3903)',
    titleBn: 'সশস্ত্র বাহিনীর সদস্যদের স্থানান্তর খরচ (Form 3903)',
    category: 'Special / Info Only',
    shortHookEn: 'Civilian moving expenses are NOT deductible; strictly for active-duty U.S. Armed Forces (& intelligence community) on orders.',
    shortHookBn: 'সাধারণ নাগরিকদের বাসা/চাকরি বদলের খরচ বাদ যায় না; কেবল সামরিক আদেশে স্থানান্তরিত অ্যাক্টিভ-ডিউটি Armed Forces সদস্যদের জন্য (Form 3903)।',
    whoQualifiesEn: [
      'Active-duty members of the U.S. Armed Forces (and specified intelligence community members per 2026 Schedule 1) moving due to military orders for a permanent change of station.',
    ],
    whoQualifiesBn: 'স্থায়ী সামরিক আদেশে (Military Orders) স্থানান্তরিত অ্যাক্টিভ-ডিউটি U.S. Armed Forces সদস্য।',
    commonDocsEn: ['Military PCS orders', 'Moving & storage expense receipts', 'Form 3903'],
    keyRulesEn: [
      'Attach Form 3903. Note the 2026 Schedule 1 Line 14 checkbox: "If claiming only storage fees (see instructions), check here."',
      'Moving expenses for regular civilian job relocations remain nondeductible on federal Form 1040.',
    ],
    keyRulesBn:
      'Form 3903 সংযুক্ত করতে হয়। কেবল স্টোরেজ ফি (storage fees) ক্লেম করলে Line 14-এর নির্দিষ্ট বক্সে টিক দিতে হয়। সাধারণ কর্মজীবীদের জন্য প্রযোজ্য নয়।',
    proSeriesTipEn: 'Confirm military orders before activating Form 3903; reject civilian moving receipts unless a state return specifically allows them.',
    proSeriesTipBn: 'সামরিক অর্ডার (Military orders) না থাকলে Form 3903 ব্যবহার করবেন না।',
    termNotes: [
      {
        term: 'PCS (Permanent Change of Station) Orders',
        meaningEn: 'Official U.S. military relocation orders permanently transferring an active-duty member to a new base/post (regular civilian job relocations get $0 federally).',
        meaningBn: 'অ্যাক্টিভ-ডিউটি সামরিক সদস্যদের স্থায়ীভাবে নতুন স্থানে বদলির সরকারি আদেশ। সাধারণ নাগরিকদের চাকরি বদলের মুভিং খরচ ফেডারেল রিটার্নে বাদ যায় না।',
      },
      {
        term: '2026 "Storage Fees Only" Checkbox',
        meaningEn: 'New 2026 checkbox checked when an eligible military/intelligence member is deducting solely qualified storage costs under Form 3903.',
        meaningBn: '২০২৬-এর নতুন চেকবক্স—যখন যোগ্য সামরিক/গোয়েন্দা সদস্য কেবল মালামাল স্টোরেজ করার ফি ক্লেম করেন।',
      },
    ],
  },
  {
    id: 'p2-line-15',
    lineNumber: 'Line 15',
    titleEn: 'Deductible Part of Self-Employment Tax',
    titleBn: 'Self-Employment Tax-এর ৫০% ডিডাকশন (Schedule SE)',
    category: 'Self-Employed',
    shortHookEn: 'Automatic 50% deduction of Self-Employment Tax calculated on Schedule SE (for Sch C / Sch F / active K-1 1065).',
    shortHookBn: 'Schedule C, Schedule F বা 1065 K-1 (Box 14A) থেকে আসা মোট Self-Employment ট্যাক্সের অর্ধেক (৫০%) অটো Line 15-এ বাদ যায়।',
    whoQualifiesEn: [
      'Taxpayers with net Schedule C, Schedule F, or general/active Partnership Schedule K-1 (Box 14 Code A) self-employment earnings >= $400.',
    ],
    whoQualifiesBn: 'Schedule C, Schedule F অথবা Partnership K-1 থেকে করযোগ্য Self-Employment আয় (>= $400) থাকা করদাতা।',
    commonDocsEn: ['No separate form from client needed', 'Calculated automatically from Schedule SE'],
    keyRulesEn: [
      '50% of the total Self-Employment Tax (15.3% computed on 92.35% of net SE profit) is deductible as an above-the-line adjustment on Line 15.',
      'Reduces AGI, though it does not reduce Schedule SE tax itself.',
    ],
    keyRulesBn:
      'এর জন্য ক্লায়েন্টের বাড়তি কাগজের দরকার হয় না—Schedule SE-তে হিসাব হওয়া মোট SE ট্যাক্সের ৫০% স্বয়ংক্রিয়ভাবে Line 15-এ এসে AGI কমিয়ে দেয়।',
    exampleEn:
      'Client has $50,000 net Schedule C profit → taxable SE base $46,175 (92.35%) → SE tax ~$7,065 → $3,533 (50%) automatically flows to Schedule 1 Line 15.',
    exampleBn:
      'Schedule C নিট লাভ $50,000 হলে Schedule SE ট্যাক্স হয় ~$7,065 এবং তার ৫০% ($3,533) অটো Schedule 1 Line 15-এ ডিডাকশন হয়।',
    proSeriesTipEn: 'Never manually override Line 15 in ProSeries — link Schedule C/F/K-1 Box 14A properly so Schedule SE feeds Line 15 automatically.',
    proSeriesTipBn: 'ProSeries-এ Line 15 হাতে বসাবেন না; Schedule SE ঠিক থাকলে এটি অটোমেটিক চলে আসে।',
    termNotes: [
      {
        term: '15.3% SE Tax on 92.35% Base',
        meaningEn: 'Self-employed owners pay both employee and employer FICA (12.4% Social Security + 2.9% Medicare = 15.3%) calculated on 92.35% of net business profit on Schedule SE.',
        meaningBn: 'নিজ ব্যবসায় মালিক ও কর্মচারী দুই পক্ষের FICA ট্যাক্স (১৫.৩%) একসাথে Schedule SE-তে নিট লাভের ৯২.৩৫%-এর ওপর ধরা হয়।',
      },
      {
        term: 'Why 50% Deductible?',
        meaningEn: 'Regular corporations deduct the employer half of FICA as a business expense; Line 15 gives self-employed taxpayers that equivalent 50% income-tax adjustment.',
        meaningBn: 'বড় কোম্পানি যেমন নিয়োগকর্তার অর্ধেক FICA কর থেকে বাদ পায়, তেমনি স্ব-কর্মসংস্থিতরাও মোট SE ট্যাক্সের ৫০% Line 15-এ বাদ পান।',
      },
    ],
  },
  {
    id: 'p2-line-16',
    lineNumber: 'Line 16',
    titleEn: 'Self-Employed SEP, SIMPLE, and Qualified Retirement Plans',
    titleBn: 'স্ব-কর্মসংস্থিতদের SEP, SIMPLE ও Qualified রিটায়ারমেন্ট প্ল্যান',
    category: 'Self-Employed',
    shortHookEn: 'Self-employed owners deduct employer-side contributions to SEP IRA, SIMPLE IRA, or Solo 401(k)/Qualified plans.',
    shortHookBn: 'নিজে ব্যবসা করা করদাতারা SEP IRA, SIMPLE IRA বা Solo 401(k)-তে জমা দেওয়া অর্থ Line 16-এ ডিডাকশন পান (S-Corp হলে ব্যবসা ফর্মে যায়)।',
    whoQualifiesEn: [
      'Self-employed individuals (sole proprietors, Schedule C/F, partners) contributing to a SEP IRA, SIMPLE IRA, or Qualified Retirement Plan (e.g., Solo 401(k)).',
    ],
    whoQualifiesBn: 'SEP IRA, SIMPLE IRA বা Qualified রিটায়ারমেন্ট প্ল্যানে অবদান রাখা স্ব-কর্মসংস্থিত করদাতা।',
    commonDocsEn: ['Contribution statements', 'Financial institution / custodian records', 'Keogh/SEP worksheet'],
    keyRulesEn: [
      'Reduces taxable income and AGI; SEP IRA contributions can typically be funded up to the extended tax due date.',
      'Contribution limits depend on net SE profit after subtracting Line 15 (50% SE tax deduction).',
    ],
    keyRulesBn:
      'এই অবদান AGI ও করযোগ্য আয় কমায়। SEP IRA সাধারণত রিটার্নের এক্সটেনশন ডেট পর্যন্তও খোলা ও ফান্ড করা যায়।',
    proSeriesTipEn: 'Enter plan type & contribution in ProSeries Keogh/SEP/SIMPLE worksheet so the IRS net-SE-earnings cap calculates after Line 15.',
    proSeriesTipBn: 'ProSeries-এ Keogh/SEP/SIMPLE ওয়ার্কশিট ব্যবহার করলে Line 15 বাদ দেওয়ার পরের সঠিক সীমা অটো হিসাব হয়।',
    termNotes: [
      {
        term: 'SEP IRA vs SIMPLE IRA vs Solo 401(k)',
        meaningEn: 'SEP IRA = flexible high-limit plan openable until tax extension due date; SIMPLE IRA = small business <=100 staff; Solo 401(k)/Keogh = owner-only business with no full-time W-2 staff.',
        meaningBn: 'SEP IRA = এক্সটেনশন ডেট পর্যন্ত খোলা যায়; SIMPLE = ১০০-র কম কর্মীর ছোট ব্যবসা; Solo 401(k)/Keogh = কর্মচারীহীন একক মালিকের ব্যবসা।',
      },
      {
        term: 'Plan Custodian',
        meaningEn: 'The bank or brokerage firm (such as Fidelity, Vanguard, or Schwab) holding the retirement account and issuing annual contribution records.',
        meaningBn: 'যে ব্যাংক বা ব্রোকারেজ প্রতিষ্ঠান (যেমন Fidelity, Vanguard) রিটায়ারমেন্ট অ্যাকাউন্টটি পরিচালনা করে।',
      },
    ],
  },
  {
    id: 'p2-line-17',
    lineNumber: 'Line 17',
    titleEn: 'Self-Employed Health Insurance Deduction',
    titleBn: 'স্ব-কর্মসংস্থিতদের হেলথ ইনস্যুরেন্স ডিডাকশন',
    category: 'Self-Employed',
    shortHookEn: 'Deduct health/dental/long-term care premiums up to net business profit (no deduction for months eligible for employer-subsidized plan).',
    shortHookBn: 'নিজের ব্যবসার নিট লাভ থাকা সাপেক্ষে হেলথ/ডেন্টাল ইনস্যুরেন্স প্রিমিয়াম বাদ যায়—তবে চাকরিজীবী স্পাউস বা নিজ জবের প্রিমিয়াম প্ল্যানের যোগ্য মাসে নয়।',
    whoQualifiesEn: [
      'Self-employed taxpayers (Schedule C/F, >2% S-Corp shareholders via W-2, or active partners) paying health insurance premiums for themselves and their families.',
    ],
    whoQualifiesBn: 'নিজ ব্যবসা থেকে নিট লাভ থাকা করদাতা যাঁরা নিজের ও পরিবারের স্বাস্থ্য বিমা প্রিমিয়াম পরিশোধ করেছেন।',
    commonDocsEn: ['Insurance premium statements', 'Payment records', 'Form 1095-A (Marketplace)', 'Form 1095-B or 1095-C'],
    keyRulesEn: [
      'Limited to net earnings from the business under which the plan is established (cannot create or increase a business loss).',
      'Not allowed for any month the taxpayer was eligible to participate in a subsidized employer health plan (including a spouse’s employer plan).',
      'If covered via Marketplace (Form 1095-A), Line 17 interacts iteratively with the Premium Tax Credit (Form 8962).',
    ],
    keyRulesBn:
      'ব্যবসার নিট লাভের চেয়ে বেশি ডিডাকশন নেওয়া যায় না এবং Marketplace (Form 1095-A) থাকলে Premium Tax Credit (Form 8962)-এর সাথে একত্রে হিসাব হয়।',
    proSeriesTipEn: 'Whenever Form 1095-A appears with Schedule C profit, use ProSeries Self-Employed Health Insurance + Form 8962 worksheet carefully.',
    proSeriesTipBn: 'Form 1095-A ও Schedule C একসাথে থাকলে ProSeries-এ Form 8962-র সাথে সমন্বয় চেক করুন।',
    termNotes: [
      {
        term: 'Form 1095-A vs 1095-B / 1095-C',
        meaningEn: '1095-A = ACA Healthcare Marketplace (HealthCare.gov) plan triggering Form 8962 Premium Tax Credit; 1095-B = private/Medicaid coverage; 1095-C = large employer offer.',
        meaningBn: '1095-A হলো সরকারি Marketplace বিমা (যা থাকলে Form 8962 পূরণ করতে হয়); 1095-B হলো সাধারণ/Medicaid বিমা এবং 1095-C হলো বড় অফিসের অফার।',
      },
      {
        term: '>2% S-Corp Shareholder Rule',
        meaningEn: 'Owners of >2% of an S-Corporation deduct health insurance on Line 17 only if the S-Corp paid/reimbursed it and reported it in W-2 Box 1.',
        meaningBn: 'S-Corp-এর ২%-এর বেশি শেয়ারহোল্ডাররা প্রিমিয়াম W-2 Box 1-এ যোগ করে তারপর Line 17-এ ডিডাকশন নিতে পারেন।',
      },
    ],
  },
  {
    id: 'p2-line-18',
    lineNumber: 'Line 18',
    titleEn: 'Penalty on Early Withdrawal of Savings',
    titleBn: 'সময়ের আগে সেভিংস/CD ভাঙানোর জরিমানা (Form 1099-INT Box 2)',
    category: 'Core Adjustment',
    shortHookEn: 'Report FULL interest from Form 1099-INT Box 1 on Line 2b, then deduct Box 2 Early Withdrawal Penalty here on Line 18!',
    shortHookBn: 'Form 1099-INT-এর Box 1-এর পুরো সুদ আগে Line 2b-তে দেখিয়ে Box 2-এর জরিমানা (Early Withdrawal Penalty) এখানে Line 18-এ বাদ দেবেন!',
    whoQualifiesEn: [
      'Taxpayers who withdrew funds early from a Certificate of Deposit (CD) or time deposit and were charged a bank forfeiture penalty.',
    ],
    whoQualifiesBn: 'মেয়াদ পূর্ণ হওয়ার আগে Certificate of Deposit (CD) বা ব্যাংক ডিপোজিট ভেঙে ফেলায় জরিমানা দেওয়া করদাতা।',
    commonDocsEn: ['Form 1099-INT (Box 2 — Early withdrawal penalty)'],
    keyRulesEn: [
      'Do NOT net Box 2 directly against Box 1 interest on Schedule B — Form 1099-INT Box 1 must match IRS matching records, while Box 2 deducts on Schedule 1 Line 18.',
    ],
    keyRulesBn:
      'কখনোই Form 1099-INT Box 1 থেকে Box 2 মনে মনে বিয়োগ করে বসাবেন না; Box 1 পুরোটা Line 2b-তে রেখে Box 2 এখানে Line 18-এ আলাদাভাবে বাদ দিতে হয়।',
    exampleEn:
      'Bank issues Form 1099-INT showing Box 1 Interest = $1,200 and Box 2 Early Withdrawal Penalty = $250. Enter $1,200 on Form 1040 Line 2b and $250 on Schedule 1 Line 18.',
    exampleBn:
      'Form 1099-INT-এ Box 1 = $1,200 এবং Box 2 = $250 থাকলে, Line 2b-তে $1,200 দেখিয়ে Schedule 1 Line 18-এ $250 ডিডাকশন দেবেন।',
    proSeriesTipEn: 'Entering Form 1099-INT Box 2 in the Interest Worksheet automatically pushes the penalty onto Schedule 1 Line 18.',
    proSeriesTipBn: 'ProSeries-এ 1099-INT-এর Box 2 ঘরে এন্ট্রি করলে সফটওয়্যার অটো এটি Line 18-এ পাঠিয়ে দেয়।',
    termNotes: [
      {
        term: 'CD (Certificate of Deposit)',
        meaningEn: 'A fixed-term bank time deposit (e.g., 12-month or 5-year CD) that charges a forfeiture penalty if cashed out before maturity.',
        meaningBn: 'ব্যাংকের নির্দিষ্ট মেয়াদি ফিক্সড ডিপোজিট (CD), যা মেয়াদ শেষ হওয়ার আগে ভাঙলে ব্যাংক জরিমানা কাটে।',
      },
      {
        term: 'IRS Gross-Matching Rule',
        meaningEn: 'Banks send Box 1 to the IRS; reporting net (Box 1 − Box 2) on Line 2b causes IRS automated underreporter notices — report Box 1 in full and deduct Box 2 here.',
        meaningBn: 'IRS কম্পিউটার Box 1 মিলিয়ে দেখে—তাই Box 1 পুরোটা Line 2b-তে রেখে Box 2 আলাদাভাবে Line 18-এ বাদ দিতে হয়।',
      },
    ],
  },
  {
    id: 'p2-line-19',
    lineNumber: 'Line 19a / 19b / 19c',
    titleEn: 'Alimony Paid (+ Recipient SSN 19b & Agreement Date 19c)',
    titleBn: 'প্রদানকৃত অ্যালিমনি — Pre-2019 (19a টাকা, 19b SSN ও 19c তারিখ)',
    category: 'Special / Info Only',
    shortHookEn: 'ONLY agreements executed before Jan 1, 2019 qualify! Must enter Recipient SSN (19b) & Agreement Date (19c — info only, not added).',
    shortHookBn: 'কেবল ১ জানুয়ারি ২০১৯-এর আগে হওয়া ডিভোর্স চুক্তির Alimony-ই বাদ যায়! ১৯b-তে প্রাপকের SSN এবং ১৯c-তে তারিখ দেওয়া বাধ্যতামূলক।',
    whoQualifiesEn: [
      'Taxpayers paying qualified cash alimony under a divorce or separation instrument executed BEFORE January 1, 2019 (and not later modified to opt into TCJA post-2018 rules).',
    ],
    whoQualifiesBn: '১ জানুয়ারি ২০১৯-এর পূর্বে স্বাক্ষরিত ডিভোর্স/সেপারেশন চুক্তি অনুযায়ী নগদ Alimony পরিশোধকারী।',
    commonDocsEn: ['Divorce decree or separation agreement', 'Cancelled checks / payment records', 'Recipient SSN'],
    keyRulesEn: [
      'Line 19a: Dollar amount of qualifying pre-2019 alimony paid (post-2018 agreements are $0 deductible).',
      'Line 19b: Recipient’s SSN (REQUIRED — IRS will disallow deduction without valid recipient SSN).',
      'Line 19c: Date of original divorce or separation agreement (verification date ONLY — NEVER summed into Line 26).',
      'Child support and voluntary property settlements are NEVER deductible alimony.',
    ],
    keyRulesBn:
      '২০১৮-র পরের (২০১৯ বা পরবর্তী) বেশিরভাগ ডিভোর্স চুক্তিতে Alimony বাদ যায় না। Line 19b-তে প্রাপকের SSN না দিলে রিটার্ন রিজেক্ট বা ডিসঅ্যালাউড হয়, আর 19c কেবল তারিখের ঘর (যোগফলে আসে না)।',
    subItems: [
      {
        subLine: 'Line 19a',
        descriptionEn: 'Deductible Alimony Paid amount (pre-2019 agreements only)',
        descriptionBn: 'করছাড়যোগ্য অ্যালিমনির টাকার পরিমাণ (Pre-2019 চুক্তি)',
      },
      {
        subLine: 'Line 19b',
        descriptionEn: 'Recipient’s Social Security Number (mandatory for IRS cross-match)',
        descriptionBn: 'প্রাপকের SSN (IRS ম্যাচিংয়ের জন্য বাধ্যতামূলক)',
      },
      {
        subLine: 'Line 19c',
        descriptionEn: 'Date of original divorce or separation agreement (non-numeric verification)',
        descriptionBn: 'মূল ডিভোর্স বা সেপারেশন চুক্তির তারিখ (টাকা হিসেবে যোগ হয় না)',
      },
    ],
    proSeriesTipEn: 'Cross-check Schedule 1 Part I Line 2a/2b (Alimony Received) vs Part II Line 19a/19b/19c (Alimony Paid) and always confirm the divorce year.',
    proSeriesTipBn: 'ProSeries-এ Alimony প্রদানের ক্ষেত্রে ১৯b-তে SSN এবং ১৯c-তে চুক্তির তারিখ অবশ্যই যাচাই করবেন।',
    termNotes: [
      {
        term: 'Pre-2019 TCJA Rule',
        meaningEn: 'The Tax Cuts and Jobs Act eliminated the alimony deduction for divorce/separation instruments executed after Dec 31, 2018 ($0 deductible / $0 taxable).',
        meaningBn: '২০১৮ সালের ৩১ ডিসেম্বরের পরে হওয়া কোনো ডিভোর্স চুক্তির Alimony আর করছাড়যোগ্য নয় এবং প্রাপকের জন্যও করযোগ্য নয়।',
      },
      {
        term: 'Child Support vs Property Settlement',
        meaningEn: 'Payments for a child’s care or dividing marital assets (home, bank accounts, cars) are NEVER deductible alimony on Line 19a.',
        meaningBn: 'সন্তানের ভরণপোষণ (Child support) বা বিবাহিত সম্পত্তি ভাগাভাগির টাকা কখনোই Alimony হিসেবে বাদ যায় না।',
      },
    ],
  },
  {
    id: 'p2-line-20',
    lineNumber: 'Line 20',
    titleEn: 'Traditional IRA Deduction (+ MFS Lived Apart Checkbox)',
    titleBn: 'Traditional IRA ডিডাকশন (MFS আলাদা থাকার বক্সসহ)',
    category: 'Retirement & Education',
    shortHookEn: 'Deductible contributions to a Traditional IRA (NEVER Roth IRA); limited by filing status, MAGI & employer retirement coverage.',
    shortHookBn: 'কেবল Traditional IRA-তে অবদান (Roth IRA নয়) ফাইলিং স্ট্যাটাস, আয় ও কর্মক্ষেত্রের পেনশন প্ল্যান সাপেক্ষে Line 20-তে বাদ যায়।',
    whoQualifiesEn: [
      'Taxpayers with taxable compensation (earned income) who make deductible contributions to a Traditional IRA.',
    ],
    whoQualifiesBn: 'অর্জিত আয় থাকা করদাতা যাঁরা Traditional IRA-তে করছাড়যোগ্য অবদান রেখেছেন।',
    commonDocsEn: ['Form 5498', 'IRA contribution statements', 'W-2 Box 13 "Retirement plan" checkbox'],
    keyRulesEn: [
      'Deductibility may phase out or become $0 based on: (1) Filing Status, (2) MAGI, and (3) Participation in an employer retirement plan (W-2 Box 13 Retirement plan checked).',
      '2026 Schedule 1 Line 20 Checkbox: "If you are married filing separately and lived apart from your spouse for the entire year, check here" (living together even 1 day triggers the strict $0–$10,000 MFS phase-out!).',
      'Nondeductible Traditional IRA contributions go on Form 8606 (basis tracking), NOT Schedule 1 Line 20.',
    ],
    keyRulesBn:
      'W-2 Box 13-এ Retirement Plan চেক থাকলে ও আয় বেশি হলে Traditional IRA ডিডাকশন কমে যেতে বা বন্ধ হতে পারে। MFS হয়ে স্পাউসের সাথে ১ দিনও একসাথে থাকলে মাত্র $0–$10,000 সীমা বসে—সারা বছর আলাদা থাকলে Line 20 চেকবক্সে টিক দিতে হয়।',
    proSeriesTipEn: 'Check W-2 Box 13 Retirement Plan first; if IRA deduction is phased out, track nondeductible basis on Form 8606 instead.',
    proSeriesTipBn: 'W-2 Box 13 চেক থাকলে ও আয় বেশি হলে প্রিপেয়ারার হিসেবে Form 8606-এ Nondeductible Basis ট্র্যাক করতে ভুলবেন না।',
    termNotes: [
      {
        term: 'Traditional IRA vs Roth IRA',
        meaningEn: 'Only Traditional IRA contributions can ever deduct on Line 20; Roth IRA contributions are made with after-tax money and NEVER deduct here.',
        meaningBn: 'কেবল Traditional IRA-র জমার ওপর Line 20-তে করছাড় পাওয়া যায়; Roth IRA-র জমা কখনোই ডিডাকশন হয় না।',
      },
      {
        term: 'MAGI (Modified AGI) & W-2 Box 13',
        meaningEn: 'MAGI is AGI before subtracting the IRA deduction. If W-2 Box 13 "Retirement plan" is checked, higher MAGI reduces or eliminates your Line 20 deduction.',
        meaningBn: 'IRA ডিডাকশন বাদ দেওয়ার আগের AGI-ই MAGI; W-2 Box 13 চেক থাকলে নির্দিষ্ট আয়ের ওপরে Traditional IRA ছাড় কমে বা বন্ধ হয়ে যায়।',
      },
      {
        term: 'Form 8606 (Nondeductible Basis)',
        meaningEn: 'Whenever a Traditional IRA contribution is phased out ($0 on Line 20), report it on Form 8606 so you are not taxed a second time at withdrawal.',
        meaningBn: 'Line 20-তে ছাড় না পেলে জমা করা টাকা যেন অবসরের সময় আবার ট্যাক্স না হয়, সেজন্য Form 8606-এ তা নথিভুক্ত রাখতে হয়।',
      },
    ],
  },
  {
    id: 'p2-line-21',
    lineNumber: 'Line 21',
    titleEn: 'Student Loan Interest Deduction (Form 1098-E)',
    titleBn: 'শিক্ষা ঋণের সুদ ডিডাকশন (Student Loan Interest — Form 1098-E)',
    category: 'Retirement & Education',
    shortHookEn: 'Up to $2,500 above-the-line deduction for qualified student loan interest (Form 1098-E); $0 allowed for MFS!',
    shortHookBn: 'Form 1098-E অনুযায়ী সর্বোচ্চ $2,500 স্টুডেন্ট লোনের সুদ AGI থেকে বাদ যায়—কিন্তু MFS স্ট্যাটাসে $0!',
    whoQualifiesEn: [
      'Taxpayers legally obligated to pay qualified higher-education loan interest who do NOT file MFS and cannot be claimed as someone else’s dependent.',
    ],
    whoQualifiesBn: 'নিজের/স্ত্রী/ডিপেন্ডেন্টের যোগ্য শিক্ষা ঋণের সুদ পরিশোধকারী (তবে MFS বা অন্যের ডিপেন্ডেন্ট হলে নয়)।',
    commonDocsEn: ['Form 1098-E (Student Loan Interest Statement)'],
    keyRulesEn: [
      'Capped at the lesser of actual interest paid or $2,500 per return, subject to MAGI phase-outs.',
      'Completely disallowed ($0) for Married Filing Separately (MFS) taxpayers.',
    ],
    keyRulesBn:
      'বার্ষিক সীমা $2,500 ও MAGI অনুযায়ী ফেজ-আউট হয়। MFS ফাইলারদের জন্য এই ডিডাকশন সম্পূর্ণ নিষিদ্ধ ($0)।',
    proSeriesTipEn: 'Never promise Student Loan Interest deduction to clients choosing MFS to reduce income-driven repayment plans.',
    proSeriesTipBn: 'MFS বেছে নেওয়া ক্লায়েন্টকে মনে করিয়ে দেবেন যে তাঁরা Form 1098-E-এর সুদ বাদ দিতে পারবেন না।',
    termNotes: [
      {
        term: 'Interest vs Principal (Form 1098-E)',
        meaningEn: 'Only the interest portion reported on Form 1098-E (max $2,500) qualifies — loan principal repayments do NOT deduct.',
        meaningBn: 'ঋণের আসল টাকা নয়—শুধু Form 1098-E-তে থাকা বাৎসরিক সুদের অংশ (সর্বোচ্চ $2,500) Line 21-এ বাদ যায়।',
      },
      {
        term: 'MFS & Dependent Disqualification',
        meaningEn: 'Married Filing Separately taxpayers and anyone who can be claimed as a dependent on someone else’s return get $0 Student Loan Interest deduction.',
        meaningBn: 'MFS স্ট্যাটাসে ফাইল করলে বা অন্য কারো রিটার্নে ডিপেন্ডেন্ট হলে শিক্ষা ঋণের সুদের এই ছাড় সম্পূর্ণ বন্ধ থাকে।',
      },
    ],
  },
  {
    id: 'p2-line-22',
    lineNumber: 'Line 22',
    titleEn: 'Reserved for Future Use',
    titleBn: 'ভবিষ্যতে ব্যবহারের জন্য সংরক্ষিত (Line 22 — কোনো এন্ট্রি নয়)',
    category: 'Special / Info Only',
    shortHookEn: 'Reserved for future IRS use — NO taxpayer entry required (always blank).',
    shortHookBn: 'ভবিষ্যতের IRS ব্যবহারের জন্য সংরক্ষিত—এখানে কোনো সংখ্যা বা এন্ট্রি দিতে হয় না।',
    whoQualifiesEn: ['No taxpayers enter anything on Line 22.'],
    whoQualifiesBn: 'কোনো করদাতার জন্যই এখানে এন্ট্রি প্রযোজ্য নয়।',
    commonDocsEn: ['None'],
    keyRulesEn: ['Line 22 is grayed out / reserved on the 2026 Schedule 1 form.'],
    keyRulesBn: '২০২৬ Schedule 1 ফর্মে Line 22 খালি/সংরক্ষিত রাখা হয়েছে।',
    proSeriesTipEn: 'Leave Line 22 blank; do not force amounts here.',
    proSeriesTipBn: 'Line 22 সবসময় খালি রাখুন।',
    termNotes: [
      {
        term: 'Why "Reserved for Future Use"?',
        meaningEn: 'Line 22 previously held the Tuition & Fees Deduction (repealed after 2020); the IRS keeps the line number blank so Lines 23–26 stay numbered identically.',
        meaningBn: 'আগে এখানে টিউশন ফি ডিডাকশন ছিল (যা ২০২০-এর পর বাতিল হয়েছে); পরের লাইনগুলোর ক্রমিক নম্বর ঠিক রাখতে IRS এই ঘরটি খালি রেখেছে।',
      },
    ],
  },
  {
    id: 'p2-line-23',
    lineNumber: 'Line 23',
    titleEn: 'Archer MSA Deduction (Form 8853)',
    titleBn: 'আর্চার MSA ডিডাকশন (HSA-র মতো — Form 8853)',
    category: 'Special / Info Only',
    shortHookEn: 'Legacy medical savings account deduction (like HSA) for existing Archer MSA holders via Form 8853.',
    shortHookBn: 'HSA-র মতোই পুরনো মেডিকেল সেভিংস অ্যাকাউন্ট (Archer MSA)-এর অবদান Form 8853 দিয়ে Line 23-এ বাদ যায়।',
    whoQualifiesEn: ['Existing Archer MSA holders making eligible contributions (similar mechanics to HSA).'],
    whoQualifiesBn: 'পুরনো Archer MSA অ্যাকাউন্ট থাকা যোগ্য করদাতা।',
    commonDocsEn: ['Form 5498-SA', 'Form 8853'],
    keyRulesEn: ['Functions like HSA (Line 13) for legacy grandfathered Archer Medical Savings Accounts.'],
    keyRulesBn: 'কাজের ধরন অনেকটা Line 13 (HSA)-এর মতো, তবে ফর্ম হলো Form 8853।',
    proSeriesTipEn: 'Only populate Line 23 via Form 8853 Section A; modern HDHP accounts belong on Form 8889 / Line 13.',
    proSeriesTipBn: 'আধুনিক HSA হলে Line 13 (Form 8889), কেবল পুরনো Archer MSA হলেই Line 23 (Form 8853) ব্যবহার করুন।',
    termNotes: [
      {
        term: 'Archer MSA (Grandfathered Account)',
        meaningEn: 'A pre-2008 precursor to the modern HSA for self-employed and small-business owners. No new Archer MSAs can be opened today — only existing legacy accounts report on Form 8853.',
        meaningBn: 'আধুনিক HSA চালুর আগে ২০০৮-পূর্ব প্রচলিত মেডিকেল সেভিংস অ্যাকাউন্ট। এখন নতুন অ্যাকাউন্ট খোলা যায় না—শুধু পুরনো অ্যাকাউন্ট থাকলেই Form 8853 ব্যবহার হয়।',
      },
    ],
  },
  {
    id: 'p2-line-24',
    lineNumber: 'Lines 24a–24k, 24z → Line 25',
    titleEn: 'Other Adjustments (Jury Duty, Attorney Fees, Form 2555 Housing, K-1 1041 Excess & More)',
    titleBn: 'অন্যান্য অ্যাডজাস্টমেন্ট (Line 24a–24z → যোগফল Line 25)',
    category: 'Special / Info Only',
    shortHookEn: 'Lines 24a–24z capture specialized adjustments (Jury duty pay repaid 24a, Attorney fees 24h/24i, Form 2555 Housing 24j, 1041 K-1 excess 24k), summed on Line 25.',
    shortHookBn: 'জুরি ডিউটি ফেরত (24a), বৈষম্য/IRS হুইসেলব্লোয়ার উকিল ফি (24h/24i), Form 2555 হাউজিং (24j) ও 1041 K-1 অতিরিক্ত ডিডাকশন (24k) মিলে Line 25-এ যোগ হয়।',
    whoQualifiesEn: [
      'Taxpayers with specialized above-the-line adjustments listed on 2026 Schedule 1 Lines 24a through 24z.',
    ],
    whoQualifiesBn: '২০২৬ Schedule 1-এর Line 24a থেকে 24z পর্যন্ত বিশেষ খাতের করছাড়যোগ্য খরচ থাকা করদাতা।',
    commonDocsEn: [
      'Employer jury-pay handover receipt (24a)',
      'Legal fee invoices / settlement records (24h/24i)',
      'Form 2555 Foreign Housing worksheet (24j)',
      'Schedule K-1 (Form 1041) Box 11 Code A (24k)',
    ],
    keyRulesEn: [
      'Line 25 totals Lines 24a through 24z before adding into Line 26.',
      'Important distinction: Jury duty pay is first reported as income on Schedule 1 Line 8h, and any portion turned over to the employer is backed out on Line 24a.',
    ],
    keyRulesBn:
      'Line 24a থেকে 24z-এর সব অংক যোগ হয়ে Line 25-এ বসে। যেমন জুরি ডিউটির টাকা আগে Part I Line 8h-এ আয় দেখিয়ে কর্মস্থলকে ফেরত দেওয়া অংশ Line 24a-তে বাদ দিতে হয়।',
    subItems: [
      {
        subLine: '24a',
        descriptionEn: 'Jury duty pay turned over to your employer',
        descriptionBn: 'নিয়োগকর্তাকে ফেরত দেওয়া জুরি ডিউটি ভাতা',
      },
      {
        subLine: '24b',
        descriptionEn: 'Deductible expenses related to income on line 8l (personal property rental for profit)',
        descriptionBn: 'Line 8l-এ দেখানো ব্যক্তিগত সম্পত্তি ভাড়ার লাভজনক খাতের খরচ',
      },
      {
        subLine: '24c',
        descriptionEn: 'Nontaxable amount of Olympic/Paralympic medals and USOC prize money reported on line 8m',
        descriptionBn: 'Line 8m-এ থাকা অলিম্পিক/প্যারালিম্পিক মেডেল ও USOC পুরস্কারের করমুক্ত অংশ',
      },
      {
        subLine: '24d',
        descriptionEn: 'Reforestation amortization and expenses',
        descriptionBn: 'বনায়ন (Reforestation) অ্যামোর্টাইজেশন ও খরচ',
      },
      {
        subLine: '24e',
        descriptionEn: 'Repayment of supplemental unemployment benefits under the Trade Act of 1974',
        descriptionBn: 'Trade Act of 1974 অনুযায়ী সাপ্লিমেন্টাল বেকার ভাতা ফেরত',
      },
      {
        subLine: '24f',
        descriptionEn: 'Contributions to section 501(c)(18)(D) pension plans',
        descriptionBn: 'Sec 501(c)(18)(D) পেনশন প্ল্যানে অবদান',
      },
      {
        subLine: '24g',
        descriptionEn: 'Contributions by certain chaplains to section 403(b) plans',
        descriptionBn: 'নির্দিষ্ট চ্যাপলেইনদের Sec 403(b) প্ল্যানে অবদান',
      },
      {
        subLine: '24h',
        descriptionEn: 'Attorney fees and court costs for actions involving certain unlawful discrimination claims',
        descriptionBn: 'বেআইনি বৈষম্য (Unlawful discrimination) মামলায় উকিল ও কোর্টের ফি',
      },
      {
        subLine: '24i',
        descriptionEn: 'Attorney fees and court costs paid for an IRS whistleblower award',
        descriptionBn: 'IRS-কে তথ্য দিয়ে পাওয়া হুইসেলব্লোয়ার পুরস্কার সংক্রান্ত উকিল ও কোর্ট ফি',
      },
      {
        subLine: '24j',
        descriptionEn: 'Foreign housing deduction from Form 2555',
        descriptionBn: 'বিদেশি আবাসন ছাড় — Form 2555 Housing Deduction',
      },
      {
        subLine: '24k',
        descriptionEn: 'Excess deductions of section 67(e) expenses from Schedule K-1 (Form 1041)',
        descriptionBn: 'এস্টেট/ট্রাস্ট Schedule K-1 (Form 1041)-এর অতিরিক্ত Sec 67(e) ডিডাকশন',
      },
      {
        subLine: '24z → 25',
        descriptionEn: 'Other adjustments (list type & amount); Line 25 = Total of Lines 24a through 24z',
        descriptionBn: 'অন্যান্য অ্যাডজাস্টমেন্ট (ধরন ও পরিমাণ লিখুন); Line 25 = 24a–24z-এর যোগফল',
      },
    ],
    proSeriesTipEn: 'Never dump regular Schedule C business expenses or Schedule A medical/charity items into Line 24z.',
    proSeriesTipBn: 'কখনোই সাধারণ ব্যবসার খরচ বা Schedule A-এর আইটেম Line 24z-এ দেবেন না।',
    termNotes: [
      {
        term: '24a Jury Duty Repaid vs Line 8h',
        meaningEn: 'If your employer continued paying your regular salary while you served on a jury and required you to turn over the court’s jury check, report the jury check on Line 8h and deduct the handed-over amount on Line 24a.',
        meaningBn: 'অফিস বেতন চালু রেখে আদালতের জুরি ভাতা নিয়ে নিলে, আগে Line 8h-এ ভাতা আয় দেখিয়ে Line 24a-তে অফিসে দেওয়া অংশ বাদ দিতে হয়।',
      },
      {
        term: '24h & 24i Discrimination / Whistleblower Fees',
        meaningEn: 'Prevents plaintiffs from paying income tax on the portion of a discrimination settlement or IRS tax-fraud whistleblower award kept by their attorney.',
        meaningBn: 'বৈষম্য মামলা বা IRS হুইসেলব্লোয়ার পুরস্কারের যতটুকু অংশ উকিলের ফিতে যায়, তা AGI থেকে বাদ দিয়ে ডাবল ট্যাক্স ঠেকায়।',
      },
      {
        term: '24j Form 2555 Housing Deduction vs Line 8d',
        meaningEn: 'Self-employed U.S. expats use Line 24j for the foreign housing deduction; foreign W-2 employees use the Foreign Housing Exclusion inside Line 8d.',
        meaningBn: 'বিদেশে থাকা স্ব-কর্মসংস্থিত আমেরিকানরা অতিরিক্ত বাসাভাড়ার ছাড় Line 24j-তে পান (আর চাকরিজীবীরা পান Line 8d-তে)।',
      },
      {
        term: '24k K-1 (Form 1041) §67(e) Excess Deductions',
        meaningEn: 'When a trust or estate (Form 1041) terminates in its final year and passes leftover administrative/fiduciary fees (Box 11 Code A) out to beneficiaries.',
        meaningBn: 'কোনো এস্টেট বা ট্রাস্ট (Form 1041) বন্ধ হওয়ার চূড়ান্ত বছরে অতিরিক্ত প্রশাসনিক খরচ K-1 Box 11 Code A হয়ে সুবিধাভোগীর Line 24k-তে আসে।',
      },
    ],
  },
  {
    id: 'p2-line-26',
    lineNumber: 'Line 26',
    titleEn: 'Total Adjustments to Income (Flows to Form 1040 Line 10)',
    titleBn: 'মোট Adjustments to Income (যায় Form 1040 Line 10-এ)',
    category: 'Core Adjustment',
    shortHookEn: 'Sum of Lines 11–23 + Line 25 (excluding 19b SSN & 19c Date) — flows directly to Form 1040 Line 10!',
    shortHookBn: 'Line 11–23 এবং Line 25-এর মোট যোগফল (১৯b SSN ও ১৯c তারিখ ছাড়া)—সরাসরি Form 1040 Line 10-এ যায়!',
    whoQualifiesEn: ['Every taxpayer claiming one or more Schedule 1 Part II adjustments.'],
    whoQualifiesBn: 'Schedule 1 Part II-এ যেকোনো ১টি বা তার বেশি Adjustment ক্লেম করা সব করদাতা।',
    commonDocsEn: ['Form 1040 Line 10', 'Schedule 1 (Form 1040) Page 2'],
    keyRulesEn: [
      'Formula: Line 26 = Add Lines 11 through 23 and Line 25 (be careful NOT to confuse Schedule 1 Line 10 → 1040 Line 8 vs Schedule 1 Line 26 → 1040 Line 10!).',
      'Form 1040 Line 11 (AGI) = Line 9 (Total Income) − Line 10 (Adjustments from Schedule 1 Line 26).',
    ],
    keyRulesBn:
      'সবচেয়ে বড় সতর্কতা: Schedule 1-এর Line 10 যায় Form 1040-এর Line 8-এ, আর Schedule 1-এর Line 26 যায় Form 1040-এর Line 10-এ! এরপর Line 9 থেকে Line 10 বাদ দিলেই AGI (Line 11) বের হয়।',
    proSeriesTipEn: 'Always verify Form 1040 Line 10 matches Schedule 1 Line 26 (and double-check Schedule 1 Part I Line 10 feeds Form 1040 Line 8).',
    proSeriesTipBn: 'রিটার্ন ফাইনালের আগে Form 1040 Line 10-এর সাথে Schedule 1 Line 26 মিলিয়ে নিন।',
    termNotes: [
      {
        term: 'Above-the-Line vs Below-the-Line',
        meaningEn: 'Adjustments (Line 26 -> 1040 Line 10) subtract BEFORE AGI (Line 11), so you get them even with the Standard Deduction (which is Below-the-Line on Line 12).',
        meaningBn: 'AGI বের হওয়ার আগেই বাদ যায় বলে Standard Deduction নিলেও সব Adjustment-এর সুবিধা পাওয়া যায় এবং ক্রেডিটের সুযোগ বাড়ে।',
      },
      {
        term: 'Sch 1 Line 10 vs Sch 1 Line 26 Crosswalk',
        meaningEn: 'Schedule 1 Line 10 (Part I) ADDS to Form 1040 Line 8; Schedule 1 Line 26 (Part II) SUBTRACTS at Form 1040 Line 10.',
        meaningBn: 'Schedule 1 Line 10 যায় 1040 Line 8-এ (আয় যোগ), আর Schedule 1 Line 26 যায় 1040 Line 10-এ (অ্যাডজাস্টমেন্ট বিয়োগ)।',
      },
    ],
  },
];

export const PART2_DOCUMENT_TABLE: Part2DocMapRow[] = [
  {
    adjustmentEn: 'Educator Expenses',
    adjustmentBn: 'শিক্ষকের শ্রেণিকক্ষের খরচ',
    line: 'Line 11',
    commonDocument: 'Receipts / School reimbursement records',
  },
  {
    adjustmentEn: 'Business Expenses (Special Rules)',
    adjustmentBn: 'রিজার্ভিস্ট / আর্টিস্ট / ফি-বেসিস কর্মকর্তা',
    line: 'Line 12',
    commonDocument: 'Form 2106',
  },
  {
    adjustmentEn: 'HSA Deduction',
    adjustmentBn: 'হেলথ সেভিংস অ্যাকাউন্ট (HSA)',
    line: 'Line 13',
    commonDocument: 'Form 5498-SA / Form 8889 / HSA Records',
  },
  {
    adjustmentEn: 'Moving Expenses (Military Only)',
    adjustmentBn: 'সশস্ত্র বাহিনীর স্থানান্তর খরচ',
    line: 'Line 14',
    commonDocument: 'Military Orders / Receipts (Form 3903)',
  },
  {
    adjustmentEn: 'Deductible SE Tax (50%)',
    adjustmentBn: 'SE ট্যাক্সের ৫০% ডিডাকশন',
    line: 'Line 15',
    commonDocument: 'Schedule SE (auto-calculated)',
  },
  {
    adjustmentEn: 'SEP / SIMPLE / Qualified Plans',
    adjustmentBn: 'স্ব-কর্মসংস্থিত রিটায়ারমেন্ট প্ল্যান',
    line: 'Line 16',
    commonDocument: 'Contribution Statements / Custodian Records',
  },
  {
    adjustmentEn: 'Self-Employed Health Insurance',
    adjustmentBn: 'স্ব-কর্মসংস্থিত স্বাস্থ্য বিমা',
    line: 'Line 17',
    commonDocument: 'Insurance Statements / 1095-A / 1095-B / 1095-C',
  },
  {
    adjustmentEn: 'Early Withdrawal Penalty',
    adjustmentBn: 'CD ভাঙানোর ব্যাংক জরিমানা',
    line: 'Line 18',
    commonDocument: 'Form 1099-INT (Box 2)',
  },
  {
    adjustmentEn: 'Alimony Paid (Pre-2019)',
    adjustmentBn: 'অ্যালিমনি প্রদান (২০১৯-পূর্ব চুক্তি)',
    line: 'Line 19a–c',
    commonDocument: 'Divorce Agreement, Payment Records & Recipient SSN',
  },
  {
    adjustmentEn: 'Traditional IRA Deduction',
    adjustmentBn: 'Traditional IRA ডিডাকশন',
    line: 'Line 20',
    commonDocument: 'Form 5498 / IRA Contribution Records',
  },
  {
    adjustmentEn: 'Student Loan Interest Deduction',
    adjustmentBn: 'শিক্ষা ঋণের সুদ (সর্বোচ্চ $2,500)',
    line: 'Line 21',
    commonDocument: 'Form 1098-E',
  },
];

export const PART2_INTERVIEW_CHECKLIST: Part2InterviewRow[] = [
  {
    questionEn: 'Are you a K–12 teacher, counselor, principal, or classroom aide?',
    questionBn: 'আপনি কি K–12 স্কুলের শিক্ষক, কাউন্সেলর, প্রিন্সিপাল বা ক্লাসরুম এইড?',
    lineRef: 'Line 11',
    whatToCollectEn: 'Unreimbursed classroom supply/book/computer receipts',
  },
  {
    questionEn: 'Did you contribute personally to a Health Savings Account (HSA)?',
    questionBn: 'আপনি কি ব্যক্তিগতভাবে Health Savings Account (HSA)-তে টাকা জমা দিয়েছেন?',
    lineRef: 'Line 13',
    whatToCollectEn: 'Form 5498-SA, 1099-SA & W-2 Box 12 Code W (Form 8889)',
  },
  {
    questionEn: 'Are you self-employed (Schedule C/F or active K-1 Partner)?',
    questionBn: 'আপনি কি স্ব-কর্মসংস্থিত / ফ্রিল্যান্সার / পার্টনার?',
    lineRef: 'Line 15 (Trio)',
    whatToCollectEn: 'Triggers 50% SE Tax (Line 15), SEP/SIMPLE (16) & SE Health Ins (17)',
  },
  {
    questionEn: 'Did you contribute to a SEP IRA, SIMPLE IRA, or Traditional IRA?',
    questionBn: 'আপনি কি SEP, SIMPLE বা Traditional IRA-তে অবদান রেখেছেন?',
    lineRef: 'Lines 16 / 20',
    whatToCollectEn: 'Form 5498 & custodian statements (check W-2 Box 13 & MFS)',
  },
  {
    questionEn: 'Did you pay for your own health insurance while self-employed?',
    questionBn: 'স্ব-কর্মসংস্থিত থাকাকালে আপনি কি নিজের স্বাস্থ্য বিমার প্রিমিয়াম দিয়েছেন?',
    lineRef: 'Line 17',
    whatToCollectEn: 'Premium payment records + Form 1095-A / 1095-B / 1095-C',
  },
  {
    questionEn: 'Did you pay qualified student loan interest?',
    questionBn: 'আপনি কি শিক্ষা ঋণের (Student Loan) সুদ পরিশোধ করেছেন?',
    lineRef: 'Line 21',
    whatToCollectEn: 'Form 1098-E (verify not MFS or claimed as dependent)',
  },
  {
    questionEn: 'Did the bank charge you a penalty for early withdrawal of savings / CD?',
    questionBn: 'মেয়াদের আগে সেভিংস/CD ভাঙানোর কারণে ব্যাংক কি কোনো জরিমানা কেটেছে?',
    lineRef: 'Line 18',
    whatToCollectEn: 'Form 1099-INT Box 2 (keep Box 1 in Line 2b, deduct Box 2 here)',
  },
  {
    questionEn: 'Are you paying alimony under a pre-2019 divorce agreement?',
    questionBn: '২০১৯-এর আগের ডিভোর্স চুক্তির আওতায় কি আপনি Alimony দিচ্ছেন?',
    lineRef: 'Lines 19a–19c',
    whatToCollectEn: 'Divorce decree date, payment proof & recipient SSN (19b)',
  },
  {
    questionEn: 'Did you incur moving expenses due to active-duty military orders?',
    questionBn: 'সামরিক আদেশে স্থানান্তরিত হওয়ার কারণে কি কোনো মুভিং খরচ হয়েছে?',
    lineRef: 'Line 14',
    whatToCollectEn: 'Military PCS orders & receipts (Form 3903)',
  },
];
