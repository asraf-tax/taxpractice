export interface SubLineItem {
  id: string;
  line: string;
  whatToReport: string;
  explanationEn: string;
  explanationBn: string;
  exampleEn: string;
  exampleBn: string;
  flowsInto: 'Line 1z' | 'Line 9' | 'Reported Only (Not Added)' | 'Checkbox / Election';
}

export interface IncomeSection {
  id: string;
  lineNumber: string;
  titleEn: string;
  titleBn: string;
  introEn?: string;
  introBn: string;
  subLines: SubLineItem[];
  commonDocuments?: { document: string; use: string; useBn: string }[];
  additionalInfoTitle?: string;
  additionalInfoPoints?: { en: string; bn: string }[];
  chefsInsight?: { en: string; bn: string };
  extraTableTitle?: string;
  extraTableColumns?: [string, string];
  extraTableRows?: { col1: string; col2: string; col2Bn: string }[];
  formulaEn?: string;
  termNotes?: { term: string; meaningEn: string; meaningBn: string }[];
}

export const SESSION_05_META = {
  header: 'U.S. Individual Taxation – Form 1040',
  taxYear: 'Tax Year 2026',
  sectionTitle: '2026 Form 1040 — Income Lines',
  sessionLabel: 'Session 05 · Income Items',
};

export const SESSION_05_SECTIONS: IncomeSection[] = [
  {
    id: 'line-1',
    lineNumber: 'Line 1',
    titleEn: 'Line 1 — Wages, salaries, tips, and other earned income',
    titleBn: 'লাইন ১ — বেতন, মজুরি, টিপস এবং অন্যান্য উপার্জিত আয়',
    introEn:
      'Line 1 is for earned income, mainly employee-type income. For 2026, Form 1040 uses sub-lines 1a through 1z.',
    introBn:
      'Line 1 মূলত কাজ বা চাকরি করে উপার্জিত আয়ের (Earned Income) জন্য ব্যবহৃত হয়। ২০২৬ সালের Form 1040-এ এর জন্য 1a থেকে 1z পর্যন্ত সাব-লাইন রয়েছে।',
    subLines: [
      {
        id: '1a',
        line: '1a',
        whatToReport: 'Wages, salaries, tips from Form W-2',
        explanationEn:
          'This is the regular W-2 Box 1 wage amount. Most employee income goes on here.',
        explanationBn:
          'চাকরিজীবীরা বছর শেষে নিয়োগকর্তার কাছ থেকে যে Form W-2 পান, তার Box 1-এ থাকা নিয়মিত বেতন, মজুরি ও রিপোর্ট করা টিপসের পরিমাণ এখানে বসে। অধিকাংশ চাকরির আয় এখানেই আসে।',
        exampleEn:
          'Client Michael worked two W-2 jobs in 2026: Store A gave a W-2 with Box 1 = $48,500, and Cafe B gave a W-2 with Box 1 = $6,500. In ProSeries, enter both Form W-2s -> $48,500 + $6,500 = $55,000 flows automatically onto Line 1a. (If Cafe B never sent a W-2 even after Michael contacted them, use Form 4852 as a substitute for Form W-2).',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Michael দুটি জায়গায় চাকরি করেছেন। Store A-এর W-2 Box 1-এ $48,500 এবং Cafe B-এর W-2 Box 1-এ $6,500 লেখা আছে। ProSeries-এ দুটি W-2 ইনপুট দিলে মোট $55,000 সরাসরি Line 1a-তে বসবে। (আর Cafe B বারবার বলার পরও W-2 না দিলে বিকল্প হিসেবে Form 4852 ব্যবহার করতে হবে)।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1b',
        line: '1b',
        whatToReport: 'Household employee wages not reported on W-2',
        explanationEn:
          'Example: taxpayer worked as a nanny/housekeeper and employer did not issue W-2.',
        explanationBn:
          'কেউ যদি কারো বাসায় গৃহকর্মী, আয়া (Nanny) বা হাউসকিপার হিসেবে কাজ করেন এবং নিয়োগকর্তা W-2 ফর্ম না দেন, তবে সেই আয় Line 1b-তে রিপোর্ট করতে হয়।',
        exampleEn:
          'Client Sarah looked after a family’s baby (nanny) and cleaned their home (housekeeper) and got paid $1,800 cash/check, and the homeowner did not issue a Form W-2. Because this is household employee pay without a W-2, enter $1,800 so it goes to Line 1b (not Schedule C).',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Sarah এক পরিবারের বাসায় বাচ্চা দেখাশোনা (Nanny) ও ঘর পরিষ্কারের (Housekeeper) কাজ করে $1,800 পেয়েছেন, কিন্তু বাসার মালিক কোনো W-2 দেননি। যেহেতু এটি W-2 ছাড়া গৃহকর্মীর আয়, তাই এই $1,800 বসবে Line 1b-তে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1c',
        line: '1c',
        whatToReport: 'Tip income not reported on line 1a',
        explanationEn: 'Tips not included in W-2 Box 1.',
        explanationBn:
          'রেস্টুরেন্ট বা সার্ভিস সেক্টরে পাওয়া যে টিপস/বকশিশগুলো W-2 Box 1-এর ভেতরে অন্তর্ভুক্ত হয়নি (অর্থাৎ Line 1a-তে আসেনি), সেগুলো Line 1c-তে বসাতে হয়।',
        exampleEn:
          'Client Daniel is a restaurant waiter. His W-2 Box 1 shows $28,000 (which includes his hourly pay + credit card tips and goes on Line 1a). He tells you he also received $1,400 in cash tips directly from customers that were never reported to his employer and are NOT in W-2 Box 1 -> Enter that $1,400 so it appears on Line 1c.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Daniel রেস্টুরেন্টে ওয়েটার। তাঁর W-2 Box 1-এ $28,000 আছে (বেতন ও কার্ড টিপস, যা Line 1a-তে যাবে)। কিন্তু তিনি কাস্টমারদের কাছ থেকে হাতে নগদ $1,400 ক্যাশ টিপস পেয়েছেন যা মালিককে জানাননি এবং W-2 Box 1-এ নেই—সেই $1,400 বসবে Line 1c-তে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1d',
        line: '1d',
        whatToReport: 'Medicaid waiver payments not reported on W-2',
        explanationEn: 'Certain care-provider payments. Taxability depends on facts.',
        explanationBn:
          'নির্দিষ্ট কিছু কেয়ার-প্রোভাইডার (Care-provider) পেমেন্ট যা Medicaid waiver প্রোগ্রাম থেকে আসে এবং W-2-তে রিপোর্ট করা হয়নি। এটি করযোগ্য হবে কি না তা বাস্তব পরিস্থিতি (facts)-এর ওপর নির্ভর করে।',
        exampleEn:
          'Client Emily works as a care-provider and received $12,000 under a Medicaid waiver program, without receiving a Form W-2. You report this $12,000 through Line 1d; whether it becomes taxable or excluded depends on the facts of her care-provider situation.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Emily একজন কেয়ার-প্রোভাইডার হিসেবে কাজ করে Medicaid waiver প্রোগ্রাম থেকে $12,000 পেয়েছেন, কিন্তু কোনো W-2 পাননি। এই $12,000 Line 1d-তে রিপোর্ট করতে হবে; বাস্তব পরিস্থিতির (facts) ওপর ভিত্তি করে এর করযোগ্যতা নির্ধারিত হবে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1e',
        line: '1e',
        whatToReport: 'Taxable dependent care benefits',
        explanationEn: 'Usually comes from Form 2441.',
        explanationBn:
          'ডিপেন্ডেন্ট কেয়ার সুবিধার মধ্যে যতটুকু অংশ করযোগ্য (Taxable), তা এখানে বসে। এই সংখ্যাটি সাধারণত Form 2441 থেকে হিসাব হয়ে আসে।',
        exampleEn:
          'Client David’s employer helped pay for his child’s daycare (dependent care benefits). You fill out Form 2441 in ProSeries to check how much is tax-free vs. taxable. Suppose Form 2441 calculates that $1,200 of those employer benefits is taxable -> ProSeries flows that $1,200 onto Line 1e.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট David-এর অফিস তাঁর সন্তানের ডে-কেয়ার খরচে সাহায্য করেছে। ProSeries-এ আপনি Form 2441 পূরণ করার পর দেখা গেল ওই সুবিধার মধ্যে $1,200 অংশ করযোগ্য (Taxable) হয়েছে। তখন সফটওয়্যার সেই $1,200 সরাসরি Line 1e-তে পাঠাবে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1f',
        line: '1f',
        whatToReport: 'Employer-provided adoption benefits',
        explanationEn: 'Usually comes from Form 8839.',
        explanationBn:
          'সন্তান দত্তক নেওয়ার (Adoption) জন্য নিয়োগকর্তা যে আর্থিক সুবিধা দেন, তার করযোগ্য অংশ এখানে বসে। এটি সাধারণত Form 8839 থেকে আসে।',
        exampleEn:
          'Client Jennifer adopted a child in 2026 and her company gave her employer-provided adoption benefits to help cover adoption costs. After entering the details on Form 8839, the form shows $2,500 as taxable -> That $2,500 goes to Line 1f.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Jennifer ২০২৬ সালে একটি শিশু দত্তক নিয়েছেন এবং তাঁর কোম্পানি দত্তক খরচের জন্য আর্থিক সুবিধা দিয়েছে। Form 8839 পূরণ করার পর ফর্মটি হিসাব করে দেখাল এর মধ্যে $2,500 করযোগ্য—সেই $2,500 বসবে Line 1f-তে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1g',
        line: '1g',
        whatToReport: 'Wages from Form 8919',
        explanationEn: 'Used when worker was treated as contractor but should be employee.',
        explanationBn:
          'যখন কোনো কর্মীকে ভুলভাবে Contractor হিসেবে দেখানো হয়েছিল কিন্তু প্রকৃতপক্ষে তিনি একজন Employee (কর্মচারী) হওয়ার কথা ছিল, তখন Form 8919 ব্যবহার করে সেই বেতন Line 1g-তে বসানো হয়।',
        exampleEn:
          'Client Christopher worked fixed hours under a shop manager’s control and earned $22,000, but the owner treated him as an independent contractor instead of an employee. Because Christopher should have been an employee, you prepare Form 8919 in ProSeries -> That $22,000 flows onto Line 1g as wages.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Christopher একটি দোকানে মালিকের নির্দেশমতো নির্দিষ্ট সময়ে কাজ করে $22,000 পেয়েছেন, কিন্তু মালিক তাঁকে কর্মচারী না দেখিয়ে কন্ট্রাক্টর হিসেবে দেখিয়েছেন। যেহেতু তাঁর Employee হওয়ার কথা ছিল, তাই ProSeries-এ Form 8919 পূরণ করলে ওই $22,000 বেতন হিসেবে Line 1g-তে বসবে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1h',
        line: '1h',
        whatToReport: 'Other earned income',
        explanationEn: 'Other earned income not listed above. Description may be required.',
        explanationBn:
          'ওপরের 1a থেকে 1g-এর তালিকায় পড়ে না এমন অন্যান্য উপার্জিত আয় এখানে বসে। এক্ষেত্রে আয়ের বিবরণ (Description) উল্লেখ করার প্রয়োজন হতে পারে।',
        exampleEn:
          'Client Matthew received $900 of earned income that does not belong on Lines 1a through 1g (such as taxable earned fellowship/stipend not on a W-2). Enter $900 on Line 1h along with a short description.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Matthew $900 এমন উপার্জিত আয় পেয়েছেন যা 1a থেকে 1g-এর কোনোটিতেই পড়ে না। তখন প্রযোজ্য বিবরণসহ (Description) ওই $900 Line 1h-তে বসাতে হবে।',
        flowsInto: 'Line 1z',
      },
      {
        id: '1i',
        line: '1i',
        whatToReport: 'Nontaxable combat pay election',
        explanationEn: 'Used for certain military taxpayers.',
        explanationBn:
          'নির্দিষ্ট কিছু সামরিক করদাতাদের (Military taxpayers) জন্য ব্যবহৃত হয়, যখন তাঁরা করমুক্ত কমব্যাট পে (Nontaxable combat pay) নির্বাচনে (Election) অন্তর্ভুক্ত করতে চান। লক্ষণীয়: 1z-এ শুধু 1a থেকে 1h যোগ হয়, 1i যোগ হয় না।',
        exampleEn:
          'Client Brandon is a qualifying military member who served in a designated combat zone and received $18,000 of tax-free combat pay. If he elects to include it (for example, to help calculate certain military-related tax credits), $18,000 is shown on Line 1i, while it is NOT added into Line 1z.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Brandon একজন সামরিক সদস্য যিনি কমব্যাট জোনে কাজ করে $18,000 করমুক্ত কমব্যাট পে পেয়েছেন। তিনি ইলেকশন নিলে Line 1i-তে $18,000 দেখানো হবে, কিন্তু এটি Line 1z-এর যোগফলের মধ্যে যোগ হবে না।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '1z',
        line: '1z',
        whatToReport: 'Total of lines 1a through 1h',
        explanationEn:
          'This is the total wage/earned income amount that flows into total income.',
        explanationBn:
          'এটি Line 1a থেকে Line 1h পর্যন্ত সবগুলো আয়ের মোট যোগফল। এই মোট অঙ্কটিই সরাসরি Form 1040-এর Line 9 (Total income)-এ প্রবাহিত হয়।',
        exampleEn:
          'Suppose a client has Line 1a (W-2) = $55,000, Line 1b (nanny) = $1,800, Line 1c (cash tips) = $1,400, Line 1e (Form 2441) = $1,200, and Line 1i (combat pay) = $18,000. Line 1z adds ONLY 1a through 1h: $55,000 + $1,800 + $1,400 + $1,200 = $59,400 (1i is NOT added).',
        exampleBn:
          'উদাহরণ: ধরুন এক ক্লায়েন্টের 1a = $55,000, 1b = $1,800, 1c = $1,400, 1e = $1,200 এবং 1i = $18,000 আছে। তাহলে Line 1z-এ শুধু 1a থেকে 1h যোগ হবে ($55,000 + $1,800 + $1,400 + $1,200 = $59,400)। 1i যোগ হবে না।',
        flowsInto: 'Line 9',
      },
    ],
    additionalInfoTitle: 'ADDITIONAL INFO ON 1040 FORM (LEFT PART)',
    additionalInfoPoints: [
      {
        en: 'Attach Form(s) W-2 here. Also attach Forms W-2G and 1099-R if tax was withheld. If you did not get a Form W-2, see instructions.',
        bn: 'এখানে Form W-2 সংযুক্ত করতে হয়। ট্যাক্স কাটা (withheld) হয়ে থাকলে Form W-2G এবং Form 1099-R-ও সংযুক্ত করতে হয়। W-2 না পেলে নির্দেশনা দেখতে হবে।',
      },
      {
        en: '**If taxpayer did not receive W-2: They may need to contact the employer first. If still not received, they may need to use Form 4852, Substitute for Form W-2.',
        bn: 'যদি করদাতা W-2 না পান: প্রথমে নিয়োগকর্তার (Employer) সাথে যোগাযোগ করতে হবে। তাতেও না পেলে W-2-এর বিকল্প হিসেবে Form 4852 ব্যবহার করতে হতে পারে।',
      },
    ],
    chefsInsight: {
      en: 'Do not put 1099-NEC contractor income on line 1a. Contractor/business income usually goes to Schedule C, then Schedule 1 line 3, then Form 1040 line 8.',
      bn: 'কখনোই 1099-NEC কন্ট্রাক্টর আয় Line 1a-তে বসাবেন না। কন্ট্রাক্টর বা ব্যবসার আয় সাধারণত Schedule C-তে যায়, সেখান থেকে Schedule 1 line 3, এবং তারপর Form 1040 line 8-এ আসে।',
    },
    termNotes: [
      {
        term: 'Form W-2 Box 1 vs. Box 3 / Box 5',
        meaningEn:
          'Box 1 shows taxable federal wages (after pre-tax 401(k)/Sec. 125 deductions) and flows to Line 1a. Box 3 (Social Security) and Box 5 (Medicare) still include 401(k) contributions.',
        meaningBn:
          'W-2 Box 1-এ প্রি-ট্যাক্স 401(k) বাদ দিয়ে করযোগ্য বেতন থাকে (যা Line 1a-তে যায়)। কিন্তু Box 3 ও Box 5-এ 401(k) বাদ যায় না।',
      },
      {
        term: 'Form 4852 vs. Form 8919',
        meaningEn:
          'Use Form 4852 when an employer refuses or fails to send a missing W-2 (use last paystub). Use Form 8919 (flows to Line 1g) when a boss wrongly issued a 1099-NEC to someone who legally worked as an employee.',
        meaningBn:
          'অফিস W-2 না পাঠালে শেষ পে-স্লিপ দিয়ে Form 4852 ব্যবহার করতে হয়। আর কর্মচারীকে ভুল করে 1099-NEC দিলে Form 8919 দিয়ে তা Line 1g-তে আনতে হয়।',
      },
      {
        term: 'Household Employee (Line 1b) vs. Self-Employed (Schedule C)',
        meaningEn:
          'A nanny or caregiver working inside a family home on the homeowner’s schedule is a Household Employee (Line 1b if no W-2), NOT an independent contractor on Schedule C.',
        meaningBn:
          'কারো বাসায় গিয়ে মালিকের সময় অনুযায়ী আয়া বা গৃহকর্মীর কাজ করলে তিনি Household Employee (W-2 না পেলে Line 1b), ফ্রিল্যান্সার বা Schedule C ব্যবসায়ী নন।',
      },
      {
        term: 'Nontaxable Combat Pay Election (Line 1i)',
        meaningEn:
          'Combat pay (W-2 Box 12 Code Q) is already tax-free and excluded from Line 1z—you ONLY report it on Line 1i if electing to count it as earned income boosts EITC or ACTC.',
        meaningBn:
          'কমব্যাট পে এমনিতেই করমুক্ত ও Line 1z-এ যোগ হয় না; কেবল EITC বা শিশু ক্রেডিট বাড়াতে চাইলে এটি Line 1i-তে দেখাতে হয়।',
      },
    ],
  },
  {
    id: 'line-2',
    lineNumber: 'Line 2',
    titleEn: 'Line 2 — Interest income',
    titleBn: 'লাইন ২ — সুদ থেকে আয় (Interest Income)',
    introEn: 'Report tax-exempt interest on 2a and taxable interest on 2b.',
    introBn: 'করমুক্ত সুদ Line 2a-তে এবং করযোগ্য সুদ Line 2b-তে রিপোর্ট করতে হয়।',
    subLines: [
      {
        id: '2a',
        line: '2a',
        whatToReport: 'Tax-exempt interest',
        explanationEn:
          'Municipal bond interest or other tax-exempt interest. It may not be federally taxable, but it is still reported.',
        explanationBn:
          'মিউনিসিপ্যাল বন্ডের সুদ বা অন্যান্য করমুক্ত সুদ। এটি ফেডারেল ট্যাক্সের আওতায় করযোগ্য না হলেও ফর্মে অবশ্যই রিপোর্ট করতে হয়।',
        exampleEn:
          'Client Amanda holds municipal bonds and her brokerage statement shows $350 in tax-exempt interest. Even though she pays $0 federal tax on this $350, you still enter it so it shows on Line 2a (and it is NOT added to Line 9).',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Amanda মিউনিসিপ্যাল বন্ড থেকে $350 করমুক্ত সুদ পেয়েছেন। এই $350-এর ওপর ফেডারেল ট্যাক্স না লাগলেও এটি ফর্মের Line 2a-তে রিপোর্ট করতেই হবে (তবে Line 9 মোট আয়ে যোগ হবে না)।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '2b',
        line: '2b',
        whatToReport: 'Taxable interest',
        explanationEn:
          'Bank interest, CD interest, Treasury interest, brokerage interest, foreign bank interest.',
        explanationBn:
          'ব্যাংকের সুদ, CD-র সুদ, ট্রেজারি সুদ, ব্রোকারেজ সুদ এবং বিদেশি ব্যাংকের (Foreign bank) সুদ সব এখানে বসে এবং মোট আয়ে যোগ হয়।',
        exampleEn:
          'Client Amanda brings a 1099-INT from Chase Bank ($1,100), a brokerage statement ($550), and a foreign bank statement from abroad ($400, even with no 1099). Total taxable interest = $2,050 on Line 2b. Because gross taxable interest ($2,050) exceeds $1,500, ProSeries must attach Schedule B!',
        exampleBn:
          'উদাহরণ: Amanda-র ব্যাংক 1099-INT-এ $1,100, ব্রোকারেজ স্টেটমেন্টে $550 এবং বিদেশি ব্যাংক স্টেটমেন্টে (1099 ছাড়াই) $400 সুদ আছে। সব মিলে Line 2b-তে বসবে $2,050। যেহেতু এটি $1,500-এর বেশি, তাই সাথে Schedule B যুক্ত হবে।',
        flowsInto: 'Line 9',
      },
    ],
    commonDocuments: [
      {
        document: '1099-INT',
        use: 'Bank or brokerage interest',
        useBn: 'ব্যাংক বা ব্রোকারেজ থেকে প্রাপ্ত সুদ',
      },
      {
        document: 'Brokerage statement',
        use: 'Interest from investment accounts',
        useBn: 'বিনিয়োগ অ্যাকাউন্ট থেকে প্রাপ্ত সুদ',
      },
      {
        document: 'Foreign bank statement',
        use: 'Foreign interest income, even without 1099',
        useBn: 'বিদেশি ব্যাংকের সুদের আয়, এমনকি 1099 না থাকলেও রিপোর্ট করতে হয়',
      },
    ],
    termNotes: [
      {
        term: 'Municipal Bond (Tax-Exempt Interest — Line 2a)',
        meaningEn:
          'Interest paid by state, city, or county government bonds is federally tax-free, so it shows on Line 2a ONLY and never adds to Line 9—though it CAN affect Social Security taxability (Line 6b) and NIIT.',
        meaningBn:
          'মিউনিসিপ্যাল বন্ডের সুদে ফেডারেল ইনকাম ট্যাক্স না লাগলেও এটি ফর্মের Line 2a-তে লিখতেই হয়—কারণ এটি সোশ্যাল সিকিউরিটি (6b)-র করযোগ্য হিসাবকে প্রভাবিত করে।',
      },
      {
        term: 'Schedule B $1,500 Trigger & Foreign Accounts (FBAR / FinCEN 114)',
        meaningEn:
          'If taxable interest (2b) OR ordinary dividends (3b) exceed $1,500, you must attach Schedule B. Schedule B Part III also asks about foreign bank accounts—and over $10,000 aggregate abroad requires a separate FBAR (FinCEN 114) by April 15 (auto extension to Oct 15).',
        meaningBn:
          'করযোগ্য সুদ বা ডিভিডেন্ড $1,500 পেরোলেই Schedule B লাগে। বিদেশি অ্যাকাউন্টে বছরের কোনো একদিনও মোট >$10,000 থাকলে Part III-তে Yes ও আলাদা FBAR (FinCEN 114) ফাইল করতে হয়।',
      },
      {
        term: 'U.S. Treasury Interest vs. Bank CDs',
        meaningEn:
          'U.S. Treasury bills/notes/bonds are taxable on Federal Line 2b, but are exempt from STATE income tax—check brokerage 1099-INT Box 3.',
        meaningBn:
          'U.S. Treasury-র সুদে ফেডারেল ট্যাক্স দিতে হয় (Line 2b), কিন্তু স্টেট ইনকাম ট্যাক্স দিতে হয় না (1099-INT Box 3)।',
      },
    ],
  },
  {
    id: 'line-3',
    lineNumber: 'Line 3',
    titleEn: 'Line 3 — Dividend income',
    titleBn: 'লাইন ৩ — লভ্যাংশ থেকে আয় (Dividend Income)',
    introEn:
      'Dividend income from Form 1099-DIV (and Form 8814 if reporting child’s dividends).',
    introBn: 'Form 1099-DIV থেকে পাওয়া লভ্যাংশ এবং সন্তানের ডিভিডেন্ড সংক্রান্ত নিয়ম Line 3-এ বসে।',
    subLines: [
      {
        id: '3a',
        line: '3a',
        whatToReport: 'Qualified dividends',
        explanationEn:
          'These are included inside ordinary dividends but may qualify for lower capital gain tax rates.',
        explanationBn:
          'এগুলো Ordinary dividends-এর ভেতরেই অন্তর্ভুক্ত থাকে, তবে অপেক্ষাকৃত কম Capital gain ট্যাক্স রেটের সুবিধা পেতে পারে। এটি আলাদা করে মোট আয়ে যোগ হয় না।',
        exampleEn:
          'Client Andrew brings a Form 1099-DIV showing Total Ordinary Dividends = $2,400 and Qualified Dividends = $1,600. That means out of his $2,400 total dividends, $1,600 qualifies for lower tax rates -> $1,600 goes on Line 3a (NOT added separately to Line 9).',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Andrew-এর Form 1099-DIV-এ Ordinary Dividends $2,400 এবং Qualified Dividends $1,600 লেখা আছে। অর্থাৎ মোট $2,400 লভ্যাংশের ভেতর $1,600 অংশ কম ট্যাক্স রেটের সুবিধা পাবে—তাই $1,600 বসবে Line 3a-তে (আলাদা করে Line 9-এ যোগ হবে না)।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '3b',
        line: '3b',
        whatToReport: 'Ordinary dividends',
        explanationEn:
          'Total ordinary dividend income from 1099-DIV. This amount is included in total income.',
        explanationBn:
          'Form 1099-DIV থেকে প্রাপ্ত মোট Ordinary dividend আয়। এই অঙ্কটি সরাসরি মোট আয়ের (Line 9) সাথে যুক্ত হয়।',
        exampleEn:
          'From Andrew’s same Form 1099-DIV ($2,400 Ordinary / $1,600 Qualified): $2,400 goes on Line 3b. Only $2,400 is added into Line 9 (never $2,400 + $1,600 = $4,000!). Also, since $2,400 exceeds $1,500, Schedule B is required.',
        exampleBn:
          'উদাহরণ: Andrew-এর একই 1099-DIV থেকে মোট $2,400 বসবে Line 3b-তে, এবং কেবল এই $2,400-ই Line 9-এ যোগ হবে ($2,400 + $1,600 করে $4,000 হবে না!)। যেহেতু $1,500-এর বেশি, তাই Schedule B-ও লাগবে।',
        flowsInto: 'Line 9',
      },
      {
        id: '3c',
        line: '3C (checkbox)',
        whatToReport: 'Child’s Dividend (included or not)',
        explanationEn:
          'If you use Form 8814: Do not include the child’s qualified dividends directly on Line 3a or ordinary dividends directly on Line 3b. Instead, you calculate the amount on Form 8814 and transfer the final result to those lines. If you do not use Form 8814: Your child must file their own tax return. Their dividends should not be included on your tax return.',
        explanationBn:
          'Form 8814 ব্যবহার করলে সন্তানের ডিভিডেন্ড সরাসরি Line 3a বা 3b-তে যোগ না করে আগে Form 8814-এ হিসাব করে চূড়ান্ত ফল সেখানে স্থানান্তর করতে হয়। আর Form 8814 ব্যবহার না করলে সন্তান নিজের আলাদা রিটার্ন ফাইল করবে—তাঁর ডিভিডেন্ড আপনার রিটার্নে আসবে না।',
        exampleEn:
          'Client Andrew’s child received a 1099-DIV for $1,800. Case A: Andrew chooses Form 8814 -> Do NOT type $1,800 directly on 3a/3b; fill Form 8814, transfer the final result to 3a/3b, and check box 3C. Case B: He does not use Form 8814 -> Child files their own return; $0 goes on Andrew’s return.',
        exampleBn:
          'উদাহরণ: Andrew-এর সন্তানের নামে $1,800-এর 1099-DIV আছে। যদি তিনি Form 8814 ব্যবহার করেন, তবে সরাসরি 3a/3b-তে না বসিয়ে Form 8814-এ হিসাব করে চূড়ান্ত ফল 3a/3b-তে আনবেন এবং 3C বক্সে টিক দেবেন। আর Form 8814 ব্যবহার না করলে সন্তান নিজের আলাদা রিটার্ন ফাইল করবে।',
        flowsInto: 'Checkbox / Election',
      },
    ],
    commonDocuments: [
      {
        document: 'Form 1099-DIV',
        use: 'Ordinary and qualified dividends',
        useBn: 'Ordinary এবং Qualified লভ্যাংশের স্টেটমেন্ট',
      },
    ],
    chefsInsight: {
      en: '**Line 3a is not added separately to total income because qualified dividends are already included in line 3b.',
      bn: 'Line 3a আলাদা করে মোট আয়ে যোগ হয় না, কারণ Qualified dividends ইতিমধ্যেই Line 3b-এর ভেতরেই ধরা থাকে।',
    },
    additionalInfoTitle: 'ADDITIONAL INFO ON 1040 FORM (LEFT PART): Attach Sch. B if required.',
    additionalInfoPoints: [
      {
        en: 'Interest Income: Gross taxable interest exceeds $1,500.',
        bn: 'Interest Income: মোট করযোগ্য সুদ $1,500-এর বেশি হলে Schedule B লাগবে।',
      },
      {
        en: 'Dividend Income: Gross ordinary dividends exceed $1,500.',
        bn: 'Dividend Income: মোট Ordinary dividends $1,500-এর বেশি হলে Schedule B লাগবে।',
      },
      {
        en: 'Foreign Accounts: You have authority over or interest in foreign financial accounts worth more than $10,000 at any point during the year.',
        bn: 'Foreign Accounts: বছরের যেকোনো সময় $10,000-এর বেশি মূল্যের বিদেশি আর্থিক অ্যাকাউন্টের ওপর অধিকার বা স্বার্থ থাকলে Schedule B লাগবে।',
      },
      {
        en: 'Other Conditions: You received tax-exempt interest, claimed an exclusion for Series EE/I savings bonds, or received interest as a nominee.',
        bn: 'Other Conditions: করমুক্ত সুদ পেলে, Series EE/I সেভিংস বন্ডের ছাড় নিলে বা Nominee হিসেবে সুদ পেলে Schedule B লাগবে।',
      },
    ],
    termNotes: [
      {
        term: 'Qualified (3a) vs. Ordinary Dividends (3b)',
        meaningEn:
          'Ordinary dividends (Box 1a) are the TOTAL dividends and flow into Line 9. Qualified dividends (Box 1b) are simply the subset inside Box 1a that met the holding period to get lower 0% / 15% / 20% capital-gain tax rates—never add 3a + 3b together.',
        meaningBn:
          'Line 3b হলো মোট ডিভিডেন্ড (যা Line 9-এ যোগ হয়)। এর মধ্যে যতটুকু অংশ কম ট্যাক্স রেট (০%/১৫%/২০%) পায় তা হলো 3a—কখনোই 3a ও 3b একসাথে যোগ করা যাবে না।',
      },
      {
        term: 'Form 8814 Election vs. Kiddie Tax (Form 8615)',
        meaningEn:
          'Parents may elect Form 8814 (Box 3c) ONLY when the child’s sole income is interest/dividends below the IRS cap; otherwise the child files their own return using Form 8615 (Kiddie Tax above $2,700 unearned income).',
        meaningBn:
          'সন্তানের আয় শুধু সুদ/ডিভিডেন্ড হলে ও সীমার নিচে থাকলে বাবা-মা Form 8814 নিতে পারেন (বক্স 3c)। অন্যথায় সন্তানের আলাদা রিটার্নে Form 8615 (Kiddie Tax) প্রযোজ্য হতে পারে।',
      },
      {
        term: 'Nominee Interest / Dividends',
        meaningEn:
          'When a 1099-INT or 1099-DIV has your SSN on it, but part of that money belongs to a co-owner, you report the full amount on Schedule B and subtract the nominee distribution passing to the real owner.',
        meaningBn:
          'যৌথ অ্যাকাউন্টের 1099-এ আপনার SSN থাকলেও আয়ের অংশ যদি অন্য মালিকের হয়, তবে Schedule B-তে পুরোটা লিখে Nominee অংশ বাদ দিয়ে বাকি মালিককে 1099 দিতে হয়।',
      },
    ],
  },
  {
    id: 'line-4',
    lineNumber: 'Line 4',
    titleEn: 'Line 4 — IRA distributions',
    titleBn: 'লাইন ৪ — আইআরএ ডিস্ট্রিবিউশন (IRA Distributions)',
    introEn: 'Report gross IRA distributions on 4a, taxable amount on 4b, and elections on 4c.',
    introBn: 'Form 1099-R অনুযায়ী IRA থেকে তোলা মোট টাকা 4a-তে এবং করযোগ্য অংশ 4b-তে বসে।',
    subLines: [
      {
        id: '4a',
        line: '4a',
        whatToReport: 'Total IRA distributions',
        explanationEn: 'Gross IRA distribution from Form 1099-R.',
        explanationBn: 'Form 1099-R থেকে প্রাপ্ত মোট (Gross) IRA উত্তোলনের পরিমাণ। এটি শুধু তথ্য হিসেবে থাকে, সরাসরি Line 9-এ যোগ হয় না।',
        exampleEn:
          'Client Robert withdrew $25,000 from his IRA and brings Form 1099-R showing Gross Distribution = $25,000. In ProSeries, entering 1099-R puts $25,000 on Line 4a (gross amount only, NOT automatically added to Line 9).',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Robert তাঁর IRA থেকে $25,000 তুলেছেন এবং Form 1099-R-এ Gross Distribution $25,000 দেখাচ্ছে। এটি Line 4a-তে বসবে (শুধু মোট অঙ্ক, সরাসরি Line 9-এ যোগ হয় না)।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '4b',
        line: '4b',
        whatToReport: 'Taxable IRA amount',
        explanationEn: 'The taxable portion only.',
        explanationBn: 'IRA থেকে তোলা টাকার কেবল করযোগ্য অংশটুকু এখানে বসে এবং এটি Line 9-এ যোগ হয়।',
        exampleEn:
          'Case 1 (Fully Taxable): Traditional IRA distribution $10,000 -> 4a = $10,000, 4b = $10,000. Case 2 (Rollover / Roth Qualified): Client rolled over $25,000 to another eligible IRA (or took a qualified Roth IRA distribution) -> 4a = $25,000, 4b = $0. Case 3 (Early withdrawal): Report on 4a/4b, plus check Schedule 2 / Form 5329 for penalty.',
        exampleBn:
          'উদাহরণ: ১) পুরোপুরি করযোগ্য Traditional IRA ($10,000) হলে 4a ও 4b দুটোই $10,000 হবে। ২) অন্য IRA-তে Rollover করলে বা Qualified Roth IRA হলে 4a = $25,000 কিন্তু 4b = $0 হতে পারে। ৩) সময়ের আগে তুললে (Early distribution) 4a/4b-এর পাশাপাশি Schedule 2 / Form 5329-এ পেনাল্টি লাগতে পারে।',
        flowsInto: 'Line 9',
      },
      {
        id: '4c',
        line: '4c (Checkboxes)',
        whatToReport: 'Rollover / QCD checkboxes',
        explanationEn:
          'Check the Rollover box if you rolled funds over to another eligible account, or the QCD box if you made a Qualified Charitable Distribution.',
        explanationBn:
          'অন্য অনুমোদিত অ্যাকাউন্টে ফান্ড Rollover করলে Rollover বক্সে, অথবা Qualified Charitable Distribution (QCD) করলে QCD বক্সে টিক দিতে হয়।',
        exampleEn:
          'Client Mr. Carter (age 72, so 70½ or older) instructed his IRA custodian to send $15,000 directly to a qualified charity (within the $111,000 annual QCD limit). That $15,000 satisfies his RMD without adding to his taxable income/AGI -> 4a = $15,000, 4b = $0, and check the QCD box on Line 4c.',
        exampleBn:
          'উদাহরণ: ৭২ বছর বয়সী Mr. Carter (বয়স ৭০.৫+) তাঁর IRA থেকে সরাসরি একটি অনুমোদিত চ্যারিটিতে $15,000 দান করেছেন (বার্ষিক সর্বোচ্চ $111,000 সীমার মধ্যে)। এতে তাঁর RMD পূরণ হলো কিন্তু করযোগ্য আয় বা AGI বাড়ল না -> 4a = $15,000, 4b = $0 এবং 4c-তে QCD বক্সে টিক দেবেন।',
        flowsInto: 'Checkbox / Election',
      },
    ],
    commonDocuments: [
      {
        document: 'Form 1099-R',
        use: 'Distributions from IRAs',
        useBn: 'IRA থেকে টাকা তোলার ফর্ম',
      },
    ],
    extraTableTitle: 'IRA Reporting Examples',
    extraTableColumns: ['Situation', 'Reporting'],
    extraTableRows: [
      {
        col1: 'Traditional IRA distribution fully taxable',
        col2: 'Same amount on 4a and 4b',
        col2Bn: '4a এবং 4b-তে একই পরিমাণ বসবে।',
      },
      {
        col1: 'IRA rollover',
        col2: 'Gross amount on 4a, taxable amount may be zero on 4b',
        col2Bn: '4a-তে মোট পরিমাণ, আর 4b-তে করযোগ্য অংশ শূন্য (0) হতে পারে।',
      },
      {
        col1: 'Roth IRA qualified distribution',
        col2: 'Gross may show on 4a, taxable amount may be zero',
        col2Bn: '4a-তে মোট পরিমাণ থাকতে পারে, করযোগ্য অংশ শূন্য (0) হতে পারে।',
      },
      {
        col1: 'Early IRA distribution',
        col2: 'Report on 4a/4b; penalty may apply separately on Schedule 2/Form 5329',
        col2Bn: '4a/4b-তে রিপোর্ট হবে; আলাদাভাবে Schedule 2 / Form 5329-এ পেনাল্টি লাগতে পারে।',
      },
      {
        col1: '(QCD)',
        col2: 'A Qualified Charitable Distribution (QCD) allows individuals 70½ and older to transfer up to $111,000 annually from their IRA directly to a qualified charity tax-free. It lowers your Adjusted Gross Income (AGI) and satisfies Required Minimum Distributions (RMDs) without adding to your taxable income.',
        col2Bn: '৭০.৫ বছর বা তদূর্ধ্ব বয়সীরা IRA থেকে বছরে সর্বোচ্চ $111,000 সরাসরি অনুমোদিত চ্যারিটিতে করমুক্তভাবে স্থানান্তর করতে পারেন; এতে AGI বাড়ে না ও RMD পূরণ হয়।',
      },
    ],
    termNotes: [
      {
        term: 'Rollover vs. Roth Conversion vs. QCD (Line 4c)',
        meaningEn:
          'A Rollover moves funds tax-free (4b = $0) between similar retirement accounts (must finish within 60 days if indirect). A Roth Conversion moves pre-tax Traditional IRA funds into a Roth IRA (taxable on 4b now). A QCD (age 70½+) sends up to $111,000 straight to charity tax-free.',
        meaningBn:
          'এক IRA থেকে অন্যটিতে স্থানান্তর হলো Rollover (4b = $0)। Traditional IRA থেকে Roth-এ নিলে Conversion (এখনই ট্যাক্স দিতে হয়)। আর ৭০.৫+ বয়সে সরাসরি চ্যারিটিতে দিলে তা করমুক্ত QCD।',
      },
      {
        term: 'Backdoor Roth & Form 8606 (Pro-Rata Rule)',
        meaningEn:
          'If a taxpayer made nondeductible Traditional IRA contributions (Basis), Form 8606 MUST track basis every year and calculate taxable conversion amounts using the Dec 31 Pro-Rata balance across all Traditional/SEP/SIMPLE IRAs.',
        meaningBn:
          'আগে ট্যাক্স দিয়ে রাখা টাকা (Nondeductible Basis) IRA-তে থাকলে Form 8606 ছাড়া হিসাব করলে দ্বিগুণ ট্যাক্স পড়ে যেতে পারে; ৩১ ডিসেম্বরের মোট ব্যালেন্স ধরে Pro-Rata হিসাব হয়।',
      },
      {
        term: 'Early Distribution Penalty (Age < 59½ — Form 5329)',
        meaningEn:
          'Taking money out before age 59½ (1099-R Box 7 Code 1) triggers regular income tax on 4b PLUS an extra 10% penalty on Form 5329 / Schedule 2 unless an exception applies.',
        meaningBn:
          '৫৯.৫ বছর বয়সের আগে IRA তুললে (1099-R Code 1) সাধারণ আয়করের পাশাপাশি Form 5329-এর মাধ্যমে বাড়তি ১০% পেনাল্টি দিতে হয় (বিশেষ ছাড় না থাকলে)।',
      },
    ],
  },
  {
    id: 'line-5',
    lineNumber: 'Line 5',
    titleEn: 'Line 5 — Pensions and annuities',
    titleBn: 'লাইন ৫ — পেনশন ও অ্যানুইটি (Pensions and Annuities)',
    introEn: 'Report 401(k), 403(b), pension, and annuity distributions from Form 1099-R.',
    introBn: '401(k), 403(b), পেনশন এবং অ্যানুইটি থেকে পাওয়া আয় Form 1099-R অনুযায়ী এখানে বসে।',
    subLines: [
      {
        id: '5a',
        line: '5a',
        whatToReport: 'Total pensions and annuities',
        explanationEn: 'Gross pension/annuity/401(k)/403(b) distribution.',
        explanationBn: 'পেনশন, অ্যানুইটি, 401(k) বা 403(b) থেকে প্রাপ্ত মোট (Gross) পরিমাণ। এটি Line 9-এ সরাসরি যোগ হয় না।',
        exampleEn:
          'Retired school teacher Mrs. Thompson brings a Form 1099-R from her 403(b) plan showing Gross Distribution = $30,000 (and Taxable Amount = $27,000 because $3,000 was already after-tax). Line 5a shows the gross $30,000.',
        exampleBn:
          'উদাহরণ: অবসরপ্রাপ্ত শিক্ষিকা Mrs. Thompson তাঁর 403(b) প্ল্যানের Form 1099-R নিয়ে এসেছেন যেখানে মোট (Gross) $30,000 এবং করযোগ্য $27,000 লেখা আছে। তখন Line 5a-তে মোট $30,000 বসবে।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '5b',
        line: '5b',
        whatToReport: 'Taxable amount',
        explanationEn: 'Taxable portion only.',
        explanationBn: 'প্রাপ্ত পেনশন বা অ্যানুইটির কেবল করযোগ্য অংশ এখানে বসে এবং এটি Line 9-এ যোগ হয়।',
        exampleEn:
          'From Mrs. Thompson’s same 1099-R ($30,000 gross, $27,000 taxable): Only the $27,000 taxable portion goes on Line 5b and flows into Line 9.',
        exampleBn:
          'উদাহরণ: Mrs. Thompson-এর ওই একই 1099-R থেকে শুধুমাত্র করযোগ্য $27,000 অংশটুকু Line 5b-তে বসবে এবং Line 9-এ যোগ হবে।',
        flowsInto: 'Line 9',
      },
      {
        id: '5c',
        line: '5c Checkboxes',
        whatToReport: '1 Rollover / 2 PSO',
        explanationEn:
          '1 Rollover: Check this box if you rolled over the entire distribution into an eligible retirement plan (like an IRA) or directly converted it into a Roth IRA. Write the word "Rollover" next to line 5b. 2 PSO: Check this box if you are a retired Public Safety Officer and utilized the IRS Healthcare Insurance Premium Exclusion for first responders.',
        explanationBn:
          '১. Rollover: পুরো টাকা অনুমোদিত রিটায়ারমেন্ট প্ল্যানে (যেমন IRA) Rollover করলে বা সরাসরি Roth IRA-তে Convert করলে এই বক্সে টিক দিন এবং Line 5b-এর পাশে "Rollover" লিখুন। ২. PSO: অবসরপ্রাপ্ত Public Safety Officer হয়ে ফার্স্ট রেসপন্ডার হেলথকেয়ার ইন্স্যুরেন্স প্রিমিয়াম এক্সক্লুশন ব্যবহার করলে এই বক্সে টিক দিন।',
        exampleEn:
          'Example 1: Client left a job and rolled over the entire $40,000 from their 401(k) into an IRA -> 5a = $40,000, 5b = $0, check "1 Rollover" on 5c and write "Rollover" next to 5b. Example 2: A retired police officer (Public Safety Officer) used the IRS Healthcare Insurance Premium Exclusion -> check "2 PSO" on 5c.',
        exampleBn:
          'উদাহরণ ১: চাকরি ছেড়ে 401(k)-এর পুরো $40,000 একটি IRA-তে Rollover করলে -> 5a = $40,000, 5b = $0, 5c-তে "1 Rollover" চেক করে 5b-এর পাশে "Rollover" লিখবেন। উদাহরণ ২: অবসরপ্রাপ্ত পুলিশ অফিসার স্বাস্থ্য বীমা প্রিমিয়াম এক্সক্লুশন ব্যবহার করলে 5c-তে "2 PSO" চেক করবেন।',
        flowsInto: 'Checkbox / Election',
      },
    ],
    commonDocuments: [
      {
        document: 'Form 1099-R',
        use: '401(k), 403(b), pension, and annuity distributions',
        useBn: '401(k), 403(b), পেনশন এবং অ্যানুইটি আয়ের ফর্ম',
      },
    ],
    extraTableTitle: 'Income Types Reported on Line 5a/5b',
    extraTableColumns: ['Income type', 'Usually reported here'],
    extraTableRows: [
      { col1: '401(k) distribution', col2: 'Line 5a/5b', col2Bn: 'Line 5a/5b-তে বসে' },
      { col1: '403(b) distribution', col2: 'Line 5a/5b', col2Bn: 'Line 5a/5b-তে বসে' },
      { col1: 'Pension income', col2: 'Line 5a/5b', col2Bn: 'Line 5a/5b-তে বসে' },
      { col1: 'Annuity income', col2: 'Line 5a/5b', col2Bn: 'Line 5a/5b-তে বসে' },
    ],
    termNotes: [
      {
        term: '401(k) / 403(b) vs. Pension vs. Annuity',
        meaningEn:
          '401(k) (private company) and 403(b) (schools/nonprofits) are workplace savings plans; Pensions are guaranteed employer retirement payouts; Annuities are insurance contracts paying periodic income—ALL report distributions via 1099-R on Lines 5a/5b.',
        meaningBn:
          'বেসরকারি চাকরির 401(k), স্কুল/ননপ্রফিটের 403(b), সরকারি/কর্পোরেট পেনশন এবং অ্যানুইটি—এই সবগুলোর 1099-R রিটার্নের Line 5a/5b-তেই বসে।',
      },
      {
        term: 'After-Tax Cost Basis (Simplified Method)',
        meaningEn:
          'If an employee already paid taxes on part of their pension/annuity contributions (shown in 1099-R Box 5), that after-tax basis comes back tax-free over time using the IRS Simplified Method worksheet, making 5b smaller than 5a.',
        meaningBn:
          'চাকরি জীবনে কর্মচারী নিজের কর-পরবর্তী টাকা জমা দিয়ে থাকলে (1099-R Box 5), পেনশন তোলার সময় সেই অংশটুকু বাদ দিয়ে কম অঙ্ক Line 5b-তে করযোগ্য হয়।',
      },
      {
        term: 'Line 5c Checkboxes: Rollover vs. PSO Exclusion',
        meaningEn:
          'Check Rollover when moving a 401(k) into an IRA/Roth IRA (write "Rollover" beside 5b). Check PSO if an eligible retired Public Safety Officer (police, firefighter, chaplain) excludes up to $3,000 of health/long-term-care premiums.',
        meaningBn:
          '401(k) সরাসরি IRA-তে নিলে Rollover বক্সে টিক দিন। আর অবসরপ্রাপ্ত পুলিশ/ফায়ারফাইটাররা স্বাস্থ্য বীমার প্রিমিয়ামে সর্বোচ্চ $3,000 ছাড় নিলে PSO (5c) বক্সে টিক দেবেন।',
      },
    ],
  },
  {
    id: 'line-6',
    lineNumber: 'Line 6',
    titleEn: 'Line 6 — Social Security benefits',
    titleBn: 'লাইন ৬ — সোশ্যাল সিকিউরিটি সুবিধা (Social Security Benefits)',
    introEn: 'Report total benefits from Form SSA-1099 on 6a and the calculated taxable portion on 6b.',
    introBn: 'Form SSA-1099 থেকে প্রাপ্ত মোট সোশ্যাল সিকিউরিটি 6a-তে এবং করযোগ্য অংশ 6b-তে বসে।',
    subLines: [
      {
        id: '6a',
        line: '6a',
        whatToReport: 'Total Social Security benefits',
        explanationEn: 'Gross Social Security benefits from SSA-1099.',
        explanationBn: 'Form SSA-1099-এ থাকা মোট (Gross) সোশ্যাল সিকিউরিটি ভাতার পরিমাণ। এটি সরাসরি Line 9-এ যোগ হয় না।',
        exampleEn:
          'Client Mrs. Rose brings her Form SSA-1099 showing $20,000 in gross Social Security benefits received during 2026 -> Enter SSA-1099 in ProSeries so $20,000 appears on Line 6a.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট মিসেস রোজের Form SSA-1099-এ ২০২৬ সালে মোট প্রাপ্ত সোশ্যাল সিকিউরিটি $20,000 লেখা আছে -> এটি Line 6a-তে বসবে।',
        flowsInto: 'Reported Only (Not Added)',
      },
      {
        id: '6b',
        line: '6b',
        whatToReport: 'Taxable Social Security amount',
        explanationEn: 'Taxable portion based on income calculation.',
        explanationBn: 'করদাতার অন্যান্য আয় এবং Filing status-এর ওপর ভিত্তি করে হিসাবকৃত করযোগ্য অংশ (0%, up to 50%, বা up to 85%) এখানে বসে এবং Line 9-এ যোগ হয়।',
        exampleEn:
          'Suppose Mrs. Rose’s Form SSA-1099 shows $20,000 on Line 6a. Here 50% of $20,000 = $10,000 (max for moderate income), and 85% of $20,000 = $17,000 (max for higher income): (1) Low other income (0% taxable) -> Line 6b = $0. (2) Moderate other income (Up to 50% taxable) -> Line 6b can be anything from $1 up to $10,000 max (for example, $7,500 or the full 50% = $10,000). (3) Higher other income (Up to 85% taxable) -> Line 6b can be up to $17,000 max (for example, $14,000 or the full 85% = $17,000). In ProSeries, you enter SSA-1099 ($20,000) and the software calculates the exact Line 6b figure.',
        exampleBn:
          'উদাহরণ (ধরুন SSA-1099 অনুযায়ী 6a = $20,000; এর ৫০% = $10,000 এবং ৮৫% = $17,000): ১) Low other income (0% taxable) -> 6b = $0। ২) Moderate income (Up to 50% taxable) -> এর মানে সর্বোচ্চ ৫০% ($10,000) পর্যন্ত করযোগ্য হতে পারে; আয়ের হিসাব অনুযায়ী ProSeries বের করে 6b-তে $7,500 বা সর্বোচ্চ $10,000 বসাবে ($10,000-এর বেশি নয়)। ৩) Higher income (Up to 85% taxable) -> সর্বোচ্চ ৮৫% ($17,000) পর্যন্ত করযোগ্য হতে পারে; 6b-তে $14,000 বা সর্বোচ্চ $17,000 বসবে ($17,000-এর বেশি নয়)।',
        flowsInto: 'Line 9',
      },
      {
        id: '6c',
        line: '6c-Checkbox (Lump-Sum Election)',
        whatToReport: 'Lump-Sum Election',
        explanationEn:
          'Check this box only if you received a lump-sum payment of past-due Social Security benefits and elected to treat them as though they were received in the prior year(s) to which they apply.',
        explanationBn:
          'আগের বছরের বকেয়া সোশ্যাল সিকিউরিটি টাকা একসাথে (Lump-sum) পেয়ে থাকলে এবং সেগুলোকে যে আগের বছরের প্রাপ্য সেই বছরের আয় হিসেবে গণ্য করার নির্বাচন করলে এই বক্সে টিক দেবেন।',
        exampleEn:
          'Client waited two years for disability/Social Security approval and finally received a $9,000 lump-sum payment in 2026 for 2024–2025 past-due benefits. They elect to calculate tax as if received in those prior years -> Check Box 6c.',
        exampleBn:
          'উদাহরণ: একজন ক্লায়েন্ট ২০২৪-২০২৫ সালের বকেয়া সোশ্যাল সিকিউরিটি বাবদ একসাথে $9,000 Lump-sum পেয়েছেন ২০২৬ সালে। তিনি যদি এটি আগের বছরগুলোর আয় হিসেবে হিসাব করার নির্বাচন করেন, তবে Box 6c-তে টিক দেবেন।',
        flowsInto: 'Checkbox / Election',
      },
      {
        id: '6d',
        line: '6d-Checkbox (Married Filing Separately)',
        whatToReport: 'Married Filing Separately',
        explanationEn:
          'Check this box only if you are married filing separately and lived apart from your spouse for the entire tax year.',
        explanationBn:
          'আপনি যদি Married Filing Separately (MFS) হন এবং পুরো ট্যাক্স বছর জুড়ে স্বামী বা স্ত্রীর থেকে আলাদা বসবাস করে থাকেন, তবেই এই বক্সে টিক দেবেন।',
        exampleEn:
          'Client is legally married, files Married Filing Separately (MFS), and lived in a separate home apart from their spouse for all 12 months of 2026 -> Check Box 6d.',
        exampleBn:
          'উদাহরণ: একজন ক্লায়েন্ট বিবাহিত কিন্তু Married Filing Separately (MFS) ফাইল করছেন এবং ২০২৬ সালের পুরো ১২ মাসই স্বামী/স্ত্রী থেকে আলাদা বাসায় বসবাস করেছেন -> তবে Box 6d-তে টিক দেবেন।',
        flowsInto: 'Checkbox / Election',
      },
    ],
    commonDocuments: [
      {
        document: 'Form SSA-1099',
        use: 'Gross Social Security benefits',
        useBn: 'মোট সোশ্যাল সিকিউরিটি সুবিধার ফর্ম',
      },
    ],
    extraTableTitle: 'Social Security benefits may be:',
    extraTableColumns: ['Result', 'Meaning'],
    extraTableRows: [
      {
        col1: '0% taxable',
        col2: 'Low other income — If 6a = $20,000 (0% = $0) -> Exact $0 goes on 6b.',
        col2Bn:
          'অন্যান্য আয় কম হলে সম্পূর্ণ করমুক্ত। 6a = $20,000 হলে (২০,০০০-এর ০% = $0) -> 6b-তে বসবে $0।',
      },
      {
        col1: 'Up to 50% taxable',
        col2: 'Moderate income — If 6a = $20,000, 50% of $20,000 = $10,000 max ceiling. Depending on the income calculation, 6b can be $1 to $10,000 (e.g., if 50% applies, 6b = $10,000; if lower, e.g., $7,500).',
        col2Bn:
          'মাঝারি আয় হলে সর্বোচ্চ ৫০% পর্যন্ত করযোগ্য। 6a = $20,000 হলে ৫০% = $10,000 (এটি সর্বোচ্চ সীমা)। হিসাব অনুযায়ী 6b-তে $10,000 বা তার কম (যেমন $7,500) বসবে, কিন্তু $10,000-এর বেশি কখনো নয়।',
      },
      {
        col1: 'Up to 85% taxable',
        col2: 'Higher income — If 6a = $20,000, 85% of $20,000 = $17,000 max ceiling. Depending on the income calculation, 6b can be up to $17,000 (e.g., if full 85% applies, 6b = $17,000; never $20,000).',
        col2Bn:
          'বেশি আয় হলে সর্বোচ্চ ৮৫% পর্যন্ত করযোগ্য। 6a = $20,000 হলে ৮৫% = $17,000 (এটি সর্বোচ্চ সীমা)। হিসাব অনুযায়ী 6b-তে $17,000 বা তার কাছাকাছি (যেমন $14,000) বসবে, কিন্তু পুরো $20,000 কখনো নয়।',
      },
    ],
    chefsInsight: {
      en: 'Do not manually assume 85% taxable for every client. It depends on filing status and other income.',
      bn: 'প্রতিটি ক্লায়েন্টের জন্য ম্যানুয়ালি ৮৫% করযোগ্য ধরে নেবেন না। এটি Filing status এবং অন্যান্য আয়ের ওপর নির্ভর করে।',
    },
    termNotes: [
      {
        term: 'Provisional Income (0% / 50% / 85% Taxability Tiers)',
        meaningEn:
          'IRS checks: AGI (excluding SS) + Tax-Exempt Interest (2a!) + Half (50%) of SSA-1099 benefits. Depending on base thresholds ($25,000 Single / $32,000 MFJ), Social Security is either 0%, up to 50%, or at most 85% taxable—NEVER 100%.',
        meaningBn:
          'সোশ্যাল সিকিউরিটি কত % করযোগ্য হবে তা নির্ভর করে অন্যান্য আয় + করমুক্ত সুদ (2a) + অর্ধেক SS আয়ের ওপর। এটি ০%, সর্বোচ্চ ৫০% বা সর্বোচ্চ ৮৫% পর্যন্ত করযোগ্য হতে পারে—কখনোই ১০০% নয়।',
      },
      {
        term: 'Box 6d MFS Trap (Lived With Spouse vs. Lived Apart)',
        meaningEn:
          'Married Filing Separately taxpayers who lived with their spouse ANY time during the year generally have a $0 threshold—meaning up to 85% of SS becomes immediately taxable. Only if you lived apart ALL 12 months can you check Box 6d for regular thresholds.',
        meaningBn:
          'MFS ফাইল করলে এবং বছরের কোনো সময়ও স্বামী/স্ত্রীর সাথে থাকলে সাধারণত প্রথম ডলার থেকেই ৮৫% পর্যন্ত SS করযোগ্য হয়ে যায়! পুরো বছর আলাদা থাকলে তবেই Box 6d চেক করা যায়।',
      },
      {
        term: 'Lump-Sum Election (Box 6c)',
        meaningEn:
          'If a back-pay disability/SS check pushes this year’s income abnormally high, Box 6c lets you recalculate taxes as if each year’s portion had been received in its earlier tax year (never amending prior returns, just lowering current-year tax).',
        meaningBn:
          'আগের কয়েক বছরের বকেয়া SS একসাথে পাওয়ায় এ বছরের ট্যাক্স বেড়ে গেলে Box 6c দিয়ে আগের বছরের রেট অনুযায়ী এ বছরের ট্যাক্স কমানোর হিসাব করা যায় (আগের রিটার্ন সংশোধন করতে হয় না)।',
      },
    ],
  },
  {
    id: 'line-7',
    lineNumber: 'Line 7',
    titleEn: 'Line 7 — Capital gain or loss',
    titleBn: 'লাইন ৭ — মূলধনী লাভ বা ক্ষতি (Capital Gain or Loss)',
    introEn:
      'If the taxpayer has a net capital loss, generally only up to $3,000 can reduce ordinary income per year, or $1,500 if married filing separately. Remaining loss carries forward.',
    introBn:
      'সম্পদ বা বিনিয়োগ বিক্রির লাভ-ক্ষতি এখানে বসে। নিট ক্যাপিটাল লস হলে সাধারণত বছরে সর্বোচ্চ $3,000 (বা Married Filing Separately হলে $1,500) সাধারণ আয় থেকে কমানো যায়; বাকি ক্ষতি পরবর্তী বছরে Carry forward হয়।',
    subLines: [
      {
        id: '7a',
        line: '7a',
        whatToReport: 'Capital gain or loss',
        explanationEn:
          'Net capital gain or loss from Schedule D, or direct capital gain amount if Schedule D is not required.',
        explanationBn:
          'Schedule D থেকে আসা নিট ক্যাপিটাল গেইন বা লস, অথবা Schedule D প্রয়োজন না হলে সরাসরি ক্যাপিটাল গেইনের পরিমাণ এখানে বসে এবং Line 9-এ যোগ/বিয়োগ হয়।',
        exampleEn:
          'Gain Example: Client sold stocks and crypto (Form 8949 / Schedule D) for a net gain of +$4,500 -> Line 7a = $4,500. Loss Example: Client bought ETFs for $10,000 and sold them for $2,000 (net loss = -$8,000). If Single/MFJ, only -$3,000 goes on Line 7a this year and $5,000 carries forward. If MFS, only -$1,500 goes on Line 7a this year and $6,500 carries forward.',
        exampleBn:
          'উদাহরণ: লাভ হলে—স্টক ও ক্রিপ্টো বিক্রিতে নিট +$4,500 লাভ হলে Line 7a = $4,500। লস হলে—$10,000-এর ETF $2,000-এ বিক্রি করে -$8,000 লোকসান হলে, Single/MFJ-এর ক্ষেত্রে এ বছর Line 7a-তে সর্বোচ্চ -$3,000 কমবে ও বাকি $5,000 পরের বছরে carry forward হবে (আর MFS হলে এ বছর -$1,500 ও বাকি $6,500 carry forward হবে)।',
        flowsInto: 'Line 9',
      },
      {
        id: '7b',
        line: '7b',
        whatToReport: 'Checkboxes',
        explanationEn:
          'Used for Schedule D not required or child’s capital gain/loss situations.',
        explanationBn:
          'Schedule D প্রয়োজন না হলে অথবা সন্তানের ক্যাপিটাল গেইন/লস সংক্রান্ত পরিস্থিতিতে এই চেকবক্সগুলো ব্যবহৃত হয়।',
        exampleEn:
          'Client only had a mutual fund capital gain distribution where Schedule D is not required (direct reporting), or is reporting a child’s capital gain/loss situation -> Check the applicable box on Line 7b.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্টের শুধু মিউচুয়াল ফান্ডের capital gain distribution ছিল যেখানে Schedule D লাগছে না, অথবা সন্তানের capital gain/loss-এর পরিস্থিতি রয়েছে—তখন Line 7b-এর প্রযোজ্য বক্সে টিক দিতে হয়।',
        flowsInto: 'Checkbox / Election',
      },
    ],
    extraTableTitle: 'Common items reported through line 7:',
    extraTableColumns: ['Item', 'Usually related form'],
    extraTableRows: [
      { col1: 'Stock sales', col2: 'Form 8949 / Schedule D', col2Bn: 'Form 8949 / Schedule D' },
      { col1: 'Mutual fund sales', col2: 'Form 8949 / Schedule D', col2Bn: 'Form 8949 / Schedule D' },
      { col1: 'ETF sales', col2: 'Form 8949 / Schedule D', col2Bn: 'Form 8949 / Schedule D' },
      { col1: 'Crypto sales', col2: 'Form 8949 / Schedule D', col2Bn: 'Form 8949 / Schedule D' },
      { col1: 'Sale of second home', col2: 'Form 8949 / Schedule D', col2Bn: 'Form 8949 / Schedule D' },
      {
        col1: 'Capital gain distributions',
        col2: 'Schedule D or direct reporting depending on facts',
        col2Bn: 'পরিস্থিতি অনুযায়ী Schedule D বা সরাসরি রিপোর্টিং',
      },
    ],
    termNotes: [
      {
        term: 'Short-Term vs. Long-Term Holding Period',
        meaningEn:
          'Assets held 1 year or less produce Short-Term gains (taxed at higher ordinary income brackets). Assets held MORE than 1 year (1 year + 1 day minimum) qualify for favorable Long-Term capital gain rates (0%, 15%, or 20%).',
        meaningBn:
          '১ বছর বা কম সময় ধরে রেখে বিক্রি করলে Short-Term লাভ (সাধারণ ব্র্যাকেটে বেশি ট্যাক্স)। ১ বছর ১ দিন+ ধরে রাখলে Long-Term রেটে (০%, ১৫%, বা ২০%) কম ট্যাক্স লাগে।',
      },
      {
        term: '$3,000 ($1,500 MFS) Capital Loss Limit & Carryforward',
        meaningEn:
          'Capital losses first offset capital gains dollar-for-dollar. If net loss remains, you deduct at most $3,000 ($1,500 if MFS) per year against wages/other income, carrying unused loss forward indefinitely.',
        meaningBn:
          'মূলধনী লোকসান আগে অন্য মূলধনী লাভের সাথে কাটাকাটি হয়। এরপরও নেট লস থাকলে বছরে সর্বোচ্চ $3,000 (MFS হলে $1,500) সাধারণ আয় থেকে কমানো যায়; বাকিটা আজীবন পরের বছরে নিয়ে যাওয়া যায়।',
      },
      {
        term: 'Wash Sale Rule (30 Days Before or After)',
        meaningEn:
          'You cannot claim a capital loss deduction if you buy the same or a substantially identical stock/security within 30 days BEFORE or 30 days AFTER selling at a loss (a 61-day window); the disallowed loss shifts into the new basis.',
        meaningBn:
          'কোনো স্টক লোকসানে বিক্রির ৩০ দিন আগে বা ৩০ দিন পরের মধ্যে একই স্টক আবার কিনলে সেই লস ওই বছর বাদ দেওয়া যায় না (Wash Sale)—লসটি নতুন শেয়ারের ক্রয়মূল্যে যুক্ত হয়।',
      },
    ],
  },
  {
    id: 'line-8',
    lineNumber: 'Line 8',
    titleEn: 'Line 8 — Additional income from Schedule 1',
    titleBn: 'লাইন ৮ — শিডিউল ১ থেকে অতিরিক্ত আয় (Additional Income from Schedule 1)',
    introEn:
      'This includes business income, rental income, K-1 income, unemployment, gambling income, cancellation of debt, and other income. The 2026 Schedule 1 is titled Additional Income and Adjustments to Income and Part I is for additional income.',
    introBn:
      'এতে ব্যবসা, বাড়িভাড়া (Rental), K-1 আয়, বেকার ভাতা (Unemployment), জুয়া/লটারি (Gambling), ঋণ মওকুফ (Cancellation of debt) এবং অন্যান্য আয় অন্তর্ভুক্ত থাকে। ২০২৬ সালের Schedule 1-এর Part I হলো Additional Income-এর জন্য।',
    subLines: [
      {
        id: '8',
        line: '8',
        whatToReport: 'Schedule 1, line 10',
        explanationEn: 'This is where additional income from Schedule 1 Part I flows into Form 1040.',
        explanationBn:
          'Schedule 1-এর Part I (Line 10)-এর মোট অতিরিক্ত আয় সরাসরি Form 1040-এর Line 8-এ আসে এবং Line 9-এ যোগ হয়। (মনে রাখুন: 1099-NEC কন্ট্রাক্টর আয় Schedule C -> Schedule 1 line 3 -> হয়ে এই Line 8-এ আসে)।',
        exampleEn:
          'Client Ashley worked as an independent contractor and got Form 1099-NEC with $15,000 net business profit on Schedule C (flows to Schedule 1 line 3). She also received $2,000 unemployment and $500 gambling winnings (W-2G). Schedule 1 Part I adds them up to Line 10 = $17,500 -> Flows into Form 1040 Line 8.',
        exampleBn:
          'উদাহরণ: ক্লায়েন্ট Ashley কন্ট্রাক্টর হিসেবে কাজ করে 1099-NEC পেয়েছেন যার Schedule C নিট লাভ $15,000 (Schedule 1 line 3-এ যায়)। পাশাপাশি তাঁর $2,000 unemployment এবং $500 gambling আয় (W-2G) ছিল। Schedule 1 Part I (Line 10)-এ মোট $17,500 হয়ে Form 1040-এর Line 8-এ বসবে (Line 1a-তে নয়!)।',
        flowsInto: 'Line 9',
      },
    ],
    termNotes: [
      {
        term: 'Schedule 1 Part I (Additional Income → Line 8) vs. Part II (Adjustments → Line 10)',
        meaningEn:
          'Schedule 1 has TWO separate halves: Part I adds extra income (business, rental, K-1, unemployment, gambling) onto Form 1040 Line 8. Part II subtracts above-the-line adjustments onto Form 1040 Line 10.',
        meaningBn:
          'Schedule 1-এর দুটি অংশ: Part I-এর বাড়তি আয় (ব্যবসা, ভাড়া, K-1, জুয়া) যায় 1040 Line 8-এ। আর Part II-এর ছাড় (Adjustments) যায় 1040 Line 10-এ।',
      },
      {
        term: 'Why 1099-NEC Never Goes on Form 1040 Line 1a',
        meaningEn:
          'Independent contractor pay (1099-NEC) goes to Schedule C first so business expenses reduce profit, and Schedule SE calculates 15.3% self-employment tax—then net profit flows via Schedule 1 Line 3 into Form 1040 Line 8.',
        meaningBn:
          'ফ্রিল্যান্সিং/কন্ট্রাক্টর আয় (1099-NEC) সরাসরি Line 1a-তে দিলে ব্যবসায়িক খরচ বাদ দেওয়া যায় না ও SE ট্যাক্স মিস হয়—তাই এটি Schedule C ও Schedule 1 হয়ে Line 8-এ আসে।',
      },
    ],
  },
  {
    id: 'line-9',
    lineNumber: 'Line 9',
    titleEn: 'Line 9 — Total income',
    titleBn: 'লাইন ৯ — সর্বমোট আয় (Total Income)',
    introEn: 'This is the taxpayer’s total income before adjustments.',
    introBn: 'এটি করদাতার Adjustments বাদ দেওয়ার পূর্বের সর্বমোট আয় (Total income before adjustments)।',
    formulaEn: 'Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8',
    subLines: [
      {
        id: '9',
        line: '9',
        whatToReport: 'Total income',
        explanationEn: 'Add lines 1z, 2b, 3b, 4b, 5b, 6b, 7a, and 8.',
        explanationBn:
          'কেবলমাত্র Line 1z, 2b, 3b, 4b, 5b, 6b, 7a এবং 8 যোগ করে Line 9 বের করা হয়। (সতর্কতা: 1i, 2a, 3a, 4a, 5a, 6a কখনোই এই যোগফলে সরাসরি যোগ করা যাবে না)।',
        exampleEn:
          'Full Client Return Check: 1a W-2 ($50,000) + 1c Tips ($1,000) = 1z ($51,000) [1i combat $5,000 excluded] + 2b Taxable interest ($500) [2a $200 excluded] + 3b Ordinary div ($1,500) [3a $1,000 already inside 3b] + 4b Taxable IRA ($0) [4a rollover $4,000] + 5b Pension ($6,000) + 6b Taxable SS ($0) + 7a Capital loss (-$2,000) + 8 Sch 1 ($10,000) = $67,000 on Line 9.',
        exampleBn:
          'উদাহরণ: ১) 1z ($51,000) + ২) 2b ($500) + ৩) 3b ($1,500) + ৪) 4b ($0) + ৫) 5b ($6,000) + ৬) 6b ($0) + ৭) 7a (-$2,000) + ৮) Line 8 ($10,000) = $67,000। এখানে 1i, 2a, 3a, 4a, 6a কোনোটিই আলাদাভাবে যোগ হয়নি।',
        flowsInto: 'Line 9',
      },
    ],
    termNotes: [
      {
        term: 'Informational "a" Lines Excluded from Line 9 Sum',
        meaningEn:
          'Only lines 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 add into Form 1040 Line 9 Total Income. Lines 1i (Combat Pay), 2a (Tax-Exempt Interest), 3a (Qualified Dividends), 4a, 5a, and 6a (Gross amounts) are reported for tracking/rate checks only.',
        meaningBn:
          'Line 9-এর যোগফলে কেবল 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 বসে। 1i, 2a, 3a, 4a, 5a ও 6a শুধু তথ্য ও হিসাবের জন্য থাকে—যোগফলে নয়!',
      },
      {
        term: 'Line 9 (Total Income) → Line 11 (AGI)',
        meaningEn:
          'Line 9 is Total Income BEFORE subtracting Schedule 1 Part II Adjustments (Line 10). Total Income (Line 9) minus Adjustments (Line 10) equals Adjusted Gross Income (Line 11a).',
        meaningBn:
          'Line 9 হলো মোট আয় (Total Income)। এখান থেকে Line 10 (Schedule 1 Part II Adjustments) বিয়োগ করলে পাওয়া যায় চূড়ান্ত AGI (Line 11a)।',
      },
    ],
  },
];
