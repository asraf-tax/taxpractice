export interface FoundationBlock {
  headingEn: string;
  headingBn: string;
  bulletsEn: string[];
  bulletsBn: string[];
}

export interface FoundationTopic {
  id: string;
  sessionNumber: 'Session 01' | 'Session 02' | 'Session 03';
  topicNumber: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  blocks: FoundationBlock[];
  table?: {
    titleEn: string;
    headers: string[];
    rows: string[][];
  };
  keyTakeawayEn: string;
  keyTakeawayBn: string;
  exampleEn?: string;
  exampleBn?: string;
  termNotes?: { term: string; meaningEn: string; meaningBn: string }[];
  refs: string[];
}

export const SESSIONS_01_02_03_TOPICS: FoundationTopic[] = [
  // ===========================================================================
  // SESSION 01 — PERSONAL TAX
  // ===========================================================================
  {
    id: 's01-who-files',
    sessionNumber: 'Session 01',
    topicNumber: 'S01 · Topic 1',
    titleEn: 'Who Files Form 1040, 1040-SR & 1040-NR and Filing Requirements',
    titleBn: 'কারা Form 1040, 1040-SR ও 1040-NR ফাইল করেন এবং ফাইলিংয়ের শর্তসমূহ',
    summaryEn:
      'Personal income tax residency determines whether a taxpayer reports worldwide income (1040 / 1040-SR) or U.S.-source income (1040-NR).',
    summaryBn:
      'করদাতার রেসিডেন্সি স্ট্যাটাস নির্ধারণ করে তিনি Worldwide Income (Form 1040 / 1040-SR) নাকি শুধু U.S. Source Income (Form 1040-NR) রিপোর্ট করবেন।',
    blocks: [
      {
        headingEn: 'U.S. Citizen or Resident Alien vs. Nonresident Alien',
        headingBn: 'U.S. নাগরিক / Resident Alien বনাম Nonresident Alien',
        bulletsEn: [
          'U.S. Citizen or Resident Alien: Reports Worldwide Income on Form 1040 (or Form 1040-SR for taxpayers age 65 or older).',
          'Nonresident Alien: Reports U.S.-Source Income on Form 1040-NR.',
          'How the Personal Tax System Works: Income Earned → Income Reported → Tax Calculated → Payments Compared → Refund or Amount Due.',
        ],
        bulletsBn: [
          'U.S. নাগরিক বা Resident Alien হলে Form 1040-এ (অথবা ৬৫+ বয়সীদের জন্য Form 1040-SR-এ) Worldwide Income রিপোর্ট করতে হয়।',
          'Nonresident Alien হলে Form 1040-NR-এ শুধু U.S. Source Income রিপোর্ট করতে হয়।',
          'সিস্টেমের ধাপ: Income Earned → Income Reported → Tax Calculated → Payments Compared → Refund বা Amount Due।',
        ],
      },
      {
        headingEn: 'Do I Need To File? (5 Key Factors)',
        headingBn: 'কখন ট্যাক্স রিটার্ন ফাইল করতে হয়? (৫টি মূল বিষয়)',
        bulletsEn: [
          'Filing obligation depends on: (1) Filing Status, (2) Age, (3) Gross Income, (4) Dependency Status, and (5) Self-Employment Income.',
          'Important Rule: You may file a return even when not legally required in order to claim a refund (e.g., withheld taxes or refundable credits).',
        ],
        bulletsBn: [
          'ফাইলিং বাধ্যবাধকতা নির্ভর করে: ১. Filing Status, ২. বয়স, ৩. Gross Income, ৪. Dependency Status এবং ৫. Self-Employment Income-এর ওপর।',
          'গুরুত্বপূর্ণ নিয়ম: আইনগতভাবে ফাইল করা বাধ্যতামূলক না হলেও ট্যাক্স রিফান্ড পাওয়ার জন্য আপনি রিটার্ন ফাইল করতে পারবেন।',
        ],
      },
    ],
    keyTakeawayEn:
      'Always confirm U.S. tax residency first, and remember clients below threshold should still file if taxes were withheld or refundable credits apply.',
    keyTakeawayBn:
      'প্রথমেই রেসিডেন্সি যাচাই করুন; আয় কম হলেও রিফান্ড ক্লেম করতে রিটার্ন ফাইল করা যায়।',
    exampleEn:
      'Part-time college student (not a dependent) earns $6,200 on Form W-2 with $480 federal tax withheld in Box 2 -> Even though $6,200 is below the 2026 Single filing threshold ($16,100), file Form 1040 to get all $480 refunded.',
    exampleBn:
      'একজন পার্ট-টাইম ছাত্র (কারো ডিপেন্ডেন্ট নন) W-2-তে $6,200 আয় করেছেন এবং Box 2-তে $480 ফেডারেল ট্যাক্স কাটা হয়েছে -> বাধ্যতামূলক না হলেও পুরো $480 রিফান্ড পেতে Form 1040 ফাইল করতে হবে।',
    termNotes: [
      {
        term: 'Worldwide Income vs. U.S.-Source Income',
        meaningEn:
          'U.S. citizens and Resident Aliens report all global earnings (jobs, banks, or property anywhere in the world) on Form 1040. Nonresident Aliens report only U.S.-connected income on Form 1040-NR.',
        meaningBn:
          'Worldwide Income মানে আমেরিকা ও বাংলাদেশসহ বিশ্বের যেকোনো দেশে অর্জিত সব আয় (1040)। আর U.S.-Source Income মানে শুধু আমেরিকার ভেতর থেকে হওয়া আয় (1040-NR)।',
      },
      {
        term: 'Tax Residency vs. Immigration Status',
        meaningEn:
          'IRS tax residency (Green Card or Substantial Presence Test) is a tax rule, not always the same as visa or immigration status.',
        meaningBn:
          'ট্যাক্সের দৃষ্টিতে কে Resident বা Nonresident তা ইমিগ্রেশন ভিসার চেয়ে IRS-এর Green Card ও দিন গণনার নিয়মের ওপর নির্ভর করে।',
      },
      {
        term: 'Filing Threshold vs. Voluntary Refund Filing',
        meaningEn:
          'Even if gross income is below the legal minimum to file, filing a return is the only way to get back federal taxes withheld on a W-2 or claim refundable credits.',
        meaningBn:
          'আয় কম থাকায় রিটার্ন করা বাধ্যতামূলক না হলেও, বেতন থেকে কেটে নেওয়া ট্যাক্স বা রিফান্ডেবল ক্রেডিট ফেরত পেতে হলে রিটার্ন ফাইল করতেই হবে।',
      },
    ],
    refs: ['Session 01 Slides 5–9', 'Form 1040 / 1040-SR / 1040-NR'],
  },
  {
    id: 's01-income-calculation',
    sessionNumber: 'Session 01',
    topicNumber: 'S01 · Topic 2',
    titleEn: 'Earned vs. Unearned Income, Tax Schedules & Form 1040 Calculation Flow',
    titleBn: 'Earned বনাম Unearned আয়, প্রধান ট্যাক্স শিডিউল এবং ট্যাক্স হিসাবের ধাপ',
    summaryEn:
      'Form 1040 separates Active (Earned) income from Passive (Unearned) income and flows through Adjustments, AGI, Deductions, Credits, and Payments.',
    summaryBn:
      'Form 1040 সক্রিয় আয় (Earned) ও নিষ্ক্রিয় আয় (Unearned)-কে আলাদা করে Adjustments, AGI, Deductions, Credits ও Payments-এর মাধ্যমে রিফান্ড বা বকেয়া নির্ণয় করে।',
    blocks: [
      {
        headingEn: 'Main Types of Income: Earned vs. Unearned',
        headingBn: 'আয়ের মূল ধরন: Earned বনাম Unearned Income',
        bulletsEn: [
          'Earned Income (Active Participation): Subject to Social Security/Medicare tax or Self-Employment tax; helps qualify for earned-income tax credits.',
          'Earned examples: Salary/Wages (Payroll, documented on Form W-2) and Freelancing / Independent Contractor (NOT payroll, documented on Form 1099).',
          'Unearned Income (Passive Participation): NO self-employment tax. Main examples: Interest (Line 2), Dividends (Line 3), IRA distributions (Line 4), Pensions & Annuities (Line 5), Social Security benefits (Line 6), Capital Gains (Line 7).',
        ],
        bulletsBn: [
          'Earned Income (Active): এতে Social Security/Medicare বা Self-Employment ট্যাক্স দিতে হয় এবং এটি ট্যাক্স ক্রেডিট পেতে সাহায্য করে।',
          'উদাহরণ: বেতন/মজুরি (Payroll, W-2) এবং ফ্রিল্যান্সিং/ইন্ডিপেন্ডেন্ট কন্ট্রাক্টর (পেরোল নয়, 1099)।',
          'Unearned Income (Passive): কোনো Self-Employment ট্যাক্স নেই। যেমন: Interest, Dividend, IRA, Pension/Annuity, Social Security ও Capital Gain।',
        ],
      },
      {
        headingEn: 'Common Tax Schedules & Step-by-Step Tax Calculation',
        headingBn: 'প্রচলিত ট্যাক্স শিডিউল ও ট্যাক্স ক্যালকুলেশন প্রবাহ',
        bulletsEn: [
          'Schedule C = Business Income | Schedule E = Rental Income & K-1 Income | Schedule F = Farming Income.',
          'Tax Calculation Flow: Income − Adjustments = Adjusted Gross Income (AGI) − Deductions = Taxable Income → Tax − Credits = Tax Liability − Payments = Refund / Amount Due.',
          'Trainer Formula: Knowledge + Skills + Certification + Experience = Independent Tax Professional.',
        ],
        bulletsBn: [
          'Schedule C = ব্যবসা আয় | Schedule E = ভাড়া (Rental) ও K-1 আয় | Schedule F = কৃষি (Farming) আয়।',
          'ট্যাক্স ক্যালকুলেশন: Income − Adjustments = AGI − Deductions = Taxable Income → Tax − Credits = Tax Liability − Payments = Refund / Amount Due।',
          'সাফল্যের সূত্র: Knowledge + Skills + Certification + Experience = Independent Tax Professional।',
        ],
      },
    ],
    keyTakeawayEn:
      'Memorize the exact Form 1040 pipeline from Income → AGI → Taxable Income → Tax Liability → Refund/Due, and match W-2 (Payroll) vs 1099 (Contractor).',
    keyTakeawayBn:
      'Income থেকে AGI হয়ে Refund/Amount Due পর্যন্ত প্রতিটি ধাপ এবং Schedule C/E/F-এর কাজ মুখস্থ রাখুন।',
    exampleEn:
      'Client (Single) has $50,000 W-2 wages (Earned) + $1,200 bank interest (Unearned) = $51,200 Total Income − $1,200 HSA adjustment = $50,000 AGI − $16,100 Standard Deduction = $33,900 Taxable Income (only W-2 wages pay FICA, not the $1,200 interest).',
    exampleBn:
      'Single ক্লায়েন্টের $50,000 W-2 বেতন (Earned) + $1,200 ব্যাংক সুদ (Unearned) = $51,200 মোট আয়; $1,200 HSA বাদ দিলে AGI $50,000 এবং $16,100 স্ট্যান্ডার্ড ডিডাকশন বাদ দিলে Taxable Income $33,900 (সুদের ওপর FICA ট্যাক্স লাগবে না)।',
    termNotes: [
      {
        term: 'Earned Income vs. Unearned Income',
        meaningEn:
          'Earned income comes from active work (W-2 wages, self-employment) and pays payroll/SE taxes. Unearned income comes from money or assets working for you (interest, dividends, capital gains, pensions) with no FICA/SE tax.',
        meaningBn:
          'Earned Income হলো শ্রম বা কাজের আয় (W-2 বা ফ্রিল্যান্সিং, যাতে SS/Medicare ট্যাক্স লাগে)। Unearned Income হলো বিনিয়োগ বা সম্পদ থেকে বিনা শ্রমে আসা আয় (সুদ, ডিভিডেন্ড, পেনশন), যাতে SE ট্যাক্স লাগে না।',
      },
      {
        term: 'AGI (Adjusted Gross Income)',
        meaningEn:
          'Gross Income minus above-the-line Adjustments (Schedule 1 Part II). AGI controls eligibility and phaseouts for dozens of credits and deductions.',
        meaningBn:
          'মোট আয় (Total Income) থেকে Schedule 1 Part II-এর Adjustments বাদ দিলে যা থাকে তা হলো AGI—এর ওপরেই অনেক ক্রেডিট ও ডিডাকশন পাওয়া নির্ভর করে।',
      },
      {
        term: 'Tax Liability vs. Withholding / Refund',
        meaningEn:
          'Tax Liability is your actual annual tax bill after credits. A Refund happens only when your payments/withholding + refundable credits exceed your Tax Liability.',
        meaningBn:
          'Tax Liability হলো ক্রেডিট বাদ দেওয়ার পর আপনার আসল বার্ষিক করের অঙ্ক। বছর জুড়ে বেশি ট্যাক্স জমা থাকলে তবেই অতিরিক্ত অংশ Refund হিসেবে ফেরত আসে।',
      },
    ],
    refs: ['Session 01 Slides 7, 10–16', 'Form 1040 Lines 1a–11a'],
  },

  // ===========================================================================
  // SESSION 02 — BUSINESS TAX
  // ===========================================================================
  {
    id: 's02-purpose-contractor-hobby',
    sessionNumber: 'Session 02',
    topicNumber: 'S02 · Topic 1',
    titleEn: 'Business Tax Returns, Contractor vs. Business & Business vs. Hobby',
    titleBn: 'বিজনেস ট্যাক্স রিটার্নের উদ্দেশ্য, কন্ট্রাক্টর বনাম ব্যবসা এবং ব্যবসা বনাম শখ (Hobby)',
    summaryEn:
      'Business income can be earned or unearned depending on structure and involvement; IRS strictly separates profit-motivated businesses from hobbies.',
    summaryBn:
      'ব্যবসার কাঠামো ও অংশগ্রহণের ওপর ভিত্তি করে ব্যবসার আয় Earned বা Unearned হতে পারে; IRS লাভজনক ব্যবসা ও শখের কাজের মধ্যে স্পষ্ট পার্থক্য করে।',
    blocks: [
      {
        headingEn: 'Purpose of Business Return & Consequences of Not Filing',
        headingBn: 'বিজনেস রিটার্নের উদ্দেশ্য ও ফাইল না করার ঝুঁকি',
        bulletsEn: [
          'Summarizes Business Income, Expenses, Assets, Liabilities, and Ownership information for the IRS.',
          'Businesses file to report annual income, claim deductible expenses, calculate taxes owed, report ownership info, and stay IRS-compliant.',
          'Failure to file can trigger: Penalties, Interest, IRS notices, and Loss of tax elections (such as S-Corp status).',
          'Why people form businesses: (1) Legal benefits (liability protection) and (2) Tax benefits (claiming business expenses and eligible losses, subject to exceptions).',
        ],
        bulletsBn: [
          'বিজনেস রিটার্ন IRS-এর কাছে ব্যবসার আয়, ব্যয়, সম্পদ, দায় এবং মালিকানার তথ্য উপস্থাপন করে।',
          'ফাইল না করলে: জরিমানা (Penalties), সুদ (Interest), IRS নোটিশ এবং গুরুত্বপূর্ণ ইলেকশন (যেমন S-Corp স্ট্যাটাস) বাতিল হতে পারে।',
          'ব্যবসা গঠনের মূল কারণ: ১. আইনি সুরক্ষা (Legal benefits) এবং ২. ট্যাক্স সুবিধা (ব্যয় ও লোকসান ক্লেম করার সুযোগ, ব্যতিক্রম সাপেক্ষে)।',
        ],
      },
      {
        headingEn: 'Independent Contractor vs. Business & Freelancer Conversion Nuance',
        headingBn: 'ইন্ডিপেন্ডেন্ট কন্ট্রাক্টর বনাম ব্যবসা এবং কনভার্শন টিপস',
        bulletsEn: [
          'Independent Contractor: Operates under SSN and receives 1099-NEC / 1099-MISC.',
          'Business Entity: Operates under EIN (Employer Identification Number) and uses P&L statements, Schedule K-1, or 1099-DIV.',
          'Extra Insight: Tax pros often convert freelancers to LLC/INC + S-Corp for legal protection and tax savings, BUT staying a freelancer/sole proprietor can be better if the taxpayer needs Earned Income (e.g., for credits).',
        ],
        bulletsBn: [
          'Independent Contractor: SSN ব্যবহার করে এবং 1099-NEC / 1099-MISC পায়।',
          'Business Entity: EIN ব্যবহার করে এবং P&L, K-1 বা 1099-DIV ডকুমেন্টের ওপর ভিত্তি করে রিটার্ন হয়।',
          'বিশেষ টিপস: ফ্রিল্যান্সারদের S-Corp/LLC করলে ট্যাক্স বাঁচে ও আইনি সুরক্ষা মেলে, তবে ক্লায়েন্টের Earned Income (ক্রেডিটের জন্য) দরকার হলে ফ্রিল্যান্সিংই ভালো হতে পারে।',
        ],
      },
    ],
    table: {
      titleEn: 'Business vs. Hobby Comparison (Session 02)',
      headers: ['Factor', 'Business', 'Hobby'],
      rows: [
        ['Tax Benefit', 'Can claim business expenses & losses', 'Cannot claim business expenses or losses'],
        ['Goal', 'Profit making', 'Fun / personal enjoyment'],
        ['Operations', 'Separate bank account, bookkeeping, payroll, etc.', 'No formal business records'],
        ['IRS Profit Test', 'Profit in at least 3 of 5 years', 'Fails the 3-in-5 years profit presumption'],
      ],
    },
    keyTakeawayEn:
      'Remember the 3-in-5 years profit rule and separate bookkeeping test for Business vs Hobby, and always check if a freelancer needs earned income before recommending S-Corp.',
    keyTakeawayBn:
      'ব্যবসা বনাম Hobby-তে ৩/৫ বছরের লাভের নিয়ম ও আলাদা ব্যাংক হিসাব জরুরি; S-Corp করার আগে Earned Income দরকার কি না দেখে নিন।',
    exampleEn:
      'Weekend photographer has a separate business checking account, marketing budget, and net profits in 3 of the last 5 years ($22k net) -> File Schedule C and deduct valid camera/travel costs; by contrast, a casual hobbyist with 5 straight loss years reports gross receipts on Line 8j only.',
    exampleBn:
      'একজন ফটোগ্রাফার আলাদা ব্যাংক অ্যাকাউন্ট ও মার্কেটিংসহ গত ৫ বছরে ৩ বছর লাভ করলে ($22k) Schedule C পাবেন; কিন্তু লাভের উদ্দেশ্য ছাড়া টানা ৫ বছর লস করলে সেটা Hobby (Line 8j) হিসেবে গণ্য হবে।',
    termNotes: [
      {
        term: 'Business vs. Hobby (3-of-5 Years Presumption)',
        meaningEn:
          'An activity is presumed for-profit if it shows a net profit in at least 3 of the last 5 tax years (2 of 7 for horse activities). Hobby income is taxable, but hobby expenses are generally disallowed.',
        meaningBn:
          'গত ৫ বছরের মধ্যে অন্তত ৩ বছর লাভ হলে IRS সেটিকে ব্যবসা হিসেবে ধরে। শখের (Hobby) কাজে আয় হলে ট্যাক্স দিতে হয়, কিন্তু ব্যবসার খরচ বাদ দেওয়া যায় না।',
      },
      {
        term: 'SSN Contractor vs. EIN Business Entity',
        meaningEn:
          'An independent contractor files under their personal SSN using Form 1099-NEC, while formal entities obtain an EIN from the IRS for business returns, payroll, and banking.',
        meaningBn:
          'ইন্ডিপেন্ডেন্ট কন্ট্রাক্টর নিজের SSN ও 1099-NEC দিয়ে ফাইল করেন; আর নিবন্ধিত ব্যবসা প্রতিষ্ঠান ব্যাংক, পেরোল ও বিজনেস রিটার্নের জন্য EIN ব্যবহার করে।',
      },
      {
        term: 'Earned Income Trade-Off on S-Corp Conversion',
        meaningEn:
          'S-Corp K-1 distributions are NOT earned income. Converting a low-profit freelancer to an S-Corp could reduce EITC or retirement contribution room if they rely on earned income.',
        meaningBn:
          'S-Corp-এর K-1 লাভ Earned Income হিসেবে গণ্য হয় না। তাই ক্লায়েন্টের EITC বা ক্রেডিটের জন্য Earned Income দরকার হলে S-Corp করলে উল্টো ক্ষতি হতে পারে।',
      },
    ],
    refs: ['Session 02 Slides 5–14'],
  },
  {
    id: 's02-entities-conversion',
    sessionNumber: 'Session 02',
    topicNumber: 'S02 · Topic 2',
    titleEn: 'Business Entities (State vs. Federal), Conversions (8832 & 2553) and Pros/Cons',
    titleBn: 'বিজনেস এনটিটি (State বনাম Federal), রূপান্তর (8832 ও 2553) ও সুবিধা-অসুবিধা',
    summaryEn:
      'State law creates entities (LLC, LP, LLP, Corp), while Federal tax law classifies them as Schedule C, 1065 Partnership, 1120 C-Corp, or 1120-S S-Corp.',
    summaryBn:
      'স্টেট আইনে LLC/LP/LLP/Corp গঠিত হয়, আর ফেডারেল ট্যাক্স আইনে সেগুলো Schedule C, 1065, 1120 বা 1120-S হিসেবে ফাইল হয়।',
    blocks: [
      {
        headingEn: 'Entity Conversion Path (Forms 8832 & 2553)',
        headingBn: 'এনটিটি কনভার্শন ধাপ (Form 8832 ও Form 2553)',
        bulletsEn: [
          'Step 1 (LLC to Corporation tax classification): SMLLC or MMLLC files Form 8832 (Entity Classification Election) to be taxed as a Corporation.',
          'Step 2 (Corporation / Eligible Entity to S-Corp): Files Form 2553 (Election by a Small Business Corporation) to elect S-Corporation status.',
          'Qualified Joint Venture: Married co-owners with no formal state entity can elect QJV and report directly on Schedule C instead of Form 1065.',
        ],
        bulletsBn: [
          'LLC (SMLLC/MMLLC) → [Form 8832] → Corporation → [Form 2553] → S-Corporation।',
          'Qualified Joint Venture: স্বামী-স্ত্রীর যৌথ ব্যবসা হলে ফর্ম ১০৬৫ না করে সরাসরি Schedule C-তে ফাইল করার সুযোগ থাকে।',
        ],
      },
      {
        headingEn: 'Pros & Cons of Federal Tax Entities',
        headingBn: 'ফেডারেল এনটিটিগুলোর সুবিধা ও অসুবিধা',
        bulletsEn: [
          'SMLLC (Sole Member): Easy to form, Disregarded Entity, No separate business return (Schedule C), Earned Income — Drawback: 15.3% Self-Employment (SE) Tax.',
          'MMLLC (Partnership — Form 1065): Easy to form, Pass-through taxation, Earned Income (active partner) — Drawbacks: 15.3% SE Tax + separate Form 1065 return required.',
          'C-Corporation (INC — Form 1120): Stronger limited liability, Fixed 21% corporate tax rate, allows diverse shareholders — Drawbacks: Double Taxation + separate Form 1120 required.',
          'S-Corporation (Form 1120-S): Pass-through taxation & NO SE tax on distributions (potential 15.3% SE tax savings) — Drawbacks: Only U.S. Citizens & Green Card holders can be shareholders, limited shareholder count, must file Form 1120-S, and must pay Reasonable Compensation.',
        ],
        bulletsBn: [
          'SMLLC: সহজ, Disregarded Entity, আলাদা রিটার্ন নেই (Schedule C) — অসুবিধা: ১৫.৩% SE ট্যাক্স।',
          'MMLLC (1065): Pass-through ও সক্রিয় পার্টনারের Earned Income — অসুবিধা: ১৫.৩% SE ট্যাক্স এবং আলাদা Form 1065।',
          'C-Corp (1120): শক্তিশালী আইনি সুরক্ষা, স্থির ২১% কর্পোরেট ট্যাক্স রেট — অসুবিধা: Double Taxation এবং Form 1120।',
          'S-Corp (1120-S): ডিস্ট্রিবিউশনে ১৫.৩% SE ট্যাক্স নেই — অসুবিধা: শুধু U.S. নাগরিক/গ্রিন কার্ড হোল্ডার শেয়ারহোল্ডার হতে পারেন, শেয়ারহোল্ডার সংখ্যা সীমিত, Reasonable Compensation (বেতন) দিতে হয় এবং Form 1120-S ফাইল করতে হয়।',
        ],
      },
    ],
    table: {
      titleEn: 'State vs. Federal Entity Mapping & Filing Deadlines (Session 02)',
      headers: ['Entity Type', 'Federal Classification', 'Tax Return', 'Original Due', 'Extended Due'],
      rows: [
        ['SMLLC / Sole Member', 'Sole Member (Disregarded)', 'Sch C / E / F (1040)', 'April 15', 'October 15'],
        ['MMLLC / Partnership / LP / LLP', 'Partnership', 'Form 1065', 'March 15 (3rd mo)', 'September 15'],
        ['S-Corporation (via 2553)', 'S-Corporation', 'Form 1120-S', 'March 15 (3rd mo)', 'September 15'],
        ['C-Corporation (INC/Corp)', 'Corporation (21% rate)', 'Form 1120', 'April 15 (June 30 FY: Sep 15)', 'October 15'],
      ],
    },
    keyTakeawayEn:
      'Pass-through multi-owner entities (1065 & 1120-S) are due March 15 (extended Sept 15); SMLLC & Calendar C-Corps (1120) are due April 15 (extended Oct 15; June 30 year-end C-Corp due Sept 15).',
    keyTakeawayBn:
      'Partnership (1065) ও S-Corp (1120-S) মার্চ ১৫ (এক্সটেনশন সেপ্ট ১৫); SMLLC ও ক্যালেন্ডার C-Corp (1120) এপ্রিল ১৫ (এক্সটেনশন অক্টো ১৫)।',
    exampleEn:
      'Single-member IT LLC nets $140,000/yr and pays 15.3% SE tax on all $140k on Schedule SE -> Files Form 2553 to elect S-Corp (Form 1120-S, due March 15), pays owner a $70,000 W-2 salary, and takes the remaining $70,000 K-1 distribution free of the 15.3% SE tax (~$10k/yr saved).',
    exampleBn:
      'একজন SMLLC মালিকের নিট লাভ $140,000 হলে পুরোটার ওপর ১৫.৩% SE ট্যাক্স আসে। Form 2553 দিয়ে S-Corp (1120-S, ডেডলাইন ১৫ মার্চ) করলে $70,000 ন্যায্য W-2 বেতন নিয়ে বাকি $70,000 K-1-এ নিলে প্রায় ~$10,000 SE ট্যাক্স সাশ্রয় হয়।',
    termNotes: [
      {
        term: 'Disregarded Entity (SMLLC)',
        meaningEn:
          'For federal income tax, the IRS ignores a single-member LLC (unless it elects 8832/2553) and treats it like a sole proprietorship directly on the owner’s Form 1040 Schedule C.',
        meaningBn:
          'Single-Member LLC আলাদা কোনো বিজনেস রিটার্ন করে না; ফেডারেল ট্যাক্সে IRS এটিকে মালিকের ব্যক্তিগত Schedule C-এর অংশ হিসেবেই ধরে নেয়।',
      },
      {
        term: 'Form 8832 vs. Form 2553',
        meaningEn:
          'Form 8832 elects Corporate tax treatment (C-Corp); Form 2553 elects S-Corporation status (pass-through taxation). Filing Form 2553 for an eligible LLC automatically covers the corporate classification.',
        meaningBn:
          'Form 8832 দিয়ে LLC-কে C-Corporation কর কাঠামোয় নেওয়া হয়, আর Form 2553 দিয়ে S-Corporation নির্বাচন করা হয়।',
      },
      {
        term: 'Double Taxation (C-Corp) vs. Pass-Through (1065 / 1120-S)',
        meaningEn:
          'C-Corps pay 21% tax at the corporate level AND shareholders pay tax again on dividends (double taxation). Pass-through entities send profits via Schedule K-1 directly to owners’ Form 1040.',
        meaningBn:
          'C-Corp প্রথমে কোম্পানির লাভে ২১% ট্যাক্স দেয় এবং শেয়ারহোল্ডার ডিভিডেন্ড নিলে আবার ট্যাক্স দেন (Double Taxation)। Pass-through-এ লাভ K-1 দিয়ে সরাসরি মালিকের ১০৪০-এ যায়।',
      },
      {
        term: 'Reasonable Compensation (S-Corp W-2)',
        meaningEn:
          'An active S-Corp shareholder-employee must take a fair W-2 salary subject to payroll taxes BEFORE taking tax-free-of-SE distributions on Schedule K-1.',
        meaningBn:
          'S-Corp-এর সক্রিয় মালিক সব টাকা K-1 ডিস্ট্রিবিউশন হিসেবে নিতে পারবেন না—আগে নিজেকে ন্যায্য W-2 বেতন (যাতে FICA ট্যাক্স আছে) দিতে হবে।',
      },
    ],
    refs: ['Session 02 Slides 15–24', 'Forms 8832 & 2553'],
  },
  {
    id: 's02-intake-workflow',
    sessionNumber: 'Session 02',
    topicNumber: 'S02 · Topic 3',
    titleEn: 'Business Client Intake, 8-Step Return Process & Required Documents',
    titleBn: 'ক্লায়েন্টকে ৫টি প্রথম প্রশ্ন, ৮-ধাপের রিটার্ন প্রক্রিয়া ও প্রয়োজনীয় কাগজপত্র',
    summaryEn:
      'Preparing a clean business return starts with 5 discovery questions, reviewing the prior-year return & financial statements, and gathering tax/bank/payroll records.',
    summaryBn:
      'সঠিক বিজনেস রিটার্নের জন্য ক্লায়েন্টকে প্রথম ৫টি প্রশ্ন, আগের বছরের রিটার্ন, P&L ও ব্যালেন্স শিট এবং ব্যাংক/পেরোল ডকুমেন্ট সংগ্রহ করা অপরিহার্য।',
    blocks: [
      {
        headingEn: 'First 5 Questions & Why Prior-Year Return Is Critical',
        headingBn: 'প্রথম ৫টি প্রশ্ন ও পূর্ববর্তী বছরের রিটার্ন কেন জরুরি',
        bulletsEn: [
          'First 5 Questions: (1) Business name? (2) Entity type (LLC, S-Corp, Partnership, Corp)? (3) Copy of prior-year tax return? (4) Current-year financial statements? (5) Has ownership changed during the year?',
          'Prior-Year Return reveals 7 critical items: Entity type, EIN, Owners, Ownership %, Depreciation schedules, Carryforward losses, and Prior elections.',
          'Financial Statements: P&L (Revenue, Expenses, Net Profit) + Balance Sheet (Assets, Liabilities + Equity).',
        ],
        bulletsBn: [
          '৫টি প্রশ্ন: ব্যবসার নাম, এনটিটির ধরন, আগের বছরের রিটার্ন, চলতি বছরের ফিন্যান্সিয়াল স্টেটমেন্ট এবং মালিকানা পরিবর্তন হয়েছে কি না।',
          'আগের রিটার্ন থেকে জানা যায়: এনটিটি টাইপ, EIN, মালিক ও শেয়ার %, Depreciation শিডিউল, Carryforward লস এবং আগের ইলেকশন।',
          'ফিন্যান্সিয়াল স্টেটমেন্ট: P&L (আয়, ব্যয়, নিট লাভ) এবং Balance Sheet (সম্পদ, দায় + ইক্যুইটি)।',
        ],
      },
      {
        headingEn: '8-Step Process, Frequent Ask-Abouts & Document Checklist',
        headingBn: '৮ ধাপের প্রক্রিয়া, অতিরিক্ত প্রশ্ন এবং ডকুমেন্ট তালিকা',
        bulletsEn: [
          '8-Step Workflow: 1. Receive documents → 2. Review prior return → 3. Review financials → 4. Request missing info → 5. Prepare return → 6. Review → 7. Client approval → 8. E-file / Paper-file.',
          'Frequently Needed Ask-Abouts: Equipment bought/sold, Vehicles purchased, New loans, PPP or ERC funds, Independent contractors paid, Employees hired, New bank accounts, Large owner withdrawals.',
          'Document Categories: Income (1099-NEC, 1099-MISC, 1099-K), Banking (Bank & Credit card statements), Payroll (Quarterly reports, W-2s, Form 941s), Other (Loan statements, Vehicle & Asset purchase invoices).',
        ],
        bulletsBn: [
          '৮ ধাপ: ডকুমেন্ট গ্রহণ → আগের রিটার্ন দেখা → ফিন্যান্সিয়াল দেখা → বাকি তথ্য চাওয়া → রিটার্ন তৈরি → রিভিউ → ক্লায়েন্টের অনুমোদন → E-file/Paper-file।',
          'অতিরিক্ত জিজ্ঞাসা: যন্ত্রপাতি বা গাড়ি ক্রয়/বিক্রয়, নতুন লোন, PPP/ERC ফান্ড, কন্ট্রাক্টর/কর্মচারী নিয়োগ, নতুন ব্যাংক অ্যাকাউন্ট, মালিকের বড় অঙ্কের টাকা উত্তোলন।',
          'ডকুমেন্টস: 1099-NEC/MISC/K, ব্যাংক ও ক্রেডিট কার্ড স্টেটমেন্ট, পেরোল রিপোর্ট (W-2, 941), লোন ও অ্যাসেট ক্রয়ের চালান।',
        ],
      },
    ],
    keyTakeawayEn:
      'Never start a business return without prior-year depreciation/carryforwards, P&L + Balance Sheet, and confirming ownership changes or large owner draws.',
    keyTakeawayBn:
      'আগের বছরের রিটার্ন (Depreciation ও Carryforward), P&L + Balance Sheet এবং ব্যাংক/পেরোল ডকুমেন্ট ছাড়া বিজনেস রিটার্ন শুরু করবেন না।',
    exampleEn:
      'New S-Corp client hands over only bank statements, but checking the prior-year 1120-S reveals $18,000 of remaining MACRS vehicle depreciation and a $25,000 owner loan -> Reviewing the prior return first prevents missing $4,500 of 2026 depreciation and misclassifying loan repayments as distributions.',
    exampleBn:
      'নতুন S-Corp ক্লায়েন্ট শুধু ব্যাংক স্টেটমেন্ট দিলে আগে গত বছরের 1120-S দেখে নিন—সেখানে থাকা $18,000 গাড়ির Depreciation এবং $25,000 মালিকের লোন না দেখলে চলতি বছরের ট্যাক্স ভুল হয়ে যাবে।',
    termNotes: [
      {
        term: 'P&L Statement (Income Statement) vs. Balance Sheet',
        meaningEn:
          'The Profit & Loss shows Revenue minus Expenses over the full year (income tax numbers). The Balance Sheet is a December 31 snapshot of Assets, Liabilities, and Owner Equity (required on 1065/1120-S/1120 above thresholds).',
        meaningBn:
          'P&L পুরো বছরের আয়, ব্যয় ও লাভ-ক্ষতি দেখায়। আর Balance Sheet বছরের শেষ দিনে ব্যবসার মোট সম্পদ, দেনা ও মালিকের মূলধনের হিসাব দেখায়।',
      },
      {
        term: 'Depreciation Schedule & Carryforwards',
        meaningEn:
          'Business equipment and vehicles are deducted over several years (or Sec. 179/Bonus) on Form 4562. Unused losses, credits, or charitable carryforwards must match the prior-year return.',
        meaningBn:
          'বড় যন্ত্রপাতি বা গাড়ির খরচ একবারে বা কয়েক বছরে ভাগ করে কাটা হয় (Depreciation)। আগের বছরের অব্যবহৃত লস বা ক্রেডিট পরের বছরে আনতে আগের রিটার্ন দেখা জরুরি।',
      },
      {
        term: 'Owner Draws / Distributions vs. Business Expenses',
        meaningEn:
          'Money an owner takes out of an LLC/Partnership/S-Corp is an equity Draw/Distribution—it does NOT reduce taxable profit on the P&L.',
        meaningBn:
          'মালিক নিজের ব্যক্তিগত খরচের জন্য ব্যবসা থেকে টাকা তুললে (Owner Draw) সেটি ব্যবসার খরচ হিসেবে লাভ থেকে বাদ যায় না—এটি মূলধন থেকে কমে।',
      },
    ],
    refs: ['Session 02 Slides 25–30'],
  },

  // ===========================================================================
  // SESSION 03 — IRS REPRESENTATION (EA PART 3)
  // ===========================================================================
  {
    id: 's03-ea-part3-rights',
    sessionNumber: 'Session 03',
    topicNumber: 'S03 · Topic 1',
    titleEn: 'EA Part 3 Scope, Circular 230 & Unlimited vs. Limited Representation Rights',
    titleBn: 'EA Part 3-এর পরিধি, Circular 230 এবং আনলিমিটেড বনাম লিমিটেড রিপ্রেজেন্টেশন অধিকার',
    summaryEn:
      'Part 3 transforms a tax preparer into a tax practitioner authorized to resolve post-filing IRS notices, audits, appeals, and collection cases.',
    summaryBn:
      'EA Part 3 একজন সাধারণ ট্যাক্স প্রিপেয়ারারকে পূর্ণাঙ্গ ট্যাক্স প্র্যাকটিশনারে রূপান্তর করে যিনি রিটার্ন ফাইলের পরের নোটিশ, অডিট ও কালেকশন সমস্যার সমাধান করেন।',
    blocks: [
      {
        headingEn: 'Why EA Part 3 Matters & Scope of Practice',
        headingBn: 'Part 3 কেন গুরুত্বপূর্ণ ও এর পরিধি',
        bulletsEn: [
          'Part 1 & Part 2 teach WHAT to report; Part 3 teaches HOW to help clients AFTER the return is filed — turning a preparer into a practitioner.',
          'Practitioner duties: Prepare returns, Respond to IRS notices, Handle audits, Request installment agreements, Request penalty abatement, Resolve collection issues, Represent clients before the IRS.',
          'EA Part 3 Exam Scope: Practice Before the IRS, Representation Rights, Circular 230, Ethics & Responsibilities, Due Diligence, Written Advice, Penalties & Sanctions, Taxpayer Rights, Appeals & Collections.',
        ],
        bulletsBn: [
          'Part 1 ও 2 শেখায় কী রিপোর্ট করতে হবে; Part 3 শেখায় রিটার্ন ফাইলের পরে ক্লায়েন্টকে কীভাবে IRS সমস্যায় সাহায্য করতে হয়।',
          'প্র্যাকটিশনারের কাজ: নোটিশের উত্তর দেওয়া, অডিট হ্যান্ডেল করা, কিস্তি (Installment Agreement), পেনাল্টি মওকুফ ও কালেকশন সমাধান করা।',
          'Part 3-এর বিষয়: Circular 230, নৈতিকতা, Due Diligence, Written Advice, জরিমানা, করদাতার অধিকার এবং Appeals ও Collections।',
        ],
      },
      {
        headingEn: 'Who Can Represent Taxpayers Before the IRS?',
        headingBn: 'কারা IRS-এর সামনে করদাতার প্রতিনিধিত্ব করতে পারেন?',
        bulletsEn: [
          'Unlimited Representation Rights: Enrolled Agents (EA), CPAs, and Attorneys (can represent any client on any matter before any IRS office).',
          'Limited Representation Rights: Unenrolled Preparers (restricted in who and which offices they may represent).',
          'Representation Flow: Tax Return Preparation → Return Filed → IRS Notice/Problem → Client Needs Help → Representation Before IRS → Problem Resolved.',
        ],
        bulletsBn: [
          'Unlimited Representation Rights: Enrolled Agent (EA), CPA এবং Attorney — যেকোনো ক্লায়েন্টকে IRS-এর যেকোনো স্তরে প্রতিনিধিত্ব করতে পারেন।',
          'Limited Representation Rights: Unenrolled Preparers (সীমিত প্রতিনিধিত্বের অধিকার)।',
        ],
      },
    ],
    keyTakeawayEn:
      'Only Enrolled Agents (EAs), CPAs, and Attorneys hold Unlimited Representation Rights under Circular 230; unenrolled preparers have Limited Representation Rights.',
    keyTakeawayBn:
      'EA, CPA ও Attorney-দের Unlimited Representation Rights আছে; Unenrolled Preparer-দের অধিকার সীমিত।',
    exampleEn:
      'Client owes $45,000 in back taxes from 2022–2024 returns prepared by a former preparer who vanished -> An Unenrolled Preparer cannot represent them before IRS Collections/Appeals, whereas an Enrolled Agent (EA) has Unlimited Rights to represent the client on any year and negotiate resolution.',
    exampleBn:
      'অন্যের তৈরি ২০২২–২০২৪ রিটার্নে $45,000 বকেয়া থাকায় IRS কালেকশনে সমস্যা হলে সাধারণ Unenrolled প্রিপেয়ারার কাজ করতে পারবেন না—কিন্তু একজন Enrolled Agent (EA) যেকোনো বছরের জন্য পূর্ণাঙ্গ প্রতিনিধিত্ব করতে পারেন।',
    termNotes: [
      {
        term: 'Circular 230',
        meaningEn:
          'Treasury Department regulations governing who may practice before the IRS, ethical duties, due diligence, conflict-of-interest rules, and disciplinary sanctions.',
        meaningBn:
          'Circular 230 হলো IRS-এর সামনে কাজ করা প্র্যাকটিশনারদের (EA, CPA, Attorney) পেশাগত আচরণ, নৈতিকতা ও নিয়ম-কানুনের মূল সরকারি বিধিমালা।',
      },
      {
        term: 'Unlimited vs. Limited Representation Rights',
        meaningEn:
          'EAs, CPAs, and Attorneys can represent any taxpayer on any tax year before IRS Exams, Collections, and Appeals. Unenrolled preparers (AFSP) may only represent clients whose returns they prepared and signed, and only before Revenue Agents/CSRs—never Appeals or Collections.',
        meaningBn:
          'EA, CPA ও অ্যাটর্নি যেকোনো ক্লায়েন্টের যেকোনো অডিট, কালেকশন ও আপিলে কথা বলতে পারেন। সাধারণ প্রিপেয়ারার (AFSP) শুধু নিজের তৈরি রিটার্নের প্রাথমিক অডিটে থাকতে পারেন, আপিল বা কালেকশনে নয়।',
      },
      {
        term: 'Due Diligence (IRC § 6695(g) & Circular 230 § 10.22)',
        meaningEn:
          'Preparers must verify facts, ask follow-up questions if info looks inconsistent, and document records—especially for HOH, EITC, CTC/ACTC/ODC, and AOTC (Form 8867).',
        meaningBn:
          'ক্লায়েন্টের কথা সন্দেহজনক বা অসম্পূর্ণ মনে হলে প্রিপেয়ারারের পাল্টা প্রশ্ন করে কাগজপত্র যাচাই ও সংরক্ষণ করার আইনি দায়িত্বই Due Diligence।',
      },
    ],
    refs: ['Session 03 Slides 4–10, 23–24', 'Circular 230'],
  },
  {
    id: 's03-practitioner-forms-cnc',
    sessionNumber: 'Session 03',
    topicNumber: 'S03 · Topic 2',
    titleEn: 'Core Practitioner Forms (2848, 8821, 9465, 656, 843, 911) & Resolution Options',
    titleBn: 'প্র্যাকটিশনারদের প্রধান ফর্মসমূহ (2848, 8821, 9465, 656, 843, 911) ও সমাধানের পথ',
    summaryEn:
      'Know the exact IRS form for Power of Attorney, Information Authorization, Payment Plans, Offer in Compromise, Penalty Relief, and Taxpayer Advocate help.',
    summaryBn:
      'পাওয়ার অব অ্যাটর্নি, তথ্য দেখা, কিস্তি চুক্তি, ওফার ইন কম্প্রোমাইজ, পেনাল্টি মওকুফ এবং অ্যাডভোকেট সহায়তার সঠিক ফর্মগুলো জানা আবশ্যক।',
    blocks: [
      {
        headingEn: '6 Essential Representation Forms',
        headingBn: '৬টি অপরিহার্য রিপ্রেজেন্টেশন ফর্ম',
        bulletsEn: [
          'Form 2848: Power of Attorney and Declaration of Representative (grants authority to represent and speak for the taxpayer).',
          'Form 8821: Tax Information Authorization (allows inspecting/receiving confidential tax info WITHOUT representation rights).',
          'Form 9465: Installment Agreement Request (monthly payment plan for unpaid balance).',
          'Form 656: Offer in Compromise (OIC — settle tax debt for less than the full amount when eligible).',
          'Form 843: Claim for Refund and Request for Abatement (used for Penalty Abatement requests).',
          'Form 911: Request for Taxpayer Advocate Service Assistance (urgent hardship / unresolved IRS delays).',
        ],
        bulletsBn: [
          'Form 2848: Power of Attorney (IRS-এর সাথে ক্লায়েন্টের পক্ষে কথা বলা ও প্রতিনিধিত্ব করার ক্ষমতা)।',
          'Form 8821: Tax Information Authorization (প্রতিনিধিত্ব নয়, শুধু তথ্য/ট্রান্সক্রিপ্ট দেখার অনুমতি)।',
          'Form 9465: Installment Agreement (বকেয়া ট্যাক্স কিস্তিতে পরিশোধের আবেদন)।',
          'Form 656: Offer in Compromise (আর্থিক অক্ষমতায় কম টাকায় ট্যাক্স দায় নিষ্পত্তির আবেদন)।',
          'Form 843: Penalty Abatement (জরিমানা মওকুফ বা রিফান্ড দাবি)।',
          'Form 911: Taxpayer Advocate Assistance (গুরুতর সমস্যায় Taxpayer Advocate Service-এর সহায়তা আবেদন)।',
        ],
      },
      {
        headingEn: 'When Client Cannot Pay Taxes (4 Balance-Due Paths)',
        headingBn: 'ক্লায়েন্ট বকেয়া ট্যাক্স দিতে না পারলে ৪টি সমাধান পথ',
        bulletsEn: [
          'Balance Due Options: (1) Installment Agreement (Form 9465), OR (2) Offer in Compromise (Form 656), OR (3) Penalty Abatement (Form 843), OR (4) Currently Not Collectible (CNC) Status.',
          'Services Offered by Practitioners: Notice Response, Audit Representation, Appeals, Collections, Installment Agreements, Offer in Compromise, Penalty Abatement, Tax Planning.',
        ],
        bulletsBn: [
          'বকেয়া ট্যাক্স থাকলে: ১. Installment Agreement (Form 9465), ২. Offer in Compromise (Form 656), ৩. Penalty Abatement (Form 843), অথবা ৪. Currently Not Collectible (CNC) স্ট্যাটাস নেওয়া যায়।',
        ],
      },
    ],
    keyTakeawayEn:
      'Form 2848 grants representation authority; Form 8821 only grants view/receive information access. Use 9465 (Installment), 656 (OIC), 843 (Abatement), or 911 (Taxpayer Advocate).',
    keyTakeawayBn:
      '2848 = প্রতিনিধিত্ব করার ক্ষমতা; 8821 = শুধু তথ্য দেখা; 9465 = কিস্তি; 656 = OIC; 843 = পেনাল্টি মওকুফ; 911 = অ্যাডভোকেট সাহায্য।',
    exampleEn:
      'Client owes $28,000 and earns $2,100/mo with $2,050 in allowable living expenses and zero equity -> Instead of a hopeless $28,000 monthly payment plan (Form 9465), EA files Form 2848 + Form 656 (Offer in Compromise) or requests CNC hardship pause + Form 843 First-Time Penalty Abatement.',
    exampleBn:
      'ক্লায়েন্টের $28,000 বকেয়া থাকলেও মাসিক আয় ও খরচ সমান এবং কোনো সম্পদ না থাকলে পুরো কিস্তি (9465)-এর বদলে EA Form 2848 নিয়ে Form 656 (OIC) অথবা সাময়িক CNC বিরতি এবং Form 843 পেনাল্টি মওকুফের আবেদন করেন।',
    termNotes: [
      {
        term: 'Form 2848 (POA) vs. Form 8821 (TIA)',
        meaningEn:
          'Form 2848 allows you to advocate, negotiate, and sign waivers for a client before the IRS (requires EA/CPA/Attorney status). Form 8821 ONLY lets you receive/inspect IRS transcripts and notices without speaking on the client’s behalf.',
        meaningBn:
          'Form 2848 আপনাকে IRS-এর সাথে ক্লায়েন্টের পক্ষে তর্ক ও সমাধান করার ক্ষমতা দেয়। Form 8821 শুধু ট্রান্সক্রিপ্ট ও নোটিশ দেখার অনুমতি দেয়—প্রতিনিধিত্ব করার নয়।',
      },
      {
        term: 'Offer in Compromise (OIC — Form 656) vs. Installment Agreement (Form 9465)',
        meaningEn:
          'An Installment Agreement pays the full tax debt in monthly payments. An OIC settles the debt for LESS than owed based on Doubt as to Collectibility (income + asset equity cannot pay in full).',
        meaningBn:
          'কিস্তি চুক্তিতে (৯৪৬৫) পুরো বকেয়া মাসে মাসে দিতে হয়। আর OIC (৬৫৬) হলো ক্লায়েন্টের প্রকৃত আর্থিক সামর্থ্য না থাকলে মূল বকেয়ার চেয়ে কম টাকায় দায় মিটিয়ে ফেলার আবেদন।',
      },
      {
        term: 'Currently Not Collectible (CNC) vs. Penalty Abatement (Form 843)',
        meaningEn:
          'CNC temporarily pauses IRS collection/levies during severe financial hardship (though interest/penalties still accrue). Penalty Abatement (First Time Abate or Reasonable Cause) removes the penalty itself.',
        meaningBn:
          'CNC নিলে চরম আর্থিক কষ্টের কারণে IRS সাময়িকভাবে জব্দ বা কালেকশন বন্ধ রাখে (সুদ চালু থাকে)। আর Penalty Abatement হলো প্রথমবারের মতো (FTA) বা যুক্তিসঙ্গত কারণে জরিমানা মওকুফ করা।',
      },
    ],
    refs: ['Session 03 Slides 11–14'],
  },
  {
    id: 's03-tools-2848-cp2000',
    sessionNumber: 'Session 03',
    topicNumber: 'S03 · Topic 3',
    titleEn: 'Modern IRS Portals, Online vs. Paper Form 2848 & CP2000 Workflow',
    titleBn: 'আধুনিক IRS টুলস, অনলাইন বনাম পেপার Form 2848 এবং CP2000 নোটিশ সমাধান',
    summaryEn:
      'Practitioners use IRS Tax Pro Account, TDS, CAF, and PPS — and can obtain POA either electronically via IRS Online Account or via paper/upload Form 2848.',
    summaryBn:
      'প্র্যাকটিশনাররা Tax Pro Account, TDS, CAF এবং PPS ব্যবহার করেন এবং অনলাইনে বা পেপার Form 2848-এর মাধ্যমে POA অনুমোদন পান।',
    blocks: [
      {
        headingEn: '5 Modern IRS Tools & Portals',
        headingBn: '৫টি আধুনিক IRS টুলস ও পোর্টাল',
        bulletsEn: [
          'IRS Online Account (Taxpayers): View balances due, access transcripts, view notices, make payments, review payment plans, monitor account activity.',
          'IRS Tax Pro Account (Practitioners): Request authorizations electronically, manage authorizations, access taxpayer info, reduce paper delays, improve efficiency.',
          'Transcript Delivery System (TDS), CAF System (Centralized Authorization File), and Practitioner Priority Service (PPS).',
        ],
        bulletsBn: [
          'IRS Online Account (করদাতা): বকেয়া দেখা, ট্রান্সক্রিপ্ট নেওয়া, নোটিশ দেখা, পেমেন্ট করা ও পেমেন্ট প্ল্যান দেখা।',
          'IRS Tax Pro Account (প্র্যাকটিশনার): ইলেকট্রনিক পদ্ধতিতে POA/TIA অনুমোদন চাওয়া ও ম্যানেজ করা এবং পেপার ঝামেলা কমানো।',
          'অন্যান্য টুলস: Transcript Delivery System (TDS), CAF System ও Practitioner Priority Service (PPS)।',
        ],
      },
      {
        headingEn: 'Form 2848 Required Info, Online vs. Paper Flow & CP2000 Example',
        headingBn: 'Form 2848-এর তথ্য, অনলাইন বনাম পেপার প্রক্রিয়া ও CP2000 সমাধান',
        bulletsEn: [
          'Required Info for Form 2848: (1) Taxpayer Info (Name, Address, SSN or EIN); (2) Representative Info (Name, PTIN, CAF Number, Address, Telephone); (3) Tax Matters (e.g., Form 1040 – 2024); (4) Both Signatures (Taxpayer + Representative).',
          'Online POA Flow: Tax Pro creates request → Client gets notification → Client logs into IRS Online Account → Client approves → Processed → Representative gains authority.',
          'Paper Form 2848 Flow: Prepare 2848 → Client signs → Representative signs → Submit to IRS (Fax / Upload / Mail) → IRS processes → Representative can contact IRS.',
          'CP2000 Notice Example: Client receives CP2000 notice → Prepare Form 2848 → Send to client for signature → Submit to IRS → Obtain authorization → Contact IRS → Provide supporting documents → Resolve issue.',
        ],
        bulletsBn: [
          'Form 2848-এ লাগে: করদাতার নাম, ঠিকানা, SSN/EIN; প্র্যাকটিশনারের নাম, PTIN, CAF নম্বর, ঠিকানা, ফোন; বিষয় ও বছর (যেমন 1040–2024) এবং উভয়ের স্বাক্ষর।',
          'অনলাইন প্রক্রিয়ায় ক্লায়েন্ট IRS Online Account-এ ঢুকে এপ্রুভ করেন; পেপার প্রক্রিয়ায় উভয়ের স্বাক্ষরের পর Fax/Upload/Mail করা হয়।',
          'CP2000 উদাহরণ: নোটিশ পেলে আগে Form 2848 অনুমোদন নিয়ে তারপর IRS-এর সাথে যোগাযোগ করে সাপোর্টিং ডকুমেন্ট দিয়ে সমাধান করতে হয়।',
        ],
      },
    ],
    keyTakeawayEn:
      'Form 2848 requires BOTH Taxpayer and Representative signatures, PTIN + CAF Number, and specific form/tax years (e.g. 1040 – 2024) before contacting the IRS on a CP2000 notice.',
    keyTakeawayBn:
      'Form 2848-এ ক্লায়েন্ট ও প্র্যাকটিশনার উভয়ের স্বাক্ষর, PTIN ও CAF নম্বর থাকতে হয়; CP2000 সমাধানে আগে অনুমোদন তারপর ডকুমেন্ট জমা।',
    exampleEn:
      'Client receives a $6,400 CP2000 notice because a $22,000 stock sale (Form 1099-B) was omitted -> Practitioner files Form 2848 for "Income Tax / Form 1040 / 2024", pulls TDS transcript, submits Form 8949 showing $21,500 cost basis, and reduces the IRS proposed tax bill from $6,400 to ~$90.',
    exampleBn:
      '২০২৪ সালের $22,000 স্টক বিক্রি (1099-B) বাদ পড়ায় $6,400-এর CP2000 নোটিশ এলে প্র্যাকটিশনার "Form 1040 / 2024"-এর জন্য Form 2848 নিয়ে TDS ট্রান্সক্রিপ্ট চেক করেন এবং $21,500 Basis-সহ Form 8949 পাঠিয়ে $6,400 দাবি মাত্র ~$90-এ নামিয়ে আনেন।',
    termNotes: [
      {
        term: 'CAF Number (Centralized Authorization File) vs. PTIN',
        meaningEn:
          'A PTIN is your annual paid-preparer ID. A CAF Number is a separate 9-digit IRS tracking ID assigned to practitioners/appointees the first time a Form 2848 or 8821 is processed.',
        meaningBn:
          'PTIN হলো রিটার্ন তৈরির বাৎসরিক আইডি। আর CAF Number হলো IRS-এর দেওয়া স্থায়ী ৯-সংখ্যার নম্বর, যা দিয়ে IRS চেনে আপনি কোন কোন ক্লায়েন্টের POA/8821 অনুমোদিত।',
      },
      {
        term: 'TDS & PPS (Practitioner Priority Service)',
        meaningEn:
          'TDS (Transcript Delivery System) lets authorized tax pros download Wage & Income, Account, and Return transcripts online. PPS is the dedicated IRS phone line for practitioners calling with a valid 2848/8821.',
        meaningBn:
          'TDS হলো অনলাইনে ক্লায়েন্টের IRS ট্রান্সক্রিপ্ট নামানোর পোর্টাল। আর PPS হলো প্র্যাকটিশনারদের জন্য IRS-এর বিশেষ ফাস্ট-ট্র্যাক ফোন হেল্পলাইন।',
      },
      {
        term: 'CP2000 Notice (Automated Underreporter)',
        meaningEn:
          'A CP2000 is NOT a formal audit bill yet—it is an IRS proposal when 1099/W-2 data from third parties doesn’t match the Form 1040 filed. You respond with proof or corrected schedules by the deadline.',
        meaningBn:
          'CP2000 হলো IRS-এর কম্পিউটার ম্যাচিং নোটিশ: ব্যাংক বা কোম্পানির পাঠানো W-2/1099-এর সাথে রিটার্নের অমিল থাকলে এটি আসে। প্রমাণসহ জবাব দিলে ভুল দাবি সংশোধন করা যায়।',
      },
    ],
    refs: ['Session 03 Slides 15–22'],
  },
];
