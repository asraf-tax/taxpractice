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
  highPriorityTag?: string;
  phaseOutSingleEn?: string;
  phaseOutJointEn?: string;
  proSeriesCommandEn?: string;
  specialTable?: {
    titleEn: string;
    titleBn?: string;
    headers: string[];
    rows: string[][];
  };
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

export interface Part2PhaseOutProSeriesRow {
  line: string;
  itemEn: string;
  itemBn: string;
  phaseOutSingleEn: string;
  phaseOutJointEn: string;
  hardConditionsEn: string;
  hardConditionsBn: string;
  proSeriesCommandEn: string;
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
    shortHookEn: 'Up to $350 (2026) per eligible Pre-K–12 teacher/counselor/principal/aide/coach for unreimbursed supplies; excess moves to Schedule A.',
    shortHookBn: 'যোগ্য Pre-K থেকে ১২শ শ্রেণির (Pre-K–12) শিক্ষক, কাউন্সেলর, প্রিন্সিপাল, এইড বা কোচের নিজ পকেটের খরচ (২০২৬-এ সীমা $350; বাড়তি অংশ Schedule A-তে যায়)।',
    whoQualifiesEn: [
      'Eligible teachers, instructors, counselors, principals, or classroom aides working 900+ hours in a qualified K–12 school OR early childhood / Pre-Kindergarten (Pre-K) program (2026 SEED Act P.L. 119-111).',
      'Also includes school-employed interscholastic athletic coaches and sports administrators (900+ hours, 2026 OBBBA).',
    ],
    whoQualifiesBn: 'যোগ্য Pre-K (প্রি-কিন্ডারগার্টেন / Early Childhood) থেকে ১২শ শ্রেণি (K–12) স্কুলের শিক্ষক, ইনস্ট্রাক্টর, কাউন্সেলর, প্রিন্সিপাল, এইড এবং স্কুল-নিযুক্ত কোচ (শিক্ষাবর্ষে ৯০০+ ঘণ্টা)।',
    commonDocsEn: ['Classroom/PE receipts', 'School reimbursement records', '900+ hr employment check'],
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 11 -> Double click cell to open Form 1040 Worksheet (Adjustments to Income)',
    keyRulesEn: [
      '2026 Cap Raised ($300 -> $350): Rev. Proc. 2025-32 raises the Schedule 1 Line 11 above-the-line cap to $350 per educator ($700 MFJ if both qualify, max $350 each).',
      'Phase-out: NONE! Regardless of how high the educator’s income/MAGI is, there is no income phase-out.',
      'Pre-K & Early Childhood Included (2026 SEED Act): Starting Tax Year 2026, state-certified Pre-K–12 teachers, instructors, counselors, principals, aides, and school athletic coaches working 900+ hrs/yr qualify. University/college professors and homeschooling parents still do NOT qualify.',
      'Excess Above $350 → Schedule A (2026 OBBBA): Qualified unreimbursed expenses exceeding $350 can be deducted on Schedule A without a dollar cap if itemizing (no 2% AGI floor).',
      'Covers books, classroom supplies, PE/athletic instructional gear, and computer equipment — always subtract school reimbursements first.',
    ],
    keyRulesBn:
      '২০২৬ নিয়মে Schedule 1 Line 11-এ জনপ্রতি সীমা $350 (MFJ দুজন যোগ্য হলে $700) এবং কোনো আয়সীমা (Phase-out) নেই—যত বেশি আয়ই হোক ছাড় পাওয়া যায়। ২০২৬ থেকে অনুমোদিত Pre-K থেকে ১২শ শ্রেণির শিক্ষক ও স্কুল কোচ (৯০০+ ঘণ্টা) যোগ্য, তবে বিশ্ববিদ্যালয়ের অধ্যাপক ও হোমস্কুলিং অভিভাবকরা যোগ্য নন। $350-এর বাড়তি খরচ Itemize করলে Schedule A-তে বাদ যায়।',
    exampleEn:
      'A Pre-K or K–12 public school teacher spends $850 out-of-pocket on books and classroom gear without school reimbursement (even with $180,000 household income): claim $350 above the line on Schedule 1 Line 11 (No Phase-out), and deduct the remaining $500 excess on Schedule A if itemizing.',
    exampleBn:
      'একজন Pre-K বা K–12 শিক্ষক রিইমবার্সমেন্ট ছাড়া $850 খরচ করলে (পারিবারিক আয় $180,000 হলেও কোনো Phase-out ছাড়াই) Schedule 1 Line 11-এ $350 বাদ দেবেন এবং Itemize করলে বাকি $500 Schedule A-তে বাদ দিতে পারবেন।',
    proSeriesTipEn:
      'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 11 -> Double click the cell to open the Form 1040 Worksheet. Confirm 900+ hrs in Pre-K through 12th grade (not college/homeschool), cap Line 11 at $350 ($700 MFJ), and route excess to Schedule A if itemizing.',
    proSeriesTipBn:
      'ProSeries শর্টকাট: F6 -> "1040" -> Schedule 1, Line 11 ডাবল ক্লিক করুন। ৯০০+ ঘণ্টা Pre-K–12 যাচাই করে $350 ($700 MFJ) সীমা দিন এবং বাড়তি খরচ Schedule A-তে দিন। (সতর্কতা: ৫২৯ প্ল্যান K–12 কিন্তু এখনো Kindergarten থেকেই শুরু হয়, Pre-K নয়।)',
    termNotes: [
      {
        term: 'Pre-K to 12th Grade (2026 SEED Act)',
        meaningEn:
          'Starting in 2026, Educator Expenses cover Pre-Kindergarten (Pre-K / early childhood) through 12th Grade (elementary, middle & high school) + coaches. College/university instructors still do NOT qualify. Do not confuse this with 529 K–12 tuition (1099-Q), which still starts at Kindergarten.',
        meaningBn:
          '২০২৬ সাল থেকে Educator Expenses-এ Pre-Kindergarten (Pre-K / Early Childhood) থেকে ১২শ শ্রেণি ও কোচরাও অন্তর্ভুক্ত হয়েছেন (তবে কলেজ/বিশ্ববিদ্যালয় নয়)। তবে ৫২৯ প্ল্যানের K–12 টিউশন সুবিধা এখনো কেবল Kindergarten থেকেই শুরু হয়।',
      },
      {
        term: '900+ Hours Rule',
        meaningEn: 'The educator must work at least 900 hours during a year in a state-certified Pre-K/early childhood, elementary, or secondary school.',
        meaningBn: 'যোগ্য হতে শিক্ষাবর্ষে অন্তত ৯০০ ঘণ্টা অনুমোদিত Pre-K, প্রাথমিক বা মাধ্যমিক স্কুলে কাজ করতে হবে।',
      },
      {
        term: '2026 Schedule A Excess Rule',
        meaningEn: 'Under OBBBA, qualified unreimbursed educator expenses above the $350 Line 11 cap can be deducted on Schedule A with no dollar limit when itemizing.',
        meaningBn: '২০২৬ OBBBA নিয়মে $350-এর চেয়ে বেশি খরচ হলে এবং Itemize করলে বাড়তি অংশ Schedule A-তে কোনো সীমা ছাড়াই বাদ দেওয়া যায়।',
      },
    ],
  },
  {
    id: 'p2-line-12',
    lineNumber: 'Line 12',
    titleEn: 'Certain Business Expenses of Reservists, Performing Artists, and Fee-Basis Government Officials',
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
      'সাধারণ W-2 কর্মচারীরা কর্মক্ষেত্রের খরচ ফেডারেল রিটার্নে বাদ দিতে পারেন না; কেবল এই ৩টি বিশেষ শ্রেণির ক্ষেত্রেই Form 2106 দিয়ে Line 12-তে বাদ দেওয়া যায়।',
    exampleEn:
      'An Armed Forces Reservist travels 140 miles from home for weekend drill and spends $950 on unreimbursed lodging & mileage -> Claim $950 on Form 2106 → Schedule 1 Line 12 (by contrast, a regular W-2 IT worker driving 140 miles gets $0 here).',
    exampleBn:
      'একজন Armed Forces রিজার্ভিস্ট ডিউটির জন্য ১৪০ মাইল দূরে গিয়ে নিজের পকেট থেকে $950 থাকা-যাতায়াত খরচ করলে Form 2106 দিয়ে Line 12-তে $950 পাবেন (কিন্তু সাধারণ W-2 চাকরিজীবী $0 পাবেন)।',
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
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "8889" -> Open Form 8889 (HSA) -> Enter after-tax personal contributions on Line 2',
    shortHookEn: '2026 Limits: $4,400 Individual / $8,750 Family (+$1,000 catch-up age 55+). No phase-out! Strictly after-tax contributions on Form 8889 Line 2 (never W-2 Code W!).',
    shortHookBn: '২০২৬ HSA সীমা: $4,400 (Individual) ও $8,750 (Family), বয়স ৫৫+ হলে +$1,000 catch-up এবং কোনো Phase-out নেই! Form 8889 Line 2-তে শুধু নিজ পকেটের After-Tax জমা দিন (W-2 Code W নয়)!',
    whoQualifiesEn: [
      'Taxpayers enrolled in a qualified High-Deductible Health Plan (HDHP) who contribute personally using after-tax cash and CANNOT be claimed as a dependent on someone else’s tax return.',
    ],
    whoQualifiesBn: 'যোগ্য HDHP হেলথ প্ল্যানের আওতায় নিজ পকেট থেকে (After-tax cash) HSA-তে জমা রাখা করদাতা যাঁকে অন্য কেউ ডিপেন্ডেন্ট হিসেবে ক্লেম করতে পারে না।',
    commonDocsEn: ['Form 5498-SA', 'Form 1099-SA', 'Direct after-tax contribution records', 'W-2 Box 12 Code W (employer/cafeteria records)'],
    keyRulesEn: [
      '2026 Contribution Caps (Rev. Proc. 2025-19): $4,400 for Self-Only (Individual) HDHP coverage and $8,750 for Family HDHP coverage. Age 55 or older gets an extra +$1,000 catch-up bonus ($5,400 Individual / $9,750 Family).',
      'Phase-out: NONE — no income limit restricts HSA deductions.',
      'Strict Conditions: Must have an eligible HDHP, cannot be claimed as someone else’s dependent, and NEVER deduct pre-tax W-2 Box 12 Code W paycheck contributions (only direct after-tax cash goes on Form 8889 Line 2 -> Schedule 1 Line 13).',
      'Even if only employer/payroll Code W contributions exist ($0 deduction on Line 13), Form 8889 must still be completed.',
    ],
    keyRulesBn:
      '২০২৬ HSA সীমা $4,400 (Individual) ও $8,750 (Family) এবং বয়স ৫৫+ হলে +$1,000 catch-up; কোনো income phase-out নেই। তবে অবশ্যই HDHP থাকতে হবে, অন্য কারো ডিপেন্ডেন্ট হওয়া যাবে না এবং W-2 Box 12 Code W (বেতন থেকে প্রি-ট্যাক্স কাটা অংশ) বাদ দিয়ে কেবল নিজের দেওয়া After-tax টাকাই Form 8889 Line 2 দিয়ে Line 13-এ বাদ দেবেন।',
    exampleEn:
      'Client (under 55, Family HDHP, AGI $260,000) has W-2 Box 12 Code W = $5,000 (employer + pre-tax payroll) and personally deposits $3,750 after-tax cash into their HSA before Apr 15, 2027 (hitting the $8,750 family cap). Even at $260k income (No Phase-out!), enter $3,750 on Form 8889 Line 2 -> $3,750 deducts on Schedule 1 Line 13.',
    exampleBn:
      'Family HDHP থাকা করদাতার (বয়স <৫৫, আয় $260,000) W-2 Code W = $5,000 এবং তিনি নিজের ব্যাংক থেকে অতিরিক্ত $3,750 জমা দিয়ে ২০২৬-এর $8,750 সীমা পূর্ণ করেছেন। কোনো Phase-out না থাকায় Form 8889 Line 2-তে $3,750 বসালে পুরো $3,750 Line 13-এ বাদ যাবে।',
    proSeriesTipEn: 'Press F6 -> Type "8889" -> Open Form 8889 (HSA) -> Enter ONLY personal after-tax contributions on Line 2 (never re-enter W-2 Box 12 Code W, which belongs on Line 9).',
    proSeriesTipBn: 'ProSeries শর্টকাট: F6 -> "8889" -> Form 8889 (HSA) খুলে Line 2-তে শুধু নিজ পকেটের After-tax জমা দিন (W-2 Code W কখনো Line 2-তে দেবেন না)।',
    termNotes: [
      {
        term: 'HSA (Health Savings Account) Full Form & Triple Tax Break',
        meaningEn: 'HSA stands for Health Savings Account — a tax-advantaged medical savings bank account with 3 tax breaks: (1) tax-deductible going in, (2) tax-free investment growth, and (3) tax-free withdrawals for qualified medical expenses.',
        meaningBn: 'HSA-র পূর্ণরূপ Health Savings Account। এতে ৩টি ট্যাক্স সুবিধা: (১) জমায় করছাড় (Line 13), (২) বিনিয়োগের লাভ করমুক্ত, এবং (৩) চিকিৎসার খরচে উত্তোলন সম্পূর্ণ করমুক্ত।',
      },
      {
        term: 'HDHP (High-Deductible Health Plan)',
        meaningEn: 'HDHP stands for High-Deductible Health Plan — special health insurance with lower monthly premiums and higher annual deductibles. You MUST be enrolled in an HDHP to contribute to an HSA.',
        meaningBn: 'HDHP-র পূর্ণরূপ High-Deductible Health Plan। কম মাসিক প্রিমিয়াম কিন্তু বেশি বার্ষিক ডিডাক্টিবলযুক্ত বিশেষ হেলথ প্ল্যান—এটি থাকলেই কেবল HSA-তে টাকা রাখা যায়।',
      },
      {
        term: 'W-2 Box 12 Code W (Cafeteria / Sec. 125 Plan)',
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
    titleEn: 'Moving Expenses for Members of the Armed Forces',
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
    exampleEn:
      'Active-duty Army Sergeant receives PCS orders from Texas to Virginia and pays $2,800 for moving household goods + $450 for short-term storage (not reimbursed by military) -> Deduct $3,250 via Form 3903 on Schedule 1 Line 14.',
    exampleBn:
      'একজন অ্যাক্টিভ-ডিউটি সেনা সদস্য সামরিক PCS বদলির আদেশে $2,800 মুভিং ও $450 স্টোরেজ খরচ (যা ফেরত পাননি) করলে Form 3903-এর মাধ্যমে Line 14-এ $3,250 বাদ দেবেন।',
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
    titleBn: 'Self-Employment Tax-এর ৫০% ডিডাকশন — SE Trio ধাপ ১ (Schedule SE)',
    category: 'Self-Employed',
    highPriorityTag: 'SE Trio · Step 1 (Core)',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Automatic Flow: No manual entry needed — flows automatically from Schedule SE based on Schedule C/F/K-1 income',
    shortHookEn: 'Step 1 of the Self-Employed Trio! Auto-computes 50% of Schedule SE tax (excludes 0.9% Addl Medicare) and unlocks Lines 16, 17 & QBI.',
    shortHookBn: 'Self-Employed Trio-এর প্রথম ধাপ! Schedule SE-তে হিসাব হওয়া ১৫.৩% ট্যাক্সের ৫০% অটো Line 15-এ বাদ যায়—এই ধাপ শেষেই Line 16, 17 ও QBI হিসাব হয়!',
    whoQualifiesEn: [
      'Taxpayers with net Schedule C, Schedule F, or general/active Partnership Schedule K-1 (Box 14 Code A) self-employment earnings >= $400.',
      'Dual-status/hybrid earners (W-2 + Schedule C side gig): W-2 Social Security wages count first toward the 2026 $184,500 SS cap on Schedule SE!',
    ],
    whoQualifiesBn: 'Schedule C, Schedule F অথবা Partnership K-1 (Box 14 Code A) থেকে নিট $400+ Self-Employment আয় থাকা সব করদাতা। (W-2 ও ব্যবসা দুটোই থাকলে W-2 মজুরি আগে $184,500 SS সীমা পূর্ণ করে)।',
    commonDocsEn: [
      'No separate form from client needed',
      'Schedule SE (flows 100% to Sch 2 Line 4 & 50% to Sch 1 Line 15)',
      'Schedule C / Schedule F / Form 1065 K-1 Box 14 Code A',
      'W-2 Box 3 (if also W-2 employee hitting $184,500 SS wage cap)',
    ],
    keyRulesEn: [
      'Exact Schedule SE Formula: Multiply net business profit by 0.9235 (eliminates employer-half FICA parity), then apply 15.3% = 12.4% Social Security (capped at $184,500 for 2026) + 2.9% Medicare (uncapped).',
      'Exact 50/50 Split: 100% of Schedule SE tax goes to Schedule 2 Line 4 (Other Taxes), while exactly 50% deducts above-the-line on Schedule 1 Line 15 (reduces Income Tax AGI, NOT SE Tax itself).',
      'Critical Exclusion (Form 8959 Trap): The 0.9% Additional Medicare Tax (Form 8959 over $200k Single / $250k MFJ / $125k MFS) is NEVER included in Schedule SE or deductible on Line 15.',
      'Mandatory Calculation Order (Step 1 -> 2 -> 3): Line 15 MUST be computed first because both Line 16 (SEP/Solo 401k employer cap), Line 17 (SE Health Ins net profit cap), and Form 8995 QBI deduction subtract Line 15 from net profit.',
      'W-2 + Schedule C Cap Interaction: If a client already earned $150,000 W-2 Social Security wages (Box 3), only the remaining $34,500 ($184,500 − $150,000) of SE earnings owes 12.4% SS tax—the rest owes only 2.9% Medicare!',
    ],
    keyRulesBn:
      'Step-by-step নিয়ম: (১) নিট লাভ × ৯২.৩৫% = Taxable SE Base। (২) এর ওপর ১২.৪% SS (২০২৬-এ $184,500 পর্যন্ত) + ২.৯% Medicare (সীমাহীন) = মোট SE ট্যাক্স (যায় Schedule 2 Line 4-এ), আর তার ঠিক ৫০% অটো আসে Schedule 1 Line 15-এ। (৩) ০.৯% Additional Medicare Tax (Form 8959)-এর ওপর ৫০% ডিডাকশন পাওয়া যায় না। (৪) Line 15 আগে বের না হলে Line 16, Line 17 ও QBI হিসাব করা যায় না!',
    specialTable: {
      titleEn: '2026 Schedule SE -> Schedule 1 Line 15 Calculation Breakdown & Trio Chain',
      titleBn: '২০২৬ Schedule SE থেকে Line 15 হিসাব ও Trio ধারাবাহিকতা',
      headers: ['Step', 'Formula / 2026 IRS Rule', 'Tax Return Destination'],
      rows: [
        ['1. Taxable SE Base', 'Net Profit (Sch C/F/K-1 14A) × 92.35% (skip if < $400 net profit)', 'Schedule SE, Part I, Line 4a'],
        ['2. Social Security (12.4%)', '12.4% on Base up to $184,500 combined (W-2 Box 3 + SE Base)', 'Schedule SE, Line 10'],
        ['3. Medicare Tax (2.9%)', '2.9% on ALL Taxable SE Base (NO income ceiling)', 'Schedule SE, Line 11'],
        ['4. Total SE Tax (100%)', 'Line 10 + Line 11 (excludes 0.9% Form 8959 Additional Medicare)', 'Schedule 2 Line 4 -> Form 1040 Line 23'],
        ['5. Deductible 50% SE Tax', 'Total SE Tax × 50% (subtracts from Gross Income BEFORE Lines 16 & 17)', 'Schedule 1 Line 15 -> Reduces AGI & QBI base'],
      ],
    },
    exampleEn:
      'Dual-earner + Side-Business Scenario: Freelancer earns $80,000 Schedule C net profit (and $0 W-2). Step 1: Taxable SE base = $80,000 × 92.35% = $73,880. Step 2: Total Schedule SE tax = $73,880 × 15.3% = $11,304 (to Schedule 2 Line 4). Step 3: Exactly 50% = $5,652 auto-flows to Schedule 1 Line 15. Now "Adjusted Net SE Earnings" drops to $80,000 − $5,652 = $74,348 — THIS is the exact ceiling used to unlock Line 16 (Retirement) and Line 17 (Health Insurance)!',
    exampleBn:
      'একজন ফ্রিল্যান্সারের Schedule C নিট লাভ $80,000 (W-2 নেই): (১) ৯২.৩৫% বেস = $73,880; (২) ১৫.৩% SE ট্যাক্স = $11,304 (Schedule 2 Line 4-এ যোগ); (৩) এর ৫০% = $5,652 অটো Schedule 1 Line 15-এ ডিডাকশন হবে। এখন বাকি $80,000 − $5,652 = $74,348 ভিত্তির ওপরেই Line 16 (SEP/Solo 401k) এবং Line 17 (হেলথ ইনস্যুরেন্স) হিসাব হবে!',
    proSeriesTipEn: 'Never manually override Line 15 in ProSeries — verify Schedule C/F/K-1 Box 14 Code A flags and W-2 Box 3 Social Security wages so Schedule SE, Line 15, Line 16, Line 17, and QBI flow automatically.',
    proSeriesTipBn: 'ProSeries-এ Line 15 কখনোই হাতে লিখবেন না; Schedule C/F/K-1 Box 14A ও W-2 Box 3 ঠিক রাখলে Schedule SE, Line 15, Line 16 ও Line 17 অটো চেইন হয়ে যাবে।',
    termNotes: [
      {
        term: 'SE Tax / SECA vs. FICA Full Form',
        meaningEn: 'SE Tax (SECA = Self-Employed Contributions Act) is the self-employed equivalent of FICA (Federal Insurance Contributions Act). Employees + employers split FICA 7.65% + 7.65%; sole proprietors pay all 15.3% via Schedule SE and deduct 50% on Line 15.',
        meaningBn: 'SECA-র পূর্ণরূপ Self-Employed Contributions Act আর FICA-র পূর্ণরূপ Federal Insurance Contributions Act। চাকরিতে কর্মী-মালিক ৭.৬৫% করে দেন, আর ব্যবসায় নিজেরাই ১৫.৩% দিয়ে অর্ধেক Line 15-এ বাদ পান।',
      },
      {
        term: '92.35% Multiplier (1 − 7.65%)',
        meaningEn: 'W-2 employees do not pay FICA on their employer’s 7.65% match. Multiplying SE profit by 92.35% mirrors that 7.65% reduction before applying the 15.3% tax.',
        meaningBn: 'W-2 কর্মচারীদের অফিসের ৭.৬৫% FICA-র ওপর ট্যাক্স দিতে হয় না—সেই সমতা রাখতে নিট লাভ থেকে ৭.৬৫% বাদ দিয়ে ৯২.৩৫%-এর ওপর ১৫.৩% SE ট্যাক্স ধরা হয়।',
      },
      {
        term: '2026 SS Wage Base ($184,500) Coordination',
        meaningEn: 'When a client has both a high W-2 salary and Schedule C income, W-2 Box 3 uses up the $184,500 Social Security cap first so SE earnings only pay 2.9% Medicare above the combined limit.',
        meaningBn: 'W-2 ও নিজ ব্যবসা একসাথে থাকলে W-2-এর বেতন আগে $184,500 Social Security সীমা পূরণ করে—অতিরিক্ত SE আয়ে শুধু ২.৯% Medicare ট্যাক্স বসে।',
      },
      {
        term: 'QBI (Qualified Business Income — Form 8995) Reduction',
        meaningEn: 'QBI stands for Qualified Business Income (IRC Sec. 199A 20% pass-through deduction). The IRS subtracts Line 15 (50% SE tax), Line 16 (SE retirement), and Line 17 (SE health insurance) from Schedule C profit before taking 20% QBI!',
        meaningBn: 'QBI-এর পূর্ণরূপ Qualified Business Income। Line 15, Line 16 ও Line 17—এই তিনটিই ব্যবসার লাভ থেকে বিয়োগ হয়ে তারপর ২০% QBI (Form 8995) ডিডাকশন হিসাব হয়!',
      },
    ],
  },
  {
    id: 'p2-line-16',
    lineNumber: 'Line 16',
    titleEn: 'Self-Employed SEP, SIMPLE, and Qualified Retirement Plans',
    titleBn: 'স্ব-কর্মসংস্থিতদের SEP, SIMPLE ও কোয়ালিফাইড রিটায়ারমেন্ট প্ল্যান (Solo 401k সহ)',
    category: 'Self-Employed',
    highPriorityTag: 'SE Trio · Step 2 (Core)',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "Keogh" -> Open Self-Employed Retirement Plan Worksheet -> Enter plan type & actual contributions',
    shortHookEn: 'Step 2 of SE Trio! Shelter up to $72,000 ($80k age 50+ / $83,250 ages 60–63) in 2026 — AFTER subtracting Line 15, BEFORE capping Line 17!',
    shortHookBn: 'SE Trio-এর দ্বিতীয় ধাপ! ২০২৬-এ $72,000 পর্যন্ত ($80k বয়স ৫০+, $83,250 বয়স ৬০–৬৩) করমুক্ত সঞ্চয়—Line 15 বাদ দেওয়ার পর এবং Line 17-এর আগেই হিসাব হয়!',
    whoQualifiesEn: [
      'Sole proprietors (Schedule C), farmers (Schedule F), and active partners (1065 K-1 Box 14 Code A) contributing to SEP IRA, SIMPLE IRA, or Solo/Individual 401(k) / Keogh plans.',
      'NOTE: S-Corporation (>2% owner) retirement contributions do NOT go on Schedule 1 Line 16 — employer contributions deduct on Form 1120-S and employee deferrals show on W-2 Box 12 Code D/AA.',
    ],
    whoQualifiesBn: 'Schedule C, Schedule F ও Partnership K-1 (Box 14A) মালিকরা Line 16 ব্যবহার করেন। (S-Corp মালিকের ক্ষেত্রে অবদান Form 1120-S ও W-2-তে যায়, Line 16-এ নয়)।',
    commonDocsEn: [
      'Plan custodian year-end contribution statement (Fidelity / Vanguard / Schwab)',
      'IRS Pub 560 / ProSeries Keogh-SEP-SIMPLE Worksheet',
      'W-2 Box 12 Code D (if dual W-2 + Solo 401(k) sharing $24,500 deferral cap)',
    ],
    keyRulesEn: [
      '2026 SEP IRA Limit (Notice 2025-67): Up to $72,000 max (up from $70,000), calculated at an effective 20% of Adjusted Net SE Profit (Net Profit − Line 15), capped at $360,000 compensation. Can be opened & funded as late as the extended Oct 15, 2027 due date!',
      '2026 Solo 401(k) (No Full-Time W-2 Staff): TWO buckets — (1) Employee Elective Deferral up to $24,500 (<50), +$8,000 catch-up ($32,500 age 50–59 & 64+), OR +$11,250 Super Catch-Up ($35,750 ages 60–63) PLUS (2) Employer Profit-Sharing up to 20% of (Net Profit − Line 15). Combined cap = $72,000 (<50) / $80,000 (50+) / $83,250 (60–63)!',
      '2026 SIMPLE IRA Limit: $17,000 standard deferral (or up to $18,100 for eligible <=25-employee businesses), +$4,000 catch-up (50+), or +$5,250 Super Catch-Up (ages 60–63), plus mandatory 3% match or 2% employer nonelective.',
      'Why Solo 401(k) Beats SEP IRA at Modest Profits: On $60,000 net SE profit (Line 15 = $4,239), SEP IRA caps near $11,152 (20% of $55,761), whereas Solo 401(k) shelters $24,500 deferral + $11,152 employer = $35,652!',
      'Dual-Job $24,500 Elective Deferral Cap: The $24,500 Solo 401(k) employee deferral limit is shared across ALL 401(k)/403(b) plans (e.g., if W-2 Box 12 Code D already used $15,000, Solo 401(k) employee side can only take $9,500, though the 20% employer profit-sharing side stays separate up to $72,000 per unrelated employer!).',
      'Mandatory Roth Catch-Up Rule (2026 SECURE 2.0): Applies to W-2 employees earning >$150,000 prior-year FICA wages (Box 3) — pure Schedule C sole proprietors with NO W-2 FICA wages remain exempt from mandatory Roth catch-ups.',
    ],
    keyRulesBn:
      '২০২৬-এর নতুন সীমা: (১) SEP IRA: সর্বোচ্চ $72,000 (নিট লাভ থেকে Line 15 বাদ দিয়ে কার্যকরী ২০%)—এটি এক্সটেনশন ডেট (১৫ অক্টোবর) পর্যন্তও খোলা ও টাকা জমা করা যায়। (২) Solo 401(k): কর্মচারী অংশ $24,500 (<৫০ বছর) + মালিক অংশ ২০% মিলে মোট $72,000 (বয়স ৫০+: $80,000 এবং বয়স ৬০–৬৩ Super Catch-Up সহ $83,250!)—তবে এটি ৩১ ডিসেম্বরের মধ্যে প্ল্যান খুলতে হয়। (৩) কম লাভে SEP-এর চেয়ে Solo 401(k)-তে অনেক বেশি ট্যাক্স বাঁচানো যায়।',
    specialTable: {
      titleEn: '2026 Self-Employed Retirement Plans Comparison (IRS Notice 2025-67)',
      titleBn: '২০২৬ স্ব-কর্মসংস্থিত রিটায়ারমেন্ট প্ল্যান তুলনা (Line 16)',
      headers: ['Feature / 2026 Rule', 'SEP IRA', 'Solo 401(k) (Owner-Only)', 'SIMPLE IRA'],
      rows: [
        ['Max 2026 Limit (< Age 50)', '$72,000 (effective 20% after L15)', '$72,000 ($24,500 deferral + 20% employer)', '$17,000 deferral ($18,100 small) + 2–3%'],
        ['Age 50–59 & 64+ Catch-Up', 'None ($72,000 max stays)', '+$8,000 -> $80,000 total max', '+$4,000 -> $21,000 deferral + match'],
        ['Age 60–63 Super Catch-Up', 'None', '+$11,250 -> $83,250 total max', '+$5,250 -> $22,250 deferral + match'],
        ['Plan Setup Deadline (2026)', 'Extended due date (Oct 15, 2027!)', 'Dec 31, 2026 (employer funds till Oct 15)', 'Oct 1, 2026 (new plans)'],
        ['Employees Allowed?', 'Yes (must fund equal % for staff)', 'NO full-time non-spouse W-2 staff', 'Yes (<=100 employees max)'],
        ['Best Preparer Use Case', 'Client needs retroactive tax cut in April/Oct!', 'Max tax shelter at low/medium profit', 'Small shop wanting lower admin cost'],
      ],
    },
    exampleEn:
      'Client aged 52 has $80,000 Schedule C net profit and $5,652 Line 15 (50% SE Tax), leaving $74,348 Adjusted Net SE Earnings. (A) With a SEP IRA: max deductible Line 16 = 20% × $74,348 = $14,870 (can be opened & funded in April/Oct 2027!). (B) With a Solo 401(k) opened by Dec 31, 2026 (and $0 W-2 401k elsewhere): client can shelter $32,500 deferral ($24,500 + $8,000 catch-up) + $14,870 employer = $47,370 on Line 16!',
    exampleBn:
      '৫২ বছর বয়সী ফ্রিল্যান্সারের Schedule C নিট লাভ $80,000 ও Line 15 = $5,652 বাদ দিলে থাকে $74,348। (ক) SEP IRA-তে সর্বোচ্চ Line 16 ছাড় = ২০% × $74,348 = $14,870 (এপ্রিল/অক্টোবর ২০২৭ পর্যন্ত জমা দেওয়া যায়)। (খ) আগে থেকেই খোলা Solo 401(k) থাকলে কর্মচারী অংশ $32,500 ($24,500 + $8,000 catch-up) + ২০% মালিক অংশ $14,870 = মোট $47,370 Line 16-এ ডিডাকশন নেওয়া যায়!',
    proSeriesTipEn: 'Never divide Net Profit × 25% directly for sole proprietors! Because the 25% is on compensation AFTER the contribution itself, the true mathematical cap on (Net Profit − Line 15) is 20% (= 0.25 / 1.25). Use ProSeries Keogh/SEP Worksheet so it computes after Line 15 automatically.',
    proSeriesTipBn: 'মালিকের নিজের SEP/Solo 401k অংশে কখনোই সরাসরি ২৫% গুণ করবেন না—সঠিক ফর্মুলা হলো (নিট লাভ − Line 15) × ২০%! ProSeries-এর Keogh/SEP ওয়ার্কশিট এই ক্যালকুলেশন অটো করে।',
    termNotes: [
      {
        term: 'SEP IRA = Simplified Employee Pension IRA',
        meaningEn: 'Full Form: Simplified Employee Pension Individual Retirement Arrangement. An employer-funded (or owner-funded) retirement plan allowing up to $72,000 (2026) or 20% of Adjusted Net SE Profit, openable/fundable up to the extended Oct 15 due date!',
        meaningBn: 'SEP-এর পূর্ণরূপ Simplified Employee Pension। সহজ রিটায়ারমেন্ট প্ল্যান যেখানে ২০২৬-এ সর্বোচ্চ $72,000 (কার্যকরী ২০% লাভ) রাখা যায় এবং অক্টোবর ১৫ এক্সটেনশন ডেট পর্যন্তও খোলা/জমা করা যায়।',
      },
      {
        term: 'SIMPLE IRA = Savings Incentive Match Plan for Employees',
        meaningEn: 'Full Form: Savings Incentive Match Plan for Employees. Designed for small employers with 100 or fewer employees — lower admin burden than a 401(k), with $17,000 ($18,100 small business) 2026 employee deferrals plus mandatory 2%–3% employer contributions.',
        meaningBn: 'SIMPLE-এর পূর্ণরূপ Savings Incentive Match Plan for Employees। ১০০ বা তার কম কর্মীর ছোট ব্যবসার জন্য সহজ পেনশন প্ল্যান (২০২৬-এ কর্মচারী অংশ $17,000 + মালিক ২–৩% অবদান)।',
      },
      {
        term: 'Solo 401(k) & Keogh (H.R. 10) Full Meaning',
        meaningEn: 'Solo 401(k) (One-Participant 401(k)) is for self-employed owners with ZERO full-time non-spouse employees — allowing BOTH employee deferrals ($24,500) + 20% employer share ($72k/$80k/$83,250 total). "Keogh" is the IRS/ProSeries legacy term (named after Rep. Eugene Keogh’s 1962 H.R. 10 Act) for qualified self-employed retirement plans.',
        meaningBn: 'Solo 401(k) মানে One-Participant 401(k)—যেখানে কর্মচারী না থাকলে মালিক নিজেই কর্মচারী ও মালিক দুই অংশে জমা করতে পারেন। আর Keogh হলো 1962 সালের H.R. 10 আইনের নামানুসারে স্ব-কর্মসংস্থিতদের কোয়ালিফাইড প্ল্যানের প্রচলিত/ProSeries নাম।',
      },
      {
        term: 'Why 20% Instead of 25% for Owners?',
        meaningEn: 'Statute caps SEP/employer profit-sharing at 25% of "earned income AFTER subtracting the contribution itself." Algebraically, x = 0.25 × (Net − x) solves to x = 20% of (Net Profit − Line 15)!',
        meaningBn: 'আইন অনুযায়ী অবদানটি নিজের ওপরই বাদ দেওয়ার পর ২৫% ধরা হয়—অর্থাৎ x = ০.২৫ × (লাভ − x) সমাধান করলে প্রকৃত হার দাঁড়ায় (লাভ − Line 15)-এর ঠিক ২০%!',
      },
      {
        term: 'Circular Check Between Line 16 & Line 17',
        meaningEn: 'In the IRS Self-Employed Trio chain, Line 16 reduces remaining business profit BEFORE checking the ceiling for Line 17 (SE Health Insurance). Note that Line 17 does NOT reduce the Line 16 earned-income base (except for >2% S-Corp nuance).',
        meaningBn: 'Line 15 এবং Line 16 বাদ দেওয়ার পর ব্যবসার যে লাভ অবশিষ্ট থাকে, Line 17 (হেলথ ইনস্যুরেন্স) সেই অবশিষ্ট লাভের সীমার মধ্যেই থাকতে হবে।',
      },
    ],
  },
  {
    id: 'p2-line-17',
    lineNumber: 'Line 17',
    titleEn: 'Self-Employed Health Insurance Deduction',
    titleBn: 'স্ব-কর্মসংস্থিতদের হেলথ ইনস্যুরেন্স ডিডাকশন — SE Trio ধাপ ৩ (Form 7206)',
    category: 'Self-Employed',
    highPriorityTag: 'SE Trio · Step 3 (Form 7206)',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "7206" -> Open Form 7206 Wks -> Enter total qualified insurance premiums paid',
    shortHookEn: 'Step 3 of SE Trio (Form 7206)! Deduct 100% of medical/dental/vision/Medicare/LTC premiums above-the-line — capped at profit MINUS Lines 15 & 16, and watch the 1095-A loop!',
    shortHookBn: 'SE Trio-এর তৃতীয় ধাপ (Form 7206)! মেডিকেল, ডেন্টাল, ভিশন ও Medicare প্রিমিয়াম ১০০% বাদ যায়—তবে (নিট লাভ − Line 15 − Line 16)-এর মধ্যে সীমিত এবং ১০৯৫-এ থাকলে Form 8962-র সাথে লুপে চলে!',
    whoQualifiesEn: [
      'Self-employed taxpayers (Schedule C, Schedule F, or active 1065 partner via Guaranteed Payments / net SE earnings) paying health insurance premiums under the business.',
      '>2% S-Corporation shareholders whose S-Corp paid or reimbursed the health insurance AND added it into W-2 Box 1 (exempt from Box 3/5 FICA if plan covers a class of employees).',
    ],
    whoQualifiesBn: 'Schedule C/F নিট লাভ থাকা মালিক, সক্রিয় পার্টনার এবং >2% S-Corp শেয়ারহোল্ডার (যা W-2 Box 1-এ যোগ আছে)।',
    commonDocsEn: [
      'Form 7206 (Self-Employed Health Insurance Deduction worksheet/form)',
      'Monthly premium receipts / insurer invoices (medical, dental, vision, Medicare Part B/D, age-capped LTC)',
      'Form 1095-A (ACA Marketplace — triggers Form 8962 circular calculation!)',
      'S-Corp W-2 Box 1 & Box 14 (>2% shareholder verification) / Spouse W-2 benefits check',
    ],
    keyRulesEn: [
      'Net Profit Ceiling (Step 3 Order!): Line 17 CANNOT exceed `Net Business Profit − Line 15 (50% SE tax) − Line 16 (SEP/SIMPLE/Solo 401k)`. Any excess over remaining profit spills to Schedule A (subject to 7.5% AGI floor), NEVER creates a business loss!',
      'Month-by-Month Subsidized Plan Disqualification: You get $0 Line 17 deduction for ANY calendar month the taxpayer was ELIGIBLE to enroll in a subsidized employer health plan (through own W-2 job, spouse’s job, or parent’s plan)—even if they chose NOT to enroll!',
      'ACA Marketplace Circular Loop (Form 1095-A -> Form 8962): Line 17 lowers AGI -> higher Form 8962 Premium Tax Credit -> lowers net premiums paid -> changes Line 17! Use IRS Pub 974 / ProSeries iterative solver (never just subtract gross premium blindly).',
      'What Insurance Qualifies?: Medical, Dental, Vision, Medicare Part B / D / Medigap (for taxpayer, spouse, dependents, and under-27 children), plus Qualified Long-Term Care (LTC) premiums up to IRS age-based caps.',
      '>2% S-Corp Shareholder Mechanics: The S-Corp must pay or reimburse the premiums and include the total in W-2 Box 1 (excluded from Boxes 3 & 5 if nondiscriminatory); the shareholder then claims Form 7206 / Line 17 up to W-2 Box 1 wages.',
    ],
    keyRulesBn:
      'মূল ৪টি নিয়ম: (১) সীমা = ব্যবসার নিট লাভ − Line 15 − Line 16 (এর বেশি হলে অতিরিক্ত অংশ Schedule A-তে যায়, ব্যবসার লোকসান হয় না)। (২) যে মাসে নিজের বা স্পাউসের অফিস থেকে সাবসিডাইজড হেলথ প্ল্যান পাওয়ার সুযোগ (Eligibility) ছিল, সেই মাসের প্রিমিয়াম $0 বাদ যাবে (চাকরিজীবী স্পাউস প্ল্যানে যোগ্য হলেও নয়)। (৩) Form 1095-A থাকলে Form 8962-র সাথে Circular লুপ তৈরি হয়—অটো ইটারেটিভ ক্যালকুলেশন চালাতে হবে। (৪) Medicare Part B/D, ডেন্টাল, ভিশন ও বয়সভিত্তিক LTC-ও এর আওতায় আসে।',
    specialTable: {
      titleEn: 'SE Trio Step 3 Verification Matrix (Line 17 / Form 7206)',
      titleBn: 'Line 17 (Form 7206) যাচাই চার্ট',
      headers: ['Rule / Scenario', 'Allowed on Line 17?', 'Tax Preparer Action'],
      rows: [
        ['Remaining Profit = $80k − $5,652 (L15) − $14,870 (L16) = $59,478; Premiums = $9,600', 'YES — Full $9,600', 'Complete Form 7206; excess if profit < premiums goes to Sch A'],
        ['Sch C Net Profit = $4,000; L15 = $283; Premiums = $8,400', 'Capped at $3,717', 'Put $3,717 on Line 17; move leftover $4,683 to Sch A Medical'],
        ['Eligible for spouse W-2 employer plan Jan–Dec (declined it)', 'NO ($0 on Line 17)', 'Disallowed month-by-month if ANY subsidized plan eligibility exists'],
        ['ACA Marketplace Form 1095-A + Schedule C Profit', 'YES (Iterative Loop)', 'Run Form 8962 + Form 7206 iterative method in ProSeries'],
        ['>2% S-Corp Owner (Corp paid, shown in W-2 Box 1)', 'YES (up to W-2 Box 1)', 'Verify W-2 Box 1 includes health ins; deduct on Form 7206 / L17'],
        ['Self-Employed on Medicare Part B/D + Medigap', 'YES (100% qualified)', 'Include taxpayer & spouse Medicare premiums on Form 7206!'],
      ],
    },
    exampleEn:
      'Complete Trio Example: Consultant has $80,000 Schedule C profit -> Line 15 deducts $5,652 -> Line 16 SEP IRA deducts $14,870 -> Remaining business profit = $59,478. Client paid $11,400 for family health + dental insurance for all 12 months (spouse has NO employer coverage). All $11,400 fits comfortably under the $59,478 remaining ceiling -> Line 17 = $11,400. Total Trio AGI cuts = $5,652 + $14,870 + $11,400 = $31,922!',
    exampleBn:
      'সম্পূর্ণ Trio উদাহরণ: $80,000 Schedule C লাভ থেকে Line 15 ($5,652) ও Line 16 SEP IRA ($14,870) বাদ দিলে হাতে থাকে $59,478 লাভ। ক্লায়েন্ট পুরো ১২ মাস নিজ পরিবার ও ডেন্টাল প্রিমিয়াম $11,400 দিলে (স্পাউসের অফিসের প্ল্যান না থাকলে) পুরো $11,400 Line 17-এ বাদ যাবে। শুধু এই ৩ লাইনেই AGI কমবে মোট $31,922!',
    proSeriesTipEn: 'Always run Form 7206 in ProSeries! Watch TWO traps: (1) check the "eligible for subsidized employer/spouse plan" months checkbox, and (2) when Form 1095-A is present, verify ProSeries runs the iterative Form 8962/Line 17 calculation rather than double-deducting PTC subsidies.',
    proSeriesTipBn: 'ProSeries-এ Form 7206 খুলে দেখুন (১) কোনো মাসে স্পাউস/অফিস প্ল্যানে যোগ্য ছিলেন কি না, আর (২) Form 1095-A থাকলে Form 8962-র সাথে ইটারেটিভ ম্যাচিং ঠিক আছে কি না।',
    termNotes: [
      {
        term: 'Form 7206 (Self-Employed Health Insurance)',
        meaningEn: 'The IRS form introduced to compute Line 17 step-by-step across Schedule C, Schedule F, 1065 Partners, and >2% S-Corp shareholders—enforcing the profit ceiling minus Lines 15 & 16.',
        meaningBn: 'Line 17 হিসাব করার নির্ধারিত সরকারি ফর্ম হলো Form 7206, যা Line 15 ও 16 বাদ দেওয়ার পরের নিট লাভ সীমা যাচাই করে।',
      },
      {
        term: 'Iterative Loop (Form 1095-A & Form 8962)',
        meaningEn: 'Because Line 17 reduces AGI and lower AGI increases the ACA Premium Tax Credit (which lowers net premiums), IRS Pub 974 requires either iterative solving or the simplified formula so taxpayers never deduct premiums paid by tax credits.',
        meaningBn: 'Line 17 কমলে AGI কমে, আর AGI কমলে Form 8962-র সরকারি ক্রেডিট বাড়ে—ফলে নিজের পকেটের খরচ বদলে যায়। তাই সফটওয়্যার ইটারেটিভ লুপ দিয়ে সঠিক অংক বের করে।',
      },
      {
        term: 'SE Health Insurance & Schedule SE',
        meaningEn: 'Unlike regular W-2 pre-tax insurance, Schedule C/F Line 17 does NOT reduce Schedule SE self-employment tax (except certain >2% S-Corp W-2 Box 3/5 exemptions); it reduces Income Tax AGI and Form 8995 QBI.',
        meaningBn: 'Line 17 ইনকাম ট্যাক্সের AGI এবং ২০% QBI কমায়, কিন্তু এটি Schedule SE ট্যাক্স কমায় না।',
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
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "1099-INT" -> Open bank’s 1099-INT Worksheet -> Type penalty amount directly into Box 2',
    proSeriesTipEn: 'Press F6 -> Type "1099-INT" -> Open the bank’s Form 1099-INT Worksheet and type the penalty directly into Box 2; ProSeries automatically pushes it to Schedule 1 Line 18 (No Phase-out).',
    proSeriesTipBn: 'ProSeries শর্টকাট: F6 -> "1099-INT" -> ব্যাংকের 1099-INT Worksheet খুলে সরাসরি Box 2-তে জরিমানা লিখুন; সফটওয়্যার অটো তা Line 18-এ পাঠাবে।',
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
    titleEn: 'Alimony Paid',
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
    exampleEn:
      'Ex-spouse pays $14,400/yr alimony under a May 15, 2018 divorce decree to recipient (SSN 123-45-XXXX) -> Enter $14,400 on Line 19a, recipient SSN on Line 19b, and "05/15/2018" on Line 19c (post-2018 decrees get $0).',
    exampleBn:
      '১৫ মে ২০১৮-র ডিভোর্স চুক্তিতে বছরে $14,400 অ্যালিমনি দিলে Line 19a-তে $14,400, Line 19b-তে প্রাপকের SSN এবং Line 19c-তে "05/15/2018" দেবেন (২০১৯ বা পরের চুক্তিতে $0)।',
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
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 19 -> Enter recipient’s SSN, date of divorce & alimony paid',
    proSeriesTipEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 19 -> Enter recipient’s SSN (19b), original divorce date on or before Dec 31, 2018 (19c), and total alimony paid (19a). No phase-out, but post-2018 divorces are locked out.',
    proSeriesTipBn: 'ProSeries শর্টকাট: F6 -> "1040" -> Schedule 1, Line 19-এ গিয়ে প্রাপকের SSN (19b), ৩১ ডিসেম্বর ২০১৮-পূর্ব ডিভোর্স তারিখ (19c) এবং অ্যালিমনি অংক (19a) দিন।',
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
    titleEn: 'IRA Deduction',
    titleBn: 'IRA ডিডাকশন (Traditional IRA এবং Roth IRA / Form 8606 তুলনা)',
    category: 'Retirement & Education',
    highPriorityTag: '2026 Limits · Trad + Roth',
    phaseOutSingleEn: '$81,000 – $91,000 (if covered at work; No Phase-out if uncovered)',
    phaseOutJointEn: '$129,000 – $149,000 (covered) | $242,000 – $252,000 (spouse only covered) | None if neither covered',
    proSeriesCommandEn: 'Press F6 -> Type "IRA" -> Open IRA Contributions Worksheet -> Enter ACTUAL Traditional IRA contributions on Line 1 (never reduce manually!)',
    shortHookEn: 'Heavy Phase-out Line! Traditional IRA cap $7,500 ($8,600 age 50+); check Cases A/B/C by workplace 401(k). Roth IRA = $0 on Line 20 (Backdoor -> Form 8606)!',
    shortHookBn: '২০২৬ সীমা $7,500 ($8,600 বয়স ৫০+)। কর্মক্ষেত্রে 401(k)/প্ল্যান আছে কি না তার ওপর ভিত্তি করে Case A, B ও C অনুযায়ী Phase-out হয়! Roth IRA-তে Line 20 = $0 (Backdoor হলে Form 8606)।',
    whoQualifiesEn: [
      'Traditional IRA (Line 20): Taxpayers with taxable compensation contributing to a Traditional IRA (or nonworking spouse under MFJ Spousal IRA). Deduction rules split strictly into Case A, Case B, and Case C based on workplace coverage!',
      'Roth IRA (No Line 20 Deduction): Taxpayers within 2026 MAGI limits ($153k–$168k Single/HOH; $242k–$252k MFJ) — high earners above phaseout use Backdoor Roth via Nondeductible Traditional IRA + Form 8606!',
    ],
    whoQualifiesBn: 'অর্জিত আয় থাকা করদাতা (অথবা MFJ-তে উপার্জনহীন স্পাউসের জন্য Spousal IRA)। অফিসের পেনশন প্ল্যান অনুযায়ী Case A, B ও C নিয়মে Traditional IRA ছাড় হিসাব হয়; আর Roth-এ আয়সীমা ছাড়ালে Form 8606 দিয়ে Backdoor Roth করতে হয়।',
    commonDocsEn: [
      'Form 5498 (Traditional IRA Box 1 vs Roth IRA Box 10 — verify actual contribution receipts first!)',
      'Form 8606 (Nondeductible Traditional IRA Basis & Backdoor Roth Conversion)',
      'Form 1099-R (Code 2 / Code 7 if Backdoor Roth conversion occurred during 2026)',
      'W-2 Box 13 "Retirement plan" checkbox (determines Case A vs Case B vs Case C!)',
    ],
    keyRulesEn: [
      '2026 Combined Annual IRA Limit (IRS Notice 2025-67): $7,500 under age 50, or $8,600 for age 50+ (+$1,100 catch-up) across all Traditional + Roth IRAs combined (due April 15, 2027 — no extension!).',
      'Case A — YOU Have a Retirement Plan (e.g., 401k) at Work: Single/HOH phases out $81,000–$91,000 ($0 above $91k); MFJ phases out $129,000–$149,000 ($0 above $149k).',
      'Case B — YOU Do NOT Have a Plan, But Your Spouse DOES (MFJ): Phase-out range jumps to $242,000–$252,000 ($0 at $252,000+ combined MAGI).',
      'Case C — NEITHER You Nor Your Spouse Has a Plan at Work: NO Phase-out! Full $7,500/$8,600 deduction allowed regardless of income.',
      '2026 Line 20 MFS Lived-Apart Checkbox: Living together even 1 day triggers the strict $0–$10,000 MFS phase-out; check the box ONLY if MFS and lived apart for the ENTIRE year.',
      'Roth IRA Direct & Backdoor Roth (Form 8606): Roth IRA gets $0 on Line 20 (direct 2026 Roth MAGI phaseout: $153k–$168k Single / $242k–$252k MFJ). High earners contribute $7,500/$8,600 nondeductible Traditional IRA (Form 8606 Part I) -> convert to Roth (Form 8606 Part II) — watch the Dec 31 Pro-Rata aggregation rule across all Traditional/SEP/SIMPLE IRAs!',
    ],
    keyRulesBn:
      'Case A (নিজের কর্মক্ষেত্রে 401k থাকলে): Single $81k–$91k এবং MFJ $129k–$149k-এর পর $0 হয়ে যায়। Case B (নিজের নেই কিন্তু স্পাউসের কর্মক্ষেত্রে থাকলে MFJ): সীমা বেড়ে $242k–$252k। Case C (দুজনের কারো অফিসেই প্ল্যান না থাকলে): কোনো Phase-out নেই—যত আয়ই হোক পুরো $7,500/$8,600 বাদ যায়! ProSeries টিপ: IRA Worksheet-এ কখনো হাতে হিসাব কমিয়ে বসাবেন না—পুরো জমা অংক বসান, সফটওয়্যার অটো Phase-out করবে। Roth IRA-তে Line 20 = $0 (Backdoor Roth হলে Form 8606 ও ৩১ ডিসেম্বর Pro-Rata নিয়ম দেখুন)।',
    specialTable: {
      titleEn: '2026 Traditional IRA (Case A / B / C) vs. Roth IRA vs. Backdoor Roth',
      titleBn: '২০২৬ Traditional IRA (Case A/B/C) বনাম Roth IRA ও Backdoor Roth',
      headers: ['Rule / Scenario (2026)', 'Traditional IRA (Line 20)', 'Roth IRA (Direct)', 'Backdoor Roth (High Earner)'],
      rows: [
        ['2026 Cap (< Age 50 / 50+)', '$7,500 / $8,600 (shared cap)', '$7,500 / $8,600 (shared cap)', '$7,500 / $8,600 via Trad -> Convert'],
        ['Case A: Covered at Work (W-2 Box 13)', 'Single: $81k–$91k | MFJ: $129k–$149k', 'Single: $153k–$168k | MFJ: $242k–$252k', 'NO Income Limit!'],
        ['Case B: Spouse Covered Only (MFJ)', 'MFJ: $242,000 – $252,000', 'MFJ: $242,000 – $252,000', 'NO Income Limit!'],
        ['Case C: Neither Spouse Covered', 'NO Phase-out (Full at any income!)', 'Still subject to $153k/$242k Roth cap', 'Wait — if uncovered, Trad is deductible!'],
        ['Schedule 1 Line 20 Entry', 'Input ACTUAL contribution on IRA Wks L1', 'NO — Always $0 (after-tax)', 'NO — $0 on L20; Form 8606 Parts I & II'],
        ['MFS (Lived Together >= 1 Day)', '$0 – $10,000 (unless L20 checkbox)', '$0 – $10,000 (lived apart = Single)', 'Popular MFS workaround (check Pro-Rata)'],
        ['Withdrawals & Lifetime RMDs', 'Taxable at retirement; RMD age 73', '100% Tax-Free (5-yr/59½); NO RMD', '100% Tax-Free (5-yr conversion rule); NO RMD'],
      ],
    },
    exampleEn:
      'Case A/B/C & ProSeries Input Rule: Client contributes actual $7,500 to Traditional IRA (Single, MAGI $86,000, W-2 Box 13 checked -> middle of $81k–$91k Case A phaseout). Press F6 -> "IRA" -> Enter the FULL actual $7,500 on Line 1 (do NOT calculate 50% manually!); ProSeries computes the 50% MAGI phaseout automatically to $3,750 on Schedule 1 Line 20 and routes the remaining $3,750 nondeductible basis to Form 8606! (For Backdoor Roth at $220k income, enter $7,500 basis + conversion on Form 8606 -> $0 on Line 20).',
    exampleBn:
      'Case A ও ProSeries নিয়ম: Single করদাতার W-2 Box 13 চেক আছে, MAGI $86,000 ($81k–$91k সীমার মাঝামাঝি) এবং তিনি $7,500 জমা দিয়েছেন। ProSeries (F6 -> "IRA")-তে Line 1-এ পুরো $7,500-ই বসান—হাতে কমাবেন না! সফটওয়্যার অটো MAGI পড়ে ৫০% ($3,750) Line 20-তে বাদ দেবে এবং বাকি $3,750 Form 8606-এ পাঠাবে।',
    proSeriesTipEn: 'Press F6 -> Type "IRA" -> Open IRA Contributions Worksheet -> Enter actual Traditional contributions on Line 1 (DO NOT manually phase out!). Also NEVER enter Roth contributions here (Backdoor Roth uses Form 8606).',
    proSeriesTipBn: 'ProSeries শর্টকাট: F6 -> "IRA" -> IRA Contributions Worksheet খুলে Line 1-এ ক্লায়েন্টের প্রকৃত জমার পুরো অংক দিন (কখনো হাতে Phase-out হিসাব করে কমাবেন না!)। Roth IRA এখানে বসাবেন না।',
    termNotes: [
      {
        term: 'IRA = Individual Retirement Arrangement (Account)',
        meaningEn: 'IRA stands for Individual Retirement Arrangement (popularly called Individual Retirement Account). Named after Senator William Roth (Roth IRA) vs. pre-tax Traditional IRA; RMD stands for Required Minimum Distribution (mandatory withdrawals starting at age 73 for Traditional, never for Roth).',
        meaningBn: 'IRA-র পূর্ণরূপ Individual Retirement Arrangement (অনেকে Account-ও বলেন)। সিনেটর উইলিয়াম রথের নামে Roth IRA, আর অবসরে বাধ্যতামূলক উত্তোলন হলো RMD (Required Minimum Distribution)।',
      },
      {
        term: 'MAGI = Modified Adjusted Gross Income',
        meaningEn: 'IRS takes your AGI (Form 1040 Line 11) and adds back specific deductions (like Student Loan Interest, Foreign Earned Income Exclusion, and IRA deduction itself) to compute MAGI — the exact benchmark used for IRA (Line 20) and Student Loan (Line 21) phase-outs.',
        meaningBn: 'MAGI-এর পূর্ণরূপ Modified Adjusted Gross Income। AGI-এর সাথে কিছু নির্দিষ্ট ছাড় যোগ করে MAGI বের করা হয়—যা দিয়ে IRA ও Student Loan-এর Phase-out মাপা হয়।',
      },
      {
        term: 'Traditional IRA vs Roth IRA (Line 20 vs Tax-Free Future)',
        meaningEn: 'Traditional IRA gives an upfront tax deduction on Schedule 1 Line 20 (if eligible) and taxes withdrawals later; Roth IRA gives $0 deduction today on Line 20, grows 100% tax-free forever, and has zero lifetime RMDs.',
        meaningBn: 'Traditional IRA আজ Line 20-তে ট্যাক্স কমায় কিন্তু অবসরে ট্যাক্স দেয়; Roth IRA আজ কোনো ডিডাকশন দেয় না কিন্তু আজীবন লাভ ও উত্তোলন সম্পূর্ণ করমুক্ত এবং কোনো RMD বাধ্যবাধকতা নেই।',
      },
      {
        term: 'Backdoor Roth & Pro-Rata Rule (Form 8606)',
        meaningEn: 'High earners blocked by the $168k/$252k Roth cap deposit nondeductible cash into a Traditional IRA (Form 8606 Part I) and convert to Roth (Form 8606 Part II). If you hold pre-tax Traditional, SEP, or SIMPLE IRAs on Dec 31, IRS mixes pre-tax and basis pro-rata!',
        meaningBn: 'সরাসরি Roth-এর আয়সীমা ছাড়ালে Nondeductible Traditional IRA খুলে তা Roth-এ Convert করাকে Backdoor Roth বলে। তবে ৩১ ডিসেম্বর পুরনো Pre-tax Traditional/SEP/SIMPLE IRA থাকলে Pro-Rata নিয়মে আংশিক ট্যাক্স বসবে।',
      },
      {
        term: 'Kay Bailey Hutchison Spousal IRA (MFJ)',
        meaningEn: 'Even if one spouse had $0 earned income, a nonworking spouse can fund a full $7,500 ($8,600 if 50+) Traditional or Roth IRA as long as they file MFJ and the working spouse has sufficient earned income for both.',
        meaningBn: 'দুজনের একজন কোনো আয় না করলেও MFJ ফাইল করলে এবং অপর স্পাউসের যথেষ্ট অর্জিত আয় থাকলে দুজনেই সম্পূর্ণ $7,500 ($8,600) করে IRA করতে পারেন।',
      },
      {
        term: '5-Year Rule & Principal Access (Roth)',
        meaningEn: 'Direct Roth IRA contributions (principal/basis) can always be withdrawn anytime with $0 tax and $0 penalty; tax-free withdrawal of earnings requires age 59½ + 5 tax years since your first Roth funding (converted amounts also carry their own 5-year recapture timer if under 59½).',
        meaningBn: 'Roth IRA-তে আপনার আসল জমা টাকা (Contribution) যেকোনো সময় ট্যাক্স ও জরিমানা ছাড়াই তোলা যায়; তবে মুনাফা (Earnings) করমুক্ত তুলতে বয়স ৫৯½ এবং প্রথম Roth খোলার পর ৫ বছর পূর্ণ হতে হয়।',
      },
    ],
  },
  {
    id: 'p2-line-21',
    lineNumber: 'Line 21',
    titleEn: 'Student Loan Interest Deduction',
    titleBn: 'শিক্ষা ঋণের সুদ ডিডাকশন (Student Loan Interest — Form 1098-E)',
    category: 'Retirement & Education',
    phaseOutSingleEn: '$85,000 – $100,000 ($0 at $100k+)',
    phaseOutJointEn: '$175,000 – $205,000 ($0 at $205k+)',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 21 -> Enter ACTUAL total qualified interest paid from Form 1098-E (do not phase out manually!)',
    shortHookEn: 'Up to $2,500 max! 2026 MAGI Phase-out: Single $85k–$100k | MFJ $175k–$205k. Strictly $0 for MFS or dependents!',
    shortHookBn: 'Form 1098-E অনুযায়ী সর্বোচ্চ $2,500 বাদ যায়! ২০২৬ Phase-out: Single $85k–$100k এবং MFJ $175k–$205k। MFS বা অন্যের ডিপেন্ডেন্ট হলে সম্পূর্ণ $0!',
    whoQualifiesEn: [
      'Taxpayers legally obligated to pay qualified higher-education loan interest who do NOT file Married Filing Separately (MFS) and neither they nor their spouse can be claimed as someone else’s dependent.',
    ],
    whoQualifiesBn: 'নিজের/স্ত্রী/ডিপেন্ডেন্টের শিক্ষা ঋণের সুদ পরিশোধকারী—তবে MFS স্ট্যাটাসে ফাইল করলে বা স্বামী/স্ত্রী কেউ অন্যের ডিপেন্ডেন্ট হলে নয়।',
    commonDocsEn: ['Form 1098-E (Student Loan Interest Statement)'],
    keyRulesEn: [
      'The Cap: Lesser of actual qualified interest paid or $2,500 per tax return.',
      '2026 MAGI Phase-out Limits: Single / HOH / Surviving Spouse = full deduction under $85,000, phases out $85,000–$100,000 ($0 at $100,000+). Married Filing Jointly = full under $175,000, phases out $175,000–$205,000 ($0 at $205,000+).',
      'Hard Conditions: Filing status CANNOT be Married Filing Separately (MFS = $0), and NEITHER taxpayer nor spouse can be claimed as a dependent on anyone else’s return.',
      'ProSeries Chef’s Rule: Always enter the full actual Form 1098-E interest paid — never reduce for MAGI phase-out manually; let ProSeries compute the phase-out.',
    ],
    keyRulesBn:
      'বার্ষিক সীমা $2,500। ২০২৬ MAGI Phase-out: Single/HOH $85,000–$100,000 ($100k+ হলে $0) এবং MFJ $175,000–$205,000 ($205k+ হলে $0)। MFS ফাইলার এবং অন্যের ডিপেন্ডেন্ট হতে পারা ব্যক্তিদের জন্য সম্পূর্ণ নিষিদ্ধ ($0)। ProSeries-এ পুরো সুদ বসাবেন, সফটওয়্যার অটো Phase-out করবে।',
    specialTable: {
      titleEn: '2026 Student Loan Interest MAGI Phase-Out Brackets (Schedule 1 Line 21)',
      titleBn: '২০২৬ স্টুডেন্ট লোন সুদের MAGI Phase-Out সীমা (Line 21)',
      headers: ['Filing Status (2026)', 'Full $2,500 Deduction', 'Phase-Out Range', '$0 Allowed (Upper Limit)'],
      rows: [
        ['Single / HOH / Qualifying Surviving Spouse', 'MAGI < $85,000', '$85,000 – $100,000', '$100,000 or more -> $0'],
        ['Married Filing Jointly (MFJ)', 'MAGI < $175,000', '$175,000 – $205,000', '$205,000 or more -> $0'],
        ['Married Filing Separately (MFS)', 'Not Eligible', 'Forbidden by Law', 'ALWAYS $0 at any income!'],
        ['Claimed as Dependent (Either Spouse)', 'Not Eligible', 'Disqualified', 'ALWAYS $0 at any income!'],
      ],
    },
    exampleEn:
      'Single graduate receives Form 1098-E showing $2,400 interest paid and has $92,500 MAGI (50% through the $85k–$100k phase-out). Press F6 -> "1040" -> Line 21 -> Enter the FULL actual $2,400 from Form 1098-E; ProSeries automatically reads MAGI and allows 50% ($1,200) on Schedule 1 Line 21! (At $102,000 MAGI or if filing MFS -> $0).',
    exampleBn:
      'Single করদাতার Form 1098-E-তে $2,400 সুদ এবং MAGI $92,500 ($85k–$100k সীমার মাঝামাঝি ৫০%): ProSeries-এর Line 21-এ পুরো $2,400-ই ইনপুট দিন; সফটওয়্যার অটো ৫০% অর্থাৎ $1,200 ডিডাকশন বের করবে। MAGI $100k+ বা MFS হলে $0 পাবেন।',
    proSeriesTipEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 21 -> Enter the actual Form 1098-E interest paid (NEVER calculate the $85k–$100k / $175k–$205k phase-out manually outside ProSeries!). Also warn MFS clients they get $0.',
    proSeriesTipBn: 'ProSeries শর্টকাট: F6 -> "1040" -> Schedule 1, Line 21-এ Form 1098-E-এর পুরো সুদ বসান (হাতে Phase-out কমাবেন না); MFS হলে $0 সতর্কতা দিন।',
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
    exampleEn:
      'Client asks about claiming college tuition on Schedule 1 Line 22 -> Leave Line 22 completely BLANK (reserved since 2021) and check Form 8863 (AOTC / Lifetime Learning Credit) instead.',
    exampleBn:
      'ক্লায়েন্ট কলেজের টিউশন খরচ Line 22-তে দিতে বললে লাইনটি একদম খালি রাখুন (সংরক্ষিত ঘর)—তার বদলে Form 8863 (AOTC/LLC ক্রেডিট) চেক করুন।',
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
    titleEn: 'Archer MSA Deduction',
    titleBn: 'আর্চার MSA ডিডাকশন (HSA-র মতো — Form 8853)',
    category: 'Special / Info Only',
    shortHookEn: 'Legacy medical savings account deduction (like HSA) for existing Archer MSA holders via Form 8853.',
    shortHookBn: 'HSA-র মতোই পুরনো মেডিকেল সেভিংস অ্যাকাউন্ট (Archer MSA)-এর অবদান Form 8853 দিয়ে Line 23-এ বাদ যায়।',
    whoQualifiesEn: ['Existing Archer MSA holders making eligible contributions (similar mechanics to HSA).'],
    whoQualifiesBn: 'পুরনো Archer MSA অ্যাকাউন্ট থাকা যোগ্য করদাতা।',
    commonDocsEn: ['Form 5498-SA', 'Form 8853'],
    keyRulesEn: ['Functions like HSA (Line 13) for legacy grandfathered Archer Medical Savings Accounts.'],
    keyRulesBn: 'কাজের ধরন অনেকটা Line 13 (HSA)-এর মতো, তবে ফর্ম হলো Form 8853।',
    exampleEn:
      'Taxpayer with a pre-2008 grandfathered Archer MSA deposits $2,000 personally into the account (Form 5498-SA) -> Complete Form 8853 Section A and enter $2,000 on Schedule 1 Line 23 (modern HSAs go on Line 13).',
    exampleBn:
      '২০০৮-পূর্ব পুরনো Archer MSA অ্যাকাউন্টে নিজ পকেট থেকে $2,000 জমা করলে Form 8853 Section A পূরণ করে Line 23-তে $2,000 বাদ দেবেন (আধুনিক HSA হলে Line 13)।',
    proSeriesTipEn: 'Only populate Line 23 via Form 8853 Section A; modern HDHP accounts belong on Form 8889 / Line 13.',
    proSeriesTipBn: 'আধুনিক HSA হলে Line 13 (Form 8889), কেবল পুরনো Archer MSA হলেই Line 23 (Form 8853) ব্যবহার করুন।',
    termNotes: [
      {
        term: 'Archer MSA = Archer Medical Savings Account (Grandfathered)',
        meaningEn: 'MSA stands for Medical Savings Account (named after Rep. Bill Archer). A pre-2008 precursor to the modern HSA for self-employed and small-business owners. No new Archer MSAs can be opened today — only existing legacy accounts report on Form 8853.',
        meaningBn: 'MSA-র পূর্ণরূপ Medical Savings Account। আধুনিক HSA চালুর আগে ২০০৮-পূর্ব প্রচলিত মেডিকেল সেভিংস অ্যাকাউন্ট। এখন নতুন অ্যাকাউন্ট খোলা যায় না—শুধু পুরনো অ্যাকাউন্ট থাকলেই Form 8853 ব্যবহার হয়।',
      },
    ],
  },
  {
    id: 'p2-line-24',
    lineNumber: 'Lines 24a–24z → Line 25',
    titleEn: 'Other Adjustments & Total Other Adjustments',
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
    exampleEn:
      'Employee gets a $240 court jury check while on full salary and turns it over to the employer -> Report +$240 on Part I Line 8h, deduct $240 on Line 24a, and sum into Line 25 (zero net tax impact!).',
    exampleBn:
      'বেতন চালু থাকায় আদালতের পাওয়া $240 জুরি চেক অফিসে জমা দিলে আগে Line 8h-এ +$240 আয় দেখিয়ে Line 24a-তে $240 বাদ দেবেন যা Line 25-এ যোগ হবে (নিট ট্যাক্স প্রভাব $0)।',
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
        meaningEn: 'Self-employed U.S. expats use Line 24j for the foreign housing deduction; foreign W-2 employees use the Foreign Housing Exclusion inside Line 8d. 2026 standard limit = $39,870 minus $21,264 annual base (e.g., $35,000 rent/utilities -> $13,736 benefit); mortgage principal & phone bills do NOT qualify.',
        meaningBn: 'বিদেশে থাকা স্ব-কর্মসংস্থিতরা ২০২৬-এ $21,264 বেস বাদে সর্বোচ্চ $39,870 সীমার ভেতরের বাড়িভাড়া/ইউটিলিটি (ফোন ছাড়া) খরচ Line 24j-তে পান; চাকরিজীবীরা পান Line 8d-তে।',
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
    titleEn: 'Total Adjustments to Income',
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
    exampleEn:
      'Taxpayer has Gross Income (1040 Line 9) = $92,000 and Part II adjustments: $350 Educator (L11) + $1,800 Student Loan (L21) = $2,150 -> Schedule 1 Line 26 = $2,150 flows to Form 1040 Line 10, lowering Line 11 AGI to $89,850.',
    exampleBn:
      'মোট আয় (1040 Line 9) $92,000 এবং Part II-তে $350 Educator (L11) + $1,800 স্টুডেন্ট লোন (L21) = $2,150 হলে, Schedule 1 Line 26 = $2,150 যাবে Form 1040 Line 10-এ এবং AGI কমে দাঁড়াবে $89,850।',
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
    adjustmentEn: 'Deductible Part of Self-Employment Tax',
    adjustmentBn: 'SE ট্যাক্সের ৫০% ডিডাকশন (Trio ধাপ ১)',
    line: 'Line 15',
    commonDocument: 'Schedule SE (auto 50%; subtracts BEFORE L16 & L17)',
  },
  {
    adjustmentEn: 'Self-Employed SEP, SIMPLE, and Qualified Retirement Plans',
    adjustmentBn: 'স্ব-কর্মসংস্থিত রিটায়ারমেন্ট প্ল্যান (Trio ধাপ ২)',
    line: 'Line 16',
    commonDocument: 'Custodian Records / Keogh-SEP Worksheet (20% after L15)',
  },
  {
    adjustmentEn: 'Self-Employed Health Insurance Deduction',
    adjustmentBn: 'স্ব-কর্মসংস্থিত স্বাস্থ্য বিমা (Form 7206 — Trio ধাপ ৩)',
    line: 'Line 17',
    commonDocument: 'Form 7206 / Premium Receipts / 1095-A (+ Form 8962 loop) / W-2 Box 1 (S-Corp)',
  },
  {
    adjustmentEn: 'Penalty on Early Withdrawal of Savings',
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
    adjustmentEn: 'IRA Deduction (Traditional IRA; Roth/Backdoor -> 8606)',
    adjustmentBn: 'IRA ডিডাকশন (Roth/Backdoor হলে Form 8606)',
    line: 'Line 20',
    commonDocument: 'Form 5498 / Form 8606 (Nondeductible & Backdoor Roth) / W-2 Box 13',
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
    questionEn: 'Are you a Pre-K–12 teacher, counselor, principal, aide, or school coach (900+ hrs)?',
    questionBn: 'আপনি কি Pre-K থেকে ১২শ শ্রেণির (Pre-K–12) শিক্ষক, কাউন্সেলর, প্রিন্সিপাল, এইড বা কোচ?',
    lineRef: 'Line 11',
    whatToCollectEn: 'Unreimbursed classroom/PE receipts ($350 Line 11 cap in 2026; excess → Sch A)',
  },
  {
    questionEn: 'Did you contribute personally to a Health Savings Account (HSA)?',
    questionBn: 'আপনি কি ব্যক্তিগতভাবে Health Savings Account (HSA)-তে টাকা জমা দিয়েছেন?',
    lineRef: 'Line 13',
    whatToCollectEn: 'Form 5498-SA, 1099-SA & W-2 Box 12 Code W (Form 8889)',
  },
  {
    questionEn: 'Are you self-employed (Schedule C/F or active K-1 Partner)? Check ALL Trio Lines 15->16->17!',
    questionBn: 'আপনি কি স্ব-কর্মসংস্থিত / ফ্রিল্যান্সার / পার্টনার? (Line 15 -> 16 -> 17 পরপর চেক করুন!)',
    lineRef: 'Lines 15–17 (SE Trio)',
    whatToCollectEn: 'Step 1: Sch SE 50% (L15) -> Step 2: SEP/Solo 401k (L16) -> Step 3: Form 7206 Health Ins (L17)',
  },
  {
    questionEn: 'Did you contribute to a SEP/Solo 401(k) or Traditional/Roth IRA (or Backdoor Roth conversion)?',
    questionBn: 'আপনি কি SEP/Solo 401(k) অথবা Traditional / Roth IRA বা Backdoor Roth করেছেন?',
    lineRef: 'Lines 16 / 20',
    whatToCollectEn: '2026 $7,500/$8,600 IRA cap: Form 5498, W-2 Box 13 & Form 8606 (Roth = $0 on L20!)',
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

export const PART2_PHASEOUT_PROSERIES_MATRIX: Part2PhaseOutProSeriesRow[] = [
  {
    line: 'Line 11',
    itemEn: 'Educator Expenses',
    itemBn: 'শিক্ষকের শ্রেণিকক্ষের খরচ',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Max $350/person ($700 MFJ); 900+ hrs Pre-K–12 state school + coaches (no college professors / homeschooling). Excess > $350 -> Sch A.',
    hardConditionsBn: 'জনপ্রতি $350 ($700 MFJ), ৯০০+ ঘণ্টা Pre-K–12 স্কুল ও কোচ (বিশ্ববিদ্যালয় ও হোমস্কুল নয়)।',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 11 -> Double click cell to open Form 1040 Worksheet (Adjustments to Income)',
  },
  {
    line: 'Line 13',
    itemEn: 'HSA Deduction',
    itemBn: 'হেলথ সেভিংস অ্যাকাউন্ট (HSA)',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Max $4,400 (Ind) / $8,750 (Fam) + $1,000 catch-up (55+). Must have HDHP, not a dependent, & strictly after-tax cash (no W-2 Code W).',
    hardConditionsBn: '২০২৬ সীমা $4,400 / $8,750 (+$1,000 বয়স ৫৫+); HDHP ও নিজের After-tax জমা (W-2 Code W নয়)।',
    proSeriesCommandEn: 'Press F6 -> Type "8889" -> Open Form 8889 (HSA) -> Enter personal after-tax contributions on Line 2',
  },
  {
    line: 'Line 15',
    itemEn: 'Deductible Part of Self-Employment Tax',
    itemBn: 'SE ট্যাক্সের ৫০% ডিডাকশন',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Exactly 50% of total Schedule SE tax (15.3% on 92.35% net profit; excludes 0.9% Addl Medicare). Subtracts BEFORE Lines 16 & 17.',
    hardConditionsBn: 'Schedule SE-র ঠিক ৫০%; Line 16 ও 17-এর আগেই বাদ যায়।',
    proSeriesCommandEn: 'Automatic Flow: No manual entry needed — flows automatically from Schedule SE based on Schedule C/F/K-1 income',
  },
  {
    line: 'Line 16',
    itemEn: 'Self-Employed SEP, SIMPLE, and Qualified Retirement Plans',
    itemBn: 'SEP / SIMPLE ও কোয়ালিফাইড প্ল্যান',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Capped up to $72,000 (SEP / Solo 401k <50; $80k 50+; $83,250 ages 60–63) or $17,000 (SIMPLE) based on net profit minus Line 15.',
    hardConditionsBn: 'SEP $72,000 / SIMPLE $17,000 / Solo 401(k) — Line 15 বাদ দেওয়ার পরের লাভের ওপর হিসাব হয়।',
    proSeriesCommandEn: 'Press F6 -> Type "Keogh" -> Open Self-Employed Retirement Plan Worksheet -> Enter plan type & actual contributions',
  },
  {
    line: 'Line 17',
    itemEn: 'Self-Employed Health Insurance Deduction',
    itemBn: 'স্ব-কর্মসংস্থিত স্বাস্থ্য বিমা',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Capped at net profit minus Lines 15 & 16. Disallowed any month eligible for own W-2 or spouse employer health plan; 1095-A iterates with 8962.',
    hardConditionsBn: 'নিট লাভ (− L15 ও L16) সীমা; স্পাউস/অফিস প্ল্যানে যোগ্য মাসে বন্ধ; 1095-A থাকলে 8962 লুপ চলে।',
    proSeriesCommandEn: 'Press F6 -> Type "7206" -> Open Form 7206 Wks -> Enter total qualified insurance premiums paid',
  },
  {
    line: 'Line 18',
    itemEn: 'Penalty on Early Withdrawal of Savings',
    itemBn: 'সময়ের আগে CD ভাঙানোর জরিমানা',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Must match penalty amount in Form 1099-INT Box 2; report full Box 1 interest on Form 1040 Line 2b (do NOT net inside Schedule B).',
    hardConditionsBn: 'Form 1099-INT Box 2-এর সমান; Box 1 পুরোটা 1040 Line 2b-তে রাখতে হবে।',
    proSeriesCommandEn: 'Press F6 -> Type "1099-INT" -> Open bank’s 1099-INT Worksheet -> Type penalty amount directly into Box 2',
  },
  {
    line: 'Line 19a–c',
    itemEn: 'Alimony Paid',
    itemBn: 'প্রদানকৃত অ্যালিমনি (Pre-2019)',
    phaseOutSingleEn: 'No Phase-out',
    phaseOutJointEn: 'No Phase-out',
    hardConditionsEn: 'Hard timeline condition: Divorce decree must be legally executed on or before Dec 31, 2018 (2019+ locked out). Recipient SSN (19b) required.',
    hardConditionsBn: '৩১ ডিসেম্বর ২০১৮ বা আগের ডিভোর্স চুক্তি বাধ্যতামূলক (২০১৯+ নয়); 19b-তে প্রাপকের SSN দিন।',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 19 -> Enter recipient’s SSN, date of divorce & total alimony paid',
  },
  {
    line: 'Line 20',
    itemEn: 'IRA Deduction',
    itemBn: 'IRA ডিডাকশন (Case A/B/C ও Roth)',
    phaseOutSingleEn: '$81,000 – $91,000 (Case A if covered at work)',
    phaseOutJointEn: '$129,000 – $149,000 (Case A) | $242,000 – $252,000 (Case B spouse only) | None (Case C)',
    hardConditionsEn: 'Cap $7,500 ($8,600 age 50+). Case C (neither covered): No phase-out! Roth IRA = $0 on Line 20 (direct $153k–$168k Single / $242k–$252k MFJ; Backdoor -> Form 8606).',
    hardConditionsBn: 'সীমা $7,500 ($8,600 বয়স ৫০+); Case C-তে কোনো Phase-out নেই! Roth Line 20 = $0 (Backdoor হলে Form 8606)।',
    proSeriesCommandEn: 'Press F6 -> Type "IRA" -> Open IRA Contributions Worksheet -> Enter ACTUAL Traditional IRA contribution on Line 1',
  },
  {
    line: 'Line 21',
    itemEn: 'Student Loan Interest',
    itemBn: 'শিক্ষা ঋণের সুদ (Form 1098-E)',
    phaseOutSingleEn: '$85,000 – $100,000 ($0 at $100k+)',
    phaseOutJointEn: '$175,000 – $205,000 ($0 at $205k+)',
    hardConditionsEn: 'Max $2,500 interest paid (Form 1098-E). Forbidden ($0) if Married Filing Separately OR if either spouse can be claimed as a dependent.',
    hardConditionsBn: 'সর্বোচ্চ $2,500; MFS বা অন্যের ডিপেন্ডেন্ট হলে সম্পূর্ণ নিষিদ্ধ ($0)।',
    proSeriesCommandEn: 'Press F6 -> Type "1040" -> Scroll down to Schedule 1, Line 21 -> Enter ACTUAL total qualified interest paid from Form 1098-E',
  },
];

export const PART2_PROSERIES_CHEF_TIP = {
  titleEn: "Chef's Insight: ProSeries Pro-Tip for Phase-Outs (Lines 20 & 21)",
  titleBn: "Chef's Insight: Phase-out নিয়ে ProSeries ব্যবহারের মূল নিয়ম",
  bodyEn:
    'When entering numbers into the IRA Worksheet (Line 20) or Student Loan Interest cells (Line 21), ALWAYS input the FULL actual amount the client paid/contributed. NEVER perform manual phase-out math outside the software! ProSeries reads the client’s total MAGI on the return and automatically computes the allowed deduction (or zeroes it out above the phase-out ceiling).',
  bodyBn:
    'IRA Worksheet বা Student Loan Interest ঘরে ইনপুট দেওয়ার সময় সবসময় ক্লায়েন্টের প্রকৃত জমার বা সুদের **পুরো অংক** বসাবেন—নিজে হাতে কখনো Phase-out হিসাব করে কমাবেন না! ProSeries রিটার্নের মোট MAGI পড়ে নিয়ে ২০২৬ আইনের সীমা অনুযায়ী নিজেই সঠিক ডিডাকশন বা $0 হিসাব করে নেবে।',
};

