export interface Session04Block {
  headingEn: string;
  headingBn: string;
  bulletsEn: string[];
  bulletsBn: string[];
}

export interface Session04Topic {
  id: string;
  topicNumber: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  blocks: Session04Block[];
  exampleEn?: string;
  exampleBn?: string;
  legalRefs: string[];
  termNotes?: { term: string; meaningEn: string; meaningBn: string }[];
  table?: {
    titleEn: string;
    headers: string[];
    rows: string[][];
  };
}

export const SESSION_04_TOPICS: Session04Topic[] = [
  {
    id: 'topic-1',
    topicNumber: 'Topic 1',
    titleEn: 'Who Files Form 1040, 1040-SR, and 1040-NR?',
    titleBn: 'কারা Form 1040, 1040-SR এবং 1040-NR ফাইল করেন?',
    summaryEn: "Before preparing a tax return, we must determine the taxpayer's U.S. tax residency status.",
    summaryBn: 'ট্যাক্স রিটার্ন প্রস্তুত করার আগে করদাতার U.S. tax residency status নির্ধারণ করতে হয়।',
    blocks: [
      {
        headingEn: '1. Form 1040 – Regular Individual Tax Return',
        headingBn: '১. Form 1040 – সাধারণ ব্যক্তিগত আয়কর রিটার্ন',
        bulletsEn: [
          'Used by U.S. citizens and Resident Aliens.',
          'Resident Aliens generally qualify through the Green Card Test or Substantial Presence Test.',
          'Reports worldwide income (income from the U.S. and other countries).',
          'Allows applicable deductions, credits, and filing statuses.',
        ],
        bulletsBn: [
          'U.S. নাগরিক এবং Resident Alien-রা এটি ব্যবহার করেন।',
          'Resident Alien সাধারণত Green Card Test বা Substantial Presence Test-এর মাধ্যমে নির্ধারিত হন।',
          'এতে Worldwide income (আমেরিকা ও অন্যান্য দেশের সব আয়) রিপোর্ট করতে হয়।',
          'প্রযোজ্য deduction, credit এবং filing status ব্যবহারের সুযোগ দেয়।',
        ],
      },
      {
        headingEn: '2. Form 1040-SR – Tax Return for Seniors',
        headingBn: '২. Form 1040-SR – বয়স্কদের জন্য ট্যাক্স রিটার্ন',
        bulletsEn: [
          'Available to taxpayers age 65 or older.',
          'Same tax rules as regular Form 1040.',
          'Optional; taxpayers can use either Form 1040 or 1040-SR.',
          'Has larger print for easier reading.',
        ],
        bulletsBn: [
          '৬৫ বছর বা তার বেশি বয়সী করদাতাদের জন্য।',
          'নিয়মগুলো সাধারণ Form 1040-এর মতোই।',
          'এটি ঐচ্ছিক; করদাতা Form 1040 বা 1040-SR যেকোনোটি ব্যবহার করতে পারেন।',
          'সহজে পড়ার জন্য অক্ষরগুলো বড় থাকে।',
        ],
      },
      {
        headingEn: '3. Form 1040-NR – Nonresident Alien Tax Return',
        headingBn: '৩. Form 1040-NR – Nonresident Alien ট্যাক্স রিটার্ন',
        bulletsEn: [
          'Used by Nonresident Aliens who have applicable U.S.-source income.',
          'Generally reports only U.S.-source income.',
          'Generally does not allow the standard deduction or Married Filing Jointly status.',
          'ECI (Effectively Connected Income): Income connected with a U.S. business or employment, generally taxed at graduated rates.',
          'NEC (Not Effectively Connected Income): Certain passive income, generally taxed at 30% or a lower treaty rate.',
        ],
        bulletsBn: [
          'যাঁরা Nonresident Alien এবং যাঁদের U.S.-source income আছে তাঁরা এটি ব্যবহার করেন।',
          'সাধারণত শুধু U.S.-source আয় রিপোর্ট করা হয়।',
          'সাধারণত Standard deduction বা Married Filing Jointly ব্যবহার করা যায় না।',
          'ECI: আমেরিকার ব্যবসা বা চাকরির সাথে যুক্ত আয় (সাধারণত graduated rate-এ ট্যাক্স হয়)।',
          'NEC: নির্দিষ্ট কিছু প্যাসিভ আয় (সাধারণত ৩০% বা কম treaty rate-এ ট্যাক্স হয়)।',
        ],
      },
      {
        headingEn: 'Important Terms & Other Forms',
        headingBn: 'গুরুত্বপূর্ণ শব্দ ও অন্যান্য ফর্ম',
        bulletsEn: [
          'Green Card Test: A person who has lawful permanent resident status.',
          'Substantial Presence Test: Generally requires 31 days in the current year and 183 weighted days over three years.',
          'Dual-Status Return: Used when someone is a resident alien for part of the year and a nonresident alien for another part.',
          'Form 1040-X: Used to correct a previously filed tax return.',
        ],
        bulletsBn: [
          'Green Card Test: যাঁর বৈধ স্থায়ী বসবাসের (lawful permanent resident) মর্যাদা আছে।',
          'Substantial Presence Test: সাধারণত চলতি বছরে ৩১ দিন এবং তিন বছরে weighted ১৮৩ দিন থাকা প্রয়োজন।',
          'Dual-Status Return: বছরের এক অংশে Resident Alien এবং অন্য অংশে Nonresident Alien হলে ব্যবহৃত হয়।',
          'Form 1040-X: আগে জমা দেওয়া ট্যাক্স রিটার্ন সংশোধন (correct) করতে ব্যবহৃত হয়।',
        ],
      },
    ],
    exampleEn:
      'A foreign national who passes the Substantial Presence Test generally files Form 1040 and reports worldwide income.',
    exampleBn:
      'উদাহরণ: কোনো বিদেশি নাগরিক যদি Substantial Presence Test পাস করেন, তবে তিনি সাধারণত Form 1040 ফাইল করবেন এবং worldwide income রিপোর্ট করবেন।',
    legalRefs: [],
    termNotes: [
      {
        term: 'Substantial Presence Test (183 Weighted Days)',
        meaningEn:
          'Counts 100% of current-year U.S. days + 1/3 of prior-year days + 1/6 of 2-years-ago days. If present at least 31 days this year and 183+ weighted days total, you are a Resident Alien (unless an exempt visa like F-1/J-1 applies).',
        meaningBn:
          'চলতি বছরের সব দিন + আগের বছরের ১/৩ দিন + ২ বছর আগের ১/৬ দিন যোগ করে যদি ১৮৩ দিন+ (এবং চলতি বছরে ৩১ দিন+) হয়, তবে তিনি ট্যাক্সের জন্য Resident Alien হবেন।',
      },
      {
        term: 'ECI vs. NEC Income (Form 1040-NR)',
        meaningEn:
          'ECI (Effectively Connected Income) is earned from working or running a U.S. trade/business and uses normal graduated tax brackets. NEC is passive U.S. investment income generally taxed at a flat 30% (unless lowered by tax treaty).',
        meaningBn:
          'ECI হলো আমেরিকার চাকরি বা ব্যবসা থেকে সরাসরি আয় (সাধারণ ট্যাক্স রেটে)। NEC হলো প্যাসিভ আয়, যাতে সাধারণত ৩০% ফ্ল্যাট ট্যাক্স বসে (ট্রিটি থাকলে কম হতে পারে)।',
      },
      {
        term: 'Dual-Status Return vs. Form 1040-X',
        meaningEn:
          'Dual-Status means the taxpayer changed residency mid-year (both Resident & Nonresident parts in one year). Form 1040-X is used later to fix mistakes on an already-filed return.',
        meaningBn:
          'বছরের মাঝপথে রেসিডেন্সি বদলালে Dual-Status রিটার্ন লাগে। আর আগে জমা দেওয়া রিটার্নে কোনো ভুল হলে তা সংশোধন করার ফর্ম হলো Form 1040-X।',
      },
    ],
  },
  {
    id: 'topic-2',
    topicNumber: 'Topic 2',
    titleEn: 'Who Is the Tax Authority in the USA?',
    titleBn: 'আমেরিকার ট্যাক্স কর্তৃপক্ষ কারা?',
    summaryEn: 'Look at the top of Form 1040. You will see two names: Department of the Treasury & Internal Revenue Service (IRS).',
    summaryBn: 'Form 1040-এর ওপরে দুটি নাম দেখা যায়: Department of the Treasury এবং Internal Revenue Service (IRS)।',
    blocks: [
      {
        headingEn: '1. Department of the Treasury & 2. Internal Revenue Service (IRS)',
        headingBn: '১. Department of the Treasury এবং ২. IRS',
        bulletsEn: [
          'Department of the Treasury: A department of the U.S. Federal Government; manages federal government finances; issues Treasury regulations.',
          'Internal Revenue Service (IRS): Operates under the Department of the Treasury; collects federal taxes; processes tax returns and refunds; conducts audits and enforces tax laws.',
          'Remember the Difference: Congress makes tax laws. Treasury issues tax regulations. IRS administers and enforces tax laws.',
          'Federal vs. State Taxes: Form 1040 is for Federal Income Tax. States such as California and New York may require separate state tax returns. State income taxes are not filed with the IRS.',
        ],
        bulletsBn: [
          'Department of the Treasury: ফেডারেল সরকারের অর্থ পরিচালনা করে এবং Treasury regulations জারি করে।',
          'IRS: Treasury-র অধীনে কাজ করে; ফেডারেল ট্যাক্স সংগ্রহ, রিটার্ন ও রিফান্ড প্রসেস, অডিট এবং ট্যাক্স আইন প্রয়োগ করে।',
          'পার্থক্য মনে রাখুন: Congress ট্যাক্স আইন তৈরি করে; Treasury রেগুলেশন জারি করে; IRS আইন পরিচালনা ও প্রয়োগ করে।',
          'Federal বনাম State ট্যাক্স: Form 1040 শুধু Federal ট্যাক্সের জন্য। California বা New York-এর মতো স্টেটে আলাদা স্টেট রিটার্ন লাগতে পারে, যা IRS-এ জমা হয় না।',
        ],
      },
    ],
    exampleEn:
      'Client lives in New York City, earns $75,000 W-2 wages, and asks why two returns exist -> Form 1040 goes to the IRS (federal tax under IRC/Treasury regs), while Form IT-201 goes separately to NY State Tax Dept (a Texas resident files Form 1040 only with $0 state return).',
    exampleBn:
      'উদাহরণ: নিউ ইয়র্কের কোনো ক্লায়েন্ট $75,000 W-2 বেতন পেলে ফেডারেল ট্যাক্সের জন্য Form 1040 যাবে IRS-এ আর স্টেট ট্যাক্সের জন্য Form IT-201 যাবে নিউ ইয়র্ক স্টেটে (Texas-এ থাকলে শুধু Form 1040 হবে)।',
    legalRefs: [
      '16th Amendment: Allows the federal government to tax income.',
      'IRC (Internal Revenue Code): Federal tax laws passed by Congress.',
      'IRC § 7805: Treasury authority to issue regulations.',
    ],
    termNotes: [
      {
        term: 'Congress vs. Treasury vs. IRS Roles',
        meaningEn:
          'Congress passes the law (IRC); the Department of the Treasury writes binding Regulations explaining how the law works; the IRS collects taxes, processes returns, and enforces compliance.',
        meaningBn:
          'আইন (IRC) বানায় Congress, সেই আইনের ব্যাখ্যায় রেগুলেশন লেখে Treasury, আর রিটার্ন জমা নেওয়া, রিফান্ড ও অডিটের কাজ করে IRS।',
      },
      {
        term: 'Federal Tax vs. State Income Tax',
        meaningEn:
          'Form 1040 goes ONLY to the IRS for federal tax. State returns go separately to state tax boards (like California FTB or NY); some states like Texas and Florida have no personal state income tax.',
        meaningBn:
          'Form 1040 শুধু ফেডারেল IRS-এর জন্য। স্টেট ট্যাক্স থাকলে (যেমন NY বা CA) আলাদাভাবে সেই স্টেট অফিসে ফাইল করতে হয়; Texas ও Florida-তে ব্যক্তিগত স্টেট ইনকাম ট্যাক্স নেই।',
      },
    ],
  },
  {
    id: 'topic-3',
    topicNumber: 'Topic 3',
    titleEn: 'What Is the Tax Year for Personal Tax?',
    titleBn: 'ব্যক্তিগত করের জন্য ট্যাক্স ইয়ার (Tax Year) কী?',
    summaryEn: 'Calendar Year, Fiscal Year, Short Tax Year, and Tax Year 2026 Deadlines.',
    summaryBn: 'ক্যালেন্ডার ইয়ার, ফিসক্যাল ইয়ার, শর্ট ট্যাক্স ইয়ার এবং ২০২৬ ট্যাক্স বছরের সময়সীমা।',
    blocks: [
      {
        headingEn: '1. Calendar Year, 2. Fiscal Year & 3. Short Tax Year',
        headingBn: '১. Calendar Year, ২. Fiscal Year ও ৩. Short Tax Year',
        bulletsEn: [
          'Calendar Year: Most individuals use the calendar year. Starts January 1 and ends December 31. Example: Tax Year 2026 = January 1, 2026, to December 31, 2026.',
          'Fiscal Year: A 12-month period ending in a month other than December (e.g., October 1, 2026, to September 30, 2027). Most individual taxpayers cannot simply choose their own fiscal year.',
          'Short Tax Year: A tax period of less than 12 months (e.g., when a taxpayer dies during the year, or approved change in accounting period).',
          'Important: An extension gives additional time to file, not to pay. Any tax due should generally be paid by April 15, 2027.',
        ],
        bulletsBn: [
          'Calendar Year: অধিকাংশ ব্যক্তি ১ জানুয়ারি থেকে ৩১ ডিসেম্বর ব্যবহার করেন (Tax Year 2026 = Jan 1, 2026 – Dec 31, 2026)।',
          'Fiscal Year: ডিসেম্বর ছাড়া অন্য কোনো মাসে শেষ হওয়া ১২ মাসের সময়কাল। সাধারণ ব্যক্তিগত করদাতা ইচ্ছেমতো এটি বেছে নিতে পারেন না।',
          'Short Tax Year: ১২ মাসের কম সময়ের ট্যাক্স পিরিয়ড (যেমন করদাতার মৃত্যু হলে বা হিসাবকাল পরিবর্তনের অনুমোদন পেলে)।',
          'গুরুত্বপূর্ণ: Extension ফাইল করার অতিরিক্ত সময় দেয়, টাকা পরিশোধের নয়! বকেয়া ট্যাক্স সাধারণত April 15, 2027-এর মধ্যে পরিশোধ করতে হয়।',
        ],
      },
    ],
    table: {
      titleEn: '4. Important Tax Deadlines (Tax Year 2026)',
      headers: ['Particulars', 'Deadline'],
      rows: [
        ['Regular filing and payment', 'April 15, 2027'],
        ['Extended filing deadline (Form 4868)', 'October 15, 2027'],
        ['Automatic extension for eligible taxpayers living abroad', 'Generally June 15, 2027'],
      ],
    },
    exampleEn:
      'Client owes $3,200 on 2026 Form 1040 and files Form 4868 on April 15, 2027 without paying -> Filing deadline extends to October 15, 2027 (avoiding the 5%/month late-filing penalty), but IRS still charges interest and Failure-to-Pay penalties from April 15, 2027 on the unpaid $3,200.',
    exampleBn:
      'উদাহরণ: ২০২৬ রিটার্নে $3,200 বকেয়া রেখে ১৫ এপ্রিল ২০২৭-এ টাকা না দিয়ে শুধু Form 4868 নিলে ফাইল করার সময় ১৫ অক্টোবর পর্যন্ত বাড়বে (৫% লেট ফাইলিং জরিমানা বাঁচবে), কিন্তু ১৫ এপ্রিল থেকেই $3,200-এর ওপর সুদ ও লেট পেমেন্ট জরিমানা চলবে।',
    legalRefs: [
      'IRC § 441: Taxable year.',
      'IRC § 442: Change of accounting period.',
      'IRC § 443: Short tax year.',
      'IRC § 6072: Filing deadlines.',
    ],
    termNotes: [
      {
        term: 'Form 4868 Extension = Time to FILE, Not Time to PAY',
        meaningEn:
          'Filing Form 4868 extends the paperwork deadline to October 15, avoiding the harsh 5%/month Failure-to-File penalty—but estimated tax owed is still due April 15 to avoid interest and Failure-to-Pay penalties.',
        meaningBn:
          'Form 4868 নিলে রিটার্ন জমার সময় ১৫ অক্টোবর পর্যন্ত বাড়ে এবং ৫% লেট ফাইলিং জরিমানা বাঁচে—কিন্তু বকেয়া টাকা ১৫ এপ্রিলের মধ্যেই না দিলে সুদ ও জরিমানা চলতে থাকে।',
      },
      {
        term: 'Calendar Year vs. Fiscal Year vs. Short Tax Year',
        meaningEn:
          'Individuals almost always use the Calendar Year (Jan 1–Dec 31). A Fiscal Year is 12 months ending in another month (rare for individuals), while a Short Tax Year covers fewer than 12 months (e.g., death or first/last business period).',
        meaningBn:
          'ব্যক্তিগত ট্যাক্সে বছর মানেই ১ জানুয়ারি–৩১ ডিসেম্বর (Calendar Year)। বছর পূর্ণ হওয়ার আগে কেউ মারা গেলে বা হিসাবকাল বদলালে তাকে Short Tax Year বলে।',
      },
      {
        term: 'June 15 Automatic Abroad Extension',
        meaningEn:
          'U.S. citizens/residents living and having their main place of business outside the U.S. on April 15 get an automatic 2-month extension to June 15 (still attach a statement, and interest runs from April 15 on unpaid tax).',
        meaningBn:
          '১৫ এপ্রিল তারিখে আমেরিকার বাইরে বসবাস ও কাজ করলে স্বয়ংক্রিয়ভাবে ১৫ জুন পর্যন্ত রিটার্ন জমার বাড়তি সময় পাওয়া যায় (তবে বকেয়া ট্যাক্সের সুদ ১৫ এপ্রিল থেকেই গণনা হয়)।',
      },
    ],
  },
  {
    id: 'topic-4',
    topicNumber: 'Topic 4',
    titleEn: 'Filed Pursuant to Section 301.9100-2',
    titleBn: 'Section 301.9100-2 অনুযায়ী ফাইলিং',
    summaryEn: 'This checkbox relates to certain taxpayers who missed a deadline to make a tax election but qualify for automatic IRS relief.',
    summaryBn: 'যাঁরা কোনো Tax Election-এর সময়সীমা মিস করেছেন কিন্তু স্বয়ংক্রিয় IRS রিলিফের যোগ্য, তাঁদের জন্য এই চেকবক্স।',
    blocks: [
      {
        headingEn: 'What is a Tax Election & Important Points',
        headingBn: 'Tax Election কী ও গুরুত্বপূর্ণ পয়েন্ট',
        bulletsEn: [
          'A tax election means choosing a particular tax treatment allowed by tax law.',
          'Generally provides an additional six months for certain qualifying elections.',
          'Special rules apply.',
          'The taxpayer must meet the IRS requirements.',
          'The applicable original or amended return must be filed correctly.',
        ],
        bulletsBn: [
          'Tax election মানে হলো ট্যাক্স আইনের অনুমোদিত কোনো নির্দিষ্ট ট্যাক্স পদ্ধতি বেছে নেওয়া।',
          'নির্দিষ্ট কিছু যোগ্য ইলেকশনের জন্য সাধারণত অতিরিক্ত ছয় (৬) মাস সময় পাওয়া যায়।',
          'এতে বিশেষ নিয়ম প্রযোজ্য এবং করদাতাকে IRS-এর শর্ত পূরণ করে সঠিকভাবে মূল বা সংশোধিত রিটার্ন জমা দিতে হয়।',
        ],
      },
    ],
    exampleEn:
      'A taxpayer misses the deadline to make a qualifying tax election. Under certain conditions, the IRS allows additional time to make that election.',
    exampleBn:
      'উদাহরণ: একজন করদাতা একটি যোগ্য Tax Election করার ডেডলাইন মিস করলে নির্দিষ্ট শর্তসাপেক্ষে IRS অতিরিক্ত ৬ মাস সময় দেয়।',
    legalRefs: ['Treasury Regulation § 301.9100-2.'],
    termNotes: [
      {
        term: 'Tax Election (Choosing a Tax Method)',
        meaningEn:
          'Certain IRS rules are optional choices—called elections (for example, S-Corp election, QJV election, or special depreciation/installment choices)—that normally must be made on a timely return by the due date.',
        meaningBn:
          'ট্যাক্স আইনে কিছু সুবিধা স্বয়ংক্রিয়ভাবে না হয়ে করদাতাকে লিখিতভাবে বেছে নিতে (Elect করতে) হয়—সময়মতো সেটি না নিলে সাধারণত সুযোগ হারিয়ে যায়।',
      },
      {
        term: 'Treas. Reg. § 301.9100-2 (Automatic 6-Month Relief)',
        meaningEn:
          'Provides an automatic 6-month extension from the original due date (excluding extensions) to make specific regulatory/statutory elections, provided the taxpayer takes corrective action and writes "FILED PURSUANT TO SECTION 301.9100-2" on the return.',
        meaningBn:
          'নির্দিষ্ট কোনো ইলেকশনের মূল ডেডলাইন মিস করলে এবং ৬ মাসের মধ্যে শর্ত মেনে সংশোধিত রিটার্নের মাথায় এই সেকশন লিখে জমা দিলে IRS অতিরিক্ত ফিস ছাড়াই স্বয়ংক্রিয় রিলিফ দেয়।',
      },
    ],
  },
  {
    id: 'topic-5',
    topicNumber: 'Topic 5',
    titleEn: 'Combat Zone',
    titleBn: 'কমব্যাট জোন (Combat Zone)',
    summaryEn: 'A combat zone is an officially designated area where U.S. military personnel serve.',
    summaryBn: 'কমব্যাট জোন হলো আনুষ্ঠানিকভাবে নির্ধারিত এমন এলাকা যেখানে আমেরিকান সামরিক সদস্যরা দায়িত্ব পালন করেন।',
    blocks: [
      {
        headingEn: 'Two Major Tax Benefits',
        headingBn: 'দুটি প্রধান ট্যাক্স সুবিধা',
        bulletsEn: [
          '1. Extension of Tax Deadlines: Eligible military personnel receive automatic extensions for certain filing, payment, and other tax deadlines. Generally continues for 180 days after leaving the combat zone, plus applicable additional time.',
          '2. Tax-Free Combat Pay: Qualifying combat pay is excluded from federal taxable income. Enlisted members and warrant officers generally receive a full exclusion. Commissioned officers have a limit on the exclusion.',
        ],
        bulletsBn: [
          '১. ডেডলাইন এক্সটেনশন: কমব্যাট জোন ছাড়ার পর সাধারণত ১৮০ দিন + প্রযোজ্য অতিরিক্ত সময় পর্যন্ত ফাইলিং ও পেমেন্টের স্বয়ংক্রিয় ছাড় পাওয়া যায়।',
          '২. করমুক্ত কমব্যাট পে: যোগ্য কমব্যাট পে ফেডারেল করযোগ্য আয় থেকে বাদ থাকে (Enlisted ও Warrant officer-রা সম্পূর্ণ ছাড় পান; Commissioned officer-দের একটি সীমা আছে)। (নোট: Session 05-এর Line 1i-এর সাথে এটি সম্পর্কিত)।',
        ],
      },
    ],
    exampleEn:
      'A qualifying military member serving in a designated combat zone may receive tax-free combat pay and additional time to file their tax return.',
    exampleBn:
      'উদাহরণ: নির্ধারিত কমব্যাট জোনে কর্মরত সামরিক সদস্য করমুক্ত কমব্যাট পে এবং রিটার্ন ফাইল করার অতিরিক্ত সময় পেতে পারেন।',
    legalRefs: [
      'IRC § 112: Exclusion of qualifying combat pay.',
      'IRC § 7508: Extension of tax deadlines.',
      'IRC § 692: Tax relief for certain military personnel who die in a combat zone.',
    ],
    termNotes: [
      {
        term: '180-Day Deadline Suspension (IRC § 7508)',
        meaningEn:
          'While serving in a designated combat zone (plus any continuous hospitalization), the clock stops for filing, paying, and IRS deadlines—and taxpayers get at least 180 days AFTER leaving the zone plus remaining time left from the filing season.',
        meaningBn:
          'কমব্যাট জোনে দায়িত্ব পালনকালে ট্যাক্স জমা বা পেমেন্টের সময়সীমা থেমে থাকে এবং জোন ছাড়ার পরও ন্যূনতম ১৮০ দিন + অতিরিক্ত সময় পাওয়া যায়।',
      },
      {
        term: 'Enlisted Full Exclusion vs. Officer Cap (W-2 Box 12 Code Q)',
        meaningEn:
          'Enlisted soldiers and warrant officers exclude 100% of combat pay (reported with W-2 Box 12 Code Q). Commissioned officers’ tax-free exclusion is capped at the highest enlisted pay rate + imminent danger pay.',
        meaningBn:
          'সাধারণ সৈনিক (Enlisted) ও Warrant Officer-দের পুরো কমব্যাট পে করমুক্ত (W-2 Box 12 Code Q); কিন্তু Commissioned Officer-দের ক্ষেত্রে নির্দিষ্ট সর্বোচ্চ সীমা আছে।',
      },
    ],
  },
  {
    id: 'topic-6',
    topicNumber: 'Topic 6',
    titleEn: 'Deceased – Taxpayer or Spouse',
    titleBn: 'মৃত করদাতা বা স্বামী/স্ত্রী (Deceased Taxpayer or Spouse)',
    summaryEn: "A final Form 1040 generally must be filed to report the deceased taxpayer's reportable income for the year through the date of death.",
    summaryBn: 'কোনো করদাতা বছরের মধ্যে মারা গেলে মৃত্যুর তারিখ পর্যন্ত তাঁর আয়ের জন্য একটি ফাইনাল Form 1040 ফাইল করতে হয়।',
    blocks: [
      {
        headingEn: 'Important Rules',
        headingBn: 'গুরুত্বপূর্ণ নিয়মাবলি',
        bulletsEn: [
          '1. Check the deceased taxpayer or spouse box on Form 1040 and enter the date of death.',
          '2. The surviving spouse or personal representative generally signs the final return.',
          '3. The surviving spouse may generally file Married Filing Jointly for the year of death if eligible and not remarried before year-end.',
          '4. The full standard deduction is generally available; it is not reduced based on the date of death.',
          '5. Income belonging to the estate after death may need to be reported on Form 1041.',
        ],
        bulletsBn: [
          '১. Form 1040-এ মৃত করদাতা বা স্পাউসের বক্সে টিক দিয়ে মৃত্যুর তারিখ লিখতে হবে।',
          '২. জীবিত স্বামী/স্ত্রী বা ব্যক্তিগত প্রতিনিধি (Personal representative) সাধারণত ফাইনাল রিটার্নে স্বাক্ষর করেন।',
          '৩. বছর শেষের আগে পুনরায় বিয়ে না করলে এবং যোগ্য হলে জীবিত স্বামী/স্ত্রী মৃত্যুর বছরের জন্য Married Filing Jointly ফাইল করতে পারেন।',
          '৪. মৃত্যুর তারিখের কারণে Standard deduction কমে না—সম্পূর্ণটাই পাওয়া যায়।',
          '৫. মৃত্যুর পর Estate-এর নামে হওয়া আয় Form 1041-এ রিপোর্ট করতে হতে পারে।',
        ],
      },
    ],
    exampleEn:
      'Mr. Miller died on August 10, 2026. His final Form 1040 generally reports his income through the date of death. Income belonging to his estate after death may be reported on Form 1041.',
    exampleBn:
      'উদাহরণ: Mr. Miller ১০ আগস্ট ২০২৬ মারা গেছেন। তাঁর ফাইনাল Form 1040-এ ১০ আগস্ট পর্যন্ত আয় আসবে এবং মৃত্যুর পরের Estate আয় Form 1041-এ রিপোর্ট হতে পারে।',
    legalRefs: [
      'IRC § 6012: Filing requirements for deceased taxpayers.',
      'IRC § 6013: Joint returns after the death of a spouse.',
      'IRC § 691: Income in Respect of a Decedent (IRD).',
    ],
    termNotes: [
      {
        term: 'Final Form 1040 vs. Estate Form 1041',
        meaningEn:
          'Any income earned BEFORE and UP TO the date of death goes on the deceased person’s final Form 1040. Any interest, dividends, or rent generated AFTER the date of death belongs to the Estate (with its own EIN) and goes on Form 1041.',
        meaningBn:
          'মৃত্যুর দিন পর্যন্ত অর্জিত আয় যাবে মৃত ব্যক্তির ফাইনাল Form 1040-এ। মৃত্যুর পরের তারিখে আসা সুদ, ভাড়া বা আয় যাবে আলাদা Estate রিটার্ন Form 1041-এ।',
      },
      {
        term: 'Income in Respect of a Decedent (IRD — IRC § 691)',
        meaningEn:
          'Income the deceased had earned before death (like final paycheck or uncollected IRA) that wasn’t paid until after death—it is taxed to whoever receives it (estate or beneficiary).',
        meaningBn:
          'মৃত ব্যক্তি জীবিত থাকতেই যে আয় অর্জন করেছিলেন কিন্তু টাকা হাতে পাওয়ার আগেই মারা যান, সেই টাকা পরবর্তীতে যিনি গ্রহণ করেন তাঁর আয়ে সেটি করযোগ্য (IRD) হয়।',
      },
      {
        term: 'No Proration of Standard Deduction',
        meaningEn:
          'Even if a taxpayer dies in January, they get the FULL year’s standard deduction (not 1/12th) and the surviving spouse can usually still file MFJ for that year if not remarried by Dec 31.',
        meaningBn:
          'বছরের শুরুতেই কেউ মারা গেলেও পুরো বছরের সম্পূর্ণ Standard Deduction পাওয়া যায় (দিন অনুযায়ী কমে না) এবং বছর শেষে পুনরায় বিয়ে না করলে স্বামী/স্ত্রী MFJ ফাইল করতে পারেন।',
      },
    ],
  },
  {
    id: 'topic-7',
    topicNumber: 'Topic 7',
    titleEn: 'Taxpayer Identification Numbers (SSN, ITIN, ATIN & PTIN)',
    titleBn: 'করদাতা শনাক্তকরণ নম্বর (SSN, ITIN, ATIN ও PTIN)',
    summaryEn: 'There are four important identification numbers that tax preparers should understand.',
    summaryBn: 'ট্যাক্স প্রিপেয়ারদের জন্য চারটি গুরুত্বপূর্ণ শনাক্তকরণ নম্বর জানা জরুরি।',
    blocks: [
      {
        headingEn: 'Details of Each Number',
        headingBn: 'প্রতিটি নম্বরের বিবরণ',
        bulletsEn: [
          '1. SSN (Social Security Number): Issued by SSA; used by U.S. citizens and eligible individuals; entered in taxpayer, spouse, and dependent identification sections.',
          '2. ITIN (Individual Taxpayer Identification Number): Issued by IRS; for individuals ineligible for SSN; applied via Form W-7; no work authorization or SS benefits; expires if unused for 3 consecutive years.',
          '3. ATIN (Adoption Taxpayer Identification Number): Temporary ID issued by IRS for children in adoption process when SSN cannot be obtained in time; Form W-7A; generally valid for 2 years.',
          '4. PTIN (Preparer Tax Identification Number): Required for paid tax return preparers; issued by IRS; must be renewed annually; entered in Paid Preparer Use Only section.',
        ],
        bulletsBn: [
          '১. SSN: SSA ইস্যু করে; U.S. নাগরিক ও যোগ্য ব্যক্তিদের জন্য।',
          '২. ITIN: IRS ইস্যু করে (Form W-7); যাঁরা SSN পাওয়ার যোগ্য নন তাঁদের জন্য; কাজের অনুমতি বা সোশ্যাল সিকিউরিটি সুবিধা দেয় না; টানা ৩ বছর ব্যবহার না করলে মেয়াদ শেষ হয়।',
          '৩. ATIN: দত্তক প্রক্রিয়ায় থাকা শিশুর জন্য IRS প্রদত্ত অস্থায়ী নম্বর (Form W-7A); সাধারণত ২ বছর মেয়াদী।',
          '৪. PTIN: অর্থের বিনিময়ে রিটার্ন প্রস্তুতকারীদের (Paid tax preparers) জন্য বাধ্যতামূলক; IRS দেয় এবং প্রতি বছর নবায়ন করতে হয়।',
        ],
      },
    ],
    table: {
      titleEn: 'Quick Comparison — Identification Numbers',
      headers: ['Number', 'Issued By', 'Purpose'],
      rows: [
        ['SSN', 'SSA', 'Individual identification'],
        ['ITIN', 'IRS', 'Tax identification for SSN-ineligible individuals'],
        ['ATIN', 'IRS', 'Certain children in the adoption process'],
        ['PTIN', 'IRS', 'Paid tax preparers'],
      ],
    },
    exampleEn:
      'Husband has a valid SSN, wife has an active ITIN (Form W-7), and their 6-year-old U.S.-born son has an SSN -> They file MFJ, claim the $2,200 Child Tax Credit for the son (SSN required), and enter the paid preparer’s valid 2026 PTIN in the Paid Preparer section.',
    exampleBn:
      'উদাহরণ: স্বামীর SSN, স্ত্রীর ITIN (Form W-7) ও ৬ বছরের সন্তানের SSN থাকলে MFJ ফাইল করে সন্তানের জন্য $2,200 Child Tax Credit পাবেন এবং পেইড প্রিপেয়ারার হিসেবে নিচে নিজের নবায়নকৃত PTIN বসাবেন।',
    legalRefs: ['IRC § 6109 – Identifying Numbers.'],
    termNotes: [
      {
        term: 'ITIN (Form W-7) & 3-Year Expiration Rule',
        meaningEn:
          'An ITIN (starts with 9) is strictly for tax reporting when someone cannot get an SSN; it does NOT grant work authorization or EITC/CTC. An ITIN expires automatically if not used on a federal return at least once in 3 consecutive tax years.',
        meaningBn:
          'SSN না পেলে ট্যাক্স দেওয়ার জন্য ITIN (৯ দিয়ে শুরু) লাগে—এতে কাজের অনুমতি বা CTC/EITC মেলে না (শুধু ODC $500 হতে পারে)। টানা ৩ বছর ব্যবহার না করলে এটি বাতিল হয়ে যায়।',
      },
      {
        term: 'ATIN (Form W-7A) vs. PTIN',
        meaningEn:
          'ATIN is a temporary 2-year ID for a U.S. child placed for legal adoption while waiting for the final SSN. PTIN is an annual IRS registration ID that every paid tax preparer MUST put on client returns.',
        meaningBn:
          'ATIN হলো দত্তক নেওয়া শিশুর সাময়িক ট্যাক্স আইডি (সাধারণত ২ বছর)। আর PTIN হলো অর্থের বিনিময়ে ট্যাক্স ফাইল করা প্রিপেয়ারারের বাধ্যতামূলক বাৎসরিক আইডি।',
      },
    ],
  },
  {
    id: 'topic-8',
    topicNumber: 'Topic 8',
    titleEn: 'Filing Status (Form 1040 – Tax Year 2026)',
    titleBn: 'ফাইলিং স্ট্যাটাস ও ২০২৬ স্ট্যান্ডার্ড ডিডাকশন',
    summaryEn: 'Filing status determines the taxpayer’s tax brackets, standard deduction, and eligibility for certain tax credits. Marital status is generally determined on December 31.',
    summaryBn: 'ফাইলিং স্ট্যাটাস আপনার ট্যাক্স ব্র্যাকেট, স্ট্যান্ডার্ড ডিডাকশন এবং ক্রেডিটের যোগ্যতা নির্ধারণ করে। বৈবাহিক অবস্থা সাধারণত ৩১ ডিসেম্বর অনুযায়ী ধরা হয়।',
    blocks: [
      {
        headingEn: 'Five Filing Statuses (2026)',
        headingBn: '৫টি ফাইলিং স্ট্যাটাস (২০২৬)',
        bulletsEn: [
          '1. Single: For unmarried, divorced, or legally separated taxpayers. 2026 Standard Deduction: $16,100.',
          '2. Married Filing Jointly (MFJ): Married couples file one joint tax return combining income and deductions; both spouses are generally responsible for the tax liability. 2026 Standard Deduction: $32,200.',
          '3. Married Filing Separately (MFS): Married couples file separate tax returns. May result in higher combined taxes; some credits/deductions restricted; if one spouse itemizes, the other generally must also itemize. 2026 Standard Deduction: $16,100.',
          '4. Head of Household (HOH): Unmarried or considered unmarried at year-end, pay >50% of cost of maintaining the home, and have a qualifying person meeting residency requirements. 2026 Standard Deduction: $24,150.',
          '5. Qualifying Surviving Spouse (QSS): Available to certain widows/widowers for two years following the year of spouse’s death; must meet qualifying child & household maintenance rules and not remarry. 2026 Standard Deduction: $32,200.',
        ],
        bulletsBn: [
          '১. Single: অবিবাহিত, তালাকপ্রাপ্ত বা আইনগতভাবে আলাদা থাকা করদাতা ($16,100)।',
          '২. Married Filing Jointly (MFJ): দম্পতি একসাথে যৌথ রিটার্ন ফাইল করেন; দুজনেই ট্যাক্স দায়ভারের জন্য দায়ী ($32,200)।',
          '৩. Married Filing Separately (MFS): দম্পতি আলাদা রিটার্ন ফাইল করেন; ট্যাক্স বেশি হতে পারে ও ক্রেডিট সীমিত হয়; একজন Itemize করলে অন্যজনকেও করতে হয় ($16,100)।',
          '৪. Head of Household (HOH): অবিবাহিত (বা গণ্য), ঘরের ৫০%-এর বেশি খরচ বহন করেন এবং যোগ্য ব্যক্তি থাকেন ($24,150)।',
          '৫. Qualifying Surviving Spouse (QSS): স্বামী/স্ত্রীর মৃত্যুর পরের দুই বছর পর্যন্ত যোগ্য বিধবা/বিপত্নীকরা পান যদি পুনরায় বিয়ে না করেন ও যোগ্য সন্তান থাকে ($32,200)।',
        ],
      },
    ],
    table: {
      titleEn: 'Quick Comparison — 2026 Standard Deduction',
      headers: ['Filing Status', '2026 Standard Deduction'],
      rows: [
        ['Single', '$16,100'],
        ['Married Filing Jointly', '$32,200'],
        ['Married Filing Separately', '$16,100'],
        ['Head of Household', '$24,150'],
        ['Qualifying Surviving Spouse', '$32,200'],
      ],
    },
    exampleEn:
      'If a couple gets married on December 31, 2026, they are generally considered married for the entire 2026 tax year.',
    exampleBn:
      'উদাহরণ: কোনো দম্পতি ৩১ ডিসেম্বর ২০২৬ তারিখে বিয়ে করলে পুরো ২০২৬ ট্যাক্স বছরের জন্যই তাঁরা বিবাহিত বলে গণ্য হবেন।',
    legalRefs: [
      'IRC § 7703: Determination of marital status.',
      'IRC § 6013: Joint returns.',
      'IRC § 2(b): Head of Household.',
      'IRC § 2(a): Qualifying Surviving Spouse.',
      'IRC § 63: Standard Deduction.',
    ],
    termNotes: [
      {
        term: 'December 31 Marital Snapshot Rule (IRC § 7703)',
        meaningEn:
          'Your marital status on December 31 at 11:59 PM governs the entire tax year. Getting married on Dec 31 makes you married for the full year; getting a final divorce decree by Dec 31 makes you unmarried.',
        meaningBn:
          'সারা বছর কী অবস্থা ছিল তা নয়—৩১ ডিসেম্বর রাতে আপনার বিবাহিত/তালাকপ্রাপ্ত অবস্থা যা থাকবে, পুরো বছরের জন্য সেটাই চূড়ান্ত ধরা হবে।',
      },
      {
        term: 'Considered Unmarried for HOH (IRC § 7703(b))',
        meaningEn:
          'A married person can qualify for Head of Household (instead of MFS) if they file separately, pay >50% of home costs, live with a qualifying child >6 months, AND their spouse lived completely apart for the last 6 months (July 1–Dec 31).',
        meaningBn:
          'আইনগতভাবে বিবাহিত হলেও বছরের শেষ ৬ মাস (১ জুলাই–৩১ ডিসেম্বর) স্বামী/স্ত্রী সম্পূর্ণ আলাদা থাকলে, যোগ্য সন্তান সাথে থাকলে এবং ঘরের >৫০% খরচ বহন করলে MFS-এর বদলে HOH হওয়া যায়।',
      },
      {
        term: 'MFS Itemized Trap & Joint Liability',
        meaningEn:
          'With MFS, if one spouse itemizes on Schedule A, the other spouse gets $0 standard deduction and MUST also itemize. With MFJ, both spouses are 100% jointly and severally liable for the entire tax debt.',
        meaningBn:
          'MFS-এ একজন Itemize করলে অন্যজন বাধ্যতামূলকভাবে $0 Standard Deduction পাবেন। আর MFJ করলে পুরো রিটার্নের ট্যাক্সের জন্য স্বামী-স্ত্রী দুজনেই সমানভাবে দায়ী থাকেন।',
      },
      {
        term: 'Qualifying Surviving Spouse (QSS — 2 Years After Death)',
        meaningEn:
          'In the year of death, use MFJ. For the NEXT TWO tax years only, if not remarried and maintaining a home for a dependent child, use QSS to keep MFJ tax brackets and $32,200 standard deduction.',
        meaningBn:
          'স্বামী/স্ত্রী মারা যাওয়ার বছরে MFJ করতে হয়; তারপরের মাত্র ২ বছর পর্যন্ত পুনরায় বিয়ে না করলে ও ঘরে ডিপেন্ডেন্ট সন্তান থাকলে QSS নিয়ে MFJ-এর সমান সুবিধা পাওয়া যায়।',
      },
    ],
  },
  {
    id: 'topic-9',
    topicNumber: 'Topic 9',
    titleEn: 'Dependents (Form 1040 – Tax Year 2026)',
    titleBn: 'ডিপেন্ডেন্টস (Dependents — Tax Year 2026)',
    summaryEn: 'A dependent is generally a person who qualifies as either a Qualifying Child or a Qualifying Relative.',
    summaryBn: 'ডিপেন্ডেন্ট সাধারণত দুই শ্রেণির একজন হন: Qualifying Child অথবা Qualifying Relative।',
    blocks: [
      {
        headingEn: 'Credits, General Rules & Qualifying Child (5 Tests)',
        headingBn: 'ট্যাক্স ক্রেডিট, সাধারণ নিয়ম এবং Qualifying Child-এর ৫টি শর্ত',
        bulletsEn: [
          'Two Important Tax Credits: Child Tax Credit (CTC) up to $2,200 for an eligible qualifying child under age 17 who meets SSN requirements; Credit for Other Dependents (ODC) up to $500 for each eligible dependent who does not qualify for CTC.',
          'Three General Rules: (1) Cannot claim another person as a dependent; (2) Cannot file a joint return with a spouse, except under the refund-only exception; (3) Must meet applicable citizenship or residency requirements.',
          'Qualifying Child (5 Tests): 1. Relationship (child, sibling, or descendant of either); 2. Age (under 19, or under 24 if full-time student; no limit if permanently & totally disabled); 3. Residency (live with taxpayer > half the year); 4. Support (must not provide >50% of own support); 5. Joint Return (not filing joint, except refund-only). Important: No gross income limit for a Qualifying Child.',
        ],
        bulletsBn: [
          'ক্রেডিট: Child Tax Credit (CTC) ১৭ বছরের কম বয়সী যোগ্য সন্তানের জন্য সর্বোচ্চ $2,200 (SSN সহ); Credit for Other Dependents (ODC) সর্বোচ্চ $500।',
          'সাধারণ নিয়ম: (১) ডিপেন্ডেন্ট নিজে অন্য কাউকে ডিপেন্ডেন্ট হিসেবে ক্লেইম করতে পারবে না; (২) জয়েন্ট রিটার্ন ফাইল করবে না (refund-only ব্যতিক্রম ছাড়া); (৩) নাগরিকত্ব বা রেসিডেন্সি শর্ত পূরণ করবে।',
          'Qualifying Child (৫টি টেস্ট): সম্পর্ক, বয়স (<১৯ বা ফুল-টাইম ছাত্র <২৪), বসবাস (বছরের অর্ধেকের বেশি সময়), ভরণপোষণ (নিজে ৫০%-এর বেশি ব্যয় বহন না করা), জয়েন্ট রিটার্ন না করা। কোনো Gross income সীমা নেই।',
        ],
      },
      {
        headingEn: 'Qualifying Relative (4 Tests) & Final Reminder',
        headingBn: 'Qualifying Relative (৪টি শর্ত) ও চূড়ান্ত চেকলিস্ট',
        bulletsEn: [
          'Qualifying Relative (4 Tests): 1. Not a Qualifying Child of taxpayer or another taxpayer; 2. Relationship or Household (qualifying relative or live with taxpayer entire year if unrelated); 3. Gross Income (taxable gross income must be below $5,300 for 2026); 4. Support (taxpayer must provide >50% of total support).',
          'Final Reminder for Tax Trainees: Always check (1) Residency status, (2) Correct tax year, (3) Filing status, (4) Dependents & eligibility, (5) Income documents (W-2, 1099, etc.), (6) Applicable deductions & credits, (7) Correct TINs.',
        ],
        bulletsBn: [
          'Qualifying Relative (৪টি টেস্ট): ১. কারো Qualifying Child নয়; ২. নিকটাত্মীয় বা অনাত্মীয় হলে পুরো বছর একসাথে বসবাস; ৩. ২০২৬ সালে Taxable gross income $5,300-এর নিচে; ৪. করদাতা মোট ভরণপোষণের ৫০%-এর বেশি বহন করেন।',
          'চূড়ান্ত চেকলিস্ট: রিটার্ন তৈরির আগে রেসিডেন্সি, সঠিক ট্যাক্স বছর, ফাইলিং স্ট্যাটাস, ডিপেন্ডেন্ট, W-2/1099 ডকুমেন্ট, ডিডাকশন/ক্রেডিট ও সঠিক TIN মিলিয়ে নিন।',
        ],
      },
    ],
    table: {
      titleEn: 'Quick Comparison — Qualifying Child vs. Qualifying Relative',
      headers: ['Requirement', 'Qualifying Child', 'Qualifying Relative'],
      rows: [
        ['Age limit', 'Yes, generally', 'No'],
        ['Residency', 'More than half the year', 'All year if unrelated'],
        ['Gross income limit', 'No', 'Yes ($5,300 for 2026)'],
        ['Support test', 'Child does not provide over 50% of own support', 'Taxpayer provides over 50%'],
        ['Possible credit', 'CTC or ODC', 'ODC'],
      ],
    },
    exampleEn:
      'Qualifying Child: A 20-year-old full-time college student lives with their parents and earns $12,000 from a summer internship — parents may still claim the student if all Qualifying Child tests are met. Qualifying Relative: A taxpayer supports their retired mother who has little taxable income and meets all four tests.',
    exampleBn:
      'উদাহরণ: ২০ বছর বয়সী ফুল-টাইম কলেজছাত্র বাবা-মায়ের সাথে থেকে সামার ইন্টার্নশিপে $12,000 আয় করলেও Qualifying Child-এর ৫টি শর্ত পূরণ করলে বাবা-মা তাঁকে ক্লেইম করতে পারবেন। আর অবসরপ্রাপ্ত মায়ের করযোগ্য আয় $5,300-এর কম হলে এবং আপনি ৫০%-এর বেশি খরচ বহন করলে Qualifying Relative হিসেবে ক্লেইম করতে পারবেন।',
    legalRefs: [
      'IRC § 152: Definition of dependent.',
      'IRC § 24: Child Tax Credit and Credit for Other Dependents.',
      'IRC § 32: Earned Income Credit.',
    ],
    termNotes: [
      {
        term: 'Support Test Difference (Qualifying Child vs. Qualifying Relative)',
        meaningEn:
          'For a Qualifying Child, the child just must NOT pay over 50% of their OWN support (someone else—even grants/relatives—can help). For a Qualifying Relative, the TAXPAYER alone (or via multiple support Form 2120) must pay over 50%.',
        meaningBn:
          'Qualifying Child-এ শিশু নিজের খরচের ৫০%-এর বেশি বহন না করলেই চলে (অর্থ আরেকজন দিলেও সমস্যা নেই)। কিন্তু Qualifying Relative-এ আপনাকেই (করদাতা) তার ৫০%-এর বেশি খরচ দিতে হবে।',
      },
      {
        term: 'Gross Income Limit ($5,300 in 2026) Exemption for Qualifying Child',
        meaningEn:
          'A Qualifying Child has NO gross income cap—a 20-year-old college student earning $15,000 can still be claimed if they didn’t pay >50% of their own support. A Qualifying Relative loses eligibility if their 2026 gross taxable income hits $5,300+.',
        meaningBn:
          'Qualifying Child বেশি টাকা আয় করলেও সমস্যা নেই যদি নিজের অর্ধেকের বেশি খরচ নিজে না দেয়। কিন্তু Qualifying Relative-এর করযোগ্য আয় ২০২৬ সালে $5,300+ হলেই আর ডিপেন্ডেন্ট হবে না।',
      },
      {
        term: 'Form 8332 (Divorced Parents) & CTC ($2,200) vs. ODC ($500)',
        meaningEn:
          'The custodial parent can sign Form 8332 so the noncustodial parent claims CTC ($2,200 if child under 17 with valid SSN issued by due date), while ONLY the custodial parent keeps HOH, EITC, and Child Care Credit (Form 2441).',
        meaningBn:
          'ডিভোর্সের পর Custodial অভিভাবক Form 8332 সই করে দিলে অন্য অভিভাবক $2,200 CTC ক্লেইম করতে পারেন, তবে HOH, EITC ও Child Care Credit শুধু Custodial অভিভাবকেরই থাকে।',
      },
    ],
  },
];
