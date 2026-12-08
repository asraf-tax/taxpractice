export interface Schedule1LineItem {
  id: string;
  lineNumber: string;
  titleEn: string;
  titleBn: string;
  flowEffect: 'positive' | 'negative' | 'mixed' | 'info' | 'adjustment';
  shortHookEn: string;
  shortHookBn: string;
  whatThisMeansEn: string[];
  whatThisMeansBn: string;
  updates2026En?: string[];
  updates2026Bn?: string;
  commonSources?: string[];
  exampleTitleEn?: string;
  exampleEn?: string;
  exampleBn?: string;
  exampleRows?: { label: string; amount: string }[];
  preparerReviewEn: string[];
  preparerReviewBn: string;
  proSeriesTipEn: string;
  proSeriesTipBn: string;
  specialTable?: {
    headers: string[];
    rows: string[][];
  };
  termNotes?: {
    term: string;
    meaningEn: string;
    meaningBn: string;
  }[];
}

export interface Schedule1Mistake {
  number: string;
  titleEn: string;
  titleBn: string;
  ruleEn: string;
  ruleBn: string;
  exampleEn?: string;
  proSeriesFixEn: string;
  proSeriesFixBn: string;
}

export interface Schedule1ChecklistRow {
  askClientEn: string;
  askClientBn: string;
  schedule1Line: string;
  proSeriesNoteEn: string;
}

export interface SecretRecipeRow {
  line: string;
  meaningEn: string;
  meaningBn: string;
  keyForm: string;
}

export const SCHEDULE_1_LINES: Schedule1LineItem[] = [
  {
    id: 'before-line-1',
    lineNumber: 'Before Line 1',
    titleEn: 'Form 1099-K Adjustment Area',
    titleBn: 'Form 1099-K সমন্বয় অংশ (ত্রুটি বা লোকসানে ব্যক্তিগত জিনিস বিক্রি)',
    flowEffect: 'adjustment',
    shortHookEn: 'Top adjustment entry removes erroneous or personal-loss 1099-K amounts before reporting business/gains.',
    shortHookBn: 'Schedule 1-এর একদম উপরে ভুল 1099-K বা লোকসানে বিক্রি করা ব্যক্তিগত জিনিসের টাকা বাদ দিতে হয়—এটি কোনো লস ডিডাকশন নয়।',
    whatThisMeansEn: [
      'At the top of Schedule 1, enter amounts reported on Form 1099-K that were included in error or represent proceeds from personal items sold at a loss.',
      'Report the remaining amounts according to the nature of the transactions.',
      'This entry is not a deduction for personal losses.',
    ],
    whatThisMeansBn:
      'ভুলবশত Form 1099-K-তে আসা টাকা বা লোকসানে বিক্রি হওয়া ব্যক্তিগত জিনিসের মূল্য Schedule 1-এর শুরুতে সমন্বয় (Adjustment) হিসেবে বসাতে হয়। বাকি প্রকৃত আয়গুলো লেনদেনের ধরন অনুযায়ী নির্ধারিত ফর্মে যাবে।',
    updates2026En: [
      'For third-party settlement organizations, the general federal reporting threshold is more than $20,000 AND more than 200 transactions.',
      'Payment-card transactions follow different reporting rules. Taxable income must be reported even if no Form 1099-K is issued.',
    ],
    updates2026Bn:
      'থার্ড-পার্টি সেটেলমেন্ট (যেমন পেমেন্ট অ্যাপ) থেকে সাধারণ 1099-K পাওয়ার সীমা হলো $20,000-এর বেশি এবং ২০০-র বেশি লেনদেন। তবে 1099-K না পেলেও করযোগ্য আয় অবশ্যই রিপোর্ট করতে হবে।',
    specialTable: {
      headers: ['Form 1099-K situation', 'General treatment'],
      rows: [
        ['Sole proprietorship business receipts', 'Schedule C'],
        ['Receipts belonging to a partnership or corporation', 'Appropriate business return'],
        ['Rental real estate receipts', 'Generally Schedule E; Schedule C may apply when substantial services are provided'],
        ['Personal item sold at a gain', 'Form 8949 and Schedule D'],
        ['Personal item sold at a loss', 'Schedule 1 adjustment area, as applicable; personal loss is not deductible'],
        ['Personal repayment incorrectly included on Form 1099-K', 'Request correction; use the Schedule 1 adjustment area as applicable'],
      ],
    },
    exampleTitleEn: 'Mixed Form 1099-K ($2,000 Total)',
    exampleEn:
      'A client receives Form 1099-K showing $2,000: $1,200 represents sole proprietorship business sales and $800 represents repayment of money previously lent to a friend. Report $1,200 as Schedule C gross receipts. If the incorrect $800 remains on the form, account for it in the Schedule 1 adjustment area under the applicable instructions.',
    exampleBn:
      'ক্লায়েন্ট $2,000-এর Form 1099-K পেয়েছেন: $1,200 ব্যবসার বিক্রি এবং $800 বন্ধুকে ধার দেওয়া টাকা ফেরত পাওয়া। ProSeries-এ $1,200 দেবেন Schedule C-তে, আর ভুল $800 Schedule 1-এর উপরের 1099-K adjustment অংশে সমন্বয় করবেন।',
    preparerReviewEn: [
      'Do not automatically report the entire Form 1099-K as business income.',
      'Reconcile it to the underlying transactions and avoid duplicating amounts also reported on Form 1099-NEC or in bookkeeping records.',
    ],
    preparerReviewBn:
      'পুরো 1099-K কখনোই চোখ বুজে ব্যবসা হিসেবে দেখাবেন না। 1099-NEC বা বুককিপিংয়ের সাথে ডাবল এন্ট্রি হচ্ছে কি না অবশ্যই মিলিয়ে নেবেন।',
    proSeriesTipEn: 'In ProSeries Schedule 1 top 1099-K adjustment field, enter only erroneous or personal-loss amounts; send business receipts to Schedule C.',
    proSeriesTipBn: 'ProSeries-এ Schedule 1-এর শুরুর 1099-K Adjustment ঘরে ভুল বা ব্যক্তিগত লসের অংশটি দেবেন, আর ব্যবসার অংশ পাঠাবেন Schedule C-তে।',
    termNotes: [
      {
        term: 'Personal Item Sold at Loss vs Gain',
        meaningEn: 'Selling used household goods (couch/phone) for LESS than you paid = $0 taxable (offset here Before Line 1). Selling for MORE than you paid (tickets/collectibles profit) = Capital Gain on Form 8949 / Schedule D.',
        meaningBn: 'নিজের ব্যবহৃত জিনিস কেনা দামের চেয়ে কমে (লসে) বিক্রি করলে কোনো ট্যাক্স নেই (এখানে Before Line 1-এ শূন্য করতে হয়); কিন্তু কেনা দামের চেয়ে লাভে বিক্রি করলে Form 8949 / Schedule D-তে ক্যাপিটাল গেইন হয়।',
      },
      {
        term: 'TPSO ($20,000 & >200 Txns) vs Payment Card',
        meaningEn: 'Third-Party Settlement Organizations (PayPal, Venmo, Cash App) generally issue 2026 Form 1099-K above $20,000 AND 200+ transactions, whereas credit/debit card processors follow separate rules.',
        meaningBn: 'PayPal/Venmo-র মতো থার্ড-পার্টি অ্যাপ সাধারণত ২০২৬-এ $20,000+ এবং ২০০+ লেনদেনে 1099-K পাঠায়, তবে কার্ড প্রসেসরগুলোর নিয়ম আলাদা।',
      },
    ],
  },
  {
    id: 'line-1',
    lineNumber: 'Line 1',
    titleEn: 'Taxable Refunds, Credits, or Offsets of State and Local Income Taxes',
    titleBn: 'স্টেট বা লোকাল ইনকাম ট্যাক্স রিফান্ড (Form 1099-G)',
    flowEffect: 'positive',
    shortHookEn: 'From Form 1099-G — taxable ONLY if client itemized last year and got a federal tax benefit.',
    shortHookBn: 'Form 1099-G থাকলেও অটো করযোগ্য নয়—আগের বছর Itemize করে ট্যাক্স সুবিধা পেলেই কেবল Line 1-এ বসে।',
    whatThisMeansEn: [
      'Report state or local income tax refunds received in 2026 to the extent the refunded taxes produced a federal income tax benefit when deducted.',
      'A refund is not automatically taxable merely because Form 1099-G was issued.',
    ],
    whatThisMeansBn:
      '২০২৬ সালে পাওয়া ২০২৫-এর স্টেট বা লোকাল ট্যাক্স রিফান্ড কেবল তখনই করযোগ্য হবে, যদি আগের বছর Standard Deduction না নিয়ে Itemized Deduction (Schedule A) নিয়ে ফেডারেল ট্যাক্সে সুবিধা পেয়ে থাকেন।',
    commonSources: [
      'Form 1099-G.',
      'Return for the year in which the refunded taxes were deducted.',
      'Schedule A and the applicable state-tax refund worksheet.',
    ],
    exampleTitleEn: 'Standard Deduction vs. Itemized ($900 State Refund)',
    exampleEn:
      'Example 1 (Not taxable): Client receives a $900 refund in 2026 for 2025 state income taxes and claimed the standard deduction for 2025 -> generally NOT taxable. Example 2 (Potentially taxable): Client itemized deductions and deducted state income taxes for 2025 -> some or all of the $900 may be taxable after calculating the actual tax benefit considering SALT limitation.',
    exampleBn:
      'উদাহরণ: ক্লায়েন্ট ২০২৫-এর স্টেট ট্যাক্সের $900 রিফান্ড ২০২৬-এ পেলেন। যদি ২০২৫-এ Standard Deduction নিয়ে থাকেন -> $0 করযোগ্য। যদি Itemized করে থাকেন -> SALT সীমাসহ প্রকৃত সুবিধা হিসাব করে যতটুকু ট্যাক্স সুবিধা পেয়েছিলেন, তা Line 1-এ আসবে।',
    preparerReviewEn: [
      'Review the year the refunded tax was deducted.',
      'Do not automatically include the entire refund in income.',
    ],
    preparerReviewBn: 'আগের বছরের রিটার্ন ও Schedule A দেখে নিশ্চিত হন; পুরো 1099-G অটোমেটিক আয়ে যোগ করবেন না।',
    proSeriesTipEn: 'Use ProSeries State Tax Refund Worksheet with prior-year Schedule A figures to compute exact taxable portion.',
    proSeriesTipBn: 'ProSeries-এ State Tax Refund Worksheet-এ গত বছরের Schedule A তথ্য দিয়ে সঠিক করযোগ্য অংশ বের করুন।',
    termNotes: [
      {
        term: 'Tax Benefit Rule & SALT Cap',
        meaningEn: 'You only owe tax on a state refund if deducting that state tax on last year’s Schedule A actually lowered your federal tax (considering the SALT State & Local Tax deduction cap).',
        meaningBn: 'আগের বছর Schedule A-তে স্টেট ট্যাক্স বাদ দিয়ে সত্যিকার অর্থে ফেডারেল ট্যাক্স কমলে (SALT সীমা বিবেচনায়) তবেই এবারের রিফান্ড করযোগ্য হয়।',
      },
    ],
  },
  {
    id: 'line-2a',
    lineNumber: 'Line 2a',
    titleEn: 'Alimony Received',
    titleBn: 'প্রাপ্ত খোরপোশ বা ভরণপোষণ (Alimony Received)',
    flowEffect: 'positive',
    shortHookEn: 'Pre-2019 divorce/separation agreements = generally taxable; Post-2018 agreements = NOT taxable.',
    shortHookBn: '২০১৯-এর আগের চুক্তির Alimony সাধারণত করযোগ্য; ২০১৮-র পরের চুক্তি করযোগ্য নয়। Child support কখনোই করযোগ্য নয়।',
    whatThisMeansEn: [
      'Report taxable alimony received during 2026.',
      'Alimony under a divorce or separation agreement executed before 2019 is generally taxable to the recipient if it satisfies the applicable alimony requirements.',
      'Payments under agreements executed after 2018 are generally not taxable to the recipient and are not deductible by the payer.',
      'A pre-2019 agreement may become subject to the newer treatment if a later modification expressly adopts that treatment.',
    ],
    whatThisMeansBn:
      '২০১৯ সালের আগে সম্পাদিত ডিভোর্স বা সেপারেশন চুক্তির অধীনে পাওয়া Alimony প্রাপকের জন্য সাধারণত করযোগ্য। কিন্তু ২০১৮ সালের পরের চুক্তির Alimony করযোগ্য নয় এবং প্রদানকারীর জন্যও ডিডাক্টিবল নয়। তবে ২০১৯-এর আগের চুক্তি পরে সংশোধন করে নতুন নিয়ম গ্রহণ করলে তাও আর করযোগ্য থাকবে না।',
    commonSources: [
      'Divorce decree or separation agreement.',
      'Amendments or modifications.',
      'Payment records and bank statements.',
    ],
    exampleTitleEn: '2017 Divorce Agreement ($12,000 Alimony)',
    exampleEn:
      'The client receives $12,000 in qualifying alimony during 2026 under a 2017 agreement, and no modification adopted the newer tax treatment -> Report $12,000 on Schedule 1, line 2a.',
    exampleBn:
      '২০১৭ সালের চুক্তি অনুযায়ী ২০২৬ সালে $12,000 Alimony পেলে (এবং নতুন নিয়ম গ্রহণ করে কোনো সংশোধন না থাকলে) Line 2a-তে $12,000 বসাবেন।',
    preparerReviewEn: ['Child support and property settlements are not taxable alimony.'],
    preparerReviewBn: 'Child support (সন্তানের খরচ) এবং Property settlement কখনোই করযোগ্য Alimony নয়।',
    proSeriesTipEn: 'Always verify agreement execution date and any later modifications before entering Line 2a.',
    proSeriesTipBn: 'Line 2a বসানোর আগে মূল চুক্তির তারিখ এবং পরের কোনো সংশোধন (Modification) আছে কি না দেখে নেবেন।',
  },
  {
    id: 'line-2b',
    lineNumber: 'Line 2b',
    titleEn: 'Date of Original Divorce or Separation Agreement',
    titleBn: 'মূল ডিভোর্স বা সেপারেশন চুক্তির তারিখ',
    flowEffect: 'info',
    shortHookEn: 'Informational date entry required for Line 2a taxable alimony — NEVER added into Line 10.',
    shortHookBn: 'এটি কেবল তথ্যগত তারিখ (Date)—টাকার অঙ্ক নয়, তাই Line 10-এর যোগফলে কখনোই যোগ হয় না।',
    whatThisMeansEn: [
      'Enter the date of the original divorce or separation agreement associated with the taxable alimony.',
      'This is an informational entry, not an income amount.',
    ],
    whatThisMeansBn:
      'Line 2a-তে করযোগ্য Alimony বসালে তার সাথে সংশ্লিষ্ট মূল ডিভোর্স বা সেপারেশন চুক্তির তারিখটি Line 2b-তে লিখতে হয়। এটি কোনো আয় বা টাকার অঙ্ক নয়।',
    exampleTitleEn: 'Practical Example — Pre-2019 Date Entry (06/15/2017)',
    exampleEn:
      'Client receives $12,000 taxable alimony (Line 2a) under a divorce decree signed June 15, 2017 -> Enter "06/15/2017" on Line 2b. Verify Line 10 does NOT add 2017 or 06152017 into total income.',
    exampleBn:
      '১৫ জুন ২০১৭ তারিখের ডিভোর্স চুক্তিতে $12,000 অ্যালিমনি (Line 2a) পেলে Line 2b-তে "06/15/2017" লিখুন—তবে এই তারিখ কখনোই Line 10-এর যোগফলে যোগ হবে না।',
    preparerReviewEn: [
      'Review both the original agreement and any later modifications. The original date alone may not establish the current tax treatment.',
    ],
    preparerReviewBn: 'মূল তারিখের পাশাপাশি পরবর্তী কোনো সংশোধনী চুক্তি আছে কি না তাও পরীক্ষা করবেন।',
    proSeriesTipEn: 'Required informational field in ProSeries whenever taxable alimony appears on Line 2a.',
    proSeriesTipBn: 'ProSeries-এ Line 2a-তে অঙ্ক দিলে 2b-তে চুক্তির তারিখ দেওয়া বাধ্যতামূলক।',
  },
  {
    id: 'line-3',
    lineNumber: 'Line 3',
    titleEn: 'Business Income or Loss (Schedule C)',
    titleBn: 'ব্যবসায়িক লাভ বা ক্ষতি (Schedule C, Line 31)',
    flowEffect: 'mixed',
    shortHookEn: 'From Schedule C, line 31. 2026 Form 1099-NEC reporting threshold rises from $600 to $2,000.',
    shortHookBn: 'Schedule C Line 31 থেকে আসে। ২০২৬ সালে 1099-NEC পাঠানোর সীমা $600 থেকে বেড়ে $2,000 হয়েছে—তবে 1099 ছাড়াও ব্যবসায়িক আয় রিপোর্ট করতে হবে।',
    whatThisMeansEn: [
      'Report the net profit or allowable loss from Schedule C, generally for an individual’s sole proprietorship or disregarded single-member LLC.',
      'The amount generally comes from Schedule C, line 31, after applicable limitations.',
      'Airbnb and similar real estate rentals generally belong on Schedule E; Schedule C may apply when substantial services are provided primarily for guests’ convenience (short stays or frequent bookings alone do not establish Schedule C treatment).',
    ],
    whatThisMeansBn:
      'একক মালিকানাধীন ব্যবসা, ফ্রিল্যান্সিং বা Gig-work-এর নিট লাভ/ক্ষতি Schedule C (Line 31) হয়ে এখানে আসে। Airbnb বা বাড়িভাড়া সাধারণত Schedule E-তে যায়—কেবল অতিথির সুবিধার্থে Substantial Services (যেমন হোটেলের মতো সেবা) দিলে Schedule C হয়।',
    updates2026En: [
      'The general Form 1099-NEC reporting threshold increases from $600 to $2,000 for payments made in 2026. This threshold determines the payer’s information-reporting obligation; it does not exempt the recipient’s income from tax.',
    ],
    updates2026Bn:
      '২০২৬ সালের আপডেট: পেয়ারের জন্য Form 1099-NEC ইস্যু করার সাধারণ সীমা $600 থেকে বেড়ে $2,000 হয়েছে। তবে গ্রাহক $2,000-এর কম পেলেও (অর্থাৎ 1099 না পেলেও) তার করযোগ্য ব্যবসায়িক আয় অবশ্যই রিপোর্ট করতে হবে।',
    commonSources: [
      'Forms 1099-NEC and 1099-K.',
      'Cash and check receipts.',
      'Business payments through Zelle, Venmo, Cash App, or similar platforms.',
      'Gig-work income, including rideshare and delivery services.',
      'Other customer payments.',
    ],
    exampleTitleEn: 'Sole Proprietorship Net Profit ($55,000)',
    exampleRows: [
      { label: 'Gross business receipts', amount: '$85,000' },
      { label: 'Deductible business expenses', amount: '$30,000' },
      { label: 'Net profit (Schedule C, line 31 -> Schedule 1, line 3)', amount: '$55,000' },
    ],
    exampleEn: 'Report $55,000 on Schedule C, line 31, and Schedule 1, line 3.',
    exampleBn: 'মোট আয় $85,000 থেকে বৈধ খরচ $30,000 বাদ দিলে নিট লাভ $55,000 Schedule C Line 31 হয়ে Schedule 1 Line 3-এ আসবে।',
    preparerReviewEn: [
      'Reconcile Forms 1099, merchant statements, bank deposits, cash sales, sales-tax records, and bookkeeping.',
      'Exclude transfers, loan proceeds, and owner contributions from business revenue where appropriate.',
    ],
    preparerReviewBn:
      '1099, ব্যাংক ডিপোজিট, ক্যাশ বিক্রি মিলিয়ে নেবেন এবং নিজের অ্যাকাউন্ট ট্রান্সফার, লোন বা মালিকের মূলধন যেন আয়ে যোগ না হয় তা খেয়াল রাখবেন।',
    proSeriesTipEn: 'Never drop 1099-NEC on Form 1040 Line 1a or Schedule 1 Line 8z — route business income through Schedule C -> Line 3.',
    proSeriesTipBn: '1099-NEC বা ব্যবসায়িক আয় কখনোই 1040 Line 1a বা Schedule 1 Line 8z-এ দেবেন না—সবসময় Schedule C দিয়ে Line 3-এ পাঠাবেন।',
    termNotes: [
      {
        term: 'Disregarded SMLLC & Substantial Services',
        meaningEn: 'A Single-Member LLC (SMLLC) defaults to a "disregarded entity" and files Schedule C on the owner’s Form 1040. Rentals move from Schedule E to C only with hotel-like "substantial services" (daily maid service, meals, concierge — NOT simple turnover cleaning).',
        meaningBn: 'একক মালিকের LLC (SMLLC) আলাদা ট্যাক্স রিটার্ন না করে মালিকের ১০৪০-তে Schedule C দেয়। আর Airbnb-তে হোটেলের মতো প্রতিদিনের খাবার বা রুম সার্ভিস দিলে তবেই Schedule E থেকে Schedule C-তে যায়।',
      },
    ],
  },
  {
    id: 'line-4',
    lineNumber: 'Line 4',
    titleEn: 'Other Gains or Losses (Form 4797 / Form 4684)',
    titleBn: 'অন্যান্য লাভ বা ক্ষতি (Form 4797 / Form 4684)',
    flowEffect: 'mixed',
    shortHookEn: 'Ordinary gains/losses from business equipment, rental property sales, depreciation recapture, or business casualty.',
    shortHookBn: 'ব্যবসায়িক যন্ত্রপাতি বা রেন্টাল প্রপার্টি বিক্রি করলে সাধারণ লাভ/ক্ষতি (Ordinary gain/loss) Form 4797 হয়ে Line 4-এ আসে।',
    whatThisMeansEn: [
      'Report applicable ordinary gains or losses from Form 4797 and applicable amounts from Form 4684.',
      'Business and rental property sales may produce both ordinary income and capital gains. Not every gain from these sales belongs on line 4.',
    ],
    whatThisMeansBn:
      'ব্যবসার গাড়ি, যন্ত্রপাতি বা ভাড়া দেওয়া সম্পত্তি বিক্রি করলে Depreciation Recapture বা সাধারণ লাভ/ক্ষতি Form 4797 থেকে Line 4-এ আসে (আর দীর্ঘমেয়াদি ক্যাপিটাল গেইন অংশ Schedule D-তে যেতে পারে)। সাধারণ স্টক বিক্রি Form 8949/Schedule D-তে যাবে।',
    specialTable: {
      headers: ['Situation', 'Common reporting'],
      rows: [
        ['Sale of business equipment or vehicles', 'Form 4797'],
        ['Sale of rental real estate', 'Form 4797 and potentially Schedule D'],
        ['Depreciation recapture', 'Form 4797'],
        ['Section 1231 transactions', 'Form 4797; resulting gains may flow to Schedule D'],
        ['Business casualty or theft', 'Form 4684 and other applicable schedules'],
      ],
    },
    exampleTitleEn: 'Section 1245 Equipment Sale ($7,000 Gain)',
    exampleEn:
      'Business equipment originally cost $15,000. Depreciation claimed was $12,000, leaving an adjusted basis of $3,000. Sold for $10,000 with no selling expenses -> The $7,000 gain is generally ordinary depreciation recapture under section 1245 and flows through Form 4797 to line 4.',
    exampleBn:
      'যন্ত্রের ক্রয়মূল্য $15,000, অবচয় (Depreciation) $12,000 -> Adjusted basis $3,000। এটি $10,000-এ বিক্রি করলে লাভ $7,000 হবে Section 1245 Ordinary Recapture, যা Form 4797 হয়ে Line 4-এ যাবে।',
    preparerReviewEn: [
      'Review original cost, depreciation, selling expenses, holding period, and prior section 1231 losses.',
      'Ordinary stock investment sales generally belong on Form 8949 and Schedule D.',
    ],
    preparerReviewBn:
      'মূল দাম, মোট অবচয় (Depreciation), বিক্রয় খরচ এবং আগের Section 1231 লস যাচাই করবেন। শেয়ার বাজারের স্টক বিক্রি Line 4 নয়—Schedule D-তে যায়।',
    proSeriesTipEn: 'Enter business/rental asset dispositions on Form 4797 in ProSeries so ordinary recapture routes to Line 4 and capital gain routes to Schedule D.',
    proSeriesTipBn: 'ProSeries-এ সম্পত্তি বিক্রি Form 4797-এ ইনপুট দিলে সাধারণ লাভ Line 4-এ এবং ক্যাপিটাল গেইন Schedule D-তে আলাদা হয়ে যাবে।',
    termNotes: [
      {
        term: 'Adjusted Basis & §1245 Recapture',
        meaningEn: 'Adjusted Basis = Original Cost minus past Depreciation claimed. Section 1245 recaptures gain up to prior depreciation on equipment/vehicles as ordinary income on Line 4.',
        meaningBn: 'Adjusted Basis = মূল ক্রয়মূল্য বিয়োগ অতীতের অবচয় (Depreciation)। যন্ত্র বা গাড়ি বিক্রির লাভের যতটুকু আগে নেওয়া অবচয়ের সমান, তা Section 1245 হিসেবে সাধারণ আয়ে (Line 4) আসে।',
      },
      {
        term: 'Section 1231 Property',
        meaningEn: 'Business real estate or depreciable property held >1 year: net losses are ordinary (Line 4), while net gains can get favorable long-term capital gain rates (Schedule D).',
        meaningBn: '১ বছরের বেশি ব্যবহৃত ব্যবসায়িক জমি/যন্ত্রপাতি—লোকসান হলে সাধারণ খরচ হিসেবে বাদ যায়, আর লাভ হলে দীর্ঘমেয়াদি ক্যাপিটাল গেইন সুবিধা পায়।',
      },
    ],
  },
  {
    id: 'line-5',
    lineNumber: 'Line 5',
    titleEn: 'Rental Real Estate, Royalties, Partnerships, S Corporations, Trusts, and Other Schedule E Income',
    titleBn: 'বাড়িভাড়া (Rental), রয়্যালটি এবং K-1 আয় (Schedule E)',
    flowEffect: 'mixed',
    shortHookEn: 'Total from Schedule E (Rental properties + K-1 ordinary business/rental/royalty income after loss limits).',
    shortHookBn: 'Schedule E থেকে বাড়িভাড়া, রয়্যালটি এবং পার্টনারশিপ/S-Corp/Trust-এর K-1 আয় Line 5-এ আসে।',
    whatThisMeansEn: [
      'Report the applicable total from Schedule E.',
      'This includes rental income and applicable business, rental, royalty, and other Schedule E income reported on K-1s.',
      'Not every K-1 item belongs on Schedule E. Separately stated interest, dividends, capital gains, deductions, and credits follow their own reporting rules.',
    ],
    whatThisMeansBn:
      'বাড়িভাড়া বা K-1 থেকে পাওয়া প্রযোজ্য আয় Schedule E হয়ে Line 5-এ আসে। মনে রাখবেন, K-1-এর ভেতরের আলাদা করে উল্লেখ করা Interest, Dividends বা Capital Gains Schedule E-তে না গিয়ে নিজস্ব নির্ধারিত লাইনে যায়।',
    commonSources: [
      'Rental ledgers and property expense records.',
      'Forms 1099-MISC.',
      'Schedules K-1 from Forms 1065, 1120-S, and 1041.',
      'Schedule Q for applicable REMIC interests.',
      'Depreciation and suspended-loss schedules.',
    ],
    exampleTitleEn: 'Rental Net Income ($6,000) & S-Corp K-1 ($40,000)',
    exampleRows: [
      { label: 'Rental income', amount: '$24,000' },
      { label: 'Deductible expenses, including depreciation', amount: '$18,000' },
      { label: 'Net rental income (Schedule E -> Line 5)', amount: '$6,000' },
    ],
    exampleEn:
      'Rental: $24,000 - $18,000 = $6,000 flows from Schedule E to line 5. K-1: An S-corporation K-1 reports $40,000 of ordinary business income -> flows through Schedule E to line 5 (considering allowable suspended losses or adjustments).',
    exampleBn:
      'ভাড়া আয় $24,000 ও খরচ/অবচয় $18,000 হলে নিট $6,000 এবং S-Corp K-1-এর $40,000 সাধারণ আয় Schedule E হয়ে Line 5-এ বসবে।',
    preparerReviewEn: [
      'For rentals, review repairs versus improvements, depreciation, personal use, mortgage interest, taxes, insurance, and passive losses.',
      'For K-1 losses, apply basis, at-risk, and passive activity limitations in the appropriate order before considering the excess business loss limitation.',
    ],
    preparerReviewBn:
      'ভাড়ার ক্ষেত্রে Repair বনাম Improvement ও Depreciation দেখবেন। আর K-1-এ লস থাকলে ক্রমানুসারে ১) Basis, ২) At-risk, ৩) Passive Activity সীমা প্রয়োগ করে তারপর Excess Business Loss (Line 8p) দেখবেন।',
    proSeriesTipEn: 'In ProSeries, watch the K-1 loss limitation order: Basis -> At-Risk -> Passive Activity -> Form 461 (Line 8p).',
    proSeriesTipBn: 'ProSeries-এ K-1 লস ইনপুটের সময় Basis -> At-Risk -> Passive এই ক্রমটি ঠিক আছে কি না যাচাই করবেন।',
    termNotes: [
      {
        term: '4-Step K-1 Loss Ordering',
        meaningEn: 'Before deducting a K-1 loss, it must pass 4 gates in order: (1) Stock/Debt Basis, (2) At-Risk (Form 6198), (3) Passive Activity (Form 8582), and (4) Excess Business Loss (Form 461).',
        meaningBn: 'K-1-এর লোকসান বাদ দিতে হলে পরপর ৪টি ধাপ পার হতে হয়: (১) Basis, (২) At-Risk (৬১৯৮), (৩) Passive (৮৫৮২), ও (৪) Form 461 (Line 8p)।',
      },
      {
        term: 'REMIC (Schedule Q)',
        meaningEn: 'Real Estate Mortgage Investment Conduit — a special mortgage-backed investment trust issuing quarterly Schedule Q residual income statements.',
        meaningBn: 'মর্টগেজ-সমর্থিত বিশেষ বিনিয়োগ ট্রাস্ট যা প্রান্তিক ভিত্তিতে Schedule Q স্টেটমেন্ট দেয়।',
      },
    ],
  },
  {
    id: 'line-6',
    lineNumber: 'Line 6',
    titleEn: 'Farm Income or Loss (Schedule F)',
    titleBn: 'কৃষি খামার আয় বা ক্ষতি (Schedule F)',
    flowEffect: 'mixed',
    shortHookEn: 'Net farm profit or allowable loss from Schedule F (crops, resale livestock, crop insurance).',
    shortHookBn: 'কৃষি কাজের (ফসল বিক্রি, পুনর্বিক্রয়ের পশু, কৃষি ভর্তুকি) নিট লাভ/ক্ষতি Schedule F হয়ে Line 6-এ আসে।',
    whatThisMeansEn: [
      'Report the net profit or allowable loss from Schedule F.',
      'Commodity Credit Corporation loan proceeds require review of the applicable election and repayment rules; they are not automatically taxable income.',
      'Sales of breeding, dairy, or other qualifying business livestock may belong on Form 4797.',
    ],
    whatThisMeansBn:
      'ফসল ও খামারের আয় Schedule F হয়ে Line 6-এ আসে। তবে প্রজনন বা দুধের জন্য ব্যবহৃত গবাদিপশু (Breeding/dairy livestock) বিক্রি করলে তা Schedule F নয়—Form 4797 (Line 4)-এ যেতে পারে।',
    commonSources: [
      'Crop sales.',
      'Sales of livestock raised or purchased for resale.',
      'Agricultural program payments.',
      'Crop insurance proceeds.',
      'Custom-hire farming income.',
      'Other taxable farming receipts.',
    ],
    exampleTitleEn: 'Net Farm Profit ($25,000)',
    exampleRows: [
      { label: 'Farm gross income', amount: '$100,000' },
      { label: 'Deductible farm expenses', amount: '$75,000' },
      { label: 'Net farm profit (Schedule F -> Line 6)', amount: '$25,000' },
    ],
    exampleEn: 'Report $25,000 from Schedule F on line 6.',
    exampleBn: 'মোট কৃষি আয় $100,000 থেকে খরচ $75,000 বাদ দিয়ে নিট লাভ $25,000 Schedule F হয়ে Line 6-এ বসবে।',
    preparerReviewEn: [
      'Separate resale livestock (Schedule F) from breeding/dairy livestock (Form 4797). Review CCC loan elections carefully.',
    ],
    preparerReviewBn: 'বিক্রির জন্য পালিত পশু (Schedule F) ও প্রজনন/দুগ্ধবতী পশু (Form 4797) আলাদা করুন।',
    proSeriesTipEn: 'Use Schedule F in ProSeries for crop/resale farm activity; send breeding/dairy livestock sales to Form 4797.',
    proSeriesTipBn: 'ProSeries-এ সাধারণ কৃষি আয় Schedule F-এ এবং দুগ্ধ/প্রজনন পশু বিক্রি Form 4797-এ ইনপুট দিন।',
  },
  {
    id: 'line-7',
    lineNumber: 'Line 7',
    titleEn: 'Unemployment Compensation (Form 1099-G, Box 1)',
    titleBn: 'বেকার ভাতা (Unemployment Compensation — Form 1099-G, Box 1)',
    flowEffect: 'positive',
    shortHookEn: 'Taxable unemployment received in 2026 (Form 1099-G Box 1). Same-year vs prior-year repayments differ!',
    shortHookBn: 'Form 1099-G Box 1-এ থাকা বেকার ভাতা Line 7-এ বসে। একই বছর ফেরত দিলে নেট হয়, কিন্তু আগের বছরের টাকা ফেরত দিলে বর্তমান আয় থেকে অটো বাদ দেবেন না।',
    whatThisMeansEn: [
      'Report taxable unemployment compensation received during 2026, generally shown in Form 1099-G, box 1.',
      'Repayments: If the client receives and repays an unemployment overpayment during 2026, report the net taxable amount under the line 7 instructions and complete the repayment entry.',
      'Repayment during 2026 of benefits included in income in an earlier year requires separate analysis. Do not automatically subtract prior-year repayments from current-year unemployment income.',
    ],
    whatThisMeansBn:
      'Form 1099-G Box 1-এ পাওয়া বেকার ভাতা Line 7-এ বসে। ২০২৬ সালে পাওয়া অতিরিক্ত টাকা ২০২৬-এই ফেরত দিলে নিট অঙ্ক রিপোর্ট করা যায়; কিন্তু আগের কোনো বছরের ভাতা ২০২৬-এ ফেরত দিলে তা এ বছরের আয় থেকে অটো বাদ দেওয়া যাবে না।',
    exampleTitleEn: 'Unemployment Benefits ($6,500)',
    exampleEn: 'The client receives $6,500 of unemployment compensation in 2026 and makes no repayments -> Report $6,500 on line 7.',
    exampleBn: 'ক্লায়েন্ট ২০২৬ সালে $6,500 বেকার ভাতা পেলে এবং কোনো টাকা ফেরত না দিলে Line 7-এ $6,500 বসবে।',
    preparerReviewEn: [
      'Form 1099-G may report either unemployment compensation or a state tax refund. Unemployment generally goes on line 7; taxable state income tax refunds go on line 1.',
    ],
    preparerReviewBn: 'Form 1099-G দেখলেই সাবধান! Box 1-এর Unemployment যাবে Line 7-এ, আর Box 2-এর State Tax Refund যাবে Line 1-এ।',
    proSeriesTipEn: 'Check which box has numbers on Form 1099-G in ProSeries so unemployment (Line 7) and state refunds (Line 1) never mix.',
    proSeriesTipBn: 'ProSeries-এ 1099-G তোলার সময় চেক করুন—এটা Unemployment (Line 7) নাকি State Refund (Line 1)।',
  },
  {
    id: 'line-8a',
    lineNumber: 'Line 8a',
    titleEn: 'Net Operating Loss (NOL)',
    titleBn: 'নেট অপারেটিং লস (NOL Deduction — ঋণাত্মক অঙ্ক)',
    flowEffect: 'negative',
    shortHookEn: 'Enter as a NEGATIVE amount. Post-2017 NOLs generally face an 80% taxable-income limitation.',
    shortHookBn: 'Line 8a সবসময় ঋণাত্মক (-) হিসেবে বসে। ২০১৭-র পরের NOL সাধারণত বর্তমান বিশেষায়িত করযোগ্য আয়ের সর্বোচ্চ ৮০% পর্যন্ত বাদ দেওয়া যায়।',
    whatThisMeansEn: [
      'Report the allowable net operating loss deduction as a negative amount.',
      'An available NOL carryforward is not necessarily fully deductible in the current year.',
      'Post-2017 NOLs generally are subject to an 80% limitation based on specially computed taxable income. Older NOLs and certain other situations follow different rules.',
    ],
    whatThisMeansBn:
      'আগের বছরের ব্যবসায়িক ক্ষতি (NOL carryforward) এ বছর ব্যবহার করলে তা Line 8a-তে মাইনাস (-) হিসেবে বসে। মনে রাখবেন, হাতে পুরো $20,000 NOL থাকলেও ২০১৭-পরবর্তী NOL সাধারণত ৮০% সীমার মধ্যে আটকে যায়।',
    commonSources: [
      'Prior-year returns.',
      'NOL computations and carryforward schedules.',
      'Form 172 and related worksheets, as applicable.',
      'Business loss limitation records.',
    ],
    exampleTitleEn: '80% Post-2017 NOL Limit (-$12,000 Used, $8,000 Carried Forward)',
    exampleEn:
      'Client has a $20,000 post-2017 NOL carryforward and $15,000 of taxable income computed for purposes of the 80% limitation. Allowable deduction = $15,000 × 80% = $12,000. Report negative $12,000 (-$12,000) on line 8a and carry forward the remaining $8,000.',
    exampleBn:
      'হাতে $20,000 (Post-2017) NOL আছে এবং ৮০% সীমার জন্য করযোগ্য আয় $15,000। তাহলে এ বছর অনুমোদিত ডিডাকশন = $15,000 × 80% = $12,000। Line 8a-তে লিখবেন -$12,000 এবং বাকি $8,000 পরের বছরে Carry forward হবে।',
    preparerReviewEn: ['Do not enter the entire carryforward without calculating the allowable deduction.'],
    preparerReviewBn: 'হিসাব না করে পুরো Carryforward অঙ্ক Line 8a-তে বসিয়ে দেবেন না।',
    proSeriesTipEn: 'Enter prior-year NOL schedule details in ProSeries / Form 172 worksheet so the 80% limit and carryover calculate automatically.',
    proSeriesTipBn: 'ProSeries-এ আগের বছরের NOL তথ্য ও Form 172 দিলে ৮০% সীমা ও বাকি Carryover অটো হিসাব হবে।',
  },
  {
    id: 'line-8b',
    lineNumber: 'Line 8b',
    titleEn: 'Gambling Income',
    titleBn: 'জুয়া বা লটারি জয়ের আয় (Gambling Income — ৮০/৯০% নতুন ২০২৬ নিয়ম)',
    flowEffect: 'positive',
    shortHookEn: 'Report GROSS winnings on 8b (never subtract losses here!). 2026 loss limit on Sch A = lesser of 90% of losses or winnings.',
    shortHookBn: 'মোট (Gross) জেতা টাকা Line 8b-তে বসবে—এখানে লস বিয়োগ করা যায় না। ২০২৬ সালের নিয়মে Itemize করলে Schedule A-তে লসের সর্বোচ্চ ৯০% (অথবা জেতা টাকার সমান, যেটি কম) বাদ দেওয়া যায়।',
    whatThisMeansEn: [
      'For casual gamblers, report taxable gambling winnings, including lottery, raffle, casino, and sports-betting winnings.',
      'Report taxable winnings even when no Form W-2G is issued. Noncash gambling prizes generally are included at fair market value.',
      'Gambling losses are not subtracted on line 8b.',
    ],
    whatThisMeansBn:
      'ক্যাসিনো, লটারি, র‍্যাফেল বা স্পোর্টস বেটিংয়ে জেতা সব মোট আয় (W-2G থাকুক বা না থাকুক) Line 8b-তে বসাতে হয়। গাড়ি বা অন্য কোনো নগদ-বহির্ভূত পুরস্কার পেলে তার Fair Market Value বসবে।',
    updates2026En: [
      '2026 loss deduction rule: For casual gamblers who itemize, the Schedule A deduction is limited to the lesser of: 90% of gambling losses; or Gambling winnings.',
      'Professional gambling is generally reported on Schedule C, with the applicable wagering-loss limitation still applying.',
    ],
    updates2026Bn:
      '২০২৬-এর গুরুত্বপূর্ণ নতুন নিয়ম: শৌখিন জুয়াড়িরা Itemize (Schedule A) করলে এখন থেকে লসের ১০০% নয়, বরং মোট লসের সর্বোচ্চ ৯০% অথবা মোট জেতা আয় (যেটি কম) পর্যন্ত ডিডাকশন পাবেন।',
    exampleTitleEn: '2026 90% Gambling Loss Limit ($10,000 Win / $7,000 Loss)',
    exampleRows: [
      { label: 'Gambling winnings (Report on Line 8b)', amount: '$10,000' },
      { label: 'Gambling losses', amount: '$7,000' },
      { label: 'Maximum gambling-loss deduction on Schedule A ($7,000 × 90%)', amount: '$6,300' },
    ],
    exampleEn: 'Report $10,000 on line 8b. Claim up to $6,300 on Schedule A if itemizing and adequately substantiated.',
    exampleBn: '$10,000 জিতে $7,000 হারলেও Line 8b-তে পুরো $10,000-ই বসাতে হবে! আর ক্লায়েন্ট Itemize করলে Schedule A-তে সর্বোচ্চ $7,000 × 90% = $6,300 বাদ দিতে পারবেন।',
    preparerReviewEn: [
      'Obtain Forms W-2G, gambling logs, and supporting records. Do not rely solely on an annual net win/loss figure.',
      'Professional gambling is generally reported on Schedule C, with the applicable wagering-loss limitation still applying.',
    ],
    preparerReviewBn:
      'W-2G ও গ্যাম্বলিং লগ সংগ্রহ করুন; শুধু বছরের নিট লাভ-ক্ষতির কাগজ দেখে এন্ট্রি দেবেন না। পেশাদার জুয়াড়ি হলে Schedule C-তে যাবে।',
    proSeriesTipEn: 'Never net gambling winnings and losses on Line 8b; put gross W-2G winnings on 8b and losses (capped at 90% in 2026) on Schedule A.',
    proSeriesTipBn: 'ProSeries-এ কখনোই জেতা ও হারার টাকা বিয়োগ করে Line 8b-তে বসাবেন না; মোট জেতা টাকা 8b-তে আর প্রমাণিত লস Schedule A-তে দেবেন।',
  },
  {
    id: 'line-8c',
    lineNumber: 'Line 8c',
    titleEn: 'Cancellation of Debt (Form 1099-C / Form 982)',
    titleBn: 'ঋণ মওকুফ বা বাতিল হওয়া (Cancellation of Debt — Form 1099-C)',
    flowEffect: 'positive',
    shortHookEn: 'Nonbusiness canceled debt (1099-C) goes here unless excluded via Form 982 (bankruptcy/insolvency). Watch 2026 expirations!',
    shortHookBn: 'ব্যক্তিগত ক্রেডিট কার্ড বা পার্সোনাল লোন মাফ হলে Line 8c-তে বসে। তবে দেউলিয়া (Bankruptcy) বা Insolvency থাকলে Form 982 দিয়ে বাদ দেওয়া যায়। ২০২৬-এ হোম মর্টগেজ ও স্টুডেন্ট লোনের আগের সাধারণ ছাড় শেষ হয়ে গেছে!',
    whatThisMeansEn: [
      'Report taxable nonbusiness canceled debt, commonly documented on Form 1099-C.',
      'Business, rental, and farm canceled debt may belong on Schedule C, E, or F, or Form 4835.',
      'Review bankruptcy, insolvency, and other applicable provisions. Insolvency is measured immediately before cancellation, and the exclusion is limited to the insolvency amount. Form 982 and tax-attribute reductions may be required.',
    ],
    whatThisMeansBn:
      'ব্যক্তিগত ক্রেডিট কার্ড, পার্সোনাল লোন বা গাড়ির ঋণ মাফ হলে Form 1099-C আসে এবং সাধারণত Line 8c-তে করযোগ্য আয় হয়। তবে ঋণ মাফের ঠিক আগমুহূর্তে Insolvency বা Bankruptcy থাকলে Form 982 পূরণ করে তা করমুক্ত করা যায়। ব্যবসা/ভাড়া/খামারের ঋণ মাফ হলে সংশ্লিষ্ট Schedule C, E, F বা Form 4835-এ যায়।',
    updates2026En: [
      '2026 Home Mortgage Debt Update: The qualified principal residence indebtedness exclusion generally expires / does not apply to new discharge arrangements after 2025. A 2026 discharge may still qualify if made under a written arrangement entered into before January 1, 2026.',
      '2026 Student Loan Update: The broad temporary student loan discharge exclusion expired after 2025. Income-driven repayment forgiveness in 2026 is generally taxable unless another exception or exclusion applies. Certain service-based forgiveness and death/total & permanent disability discharges remain nontaxable (valid-SSN requirement applies after 2025).',
    ],
    updates2026Bn:
      '২০২৬ বড় পরিবর্তন: ১) বসতবাড়ির (Home mortgage) ঋণ মাফের সাধারণ ছাড় ২০২৫-এর পর শেষ (লিখিত চুক্তি ০১/০১/২০২৬-এর আগে না হলে), ২) স্টুডেন্ট লোনের অস্থায়ী ছাড় ২০২৫-এর পর শেষ—তাই ২০২৬-এ IDR forgiveness সাধারণত করযোগ্য (তবে নির্দিষ্ট সার্ভিস বা মৃত্যু/স্থায়ী অক্ষমতায় বৈধ SSN শর্তে ছাড় থাকতে পারে)।',
    commonSources: [
      'Personal credit card debt forgiven.',
      'Personal loan forgiven.',
      'Personal auto-loan deficiency canceled.',
      'Taxable home mortgage debt cancellation.',
      'Taxable student loan forgiveness.',
    ],
    exampleTitleEn: 'Credit Card Debt Forgiven ($12,000)',
    exampleEn: 'The client has $12,000 of personal credit card debt canceled and no exception or exclusion applies -> Report $12,000 on line 8c.',
    exampleBn: 'ক্লায়েন্টের $12,000 ব্যক্তিগত ক্রেডিট কার্ডের ঋণ মাফ হলে এবং Bankruptcy/Insolvency না থাকলে পুরো $12,000 Line 8c-তে বসবে।',
    preparerReviewEn: [
      'A Form 1099-C does not automatically make the full amount taxable. Review the debt, cancellation date, exclusions, and any related foreclosure or property disposition.',
    ],
    preparerReviewBn: '1099-C থাকলেই পুরো টাকা করযোগ্য ধরে নেবেন না—ঋণের তারিখ, Insolvency এবং Form 982 ছাড়ের সুযোগ পরীক্ষা করুন।',
    proSeriesTipEn: 'Check insolvency immediately before debt cancellation and attach Form 982 in ProSeries whenever exclusion applies.',
    proSeriesTipBn: 'ProSeries-এ 1099-C পেলে ক্লায়েন্ট ঋণ মওকুফের আগে Insolvent ছিলেন কি না চেক করে প্রয়োজনে Form 982 ব্যবহার করুন।',
    termNotes: [
      {
        term: 'Insolvency (Form 982)',
        meaningEn: 'Being "insolvent" means Total Liabilities EXCEED Total Fair Market Value of Assets right before the debt was canceled — the forgiven debt is tax-free up to that insolvency gap.',
        meaningBn: 'ঋণ মাফের ঠিক আগমুহূর্তে যদি আপনার মোট সম্পত্তির চেয়ে মোট দেনা বেশি থাকে (অর্থাৎ নেট মূল্য ঋণাত্মক), তবে সেই পার্থক্য পর্যন্ত মাফ হওয়া ঋণ Form 982 দিয়ে করমুক্ত করা যায়।',
      },
      {
        term: 'IDR Forgiveness (2026 Rule)',
        meaningEn: 'Income-Driven Repayment (IDR) student loan forgiveness had a temporary tax exclusion through Dec 31, 2025; starting in 2026, general IDR forgiveness is taxable again unless an exception applies.',
        meaningBn: 'আয়-ভিত্তিক স্টুডেন্ট লোন মাফের (IDR forgiveness) অস্থায়ী কর-ছাড় ২০২৫-এ শেষ হওয়ায় ২০২৬ সাল থেকে এটি আবার সাধারণত করযোগ্য।',
      },
    ],
  },
  {
    id: 'line-8d',
    lineNumber: 'Line 8d',
    titleEn: 'Foreign Earned Income Exclusion From Form 2555',
    titleBn: 'বিদেশি অর্জিত আয়ের ছাড় (Form 2555 — ঋণাত্মক অঙ্ক)',
    flowEffect: 'negative',
    shortHookEn: 'NEGATIVE exclusion up to $132,900 in 2026. Report foreign income first (e.g., 1040 1a or Sch C), then subtract on 8d.',
    shortHookBn: 'আগে বিদেশি আয় মূল লাইনে (যেমন 1a বা Schedule C) যোগ করতে হবে, তারপর Form 2555 অনুযায়ী ২০২৬-এ সর্বোচ্চ -$132,900 পর্যন্ত Line 8d-তে মাইনাস হবে। তবে এতে U.S. Self-Employment ট্যাক্স মাফ হয় না!',
    whatThisMeansEn: [
      'Report the applicable exclusion calculated on Form 2555 as a negative amount.',
      'Report the foreign income on its appropriate income line first. Then claim the allowable exclusion.',
      'Generally, the taxpayer must have a foreign tax home, qualifying foreign earned income, and satisfy the bona fide residence test or physical presence test.',
    ],
    whatThisMeansBn:
      'বিদেশে কাজ বা ব্যবসা করে অর্জিত আয় প্রথমে নির্ধারিত লাইনে দেখাতে হয়; তারপর Foreign tax home এবং Bona fide residence বা Physical presence test পূরণ করলে Form 2555-এর মাধ্যমে Line 8d-তে ঋণাত্মক (-) অঙ্ক হিসেবে ছাড় পাওয়া যায়।',
    updates2026En: [
      '2026 FEIE max: $132,900 per qualifying person ($265,800 MFJ if both work & qualify abroad); prorated for partial qualifying years.',
      '2026 Foreign Housing: Max standard housing expense limit $39,870 minus $21,264 annual base housing amount = up to $18,606 standard benefit (higher in designated high-cost cities). Employees claim Housing Exclusion on Line 8d; self-employed claim Housing Deduction on Part II Line 24j.',
    ],
    updates2026Bn: '২০২৬-এ জনপ্রতি সর্বোচ্চ FEIE সীমা $132,900 ($265,800 দম্পতি) এবং স্ট্যান্ডার্ড হাউজিং সীমা $39,870 (বেস ফ্লোর $21,264 বাদে অতিরিক্ত অংশ)।',
    commonSources: [
      'Foreign wage or business records (physically performed abroad).',
      'Travel history and passport U.S. entry/exit records (330+ full days).',
      'Foreign lease/utility records (rent, utilities excl. phone, residential parking, furniture rental).',
      'Form 2555 & Foreign Earned Income Tax Worksheet (Tax-Stacking).',
    ],
    exampleTitleEn: 'Foreign Self-Employment Income ($80,000) vs Texas Remote Trap',
    exampleEn:
      'Client working in Bangladesh with $80,000 foreign SE income -> reports $80,000 on Schedule C, excludes -$80,000 on Line 8d via Form 2555 (but STILL owes 15.3% Schedule SE tax!). Contrast: Worker physically living in Texas working remotely for a BD bank = U.S.-source ($0 FEIE)!',
    exampleBn:
      'বাংলাদেশে বসে $80,000 স্ব-কর্মসংস্থান আয় করলে Schedule C ও Line 8d (-$80,000) বসবে (কিন্তু ১৫.৩% SE ট্যাক্স বহাল থাকবে)। তবে টেক্সাসে বসে রিমোট কাজ করলে $0 FEIE!',
    preparerReviewEn: [
      'Tax-Stacking Rule: Use the Foreign Earned Income Tax Worksheet — remaining income above $132,900 is taxed at higher stacked marginal brackets, NOT starting at 10%.',
      'FEIE does NOT eliminate 15.3% SE tax, blocks Earned Income Tax Credit (EITC) and refundable Additional Child Tax Credit (ACTC), and bars FTC on excluded income.',
      'Revoking an FEIE election restricts re-election for the next 5 tax years without IRS approval.',
    ],
    preparerReviewBn:
      'সতর্কতা: বাকি আয়ে Tax-Stacking রেট বসে, Self-Employment ট্যাক্স বাদ যায় না, EITC ও রিফান্ডেবল ACTC বন্ধ হয়, excluded আয়ে FTC মেলে না এবং FEIE বাতিল করলে ৫ বছর আর নেওয়া যায় না!',
    proSeriesTipEn: 'Verify foreign income is entered FIRST on Wages/Sch C before Form 2555 creates the negative offset on Line 8d, and separately check FBAR (FinCEN 114 >$10k) & Form 8938.',
    proSeriesTipBn: 'ProSeries-এ আগে মূল আয়ের জায়গায় বিদেশি আয় বসান এবং FBAR ($10k+) ও Form 8938 আলাদাভাবে চেক করুন।',
    termNotes: [
      {
        term: 'Bona Fide Residence vs Physical Presence',
        meaningEn: 'Two Form 2555 qualification tests: Bona Fide Residence = living uninterrupted in a foreign country for an entire calendar tax year; Physical Presence = being physically abroad for at least 330 full days in any 12-month period.',
        meaningBn: 'Form 2555 ছাড়ের দুটি শর্ত: ১) Bona Fide Residence (পুরো ১ কর বছর বিদেশে বসবাস), অথবা ২) Physical Presence (টানা ১২ মাসের মধ্যে অন্তত ৩৩০ পূর্ণ দিন আমেরিকার বাইরে অবস্থান)।',
      },
      {
        term: 'Tax-Stacking Worksheet & 5-Year Revocation Bar',
        meaningEn: 'Unexcluded income stacks ON TOP of FEIE-excluded dollars for tax bracket rates; revoking FEIE locks the taxpayer out for 5 tax years without IRS consent.',
        meaningBn: 'অবশিষ্ট আয় বাদ দেওয়া $132,900-এর ওপরের ট্যাক্স স্তরে হিসাব হয়; আর FEIE প্রত্যাহার করলে ৫ বছর আর ক্লেম করা যায় না।',
      },
    ],
  },
  {
    id: 'line-8e',
    lineNumber: 'Line 8e',
    titleEn: 'Income From Form 8853 (Archer MSA / Medicare Advantage MSA / LTC)',
    titleBn: 'Form 8853 থেকে আয় (Archer MSA / Medicare Advantage MSA / LTC)',
    flowEffect: 'positive',
    shortHookEn: 'Taxable distributions from Archer MSA, Medicare Advantage MSA, or certain Long-Term Care (LTC) payments.',
    shortHookBn: 'চিকিৎসা খরচের বাইরে Archer MSA, Medicare Advantage MSA বা নির্দিষ্ট LTC পেমেন্টের করযোগ্য অংশ Form 8853 হয়ে Line 8e-তে বসে।',
    whatThisMeansEn: [
      'Report taxable amounts calculated on Form 8853, which covers: Archer MSAs, Medicare Advantage MSAs, and certain long-term care insurance payments.',
    ],
    whatThisMeansBn:
      'Form 1099-SA বা 1099-LTC-র আওতায় Archer MSA, Medicare Advantage MSA বা Long-Term Care বিমার করযোগ্য টাকা Form 8853 থেকে Line 8e-তে আসে।',
    exampleTitleEn: 'Unqualified Archer MSA Distribution',
    exampleEn:
      'The client receives an Archer MSA distribution that is not used for qualified medical expenses and does not qualify for another tax-free treatment -> Report the taxable amount calculated on Form 8853 on line 8e.',
    exampleBn:
      'Archer MSA থেকে তোলা টাকা বৈধ চিকিৎসা খরচে ব্যবহার না করলে Form 8853-তে হিসাবকৃত করযোগ্য অংশ Line 8e-তে বসবে।',
    preparerReviewEn: [
      'Review Forms 1099-SA or 1099-LTC, account records, and qualifying expenses. Any additional tax is reported separately as directed by Form 8853.',
    ],
    preparerReviewBn: '1099-SA/1099-LTC ও চিকিৎসার বিল যাচাই করুন এবং অতিরিক্ত কোনো পেনাল্টি ট্যাক্স থাকলে আলাদাভাবে দেখান।',
    proSeriesTipEn: 'Distinguish Form 8853 (Archer/Medicare MSA -> Line 8e) from Form 8889 (HSA -> Line 8f).',
    proSeriesTipBn: 'মনে রাখবেন: Form 8853 (Archer/Medicare MSA) যায় Line 8e-তে, আর Form 8889 (HSA) যায় Line 8f-এ।',
  },
  {
    id: 'line-8f',
    lineNumber: 'Line 8f',
    titleEn: 'Income From Form 8889 (HSA)',
    titleBn: 'Form 8889 থেকে করযোগ্য HSA আয়',
    flowEffect: 'positive',
    shortHookEn: 'Taxable HSA distributions (Form 1099-SA -> Form 8889). Unqualified spending triggers 20% extra tax unless exempt.',
    shortHookBn: 'HSA থেকে তোলা টাকা (Form 1099-SA) বৈধ চিকিৎসা খরচে না লাগলে করযোগ্য অংশ Form 8889 হয়ে Line 8f-এ আসে এবং ২০% পেনাল্টি লাগতে পারে।',
    whatThisMeansEn: [
      'Report taxable HSA distributions and other taxable amounts calculated on Form 8889.',
      'An additional 20% tax may apply to nonqualified distributions, subject to exceptions such as age 65, disability, or death.',
    ],
    whatThisMeansBn:
      'Health Savings Account (HSA) থেকে তোলা টাকার যতটুকু বৈধ মেডিকেল খরচের বিপরীতে প্রমাণ করা যায় না, তা Form 8889-এ হিসাব হয়ে Line 8f-এ করযোগ্য আয় হয়। পাশাপাশি ২০% অতিরিক্ত কর হতে পারে (বয়স ৬৫+, অক্ষমতা বা মৃত্যু ছাড় পাবে)।',
    commonSources: [
      'Form 1099-SA.',
      'HSA statements.',
      'Medical receipts and reimbursement records.',
      'Coverage and eligibility records.',
    ],
    exampleTitleEn: 'Partial HSA Nonqualified Distribution ($800 Taxable)',
    exampleEn:
      'The client receives a $2,000 HSA distribution. Only $1,200 is supported by qualified medical expenses, and no other exclusion or rollover applies -> Report the $800 taxable amount through Form 8889 to line 8f.',
    exampleBn:
      'ক্লায়েন্ট HSA থেকে $2,000 তুলেছেন, যার মধ্যে $1,200 বৈধ চিকিৎসার বিল আছে। বাকি $800-এর বিল না থাকায় Form 8889 হয়ে $800 Line 8f-এ করযোগ্য হিসেবে বসবে।',
    preparerReviewEn: [
      'Confirm that expenses were incurred after the HSA was established and were not previously reimbursed or deducted.',
    ],
    preparerReviewBn: 'নিশ্চিত হোন যে চিকিৎসা খরচগুলো HSA অ্যাকাউন্ট খোলার পরে হয়েছে এবং আগে অন্য কোথাও রিইমবার্স বা ডিডাক্ট হয়নি।',
    proSeriesTipEn: 'Input 1099-SA onto Form 8889 in ProSeries and enter verified qualified medical expenses so taxable excess routes to Line 8f.',
    proSeriesTipBn: 'ProSeries-এ Form 8889-এ 1099-SA ও বৈধ মেডিকেল খরচ বসালে কেবল অতিরিক্ত অযোগ্য অংশ Line 8f-এ যাবে।',
  },
  {
    id: 'line-8g',
    lineNumber: 'Line 8g',
    titleEn: 'Alaska Permanent Fund Dividends',
    titleBn: 'আলাস্কা পার্মানেন্ট ফান্ড ডিভিডেন্ড (Form 1099-MISC)',
    flowEffect: 'positive',
    shortHookEn: 'Taxable Alaska Permanent Fund dividends (Form 1099-MISC). Child’s PFD generally belongs to the child.',
    shortHookBn: 'আলাস্কার বাসিন্দাদের পাওয়া PFD ডিভিডেন্ড এখানে বসে। সন্তানের নামীয় ডিভিডেন্ড সাধারণত সন্তানের রিটার্নেই যায়।',
    whatThisMeansEn: ['Report taxable Alaska Permanent Fund dividends received during 2026.'],
    whatThisMeansBn: 'আলাস্কার বাসিন্দাদের ২০২৬ সালে পাওয়া করযোগ্য PFD ডিভিডেন্ড (Form 1099-MISC) Line 8g-তে বসে।',
    commonSources: ['Form 1099-MISC.', 'Alaska payment records.'],
    exampleTitleEn: 'Practical Example — Parent vs. Child PFD ($1,702 Each)',
    exampleEn:
      'An Alaska parent and 10-year-old child each receive a $1,702 Form 1099-MISC PFD -> Report the parent’s $1,702 on Schedule 1 Line 8g (NOT 1040 Line 3b), and report the child’s $1,702 on the child’s return (or check Form 8814 election).',
    exampleBn:
      'আলাস্কার অভিভাবক ও ১০ বছর বয়সী সন্তান প্রত্যেকে $1,702 করে PFD (1099-MISC) পেলে অভিভাবকের $1,702 বসবে Schedule 1 Line 8g-তে (1040 Line 3b নয়), আর সন্তানের $1,702 সাধারণত সন্তানের রিটার্নে যাবে।',
    preparerReviewEn: [
      'A child’s dividend generally belongs to the child. Review the child’s filing requirements and any available parent-reporting election before including it on a parent’s return.',
    ],
    preparerReviewBn: 'সন্তানের PFD সাধারণত সন্তানের নিজের রিটার্নে যায়; বাবা-মায়ের রিটার্নে আনার আগে নির্বাচনযোগ্য শর্তগুলো দেখুন।',
    proSeriesTipEn: 'Do not lump Alaska PFD into Form 1040 Line 3b dividends; route it to Schedule 1 Line 8g.',
    proSeriesTipBn: 'এটি সাধারণ 1040 Line 3b ডিভিডেন্ড নয়—ProSeries-এ Schedule 1 Line 8g-তে দেবেন।',
  },
  {
    id: 'line-8h',
    lineNumber: 'Line 8h',
    titleEn: 'Jury Duty Pay',
    titleBn: 'জুরি ডিউটি পে (Jury Duty Pay)',
    flowEffect: 'positive',
    shortHookEn: 'Taxable jury duty pay ($120 example). If turned over to employer, report on 8h AND deduct on Sch 1 Line 24a.',
    shortHookBn: 'আদালতের জুরি ডিউটি থেকে পাওয়া ভাতা Line 8h-তে বসে। চাকরিদাতা পুরো বেতন চালু রাখায় ভাতা অফিসে ফেরত দিতে হলে 8h-এ আয় দেখিয়ে Schedule 1 Line 24a-তে বাদ দেবেন।',
    whatThisMeansEn: [
      'Report taxable jury duty pay.',
      'Employer repayment: If the employer continues paying regular wages and requires the employee to turn over the jury duty pay -> Report the jury duty pay on line 8h, and claim the qualifying amount turned over to the employer on Schedule 1, line 24a.',
    ],
    whatThisMeansBn:
      'আদালতের জুরি ডিউটি বাবদ পাওয়া ভাতা Line 8h-তে বসে। যদি অফিস নিয়মিত বেতন চালু রাখার বিনিময়ে জুরি ভাতাটি নিয়ে নেয়, তবে 8h-এ পুরোটা দেখিয়ে Schedule 1 Line 24a-তে সেই পরিমাণ ফেরত বাদ দেবেন।',
    exampleTitleEn: 'Jury Duty Pay ($120)',
    exampleEn: 'The client receives $120 of jury duty pay -> Report $120 on line 8h.',
    exampleBn: 'ক্লায়েন্ট $120 জুরি ডিউটি ভাতা পেলে Line 8h-তে $120 বসবে।',
    preparerReviewEn: ['Distinguish taxable jury duty pay from qualifying travel or expense reimbursements.'],
    preparerReviewBn: 'ভ্রমণ বা যাতায়াত খরচ পরিশোধের সাথে করযোগ্য জুরি পে গুলিয়ে ফেলবেন না।',
    proSeriesTipEn: 'Enter jury duty pay on Line 8h; if turned over to employer, also enter the adjustment on Schedule 1 Line 24a.',
    proSeriesTipBn: 'ProSeries-এ 8h-এ জুরি পে বসান এবং অফিসে ফেরত দিলে Schedule 1 Line 24a-তে এন্ট্রি দিন।',
  },
  {
    id: 'line-8i',
    lineNumber: 'Line 8i',
    titleEn: 'Prizes and Awards',
    titleBn: 'পুরস্কার ও সম্মাননা (Prizes and Awards)',
    flowEffect: 'positive',
    shortHookEn: 'Nonbusiness, non-gambling contest prizes & awards (noncash at FMV). Lottery/raffle -> 8b; Employer award -> Wages.',
    shortHookBn: 'কনটেস্ট বা প্রতিযোগিতায় পাওয়া নগদ বা পণ্য (FMV মূল্যে) Line 8i-তে বসে। তবে লটারি/র‍্যাফেল যাবে Line 8b-তে এবং অফিসের পুরস্কার যাবে W-2 বেতনে।',
    whatThisMeansEn: [
      'Report taxable prizes and awards that are not wages, business income, gambling winnings, or another specifically classified income item.',
      'Examples: Nonbusiness contest prizes, taxable recognition awards, a trip won in a non-gambling contest, noncash contest prizes (taxable at fair market value).',
    ],
    whatThisMeansBn:
      'কোনো প্রতিযোগিতা বা কনটেস্ট থেকে পাওয়া পুরস্কার, ভ্রমণ বা ল্যাপটপের মতো উপহার (ন্যায্য বাজারমূল্য বা FMV-তে) Line 8i-তে বসবে—যদি তা চাকরি, ব্যবসা বা লটারির অন্তর্ভুক্ত না হয়।',
    exampleTitleEn: 'Noncash Contest Prize ($1,200 Laptop)',
    exampleEn:
      'The client wins a laptop worth $1,200 in a nonbusiness, non-gambling contest -> Report $1,200 on line 8i.',
    exampleBn: 'ব্যবসা বা জুয়াবিহীন কোনো কনটেস্টে $1,200 মূল্যের ল্যাপটপ জিতলে Line 8i-তে $1,200 বসাবেন।',
    preparerReviewEn: [
      'Lottery and raffle winnings belong on line 8b. Employer awards may belong in wages, and business-related prizes may belong on Schedule C.',
    ],
    preparerReviewBn: 'লটারি ও র‍্যাফেল যাবে Line 8b-তে, অফিসের পুরস্কার W-2 বেতনে এবং ব্যবসার পুরস্কার Schedule C-তে।',
    proSeriesTipEn: 'Verify whether prize is from a raffle/lottery (8b) or a non-gambling contest (8i) before entering.',
    proSeriesTipBn: 'আগে নিশ্চিত হোন পুরস্কারটি র‍্যাফেল/লটারি (8b) নাকি সাধারণ প্রতিযোগিতা (8i)।',
  },
  {
    id: 'line-8j',
    lineNumber: 'Line 8j',
    titleEn: 'Activity Not Engaged in for Profit Income (Hobby)',
    titleBn: 'লাভের উদ্দেশ্যহীন শখের কাজ (Hobby Income)',
    flowEffect: 'positive',
    shortHookEn: 'Gross hobby income minus COGS ONLY goes on 8j. Miscellaneous itemized hobby expenses are NOT deductible; NO SE tax.',
    shortHookBn: 'শখ (Hobby) থেকে আয় হলে কেবল পণ্যের প্রকৃত উৎপাদন খরচ (COGS) বাদ দিয়ে মোট আয় Line 8j-তে বসবে—অতিরিক্ত শখের খরচ বাদ দেওয়া যায় না এবং Self-Employment ট্যাক্সও নেই।',
    whatThisMeansEn: [
      'Report income from an activity not engaged in for profit, commonly called a hobby.',
      'Hobby expenses classified as miscellaneous itemized deductions are not deductible.',
      'Properly determined cost of goods sold (COGS) may reduce gross receipts in calculating gross income; it is not a separate hobby-expense deduction.',
    ],
    whatThisMeansBn:
      'মুনাফার উদ্দেশ্য ছাড়া শখের বশে কিছু বিক্রি করলে (যেমন ক্রাফট বা হস্তশিল্প), তা Schedule C নয়—Schedule 1 Line 8j-তে যাবে। কেবল যথাযথ প্রমাণিত Cost of Goods Sold (COGS) বাদ দিয়ে গ্রস ইনকাম হিসাব হবে; বাকি শখের খরচ ডিডাক্ট করা যায় না।',
    specialTable: {
      headers: ['Business activity', 'Hobby activity'],
      rows: [
        ['Conducted with a profit objective', 'Not conducted with a profit objective'],
        ['Generally Schedule C for a sole proprietor', 'Generally Schedule 1, line 8j'],
        ['Qualifying expenses generally deductible, subject to limitations', 'Miscellaneous itemized hobby expenses are not deductible'],
        ['Net earnings generally subject to self-employment tax', 'Generally not subject to self-employment tax'],
      ],
    },
    exampleTitleEn: 'Hobby Craft Sales ($1,500 Receipts - $400 COGS = $1,100)',
    exampleEn:
      'The client receives $1,500 from hobby craft sales and has $400 of properly substantiated cost of goods sold -> Report $1,100 of gross income on line 8j. Do not deduct additional hobby expenses that are disallowed miscellaneous itemized deductions.',
    exampleBn:
      'শখের ক্রাফট বিক্রি থেকে $1,500 পেলেন এবং প্রমাণিত COGS খরচ $400 -> $1,500 - $400 = $1,100 গ্রস ইনকাম Line 8j-তে বসাবেন। এর বাইরে অন্য শখের খরচ বাদ দেবেন না।',
    preparerReviewEn: [
      'Classify the activity using all relevant facts. Occasional sales do not automatically establish a hobby, and regular sales do not automatically establish a business.',
    ],
    preparerReviewBn: 'কাজের ধরন ও উদ্দেশ্য দেখে ঠিক করুন এটি ব্যবসা (Sch C) নাকি শখ (8j)।',
    proSeriesTipEn: 'Report hobby gross income (receipts less verified COGS) on Line 8j so ProSeries does NOT charge Self-Employment tax.',
    proSeriesTipBn: 'ProSeries-এ Hobby আয় Line 8j-তে দিলে অহেতুক Self-Employment ট্যাক্স আসবে না।',
    termNotes: [
      {
        term: 'COGS (Cost of Goods Sold)',
        meaningEn: 'Direct cost of buying or making physical inventory sold (materials/wholesale cost). Hobby sellers may subtract verified COGS from receipts, even though other hobby expenses (advertising, travel, booth fees) are nondeductible.',
        meaningBn: 'পণ্য তৈরি বা কেনার সরাসরি কাঁচামাল/ক্রয়মূল্য। শখের বিক্রেতারা কেবল এই COGS বাদ দিতে পারেন, কিন্তু বিজ্ঞাপন বা যাতায়াতের মতো অন্যান্য খরচ বাদ দিতে পারেন না।',
      },
    ],
  },
  {
    id: 'line-8k',
    lineNumber: 'Line 8k',
    titleEn: 'Stock Options',
    titleBn: 'স্টক অপশন থেকে করযোগ্য আয় (Stock Options)',
    flowEffect: 'positive',
    shortHookEn: 'Taxable stock-option income NOT already in W-2 Box 1. Never duplicate W-2 amounts!',
    shortHookBn: 'যদি স্টক অপশনের আয় আগে থেকেই W-2 Box 1-এ না থাকে, তবেই কেবল এখানে বসবে—কখনোই W-2 থেকে ডাবল এন্ট্রি করবেন না।',
    whatThisMeansEn: ['Report applicable taxable stock-option income not reported elsewhere.'],
    whatThisMeansBn: 'W-2 বা অন্য কোথাও রিপোর্ট না হওয়া করযোগ্য স্টক-অপশন আয় Line 8k-তে বসে। পরে শেয়ার বিক্রি করলে Form 8949 ও Schedule D-তে Basis ঠিকভাবে মিলিয়ে নিতে হবে।',
    commonSources: [
      'Form W-2.',
      'Employer stock-option statements.',
      'Forms 3921 and 3922.',
      'Form 1099-B and supplemental brokerage statements.',
    ],
    exampleTitleEn: 'Practical Example — W-2 Box 1 Check ($0 vs. Unreported Spread)',
    exampleEn:
      'Employee exercises NQSOs with a $6,000 bargain spread: if the employer already included $6,000 in W-2 Box 1 (Code V in Box 12), enter $0 on Line 8k; only enter on Line 8k if taxable option income was omitted from W-2 and Schedule D.',
    exampleBn:
      'কর্মীর $6,000 NQSO স্টক অপশন লাভ আগে থেকেই W-2 Box 1-এ (Box 12 Code V) থাকলে Line 8k-তে $0 দেবেন; কেবল W-2-তে না থাকা করযোগ্য স্টক অপশন আয়ই Line 8k-তে বসে।',
    preparerReviewEn: [
      'Do not duplicate compensation already included in W-2 wages.',
      'A later stock sale may require Form 8949 and Schedule D. Review basis carefully to avoid taxing the same compensation twice.',
      'Incentive stock option exercises may also require an alternative minimum tax (AMT) review.',
    ],
    preparerReviewBn:
      'সবসময় চেক করুন W-2 Box 1-এ এই টাকা আগেই আছে কি না; নাহলে একই আয়ের ওপর ডাবল ট্যাক্স হয়ে যাবে! Incentive Stock Option-এ AMT-ও দেখতে হতে পারে।',
    proSeriesTipEn: 'Mistake #4 Check: If stock option income is already included in W-2 Box 1, leave Line 8k at $0.',
    proSeriesTipBn: 'সতর্কতা: W-2 Box 1-এ অন্তর্ভুক্ত থাকলে Line 8k-তে আর বসাবেন না।',
  },
  {
    id: 'line-8l',
    lineNumber: 'Line 8l',
    titleEn: 'Income From Rental of Personal Property',
    titleBn: 'ব্যক্তিগত জিনিস (গাড়ি/যন্ত্রপাতি/ক্যামেরা) ভাড়া থেকে আয়',
    flowEffect: 'positive',
    shortHookEn: 'For-profit rental of personal property (tools, cameras, trailers, boats) when NOT a business. Expenses go on Sch 1 Line 24b.',
    shortHookBn: 'নিয়মিত ব্যবসা না হয়েও লাভের উদ্দেশ্যে ক্যামেরা, টুলস, ট্রেইলার, নৌকা বা পার্টি ইকুইপমেন্ট ভাড়া দিলে সেই আয় Line 8l-এ আর খরচ Schedule 1 Line 24b-তে বসে।',
    whatThisMeansEn: [
      'Report income from renting personal property for profit when the taxpayer is not in the business of renting that property.',
      'Examples: Camera equipment, tools, trailers, boats, furniture, party equipment.',
    ],
    whatThisMeansBn:
      'নিয়মিত ব্যবসা হিসেবে না চালিয়ে কেবল মুনাফার উদ্দেশ্যে মাঝেমধ্যে ব্যক্তিগত যন্ত্রপাতি, ক্যামেরা বা আসবাব ভাড়া দিলে Line 8l-এ আয় এবং Line 24b-তে সংশ্লিষ্ট খরচ দেখানো হয়।',
    exampleTitleEn: 'For-Profit Equipment Rental ($2,000)',
    exampleEn:
      'The client receives $2,000 from a for-profit equipment rental activity that does not rise to the level of a trade or business -> Report $2,000 on line 8l. Report qualifying related expenses on Schedule 1, line 24b.',
    exampleBn:
      'ব্যবসা নয় এমন লাভজনক যন্ত্রপাতি ভাড়া থেকে $2,000 আয় হলে Line 8l-তে $2,000 এবং সংশ্লিষ্ট বৈধ খরচ Schedule 1 Line 24b-তে দেবেন।',
    preparerReviewEn: [
      'If the rental activity is a trade or business, generally use Schedule C. If it lacks a profit objective, review the hobby rules instead.',
    ],
    preparerReviewBn: 'নিয়মিত ব্যবসা হলে Schedule C আর লাভের উদ্দেশ্য না থাকলে Hobby (Line 8j) নিয়ম দেখুন।',
    proSeriesTipEn: 'Report gross personal property rental on Line 8l and deductible expenses on Schedule 1 Line 24b.',
    proSeriesTipBn: 'ProSeries-এ আয় দেবেন 8l-এ এবং প্রযোজ্য খরচ দেবেন Schedule 1 Line 24b-তে।',
  },
  {
    id: 'line-8m',
    lineNumber: 'Line 8m',
    titleEn: 'Olympic and Paralympic Medals and USOPC Prize Money',
    titleBn: 'অলিম্পিক/প্যারালিম্পিক মেডেল ও USOPC পুরস্কারের অর্থ',
    flowEffect: 'positive',
    shortHookEn: 'Special reporting line for Olympic/Paralympic medals and USOPC prize money (statutory exclusion may go on Line 24c).',
    shortHookBn: 'অলিম্পিক বা প্যারালিম্পিক মেডেল ও USOPC প্রাইজ মানি এখানে বসে; আইনগত ছাড় প্রযোজ্য হলে Schedule 1 Line 24c-তে বাদ দেওয়া যায়।',
    whatThisMeansEn: [
      'Report applicable Olympic and Paralympic medal values and U.S. Olympic & Paralympic Committee prize money under the line 8m instructions.',
    ],
    whatThisMeansBn:
      'অলিম্পিক ও প্যারালিম্পিক মেডেল বা USOPC-র প্রাইজ মানির জন্য নির্ধারিত লাইন এটি। সাধারণ কোনো খেলাধুলার পুরস্কার এতে আসে না।',
    exampleTitleEn: 'Practical Example — USOPC Prize Exclusion ($15,000, AGI Under $1M)',
    exampleEn:
      'A Team USA athlete (AGI $95,000, well under the $1M limit) receives $15,000 USOPC prize money -> Report $15,000 on Line 8m and deduct the qualifying $15,000 statutory exclusion on Schedule 1 Line 24c.',
    exampleBn:
      'Team USA অ্যাথলেট (AGI $95,000, $1M সীমার নিচে) $15,000 USOPC পুরস্কার পেলে Line 8m-এ $15,000 আয় দেখিয়ে Schedule 1 Line 24c-তে $15,000 করমুক্ত ছাড় হিসেবে বাদ দেবেন।',
    preparerReviewEn: [
      'A statutory exclusion may apply. Where applicable, report the qualifying nontaxable amount on Schedule 1, line 24c, subject to the income limitation and other requirements.',
      'Do not assume that all athletic prizes qualify for this treatment.',
    ],
    preparerReviewBn: 'প্রযোজ্য আয়সীমা ও শর্ত পূরণ করলে অ-করযোগ্য অংশ Schedule 1 Line 24c-তে বাদ দেওয়া হয়।',
    proSeriesTipEn: 'Only USOPC/Olympic medal awards qualify for Line 8m & Line 24c exclusion review.',
    proSeriesTipBn: 'কেবল অলিম্পিক/USOPC পুরস্কারের ক্ষেত্রেই Line 8m ও Line 24c-র ছাড় প্রযোজ্য।',
  },
  {
    id: 'line-8n',
    lineNumber: 'Line 8n',
    titleEn: 'Section 951(a) Inclusion (Subpart F)',
    titleBn: 'Section 951(a) ইনক্লুশন (বিদেশি কর্পোরেশন / Subpart F আয়)',
    flowEffect: 'positive',
    shortHookEn: 'Controlled Foreign Corporation (CFC) Subpart F income (Form 5471) — taxable even if NO cash was distributed.',
    shortHookBn: 'Controlled Foreign Corporation (CFC)-এর Subpart F আয় (Form 5471) নগদ ডিভিডেন্ড না পেলেও U.S. শেয়ারহোল্ডারের জন্য এখানে করযোগ্য হতে পারে।',
    whatThisMeansEn: [
      'Report applicable section 951(a) inclusions, commonly involving Subpart F income from a controlled foreign corporation.',
      'A qualifying U.S. shareholder may have taxable income even when no cash distribution is received.',
    ],
    whatThisMeansBn: 'বিদেশি কর্পোরেশন (CFC)-এর মালিকানা থাকলে নগদ টাকা হাতে না পেলেও Form 5471-এর মাধ্যমে প্রযোজ্য Subpart F আয় এখানে বসে।',
    commonSources: [
      'Form 5471 and applicable schedules.',
      'Foreign corporation financial statements.',
      'Ownership and attribution information.',
      'Previously taxed earnings and profits records.',
    ],
    exampleTitleEn: 'Practical Example — CFC Passive Subpart F Inclusion ($18,000)',
    exampleEn:
      'A 60% U.S. individual shareholder of a Controlled Foreign Corporation (Form 5471) has $18,000 pro-rata passive Subpart F income with $0 cash dividend distributed -> Report $18,000 ordinary inclusion on Schedule 1 Line 8n.',
    exampleBn:
      'বিদেশি CFC কোম্পানির ৬০% U.S. ব্যক্তি-মালিক (Form 5471) নগদ কোনো ডিভিডেন্ড হাতে না পেলেও তাঁর অংশের $18,000 প্যাসিভ Subpart F আয় Schedule 1 Line 8n-এ করযোগ্য হিসেবে বসবে।',
    preparerReviewEn: [
      'Not every U.S. person owning foreign stock has a section 951 inclusion. Review shareholder status, ownership attribution, CFC status, and the applicable 2026 ownership and allocation rules.',
    ],
    preparerReviewBn: 'বিদেশি শেয়ার থাকলেই 951(a) বসে না—শেয়ারহোল্ডার স্ট্যাটাস, CFC অবস্থা ও ২০২৬ সালের মালিকানা বিধি পরীক্ষা করতে হবে।',
    proSeriesTipEn: 'Requires Form 5471 review for U.S. shareholders of Controlled Foreign Corporations.',
    proSeriesTipBn: 'CFC মালিকানা থাকলে Form 5471-এর শর্তগুলো যাচাই করে ProSeries-এ বসান।',
  },
  {
    id: 'line-8o',
    lineNumber: 'Line 8o',
    titleEn: 'Section 951A(a) Inclusion (Net CFC Tested Income / Formerly GILTI)',
    titleBn: 'Section 951A(a) — Net CFC Tested Income (NCTI, পূর্বের GILTI)',
    flowEffect: 'positive',
    shortHookEn: '2026 Rule Update: After 2025, Section 951A is Net CFC Tested Income (NCTI), removing former QBAI deemed return.',
    shortHookBn: '২০২৬-এর নতুন পরিবর্তন: ২০২৫-এর পর থেকে প্রাক্তন GILTI এখন Net CFC Tested Income (NCTI) নামে পরিচিত এবং আগের QBAI-ভিত্তিক ছাড় বাদ দেওয়া হয়েছে।',
    whatThisMeansEn: [
      'For tax years beginning after 2025, section 951A generally refers to net CFC tested income (NCTI), formerly GILTI.',
      'The revised calculation removes the former QBAI-based deemed tangible income return.',
    ],
    whatThisMeansBn:
      '২০২৫-পরবর্তী কর বছরের জন্য Section 951A-এর নতুন নাম Net CFC Tested Income (NCTI — আগে GILTI বলা হতো) এবং এর হিসাব থেকে পূর্বের QBAI-ভিত্তিক রিটার্ন বাদ দেওয়া হয়েছে।',
    commonSources: ['Form 5471 and applicable schedules.', 'Form 8992.', 'Foreign corporation financial and tax records.', 'Form 8993, where applicable.'],
    exampleTitleEn: 'Practical Example — 2026 NCTI Calculation (No QBAI Deduction)',
    exampleEn:
      'In 2026, a U.S. shareholder owning 100% of a CFC with $40,000 Net CFC Tested Income (Form 8992) can no longer subtract a 10% QBAI tangible return -> $40,000 flows onto Line 8o (evaluate Form 8993 / §962 election if eligible).',
    exampleBn:
      '২০২৬ সালে CFC কোম্পানির $40,000 Net CFC Tested Income (Form 8992) থাকলে পুরনো ১০% QBAI ছাড় বাদ যাওয়ায় পুরো $40,000 Line 8o-তে বসবে (প্রযোজ্য ক্ষেত্রে §962 ইলেকশন যাচাই করুন)।',
    preparerReviewEn: [
      'For individual shareholders, evaluate whether a section 962 election is appropriate. Do not automatically apply corporate section 250 deductions or deemed-paid foreign tax credits to an individual without reviewing eligibility.',
      'Use the applicable 2026 forms and review the foreign corporation’s tax year when applying effective-date rules.',
    ],
    preparerReviewBn: 'ব্যক্তি করদাতার ক্ষেত্রে যোগ্যতা যাচাই না করে অটোমেটিক কর্পোরেট Section 250 ডিডাকশন বসাবেন না; প্রয়োজনে Section 962 election দেখুন।',
    proSeriesTipEn: 'Coordinate Forms 5471, 8992, and 8993 for 2026 NCTI reporting on Line 8o.',
    proSeriesTipBn: 'Form 5471, Form 8992 ও Form 8993-এর সমন্বয়ে ২০২৬ সালের NCTI অঙ্ক Line 8o-তে আসে।',
    termNotes: [
      {
        term: 'CFC, NCTI (ex-GILTI), QBAI & §962',
        meaningEn: 'CFC = foreign corporation >50% owned by U.S. shareholders; NCTI (Net CFC Tested Income, replacing GILTI after 2025) taxes active foreign corporate profits without the old 10% QBAI asset deduction; §962 lets individuals elect corporate tax-rate treatment.',
        meaningBn: 'CFC = আমেরিকান মালিকানাধীন (৫০%+) বিদেশি কোম্পানি; NCTI = বিদেশি কোম্পানির নিট পরীক্ষিত আয় (যা আগে GILTI ছিল, এখন পুরনো QBAI ছাড় বাদ গেছে); §962 হলো ব্যক্তিগত মালিকের কর্পোরেট কর-হার বেছে নেওয়ার অপশন।',
      },
    ],
  },
  {
    id: 'line-8p',
    lineNumber: 'Line 8p',
    titleEn: 'Section 461(l) Excess Business Loss Adjustment (Form 461)',
    titleBn: 'Section 461(l) অতিরিক্ত ব্যবসায়িক ক্ষতি সমন্বয় (Form 461)',
    flowEffect: 'positive',
    shortHookEn: '2026 Thresholds: $512,000 (MFJ) / $256,000 (Other). Disallowed excess loss is ADDED BACK positively on 8p -> becomes NOL.',
    shortHookBn: 'Form 461 থেকে আসে। ২০২৬ সীমা: MFJ $512,000 ও অন্যান্য $256,000। সীমার অতিরিক্ত ব্যবসায়িক ক্ষতি এ বছর বাদ না গিয়ে Line 8p-তে পজিটিভ (+) হয়ে যোগ ব্যাক (Add back) হয় এবং পরের বছর NOL হয়।',
    whatThisMeansEn: [
      'Report the excess business loss adjustment calculated on Form 461.',
      'The limitation generally applies when aggregate allowable business deductions exceed aggregate business income and gains plus the applicable threshold.',
      'The disallowed excess business loss is added back on line 8p and treated as an NOL carryover to the following year under the applicable rules.',
    ],
    whatThisMeansBn:
      'ব্যবসা (Sch C/F/K-1/ভাড়া) থেকে মোট ক্ষতি ২০২৬ সালের সীমা ($512,000 MFJ বা $256,000 অন্যান্য) ছাড়িয়ে গেলে অতিরিক্ত অংশটুকু Form 461-এর মাধ্যমে Line 8p-তে পজিটিভ অঙ্ক হিসেবে Add back হয় এবং পরের বছর NOL Carryover হিসেবে গণ্য হয়।',
    updates2026En: ['2026 thresholds: Married filing jointly = $512,000; Other filing statuses = $256,000.'],
    updates2026Bn: '২০২৬ সীমা: Married Filing Jointly-এর জন্য $512,000 এবং অন্যান্য Filing Status-এর জন্য $256,000।',
    specialTable: {
      headers: ['Filing status', '2026 Threshold'],
      rows: [
        ['Married filing jointly', '$512,000'],
        ['Other filing statuses', '$256,000'],
      ],
    },
    commonSources: ['Schedule C.', 'Schedule F.', 'Partnership and S-corporation K-1s.', 'Qualifying rental business activities.'],
    exampleTitleEn: 'Practical Example — Single Filer With $310,000 Schedule C Loss',
    exampleEn:
      'Single filer has $400,000 W-2 wages and a $310,000 allowable Schedule C net loss (already past basis/at-risk/passive rules). 2026 §461(l) cap is $256,000 -> Deduct $310,000 on Line 3, then add back $54,000 ($310,000 − $256,000) positively on Line 8p (becomes next year’s NOL).',
    exampleBn:
      'একজন Single করদাতার $400,000 W-2 ও $310,000 Schedule C লস থাকলে ২০২৬ সীমা $256,000-এর অতিরিক্ত $54,000 ($310,000 − $256,000) Form 461-এর মাধ্যমে Line 8p-তে পজিটিভ (+) Add-back হবে এবং পরের বছর NOL হবে।',
    preparerReviewEn: [
      'Apply basis, at-risk, and passive activity limitations first. Employee wages are not treated as business income for this calculation.',
    ],
    preparerReviewBn:
      'সবসময় আগে Basis, At-risk এবং Passive সীমা প্রয়োগ করবেন। মনে রাখবেন: চাকরির বেতন (Employee wages) এই হিসাবের জন্য Business income নয়!',
    proSeriesTipEn: 'Form 461 calculates the positive add-back on Line 8p AFTER basis, at-risk, and passive rules have been applied.',
    proSeriesTipBn: 'ProSeries-এ Basis, At-risk ও Passive সীমা প্রয়োগের পর Form 461 থেকে পজিটিভ Add-back অঙ্ক Line 8p-তে বসে।',
  },
  {
    id: 'line-8q',
    lineNumber: 'Line 8q',
    titleEn: 'Taxable Distributions From an ABLE Account (Form 1099-QA)',
    titleBn: 'ABLE অ্যাকাউন্ট থেকে করযোগ্য উত্তোলন (Form 1099-QA)',
    flowEffect: 'positive',
    shortHookEn: 'Form 1099-QA. 2026 Rule Update: ABLE eligibility expands to disability onset BEFORE age 46 (was 26).',
    shortHookBn: 'যোগ্য প্রতিবন্ধী খরচের (Qualified disability expenses) চেয়ে বেশি তুললে মুনাফার অংশ করযোগ্য হতে পারে। ২০২৬ আপডেট: অক্ষমতা শুরুর বয়সসীমা ২৬ থেকে বাড়িয়ে ৪৬ বছরের আগে করা হয়েছে।',
    whatThisMeansEn: [
      'Report the taxable portion of ABLE account distributions, generally documented on Form 1099-QA.',
      'If distributions exceed adjusted qualified disability expenses, part of the earnings may be taxable. Do not automatically treat the entire distribution as taxable.',
    ],
    whatThisMeansBn:
      'Form 1099-QA পেলেই পুরো টাকা করযোগ্য নয়—যোগ্য প্রতিবন্ধী খরচের অতিরিক্ত অংশের কেবল মুনাফা (Earnings) অংশই Line 8q-তে করযোগ্য হয়।',
    updates2026En: [
      '2026 eligibility update: Beginning in 2026, eligibility expands to individuals whose blindness or disability began before age 46, rather than before age 26. This is the age of onset, not the maximum age for opening an account.',
    ],
    updates2026Bn:
      '২০২৬ যোগ্যতা আপডেট: আগে ২৬ বছর বয়সের আগে অন্ধত্ব বা প্রতিবন্ধিতা শুরুর শর্ত ছিল; ২০২৬ থেকে তা বাড়িয়ে ৪৬ বছর বয়সের আগে (Age of onset) করা হয়েছে।',
    exampleTitleEn: 'Practical Example — ABLE 1099-QA Partial Nonqualified Use ($6,000 Out)',
    exampleEn:
      'Client (disability onset at age 38 — newly eligible in 2026 under <46 rule!) takes $6,000 from ABLE (Form 1099-QA: $1,200 earnings) but spends only $4,500 on qualified disability expenses -> 75% is tax-free; 25% nonqualified × $1,200 earnings = $300 taxable on Line 8q (+ Form 5329 10% tax).',
    exampleBn:
      '৩৮ বছর বয়সে প্রতিবন্ধিতা শুরু হওয়া ক্লায়েন্ট (২০২৬-এ <৪৬ নিয়মে যোগ্য) ABLE থেকে $6,000 তুলে (মুনাফা $1,200) কেবল $4,500 (৭৫%) যোগ্য কাজে খরচ করলে বাকি ২৫%-এর আনুপাতিক মুনাফা $300 Line 8q-তে করযোগ্য হবে।',
    preparerReviewEn: ['Review distributions, earnings, qualified disability expenses, rollovers, and any applicable additional tax or exception.'],
    preparerReviewBn: 'উত্তোলিত টাকা, মুনাফা, রোলওভার এবং যোগ্য প্রতিবন্ধী খরচ মিলিয়ে কেবল করযোগ্য অংশ 8q-তে দেবেন।',
    proSeriesTipEn: 'Only the earnings portion attributable to excess ABLE distributions over qualified expenses goes on Line 8q.',
    proSeriesTipBn: 'Form 1099-QA থেকে কেবল অযোগ্য খরচের আনুপাতিক মুনাফা অংশ Line 8q-তে বসে।',
    termNotes: [
      {
        term: 'ABLE Account (529A) & Age-of-Onset Rule',
        meaningEn: 'Tax-advantaged savings account for individuals with disabilities ("Achieving a Better Life Experience"). Starting 2026, disability need only have begun before age 46 (up from age 26) — there is no age limit to open the account itself.',
        meaningBn: 'প্রতিবন্ধী ব্যক্তিদের জন্য বিশেষ কর-সুবিধাযুক্ত সেভিংস অ্যাকাউন্ট। ২০২৬ থেকে শর্ত হলো: অক্ষমতা ৪৬ বছর বয়সের আগে শুরু হতে হবে (আগে ২৬ ছিল)—তবে অ্যাকাউন্ট যেকোনো বয়সে খোলা যায়।',
      },
    ],
  },
  {
    id: 'line-8r',
    lineNumber: 'Line 8r',
    titleEn: 'Scholarship and Fellowship Grants Not Reported on Form W-2',
    titleBn: 'W-2-তে না থাকা করযোগ্য স্কলারশিপ ও ফেলোশিপ (Line 8r)',
    flowEffect: 'positive',
    shortHookEn: 'Tuition/required fees/books = tax-free for degree candidate; Room & board/travel/living expenses = taxable on 8r.',
    shortHookBn: 'ডিগ্রি প্রার্থীর টিউশন ফি ও কোর্সের বই করমুক্ত; কিন্তু থাকা-খাওয়া (Room & board), ভ্রমণ ও সাধারণ জীবনযাত্রার খরচের অংশ W-2-তে না থাকলে Line 8r-এ করযোগ্য হয়।',
    whatThisMeansEn: [
      'Report taxable scholarship or fellowship amounts not reported on Form W-2.',
      'Generally qualifying for exclusion: Recipient must be a degree candidate at an eligible educational institution, used for qualifying tuition, required enrollment/attendance fees, and books, supplies, and equipment required for courses.',
      'Generally taxable uses: Room and board, travel, optional equipment, living expenses, other nonqualifying expenses. Payments for teaching, research, or other services generally are taxable, subject to specific exceptions.',
    ],
    whatThisMeansBn:
      'যোগ্য ডিগ্রি প্রার্থীর স্কলারশিপ টিউশন ও বাধ্যতামূলক বইয়ের জন্য করমুক্ত। কিন্তু আবাসন/খাবার (Room & board), ভ্রমণ, ঐচ্ছিক যন্ত্রপাতি বা টিচিং/রিসার্চের বিনিময়ে পাওয়া টাকা W-2 ছাড়া পেলে Line 8r-এ বসবে।',
    exampleTitleEn: 'Scholarship Split ($15,000 Total -> $5,000 Taxable)',
    exampleRows: [
      { label: 'Qualifying tuition (Tax-free)', amount: '$10,000' },
      { label: 'Room and board (Taxable on Line 8r)', amount: '$5,000' },
    ],
    exampleEn: 'Assuming the other exclusion requirements are met, report $5,000 on line 8r if it is not reported on Form W-2.',
    exampleBn: '$15,000 স্কলারশিপের $10,000 টিউশন ফি এবং $5,000 রুম ও বোর্ডে ব্যয় হলে—W-2 ছাড়া থাকলে $5,000 Line 8r-এ বসবে।',
    preparerReviewEn: [
      'Coordinate scholarship treatment with education credits. The same expenses cannot support both a tax-free scholarship exclusion and an education credit.',
    ],
    preparerReviewBn: 'এডুকেশন ক্রেডিটের (AOTC/LLC) সাথে সমন্বয় করুন—একই টিউশন খরচে দুবার সুবিধা (করমুক্ত স্কলারশিপ + এডুকেশন ক্রেডিট) নেওয়া যাবে না।',
    proSeriesTipEn: 'If taxable scholarship appears on Form W-2, it stays on Form 1040 Line 1a; if NOT on W-2, enter the taxable portion on Schedule 1 Line 8r.',
    proSeriesTipBn: 'W-2 থাকলে 1040 Line 1a-তে যায়; W-2 না থাকলে থাকা-খাওয়ার অংশ Schedule 1 Line 8r-এ বসাবেন।',
  },
  {
    id: 'line-8s',
    lineNumber: 'Line 8s',
    titleEn: 'Nontaxable Medicaid Waiver Payments Included on Form 1040, Line 1a or 1d',
    titleBn: 'করমুক্ত Medicaid Waiver পেমেন্ট বাদ দেওয়া (Line 8s — ঋণাত্মক অঙ্ক)',
    flowEffect: 'negative',
    shortHookEn: 'NEGATIVE adjustment backing out qualifying Notice 2014-7 Medicaid waiver payments already entered on 1040 Line 1a or 1d.',
    shortHookBn: 'যদি ক্লায়েন্টের যোগ্য করমুক্ত Medicaid waiver (Notice 2014-7) পেমেন্ট W-2 হয়ে Line 1a বা 1d-তে ঢুকে থাকে, তবে এখানে Line 8s-এ তা মাইনাস (-) করে বাদ দিতে হয়।',
    whatThisMeansEn: [
      'Enter a negative adjustment for qualifying nontaxable Medicaid waiver payments already included on Form 1040, line 1a or 1d.',
    ],
    whatThisMeansBn:
      'Form 1040-এর Line 1a (W-2 থেকে) বা 1d-তে অন্তর্ভুক্ত থাকা যোগ্য করমুক্ত Medicaid waiver পেমেন্ট এখান থেকে ঋণাত্মক (-) এন্ট্রি দিয়ে বাদ দেওয়া হয়।',
    exampleTitleEn: 'W-2 Medicaid Waiver Exclusion (-$20,000 on Line 8s)',
    exampleEn:
      'The client’s W-2 includes $20,000 of payments that qualify for exclusion under the Medicaid waiver payment rules. Include the W-2 amount as instructed on Form 1040, line 1a, and subtract the qualifying $20,000 on Schedule 1, line 8s.',
    exampleBn:
      'W-2-তে থাকা $20,000 যদি Medicaid waiver ছাড়ের যোগ্য হয়, তবে নিয়মমতো 1040 Line 1a-তে পুরো W-2 রেখে Schedule 1 Line 8s-এ -$20,000 বিয়োগ করবেন।',
    preparerReviewEn: [
      'Confirm eligibility under Notice 2014-7, including the applicable shared-home requirements. Do not automatically exclude all caregiver payments.',
      'Do not subtract an amount twice. Review the separate earned-income treatment for credits when applicable.',
    ],
    preparerReviewBn:
      'Notice 2014-7 অনুযায়ী একই বাসায় থাকার (Shared-home) শর্ত যাচাই করবেন এবং কোনোভাবেই একই টাকা দুবার বাদ দেবেন না।',
    proSeriesTipEn: 'Never subtract Medicaid waiver payments twice (neither directly on 1a/1d AND again on 8s).',
    proSeriesTipBn: 'ProSeries-এ খেয়াল রাখবেন যেন একই টাকা লাইন 1a/1d এবং 8s—দুই জায়গা থেকেই বাদ না যায়।',
    termNotes: [
      {
        term: 'Notice 2014-7 (Difficulty of Care)',
        meaningEn: 'IRS rule excluding state Medicaid Home & Community-Based waiver payments from income when the caregiver lives in the SAME home as the person receiving care.',
        meaningBn: 'কেয়ারগিভার ও সেবাপ্রাপ্ত ব্যক্তি একই বাসায় বসবাস করলে রাজ্যের Medicaid waiver থেকে পাওয়া আয়কে করমুক্ত গণ্য করার IRS বিধি।',
      },
    ],
  },
  {
    id: 'line-8t',
    lineNumber: 'Line 8t',
    titleEn: 'Pension or Annuity From a Nonqualified Deferred Compensation Plan or Nongovernmental Section 457 Plan',
    titleBn: 'নন-কোয়ালিফায়েড ডেফার্ড কম্পেনসেশন বা নন-গভর্নমেন্টাল 457 প্ল্যান পেনশন (Line 8t)',
    flowEffect: 'positive',
    shortHookEn: 'If qualifying payment is in W-2 Box 1 (often Box 11), exclude it from Form 1040 Line 1a and report on 8t.',
    shortHookBn: 'যদি W-2 Box 1-এ যোগ্য Nonqualified/457 পেনশন থাকে (অনেক সময় Box 11-এ থাকে), তবে তা 1040 Line 1a থেকে সরিয়ে এখানে Line 8t-তে বসাতে হয়—কিন্তু দুবার নয়।',
    whatThisMeansEn: [
      'Report qualifying pension or annuity payments from a nonqualified deferred compensation plan or nongovernmental section 457 plan on line 8t.',
      'Reporting rule: If a qualifying payment is included in W-2 box 1, exclude it from Form 1040, line 1a, and report it on line 8t. W-2 box 11 may identify the payment. However, not every box 11 entry represents a payment reportable on line 8t.',
    ],
    whatThisMeansBn:
      'Nonqualified deferred compensation বা বেসরকারি Section 457 প্ল্যানের পেনশন W-2 Box 1-এ থাকলে তা Line 1a-তে না দিয়ে আলাদা করে Schedule 1 Line 8t-তে বসাতে হয়। তবে W-2 Box 11-এ লেখা থাকলেই সবসময় তা 8t-তে যায় না—প্ল্যানের ধরন পরীক্ষা করতে হবে।',
    commonSources: ['Form W-2 (Box 1 & Box 11).', 'Payer statements.', 'Plan documents.', 'Other distribution records.'],
    exampleTitleEn: 'Qualifying W-2 Nonqualified Plan ($18,000)',
    exampleEn:
      'A W-2 reports $18,000 entirely attributable to a qualifying nonqualified-plan pension payment -> Report $18,000 on line 8t, rather than duplicating it on Form 1040, line 1a.',
    exampleBn: 'W-2-তে থাকা $18,000 যদি পুরোপুরি যোগ্য Nonqualified প্ল্যানের পেনশন হয়, তবে Line 1a-তে না দিয়ে Line 8t-তে $18,000 দেবেন।',
    preparerReviewEn: [
      'Review the plan and payment type. Do not automatically move all deferred compensation or every Form 1099-R distribution to line 8t.',
    ],
    preparerReviewBn: 'প্ল্যানের কাগজ দেখে নিশ্চিত হোন; সব Form 1099-R বা Deferred comp অটো Line 8t-তে পাঠাবেন না।',
    proSeriesTipEn: 'In ProSeries, back the qualifying Box 1 amount out of Line 1a when routing it to Line 8t so it is never taxed twice.',
    proSeriesTipBn: 'ProSeries-এ W-2-এর অংশ Line 8t-তে নিলে অবশ্যই যেন তা Line 1a থেকে বাদ যায়—নাহলে ডাবল ইনকাম হয়ে যাবে।',
  },
  {
    id: 'line-8u',
    lineNumber: 'Line 8u',
    titleEn: 'Wages Earned While Incarcerated',
    titleBn: 'কারাগারে থাকাকালীন অর্জিত মজুরি (Prison Wages)',
    flowEffect: 'positive',
    shortHookEn: 'Report inmate wages on 8u rather than Form 1040 Line 1a. NOT earned income for Earned Income Credit (EIC).',
    shortHookBn: 'কারাগারে বন্দি অবস্থায় কাজের মজুরি (W-2 বা 1099 যাই থাকুক) Form 1040 Line 1a-তে নয়, Line 8u-তে বসবে এবং এটি EIC-এর জন্য Earned Income হিসেবে গণ্য হয় না।',
    whatThisMeansEn: [
      'Report compensation received for services performed while an inmate in a penal institution.',
      'These amounts may be reported on Form W-2 or Form 1099.',
    ],
    whatThisMeansBn: 'সংশোধনাগার বা কারাগারে থাকাকালীন কাজের বিনিময়ে পাওয়া মজুরি Line 8u-তে রিপোর্ট করা হয়।',
    exampleTitleEn: 'Practical Example — Inmate W-2 Excluded From EITC ($1,800)',
    exampleEn:
      'Taxpayer received a Form W-2 for $1,800 from work performed inside a state prison -> Enter $0 on Form 1040 Line 1a and report $1,800 on Schedule 1 Line 8u so software properly excludes it from EITC.',
    exampleBn:
      'স্টেট কারাগারে কাজের জন্য $1,800-এর W-2 পেলে তা Form 1040 Line 1a-তে না দিয়ে Schedule 1 Line 8u-তে বসাবেন—যেন সফটওয়্যার এটিকে EITC-এর জন্য Earned Income না ধরে।',
    preparerReviewEn: [
      'Report qualifying inmate wages on line 8u rather than Form 1040, line 1a. These wages are not earned income for earned income credit (EIC) purposes.',
    ],
    preparerReviewBn: 'এটি Line 1a-তে দিলে ভুল করে EIC (Earned Income Credit) হিসাব হয়ে যেতে পারে, তাই অবশ্যই Line 8u-তে দিতে হবে।',
    proSeriesTipEn: 'Route penal institution inmate W-2/1099 wages to Line 8u in ProSeries so EIC excludes them.',
    proSeriesTipBn: 'ProSeries-এ কারাগারের কাজের মজুরি Line 1a থেকে সরিয়ে Line 8u-তে বসাবেন।',
  },
  {
    id: 'line-8v',
    lineNumber: 'Line 8v',
    titleEn: 'Digital Assets Received as Ordinary Income Not Reported Elsewhere',
    titleBn: 'অন্যত্র রিপোর্ট না হওয়া ক্রিপ্টো/ডিজিটাল অ্যাসেট আয় (Line 8v)',
    flowEffect: 'positive',
    shortHookEn: 'FMV of nonbusiness staking/mining/airdrops = 8v. Crypto SALES/TRADES -> Form 8949 / Sch D (NOT 8v!). Check Form 1099-DA in 2026.',
    shortHookBn: 'ব্যক্তিগত ক্রিপ্টো Staking, অ-ব্যবসায়িক Mining বা Airdrop থেকে পাওয়া রিওয়ার্ডের FMV মূল্য Line 8v-তে বসে। কিন্তু ক্রিপ্টো বিক্রি বা ট্রেড করলে Form 8949 / Schedule D-তে যায়—8v-তে নয়! ২০২৬-এ Form 1099-DA চেক করবেন।',
    whatThisMeansEn: [
      'Report ordinary digital-asset income that does not belong on another income line or schedule.',
      'Generally, value the assets at fair market value in U.S. dollars when the income is recognized.',
      'Sales, exchanges, or use of digital assets held as capital assets generally belong on Form 8949 and Schedule D. Do not report capital-asset sale proceeds as ordinary income on line 8v.',
    ],
    whatThisMeansBn:
      'অ-ব্যবসায়িক Staking reward, Mining বা Airdrop হাতে পেলে (Dominion & control) তার ডলার-ভিত্তিক FMV মূল্য Line 8v-তে বসে এবং পরবর্তীতে বিক্রির জন্য সেটাই Basis হিসেবে সংরক্ষিত থাকে। ক্রিপ্টো বিক্রি বা এক্সচেঞ্জ করলে তা Form 8949 / Schedule D (1040 Line 7a)-তে যায়।',
    updates2026En: [
      '2026 document review: Include Form 1099-DA in the document checklist. Brokers must report basis for certain transactions beginning in 2026, but basis may be missing for noncovered assets.',
      'Reconcile broker statements, wallet records, transfers, rewards, and acquisition costs.',
    ],
    updates2026Bn:
      '২০২৬ ডকুমেন্ট আপডেট: ক্রিপ্টো ব্রোকারদের জন্য Form 1099-DA এসেছে এবং নির্দিষ্ট লেনদেনে Basis দেখাতে হবে (তবে Noncovered assets-এ Basis নাও থাকতে পারে, তাই ওয়ালেট রেকর্ড মেলাতে হবে)।',
    specialTable: {
      headers: ['Digital Asset Activity', 'General treatment'],
      rows: [
        ['Nonbusiness staking rewards', 'Line 8v'],
        ['Mining conducted as a trade or business', 'Schedule C'],
        ['Nonbusiness mining income', 'Generally line 8v'],
        ['Taxable airdrop or similar reward', 'Line 8v unless reportable elsewhere'],
        ['Digital assets received for employee services', 'Wages'],
        ['Digital assets received for independent contractor services', 'Generally Schedule C'],
      ],
    },
    exampleTitleEn: 'Nonbusiness Staking Rewards ($700)',
    exampleEn:
      'The client receives staking rewards worth $700 during 2026, has dominion and control over them, and is not operating a staking business -> Report $700 on line 8v. Track the corresponding basis for a later sale or exchange.',
    exampleBn:
      'ক্লায়েন্ট স্টেকিং ব্যবসা না করে সাধারণভাবে ২০২৬-এ $700 মূল্যের Staking rewards পেলে Line 8v-তে $700 বসাবেন এবং এই $700-কে ভবিষ্যৎ বিক্রির জন্য Cost Basis হিসেবে লিখে রাখবেন।',
    preparerReviewEn: [
      'Do not report capital-asset sale proceeds as ordinary income on line 8v (Chef’s Mistake #6). Reconcile Form 1099-DA and wallet records.',
    ],
    preparerReviewBn: 'ক্রিপ্টো কেনাবেচার লাভ/ক্ষতি ভুল করে Line 8v-তে দেবেন না—সেটি Form 8949 ও Schedule D-তে যাবে।',
    proSeriesTipEn: 'Use Line 8v only for ordinary crypto rewards (staking/airdrops/hobby mining); use Form 8949 / Sch D for sales.',
    proSeriesTipBn: 'ProSeries-এ সাধারণ ক্রিপ্টো রিওয়ার্ড দেবেন Line 8v-তে, আর বিক্রি/ট্রেড দেবেন Form 8949 / Schedule D-তে।',
    termNotes: [
      {
        term: 'Dominion & Control, Staking, Airdrop & Covered vs Noncovered',
        meaningEn: 'Dominion & Control = moment you can freely sell/transfer newly received crypto (making it taxable at FMV). Form 1099-DA reports basis mainly for newly acquired "covered" assets; "noncovered" older coins require your own wallet basis records.',
        meaningBn: 'কখন ক্রিপ্টো করযোগ্য হবে? যখন তা আপনার পূর্ণ নিয়ন্ত্রণে আসে (Dominion & control)। ২০২৬-এর 1099-DA নতুন কেনা ক্রিপ্টোর Basis দেখালেও পুরনো Noncovered ক্রিপ্টোর Basis নিজের ওয়ালেট থেকে মেলাতে হয়।',
      },
    ],
  },
  {
    id: 'line-8z',
    lineNumber: 'Line 8z',
    titleEn: 'Other Income (Catch-All With Description)',
    titleBn: 'অন্যান্য করযোগ্য আয় (Other Income — ধরন ও পরিমাণ উল্লেখসহ)',
    flowEffect: 'positive',
    shortHookEn: 'Catch-all line for taxable income not fitting anywhere else (e.g., taxable nonwage legal settlements). Never dump business/1099-NEC here!',
    shortHookBn: 'উপরের কোনো নির্দিষ্ট লাইন বা শিডিউলে না পড়া করযোগ্য আয় (যেমন করযোগ্য আইনি ক্ষতিপূরণ বা নির্দিষ্ট গ্রান্ট) ধরন লিখে Line 8z-তে বসবে। ব্যবসা বা 1099-NEC কখনো এখানে দেবেন না।',
    whatThisMeansEn: [
      'Report taxable income that does not belong on another specific line or schedule. List the income type and amount.',
      'Possible examples: Taxable nonwage legal settlements, certain taxable grants, taxable recoveries of previously deducted expenses, other taxable receipts not classified elsewhere.',
      'Business-related receipts generally belong on the appropriate business schedule.',
    ],
    whatThisMeansBn:
      'কোনো নির্দিষ্ট লাইনে না পড়লে তবেই করযোগ্য অঙ্ক (যেমন Nonwage legal settlement বা আগের ডিডাক্ট করা খরচের রিকভারি) বিবরণসহ Line 8z-তে বসে।',
    exampleTitleEn: 'Taxable Nonwage Legal Settlement ($5,000)',
    exampleEn:
      'The client receives a $5,000 taxable legal settlement that is not wages, business income, capital gain, or another specifically classified item -> Report $5,000 on line 8z with a description such as “Taxable legal settlement.”',
    exampleBn:
      'চাকরি বা ব্যবসার সাথে সম্পর্কহীন $5,000 করযোগ্য আইনি সেটেলমেন্ট পেলে “Taxable legal settlement” লিখে Line 8z-তে $5,000 বসাবেন।',
    preparerReviewEn: [
      'Do not use line 8z simply because the reporting location is unclear. Determine the nature of the payment first.',
      'For settlements, review the agreement, the underlying claim, attorney fees, and any applicable exclusion or deduction.',
      'Chef’s Mistake #1: Never put 1099-NEC / business income on Line 8z — report it on Schedule C.',
    ],
    preparerReviewBn:
      'কোথায় বসবে বুঝতে না পেরে অযথা Line 8z-এ কিছু ফেলবেন না! বিশেষ করে গ্রাফিক ডিজাইনারের 1099-NEC বা ব্যবসা কখনো 8z-এ দেবেন না—ওটা Schedule C-তে যাবে।',
    proSeriesTipEn: 'Always enter a clear description next to any Line 8z item in ProSeries; route all business activity to Schedule C.',
    proSeriesTipBn: 'ProSeries-এ Line 8z-এ অবশ্যই আয়ের বিবরণ দেবেন এবং ব্যবসার আয় সবসময় Schedule C-তে রাখবেন।',
  },
  {
    id: 'line-9',
    lineNumber: 'Line 9',
    titleEn: 'Total Other Income (Sum of 8a through 8z)',
    titleBn: 'মোট অন্যান্য আয় (Line 8a থেকে 8z-এর যোগফল)',
    flowEffect: 'mixed',
    shortHookEn: 'Combine ONLY lines 8a through 8z, preserving + and - signs. Do NOT include Lines 1–7 here.',
    shortHookBn: 'শুধুমাত্র Line 8a থেকে 8z পর্যন্ত (+ এবং - চিহ্ন বজায় রেখে) যোগ হয়ে Line 9 হয়। এখানে Line 1–7 যোগ হয় না।',
    whatThisMeansEn: [
      'Add the amounts on lines 8a through 8z, preserving the correct positive and negative signs.',
      'Do not include lines 1 through 7 in this subtotal.',
    ],
    whatThisMeansBn:
      'Line 8a (NOL -), 8d (FEIE -), 8s (Medicaid Waiver -) এর ঋণাত্মক চিহ্ন এবং 8b, 8c, 8p (+)-এর ধনাত্মক চিহ্ন ঠিক রেখে যোগ করে Line 9 বের করা হয়।',
    exampleTitleEn: 'Practical Example — Combining Positive & Negative 8a–8z Lines',
    exampleEn:
      'Taxpayer has Line 8b Gambling = +$4,000, Line 8c Debt Canceled = +$2,500, and Line 8d FEIE = −$85,000 (NO Lines 1–7 included here) -> Line 9 = +$4,000 + $2,500 − $85,000 = −$78,500.',
    exampleBn:
      'Line 8b জুয়া +$4,000, 8c ঋণ মওকুফ +$2,500 এবং 8d FEIE −$85,000 থাকলে (Line 1–7 বাদে) Line 9 = $4,000 + $2,500 − $85,000 = −$78,500 হবে।',
    preparerReviewEn: [
      'NOL deductions (8a), foreign earned income exclusions (8d), and qualifying Medicaid waiver adjustments (8s) generally reduce this total.',
      'Excess business loss adjustments (8p) generally increase it.',
    ],
    preparerReviewBn: '8a, 8d ও 8s এই যোগফল কমায়, আর 8p এই যোগফল বাড়ায়।',
    proSeriesTipEn: 'Double-check negative signs on 8a, 8d, and 8s before trusting the Line 9 subtotal.',
    proSeriesTipBn: 'Line 9 মেলানোর সময় 8a, 8d এবং 8s-এ ঋণাত্মক (-) চিহ্ন ঠিক আছে কি না দেখে নেবেন।',
  },
  {
    id: 'line-10',
    lineNumber: 'Line 10',
    titleEn: 'Total Additional Income -> Flows to Form 1040, Line 8',
    titleBn: 'সর্বমোট অতিরিক্ত আয় -> সরাসরি Form 1040, Line 8-এ যায়',
    flowEffect: 'positive',
    shortHookEn: 'Line 10 = Line 1 + Line 2a + Line 3 + Line 4 + Line 5 + Line 6 + Line 7 + Line 9. NEVER add Line 2b (date)!',
    shortHookBn: 'Schedule 1 Line 10 = Line 1 + 2a + 3 + 4 + 5 + 6 + 7 + 9 (Line 2b তারিখ হওয়ায় যোগ হবে না)। এই Line 10-ই Form 1040-এর Line 8-এ বসে।',
    whatThisMeansEn: [
      'Combine lines 1 through 7 and line 9.',
      'Formula: Line 10 = Line 1 + Line 2a + Line 3 + Line 4 + Line 5 + Line 6 + Line 7 + Line 9.',
      'Line 2b is a date and is not included in the calculation.',
      'The total from Schedule 1, line 10, flows to Form 1040, line 8.',
    ],
    whatThisMeansBn:
      'Schedule 1-এর Line 1 থেকে Line 7 (তবে 2b তারিখ বাদে শুধু 2a) এবং Line 9 যোগ হয়ে Line 10 তৈরি হয়, যা সরাসরি Form 1040-এর Line 8-এ চলে যায় এবং Line 9 Total Income-এ যুক্ত হয়।',
    exampleTitleEn: 'Practical Example — Rolling Lines 1–7 + Line 9 (Skipping 2b Date)',
    exampleEn:
      'Schedule 1 has Line 2a Alimony = $12,000, Line 2b Date = 06/15/2017 (ignored!), Line 3 Sch C = $38,000, Line 7 Unemployment = $3,200, and Line 9 = $1,800 -> Schedule 1 Line 10 = $12,000 + $38,000 + $3,200 + $1,800 = $55,000 → flows to Form 1040 Line 8.',
    exampleBn:
      'Line 2a অ্যালিমনি $12,000, Line 2b তারিখ 06/15/2017 (যোগ হবে না!), Line 3 Sch C $38,000, Line 7 বেকার ভাতা $3,200 ও Line 9 $1,800 হলে Line 10 = $55,000 যা Form 1040 Line 8-এ যাবে।',
    preparerReviewEn: [
      'Verify Line 2b date is excluded from math and confirm Schedule 1 Line 10 matches Form 1040 Line 8.',
    ],
    preparerReviewBn: 'নিশ্চিত হোন Schedule 1 Line 10 এবং Form 1040 Line 8-এর অঙ্ক হুবহু মিলেছে।',
    proSeriesTipEn: 'In ProSeries, Form 1040 Line 8 pulls automatically from Schedule 1 Line 10.',
    proSeriesTipBn: 'ProSeries-এ Schedule 1 Line 10 অটোমেটিক Form 1040-এর Line 8-এ চলে যায়।',
  },
];

export const CHEFS_MISTAKES: Schedule1Mistake[] = [
  {
    number: 'Mistake 1',
    titleEn: 'Putting business income on line 8z',
    titleBn: 'ব্যবসার আয় Line 8z-এ বসিয়ে দেওয়া',
    ruleEn: 'If the client is operating a business, report it on Schedule C, not line 8z.',
    ruleBn: 'ক্লায়েন্ট ব্যবসা করলে তা অবশ্যই Schedule C-তে (Line 3) দেবেন—কখনোই Line 8z-এ নয়।',
    exampleEn: 'Graphic designer receives 1099-NEC. This usually goes to Schedule C, not 8z.',
    proSeriesFixEn: 'Route Form 1099-NEC to Schedule C so self-employment tax and expenses apply properly.',
    proSeriesFixBn: 'ProSeries-এ 1099-NEC দেবেন Schedule C-তে, যেন খরচ ও SE ট্যাক্স ঠিকমতো হিসাব হয়।',
  },
  {
    number: 'Mistake 2',
    titleEn: 'Reporting 1099-K incorrectly',
    titleBn: 'পুরো Form 1099-K অটো Schedule C-তে বসানো',
    ruleEn:
      'A 1099-K may represent business income, rental income, personal sales, or an error. Do not automatically enter the full 1099-K on Schedule C.',
    ruleBn:
      '1099-K-তে ব্যবসা ছাড়াও বাড়িভাড়া, ব্যক্তিগত জিনিস বিক্রি বা বন্ধুর ধার ফেরতের মতো ভুল টাকাও থাকতে পারে। সবটা সরাসরি Schedule C-তে দেবেন না।',
    proSeriesFixEn: 'Reconcile 1099-K; send business to Sch C, gain sales to 8949/Sch D, and errors/personal losses to Schedule 1 top adjustment area.',
    proSeriesFixBn: 'ব্যবসা অংশ Schedule C-তে এবং ভুল বা ব্যক্তিগত লস অংশ Schedule 1-এর শুরুর 1099-K সমন্বয় ঘরে দিন।',
  },
  {
    number: 'Mistake 3',
    titleEn: 'Netting gambling winnings and losses',
    titleBn: 'জেতা টাকা থেকে হারা টাকা বিয়োগ করে Line 8b-তে দেওয়া',
    ruleEn:
      'Report gross gambling winnings on line 8b. Losses are separate and only deductible on Schedule A if itemizing (limited in 2026 to lesser of 90% of losses or winnings).',
    ruleBn:
      'মোট জেতা (Gross winnings) অবশ্যই Line 8b-তে দেবেন। লস আলাদা এবং কেবল Itemize করলে Schedule A-তে যাবে (২০২৬-এ লসের সর্বোচ্চ ৯০% সীমায়)।',
    proSeriesFixEn: 'Enter gross W-2G / winnings on Line 8b and verified losses on Schedule A.',
    proSeriesFixBn: 'মোট জেতা দেবেন Line 8b-তে এবং হারার অঙ্ক কেবল Itemize করলে Schedule A-তে।',
  },
  {
    number: 'Mistake 4',
    titleEn: 'Duplicating stock option income',
    titleBn: 'W-2-তে থাকা স্টক অপশন আবার Line 8k-তে বসিয়ে ডাবল করা',
    ruleEn: 'If stock option income is already included in W-2 Box 1, do not also enter it on line 8k.',
    ruleBn: 'স্টক অপশনের আয় আগে থেকেই W-2 Box 1-এ থাকলে আবার Line 8k-তে এন্ট্রি দেবেন না—নাহলে দুবার ট্যাক্স হবে!',
    proSeriesFixEn: 'Compare employer stock-option statement to W-2 Box 1 before using Line 8k.',
    proSeriesFixBn: 'W-2 Box 1-এ স্টক অপশন অন্তর্ভুক্ত কি না যাচাই না করে Line 8k ব্যবহার করবেন না।',
  },
  {
    number: 'Mistake 5',
    titleEn: 'Missing cancellation of debt exclusion',
    titleBn: 'ঋণ মওকুফের (1099-C) ছাড় বা Form 982 বাদ পড়া',
    ruleEn:
      'A 1099-C may be taxable, but bankruptcy or insolvency may exclude part or all of it. Review Form 982.',
    ruleBn:
      'Form 1099-C পেলেই পুরো টাকা ট্যাক্স হবে না—ঋণ মাফের আগে Insolvency বা Bankruptcy থাকলে Form 982 দিয়ে তা করমুক্ত করা যেতে পারে।',
    proSeriesFixEn: 'Check insolvency immediately before debt discharge and prepare Form 982 in ProSeries when eligible.',
    proSeriesFixBn: 'ঋণ বাতিলের আগে Insolvent ছিলেন কি না পরীক্ষা করে যোগ্য হলে ProSeries-এ Form 982 পূরণ করুন।',
  },
  {
    number: 'Mistake 6',
    titleEn: 'Reporting crypto sales on line 8v',
    titleBn: 'ক্রিপ্টো কেনাবেচা (Sales/Trades) Line 8v-এ বসানো',
    ruleEn:
      'Crypto sales/trades usually go to Form 8949/Schedule D, not Schedule 1 line 8v. Line 8v is for ordinary digital asset income not reported elsewhere.',
    ruleBn:
      'ক্রিপ্টো বিক্রি বা ট্রেড করলে তা ক্যাপিটাল গেইন/লস হিসেবে Form 8949 ও Schedule D-তে যায়—Schedule 1 Line 8v কেবল Staking, অ-ব্যবসায়িক Mining ও Airdrop আয়ের জন্য।',
    proSeriesFixEn: 'Put Form 1099-DA crypto sales/exchanges on Form 8949/Sch D -> 1040 Line 7a; reserve Line 8v for ordinary rewards.',
    proSeriesFixBn: 'ক্রিপ্টো বিক্রি দেবেন Form 8949/Sch D-তে, আর কেবল Staking/Airdrop রিওয়ার্ড দেবেন Line 8v-তে।',
  },
];

export const CHEFS_SECRET_RECIPES: SecretRecipeRow[] = [
  { line: 'Line 1', meaningEn: 'Taxable state refund', meaningBn: 'করযোগ্য স্টেট ট্যাক্স রিফান্ড', keyForm: '1099-G + Prior Sch A' },
  { line: 'Line 3', meaningEn: 'Schedule C business income', meaningBn: 'ব্যবসায়িক আয় (Schedule C)', keyForm: '1099-NEC / 1099-K' },
  { line: 'Line 5', meaningEn: 'Rental income and K-1 income', meaningBn: 'বাড়িভাড়া ও K-1 আয়', keyForm: 'Schedule E / K-1' },
  { line: 'Line 7', meaningEn: 'Unemployment', meaningBn: 'বেকার ভাতা', keyForm: '1099-G Box 1' },
  { line: 'Line 8b', meaningEn: 'Gambling income', meaningBn: 'জুয়া বা লটারি জয়ের আয়', keyForm: 'W-2G (90% loss cap)' },
  { line: 'Line 8c', meaningEn: 'Cancellation of debt', meaningBn: 'ঋণ মওকুফ', keyForm: '1099-C / Form 982' },
  { line: 'Line 8r', meaningEn: 'Taxable scholarship', meaningBn: 'করযোগ্য স্কলারশিপ (Room/Board)', keyForm: 'No W-2 Scholarship' },
  { line: 'Line 8v', meaningEn: 'Ordinary digital asset income', meaningBn: 'ক্রিপ্টো স্টেকিং/মাইনিং/এয়ারড্রপ', keyForm: 'Staking / Airdrop' },
  { line: 'Line 8z', meaningEn: 'Other taxable income not reported elsewhere', meaningBn: 'অন্য কোনো লাইনে না পড়া আয়', keyForm: 'Nonwage Settlement' },
];

export const PRACTICAL_CHECKLIST: Schedule1ChecklistRow[] = [
  {
    askClientEn: 'Did you receive a state refund?',
    askClientBn: 'আপনি কি কোনো স্টেট ট্যাক্স রিফান্ড পেয়েছেন?',
    schedule1Line: 'Line 1',
    proSeriesNoteEn: 'Taxable only if itemized prior year & received tax benefit (1099-G)',
  },
  {
    askClientEn: 'Did you receive alimony?',
    askClientBn: 'আপনি কি প্রাক্তন স্বামী/স্ত্রীর কাছ থেকে Alimony পেয়েছেন?',
    schedule1Line: 'Line 2a (+ 2b Date)',
    proSeriesNoteEn: 'Taxable for pre-2019 agreements (not child support)',
  },
  {
    askClientEn: 'Did you have 1099-NEC, 1099-K, cash business, or self-employment?',
    askClientBn: 'আপনার কি 1099-NEC, 1099-K, ক্যাশ ব্যবসা বা ফ্রিল্যান্সিং আয় ছিল?',
    schedule1Line: 'Line 3 through Schedule C',
    proSeriesNoteEn: '2026 1099-NEC threshold $2,000; report even without 1099',
  },
  {
    askClientEn: 'Did you sell business equipment, business vehicle, or rental property?',
    askClientBn: 'আপনি কি ব্যবসার গাড়ি/যন্ত্রপাতি বা ভাড়ার বাড়ি বিক্রি করেছেন?',
    schedule1Line: 'Line 4 through Form 4797',
    proSeriesNoteEn: 'Form 4797 ordinary gain/recapture (capital portion to Sch D)',
  },
  {
    askClientEn: 'Did you own rental property or receive K-1 income?',
    askClientBn: 'আপনার কি ভাড়া দেওয়ার সম্পত্তি বা K-1 আয় ছিল?',
    schedule1Line: 'Line 5 through Schedule E',
    proSeriesNoteEn: 'Form 1065 / 1120-S / 1041 K-1s and rentals',
  },
  {
    askClientEn: 'Did you have farm income?',
    askClientBn: 'আপনার কি কৃষি খামারের আয় ছিল?',
    schedule1Line: 'Line 6 through Schedule F',
    proSeriesNoteEn: 'Crops/resale livestock on Sch F (breeding -> Form 4797)',
  },
  {
    askClientEn: 'Did you receive unemployment?',
    askClientBn: 'আপনি কি বেকার ভাতা (Unemployment) পেয়েছেন?',
    schedule1Line: 'Line 7',
    proSeriesNoteEn: 'Form 1099-G Box 1',
  },
  {
    askClientEn: 'Did you have gambling winnings?',
    askClientBn: 'আপনি কি জুয়া, ক্যাসিনো বা লটারিতে টাকা জিতেছেন?',
    schedule1Line: 'Line 8b',
    proSeriesNoteEn: 'Gross winnings on 8b; 2026 losses capped at 90% on Sch A',
  },
  {
    askClientEn: 'Was any debt cancelled?',
    askClientBn: 'আপনার কি কোনো ঋণ মওকুফ (Cancel) হয়েছে?',
    schedule1Line: 'Line 8c',
    proSeriesNoteEn: 'Form 1099-C; check Form 982 & 2026 mortgage/student loan rules',
  },
  {
    askClientEn: 'Did you claim foreign earned income exclusion?',
    askClientBn: 'আপনি কি বিদেশি অর্জিত আয়ের ছাড় (FEIE) নিচ্ছেন?',
    schedule1Line: 'Line 8d',
    proSeriesNoteEn: 'Negative amount from Form 2555 (2026 max $132,900)',
  },
  {
    askClientEn: 'Did you have taxable HSA distribution?',
    askClientBn: 'আপনার কি করযোগ্য HSA উত্তোলন ছিল?',
    schedule1Line: 'Line 8f',
    proSeriesNoteEn: 'Form 1099-SA -> Form 8889',
  },
  {
    askClientEn: 'Did you receive jury duty pay?',
    askClientBn: 'আপনি কি জুরি ডিউটি ভাতা পেয়েছেন?',
    schedule1Line: 'Line 8h',
    proSeriesNoteEn: 'Deduct on Line 24a if turned over to employer',
  },
  {
    askClientEn: 'Did you receive prizes or awards?',
    askClientBn: 'আপনি কি কোনো পুরস্কার বা উপহার জিতেছেন?',
    schedule1Line: 'Line 8i',
    proSeriesNoteEn: 'Nonbusiness/non-gambling contests at FMV',
  },
  {
    askClientEn: 'Did you have hobby income?',
    askClientBn: 'আপনার কি শখের (Hobby) কাজ থেকে কোনো আয় ছিল?',
    schedule1Line: 'Line 8j',
    proSeriesNoteEn: 'Gross receipts minus COGS only (no miscellaneous expenses)',
  },
  {
    askClientEn: 'Did you receive taxable scholarship?',
    askClientBn: 'আপনি কি W-2 ছাড়া করযোগ্য স্কলারশিপ (Room/Board) পেয়েছেন?',
    schedule1Line: 'Line 8r',
    proSeriesNoteEn: 'Room/board portion not reported on Form W-2',
  },
  {
    askClientEn: 'Did you receive crypto staking/mining/airdrop rewards?',
    askClientBn: 'আপনি কি ক্রিপ্টো Staking, Mining বা Airdrop পুরস্কার পেয়েছেন?',
    schedule1Line: 'Line 8v',
    proSeriesNoteEn: 'Ordinary rewards on 8v; sales/trades on Form 8949/Sch D',
  },
  {
    askClientEn: 'Did you receive any other taxable income not reported elsewhere?',
    askClientBn: 'অন্য কোথাও রিপোর্ট না হওয়া আর কোনো করযোগ্য আয় ছিল কি?',
    schedule1Line: 'Line 8z',
    proSeriesNoteEn: 'Must list type & amount (never put business income here)',
  },
];
