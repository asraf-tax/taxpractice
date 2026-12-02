export interface PracticeQA {
  id: string;
  session: 'Sessions 01–03' | 'Session 05' | 'Session 04' | 'Schedule 1' | 'Payroll' | 'Form 1040 & IRS';
  topicTag: string;
  questionEn: string;
  questionBn: string;
  options: {
    label: string;
    textEn: string;
    textBn: string;
  }[];
  correctIndex: number;
  isMultiSelect?: boolean;
  correctIndices?: number[];
  answerEn: string;
  answerBn: string;
  proSeriesTipEn: string;
  proSeriesTipBn: string;
}

export const PRACTICE_QA_LIST: PracticeQA[] = [
  {
    id: 'q1',
    session: 'Session 05',
    topicTag: 'Line 1a · Form W-2',
    questionEn:
      'Client Michael worked two jobs in 2026 and brings two Form W-2s. Store A Box 1 = $42,000 and Cafe B Box 1 = $11,500. Where do these wages go on Form 1040?',
    questionBn:
      'ক্লায়েন্ট Michael ২০২৬ সালে দুটি চাকরি করেছেন। Store A-এর W-2 Box 1 = $42,000 এবং Cafe B-এর W-2 Box 1 = $11,500। এগুলো Form 1040-এর কোন লাইনে যাবে?',
    options: [
      { label: 'A', textEn: 'Line 1a ($53,500)', textBn: 'Line 1a ($53,500)' },
      { label: 'B', textEn: 'Line 1a ($42,000) and Line 1b ($11,500)', textBn: 'Line 1a ($42,000) এবং Line 1b ($11,500)' },
      { label: 'C', textEn: 'Line 1h ($53,500)', textBn: 'Line 1h ($53,500)' },
      { label: 'D', textEn: 'Line 8 via Schedule 1', textBn: 'Schedule 1 হয়ে Line 8' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Line 1a ($53,500). Regular W-2 Box 1 wages from all W-2 jobs combine on Form 1040 Line 1a.',
    answerBn:
      'উত্তর: Line 1a ($53,500)। সবগুলো চাকরির Form W-2-এর Box 1-এর বেতন যোগ হয়ে Form 1040-এর Line 1a-তে বসে।',
    proSeriesTipEn: 'In ProSeries, enter both Form W-2s separately; the software sums Box 1 onto Line 1a.',
    proSeriesTipBn: 'ProSeries-এ দুটি W-2 আলাদাভাবে ইনপুট দেবেন; সফটওয়্যার অটো যোগ করে Line 1a-তে পাঠাবে।',
  },
  {
    id: 'q2',
    session: 'Session 05',
    topicTag: 'Line 1a · Missing W-2',
    questionEn:
      'Client worked at a shop until August 2026 but never received their Form W-2. What should the taxpayer do according to the sheet?',
    questionBn:
      'ক্লায়েন্ট আগস্ট ২০২৬ পর্যন্ত একটি দোকানে কাজ করলেও এখনো Form W-2 পাননি। শিট অনুযায়ী এখন করণীয় কী?',
    options: [
      { label: 'A', textEn: 'Report the pay on Line 1b as household wages', textBn: 'Line 1b-তে household wages হিসেবে বসানো' },
      { label: 'B', textEn: 'Contact the employer first; if still not received, use Form 4852', textBn: 'আগে নিয়োগকর্তার সাথে যোগাযোগ করা; তাতেও না পেলে Form 4852 ব্যবহার করা' },
      { label: 'C', textEn: 'Put the amount on Line 8 as other income', textBn: 'Line 8-এ other income হিসেবে বসানো' },
      { label: 'D', textEn: 'Skip reporting it until next year', textBn: 'পরের বছর পর্যন্ত রিপোর্ট না করা' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Contact the employer first. If still not received, they may need to use Form 4852 (Substitute for Form W-2).',
    answerBn:
      'উত্তর: প্রথমে Employer-এর সাথে যোগাযোগ করতে হবে। তাতেও W-2 না পেলে বিকল্প হিসেবে Form 4852 (Substitute for Form W-2) ব্যবহার করতে হবে।',
    proSeriesTipEn: 'Never put missing W-2 employee wages onto Schedule C or Line 1b.',
    proSeriesTipBn: 'W-2 না পেলেও কখনোই নিয়মিত চাকরির আয় Schedule C বা Line 1b-তে বসাবেন না।',
  },
  {
    id: 'q3',
    session: 'Session 05',
    topicTag: 'Line 1b · Household Wages',
    questionEn:
      'Client Sarah worked as a nanny and housekeeper for a family and earned $1,800. The homeowner did not issue a Form W-2. Which line should report this?',
    questionBn:
      'ক্লায়েন্ট Sarah এক পরিবারের বাসায় Nanny ও Housekeeper হিসেবে কাজ করে $1,800 পেয়েছেন, কিন্তু মালিক W-2 দেননি। এটি কোন লাইনে যাবে?',
    options: [
      { label: 'A', textEn: 'Line 1a', textBn: 'Line 1a' },
      { label: 'B', textEn: 'Line 1b', textBn: 'Line 1b' },
      { label: 'C', textEn: 'Line 1c', textBn: 'Line 1c' },
      { label: 'D', textEn: 'Line 1g', textBn: 'Line 1g' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Line 1b. Household employee wages not reported on Form W-2 (such as nanny or housekeeper pay without a W-2) go on Line 1b.',
    answerBn:
      'উত্তর: Line 1b। বাসার কাজ (Nanny/Housekeeper) করে W-2 ছাড়া পাওয়া মজুরি Line 1b-তে বসে।',
    proSeriesTipEn: 'Remember the hook: 1b = Basa / Babysitter without W-2.',
    proSeriesTipBn: 'মনে রাখার ট্রিক: 1b = বাসা বা Babysitter-এর আয় (W-2 ছাড়া)।',
  },
  {
    id: 'q4',
    session: 'Session 05',
    topicTag: 'Line 1c · Unreported Tips',
    questionEn:
      'A restaurant server brings a W-2 with Box 1 = $26,000, and tells you they also received $1,500 in cash tips that were NOT included in W-2 Box 1. How do you report this?',
    questionBn:
      'একজন ওয়েটারের W-2 Box 1-এ $26,000 আছে এবং তিনি জানান আরও $1,500 নগদ টিপস পেয়েছেন যা W-2 Box 1-এ নেই। কীভাবে রিপোর্ট করবেন?',
    options: [
      { label: 'A', textEn: '$26,000 on Line 1a and $1,500 on Line 1c', textBn: 'Line 1a-তে $26,000 এবং Line 1c-তে $1,500' },
      { label: 'B', textEn: '$27,500 total directly on Line 1a', textBn: 'মোট $27,500 সরাসরি Line 1a-তে' },
      { label: 'C', textEn: '$1,500 on Line 8 (Schedule 1)', textBn: 'Line 8 (Schedule 1)-এ $1,500' },
      { label: 'D', textEn: 'Cash tips are not reported', textBn: 'ক্যাশ টিপস রিপোর্ট করতে হয় না' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: $26,000 on Line 1a and $1,500 on Line 1c. Tip income not included in W-2 Box 1 goes on Line 1c.',
    answerBn:
      'উত্তর: Line 1a-তে $26,000 এবং Line 1c-তে $1,500। W-2 Box 1-এ না আসা টিপসগুলো Line 1c-তে যায়।',
    proSeriesTipEn: 'In ProSeries, unreported cash tips feed into Line 1c so both 1a and 1c sum into Line 1z.',
    proSeriesTipBn: 'ProSeries-এ Unreported Tips এন্ট্রি করলে তা Line 1c-তে গিয়ে 1a-এর সাথে যোগ হয়ে 1z তৈরি করে।',
  },
  {
    id: 'q5',
    session: 'Session 05',
    topicTag: 'Line 1d · Medicaid Waiver',
    questionEn:
      'Client Emily received $12,000 as a care-provider from Medicaid waiver payments and did not receive a Form W-2. Which line applies?',
    questionBn:
      'ক্লায়েন্ট Emily কেয়ার-প্রোভাইডার হিসেবে W-2 ছাড়া $12,000 Medicaid waiver পেমেন্ট পেয়েছেন। কোন লাইন প্রযোজ্য?',
    options: [
      { label: 'A', textEn: 'Line 1d — taxability depends on facts', textBn: 'Line 1d — করযোগ্যতা পরিস্থিতির (facts) ওপর নির্ভর করে' },
      { label: 'B', textEn: 'Line 1a — always fully taxable', textBn: 'Line 1a — সবসময় পুরোপুরি করযোগ্য' },
      { label: 'C', textEn: 'Line 6a — Social Security benefits', textBn: 'Line 6a — সোশ্যাল সিকিউরিটি' },
      { label: 'D', textEn: 'Line 2a — tax-exempt interest', textBn: 'Line 2a — করমুক্ত সুদ' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Line 1d. Medicaid waiver payments not reported on W-2 go on Line 1d, and taxability depends on facts.',
    answerBn:
      'উত্তর: Line 1d। W-2 ছাড়া Medicaid waiver payments Line 1d-তে বসে এবং বাস্তব পরিস্থিতি অনুযায়ী করযোগ্যতা নির্ধারিত হয়।',
    proSeriesTipEn: 'Verify the care-provider facts in ProSeries before treating Medicaid waiver payments as taxable.',
    proSeriesTipBn: 'ProSeries-এ ইনপুটের আগে ক্লায়েন্টের care-provider সংক্রান্ত বাস্তব তথ্য (facts) যাচাই করবেন।',
  },
  {
    id: 'q6',
    session: 'Session 05',
    topicTag: 'Line 1e · Form 2441',
    questionEn:
      'Client David’s employer provided dependent care benefits for his child’s daycare. After completing Form 2441, $1,200 is determined to be taxable. Where does $1,200 go?',
    questionBn:
      'ক্লায়েন্ট David-এর অফিস সন্তানের ডে-কেয়ারের জন্য সুবিধা দিয়েছে। Form 2441 পূরণের পর $1,200 করযোগ্য বের হলো। এই $1,200 কোথায় বসবে?',
    options: [
      { label: 'A', textEn: 'Line 1f', textBn: 'Line 1f' },
      { label: 'B', textEn: 'Line 1e', textBn: 'Line 1e' },
      { label: 'C', textEn: 'Line 3C', textBn: 'Line 3C' },
      { label: 'D', textEn: 'Line 8', textBn: 'Line 8' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Line 1e. Taxable dependent care benefits usually come from Form 2441 and flow to Line 1e.',
    answerBn:
      'উত্তর: Line 1e। করযোগ্য dependent care benefits সাধারণত Form 2441 থেকে হিসাব হয়ে Line 1e-তে আসে।',
    proSeriesTipEn: 'Complete Form 2441 in ProSeries; any taxable dependent care benefit flows automatically to Line 1e.',
    proSeriesTipBn: 'ProSeries-এ Form 2441 পূরণ করলেই করযোগ্য অংশ অটো Line 1e-তে চলে যাবে।',
  },
  {
    id: 'q7',
    session: 'Session 05',
    topicTag: 'Line 1f · Form 8839',
    questionEn:
      'Client Jennifer received employer-provided adoption benefits after adopting a child, and Form 8839 calculates $2,500 as taxable. Which line receives this?',
    questionBn:
      'ক্লায়েন্ট Jennifer সন্তান দত্তক নেওয়ার পর অফিস থেকে adoption benefits পেয়েছেন এবং Form 8839 অনুযায়ী $2,500 করযোগ্য হয়েছে। এটি কোন লাইনে যাবে?',
    options: [
      { label: 'A', textEn: 'Line 1e', textBn: 'Line 1e' },
      { label: 'B', textEn: 'Line 1f', textBn: 'Line 1f' },
      { label: 'C', textEn: 'Line 1g', textBn: 'Line 1g' },
      { label: 'D', textEn: 'Line 1h', textBn: 'Line 1h' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Line 1f. Employer-provided adoption benefits usually come from Form 8839 and report on Line 1f.',
    answerBn:
      'উত্তর: Line 1f। Employer-provided adoption benefits সাধারণত Form 8839 থেকে আসে এবং Line 1f-তে বসে।',
    proSeriesTipEn: 'Hook: 1f = Family (Adoption via Form 8839).',
    proSeriesTipBn: 'মনে রাখার ট্রিক: 1f = Family (Form 8839-এর মাধ্যমে দত্তক)।',
  },
  {
    id: 'q8',
    session: 'Session 05',
    topicTag: 'Line 1g · Form 8919',
    questionEn:
      'Client Christopher worked fixed hours under a manager’s control earning $22,000, but the employer wrongly treated him as a contractor instead of an employee. Which form and line fix this?',
    questionBn:
      'ক্লায়েন্ট Christopher ম্যানেজারের অধীনে নির্দিষ্ট সময়ে কাজ করে $22,000 পেলেও মালিক তাঁকে ভুলভাবে contractor হিসেবে দেখিয়েছেন। এটি কোন ফর্ম ও লাইনে যাবে?',
    options: [
      { label: 'A', textEn: 'Schedule C -> Line 8', textBn: 'Schedule C -> Line 8' },
      { label: 'B', textEn: 'Form 8919 -> Line 1g', textBn: 'Form 8919 -> Line 1g' },
      { label: 'C', textEn: 'Form 4852 -> Line 1b', textBn: 'Form 4852 -> Line 1b' },
      { label: 'D', textEn: 'Form 8814 -> Line 3C', textBn: 'Form 8814 -> Line 3C' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Form 8919 -> Line 1g. Line 1g is used when a worker was treated as a contractor but should be an employee.',
    answerBn:
      'উত্তর: Form 8919 -> Line 1g। কর্মীকে contractor হিসেবে দেখানো হলেও প্রকৃতপক্ষে employee হওয়ার কথা থাকলে Form 8919 ব্যবহার করে Line 1g-তে বসানো হয়।',
    proSeriesTipEn: 'Contrast this with a genuine 1099-NEC contractor (who belongs on Schedule C -> Line 8).',
    proSeriesTipBn: 'আসল কন্ট্রাক্টর (Schedule C -> Line 8) আর ভুলভাবে দেখানো কর্মীর (Form 8919 -> Line 1g) পার্থক্য খেয়াল রাখবেন।',
  },
  {
    id: 'q9',
    session: 'Session 05',
    topicTag: 'Line 1i & 1z · Combat Pay',
    questionEn:
      'A military client has Line 1a = $40,000, Line 1c = $1,000, Line 1h = $500, and makes the nontaxable combat pay election of $15,000 on Line 1i. What is Line 1z?',
    questionBn:
      'একজন সামরিক ক্লায়েন্টের Line 1a = $40,000, Line 1c = $1,000, Line 1h = $500, এবং Line 1i-তে $15,000 nontaxable combat pay election আছে। Line 1z কত হবে?',
    options: [
      { label: 'A', textEn: '$56,500', textBn: '$56,500' },
      { label: 'B', textEn: '$41,500', textBn: '$41,500' },
      { label: 'C', textEn: '$40,000', textBn: '$40,000' },
      { label: 'D', textEn: '$55,000', textBn: '$55,000' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: $41,500 ($40,000 + $1,000 + $500). Line 1z is the total of lines 1a through 1h ONLY — Line 1i is NOT added into 1z.',
    answerBn:
      'উত্তর: $41,500 ($40,000 + $1,000 + $500)। Line 1z-এ কেবল 1a থেকে 1h যোগ হয়—Line 1i যোগ হয় না।',
    proSeriesTipEn: 'Verify on Form 1040 review that Line 1i is excluded from Line 1z.',
    proSeriesTipBn: 'Form 1040 Review করার সময় নিশ্চিত করবেন যেন 1i-এর টাকা 1z-এ যোগ না হয়।',
  },
  {
    id: 'q10',
    session: 'Session 05',
    topicTag: 'Chef’s Insight · 1099-NEC',
    questionEn:
      'Client brings a Form 1099-NEC for $18,000 earned as a freelance contractor. Where should you route this in ProSeries?',
    questionBn:
      'ক্লায়েন্ট ফ্রিল্যান্স কন্ট্রাক্টর হিসেবে আয়ের $18,000-এর একটি Form 1099-NEC নিয়ে এসেছেন। ProSeries-এ এটি কোথায় যাবে?',
    options: [
      { label: 'A', textEn: 'Line 1a as regular wages', textBn: 'নিয়মিত বেতন হিসেবে Line 1a-তে' },
      { label: 'B', textEn: 'Line 1h as other earned income', textBn: 'অন্যান্য আয় হিসেবে Line 1h-তে' },
      { label: 'C', textEn: 'Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8', textBn: 'Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8' },
      { label: 'D', textEn: 'Line 7a as capital gain', textBn: 'ক্যাপিটাল গেইন হিসেবে Line 7a-তে' },
    ],
    correctIndex: 2,
    answerEn:
      'Answer: Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8. Per Chef’s Insight, do NOT put 1099-NEC contractor income on Line 1a.',
    answerBn:
      'উত্তর: Schedule C -> Schedule 1 line 3 -> Form 1040 Line 8। Chef’s Insight অনুযায়ী কখনোই 1099-NEC কন্ট্রাক্টর আয় Line 1a-তে দেবেন না।',
    proSeriesTipEn: 'Enter 1099-NEC inside the Schedule C workflow in ProSeries, never in the W-2 screen.',
    proSeriesTipBn: 'ProSeries-এ 1099-NEC সবসময় Schedule C-তে ইনপুট দেবেন, W-2 স্ক্রিনে নয়।',
  },
  {
    id: 'q11',
    session: 'Session 05',
    topicTag: 'Line 2a/2b · Interest & Sch B',
    questionEn:
      'Client has $350 municipal bond interest, $1,100 U.S. bank interest (1099-INT), and $600 foreign bank interest (foreign bank statement, no 1099). What goes on 2a, 2b, and is Schedule B needed?',
    questionBn:
      'ক্লায়েন্টের $350 মিউনিসিপ্যাল বন্ড সুদ, $1,100 U.S. ব্যাংক সুদ (1099-INT) এবং $600 বিদেশি ব্যাংক সুদ (1099 ছাড়া) আছে। 2a, 2b কত হবে এবং Schedule B লাগবে কি?',
    options: [
      { label: 'A', textEn: '2a = $350, 2b = $1,700, Schedule B required (> $1,500)', textBn: '2a = $350, 2b = $1,700, Schedule B লাগবে ($1,500-এর বেশি)' },
      { label: 'B', textEn: '2a = $350, 2b = $1,100 (skip foreign because no 1099), no Sch B', textBn: '2a = $350, 2b = $1,100 (1099 না থাকায় বিদেশি সুদ বাদ), Sch B লাগবে না' },
      { label: 'C', textEn: '2a = $0, 2b = $2,050, Schedule B required', textBn: '2a = $0, 2b = $2,050, Schedule B লাগবে' },
      { label: 'D', textEn: '2a = $950, 2b = $1,100, no Sch B', textBn: '2a = $950, 2b = $1,100, Sch B লাগবে না' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: 2a = $350 (tax-exempt interest is still reported), 2b = $1,700 ($1,100 + $600 foreign interest, even without 1099), and Schedule B IS required because gross taxable interest ($1,700) exceeds $1,500.',
    answerBn:
      'উত্তর: 2a = $350 (করমুক্ত সুদও রিপোর্ট করতে হয়), 2b = $1,700 ($1,100 + $600 বিদেশি সুদ, 1099 না থাকলেও বসবে), এবং করযোগ্য সুদ $1,500-এর বেশি হওয়ায় Schedule B লাগবে।',
    proSeriesTipEn: 'Note: Receiving tax-exempt interest is also listed under Other Conditions for Schedule B.',
    proSeriesTipBn: 'মনে রাখবেন: বিদেশি ব্যাংক স্টেটমেন্টের সুদ 1099 ছাড়াও 2b-তে বসাতে হয়।',
  },
  {
    id: 'q12',
    session: 'Session 05',
    topicTag: 'Schedule B · Foreign Accounts',
    questionEn:
      'Client earned only $200 bank interest and $0 dividends, but had authority over a foreign financial account worth $12,000 during the year. Is Schedule B required?',
    questionBn:
      'ক্লায়েন্টের ব্যাংক সুদ মাত্র $200 ও ডিভিডেন্ড $0, কিন্তু বছরের একসময় $12,000 মূল্যের বিদেশি আর্থিক অ্যাকাউন্টের ওপর তাঁর অধিকার ছিল। Schedule B কি লাগবে?',
    options: [
      { label: 'A', textEn: 'No, because interest is under $1,500', textBn: 'না, কারণ সুদ $1,500-এর কম' },
      { label: 'B', textEn: 'Yes, because foreign financial accounts exceeded $10,000 at some point', textBn: 'হ্যাঁ, কারণ বিদেশি অ্যাকাউন্ট $10,000-এর বেশি ছিল' },
      { label: 'C', textEn: 'Only if they received a 1099-INT from abroad', textBn: 'শুধু বিদেশ থেকে 1099-INT পেলে লাগবে' },
      { label: 'D', textEn: 'Only on Form 1040-NR', textBn: 'শুধু Form 1040-NR-এ লাগবে' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Yes. Schedule B is required if you have authority over or interest in foreign financial accounts worth more than $10,000 at any point during the year.',
    answerBn:
      'উত্তর: হ্যাঁ। বছরের যেকোনো সময় $10,000-এর বেশি মূল্যের বিদেশি আর্থিক অ্যাকাউন্টের ওপর অধিকার বা স্বার্থ থাকলে Schedule B সংযুক্ত করতেই হবে।',
    proSeriesTipEn: 'Always check Schedule B foreign account questions in ProSeries even when interest is small.',
    proSeriesTipBn: 'সুদ কম হলেও ProSeries-এ Schedule B-এর বিদেশি অ্যাকাউন্টের প্রশ্নগুলো অবশ্যই চেক করবেন।',
  },
  {
    id: 'q13',
    session: 'Session 05',
    topicTag: 'Line 3a/3b · Dividends',
    questionEn:
      'Form 1099-DIV shows Ordinary dividends = $2,400 and Qualified dividends = $1,600. How much flows into Line 9 Total Income from Line 3?',
    questionBn:
      'Form 1099-DIV-এ Ordinary dividends = $2,400 এবং Qualified dividends = $1,600 আছে। Line 3 থেকে মোট কত টাকা Line 9-এ যোগ হবে?',
    options: [
      { label: 'A', textEn: '$4,000 ($2,400 + $1,600)', textBn: '$4,000 ($2,400 + $1,600)' },
      { label: 'B', textEn: '$2,400 (Line 3b only — 3a is already inside 3b)', textBn: '$2,400 (শুধু Line 3b — 3a এর ভেতরেই আছে)' },
      { label: 'C', textEn: '$1,600 (Line 3a only)', textBn: '$1,600 (শুধু Line 3a)' },
      { label: 'D', textEn: '$800 ($2,400 - $1,600)', textBn: '$800 ($2,400 - $1,600)' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: $2,400 (Line 3b only). Per Chef’s Insight, Line 3a is NOT added separately to total income because qualified dividends are already included in Line 3b.',
    answerBn:
      'উত্তর: $2,400 (শুধু Line 3b)। Chef’s Insight অনুযায়ী Line 3a আলাদা করে মোট আয়ে যোগ হয় না, কারণ Qualified dividends ইতিমধ্যেই Line 3b-র ভেতরেই থাকে।',
    proSeriesTipEn: 'And because $2,400 > $1,500, Schedule B is also required.',
    proSeriesTipBn: 'পাশাপাশি $2,400 > $1,500 হওয়ায় Schedule B-ও লাগবে।',
  },
  {
    id: 'q14',
    session: 'Session 05',
    topicTag: 'Line 3C · Child’s Dividend',
    questionEn:
      'Parents choose to use Form 8814 to include their child’s dividends on their own return. How should they handle Lines 3a, 3b, and 3C?',
    questionBn:
      'বাবা-মা সন্তানের ডিভিডেন্ড নিজেদের রিটার্নে দেখাতে Form 8814 ব্যবহার করছেন। Lines 3a, 3b ও 3C কীভাবে পূরণ হবে?',
    options: [
      { label: 'A', textEn: 'Type child’s 1099-DIV directly onto 3a/3b and skip Form 8814', textBn: 'সন্তানের 1099-DIV সরাসরি 3a/3b-তে বসিয়ে দেওয়া' },
      { label: 'B', textEn: 'Calculate on Form 8814, transfer the final result to 3a/3b, and check 3C', textBn: 'Form 8814-এ হিসাব করে চূড়ান্ত ফল 3a/3b-তে আনা এবং 3C চেক করা' },
      { label: 'C', textEn: 'Report child’s dividends on Line 8', textBn: 'Line 8-এ রিপোর্ট করা' },
      { label: 'D', textEn: 'Report child’s dividends on Line 1b', textBn: 'Line 1b-তে রিপোর্ট করা' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Do not include the child’s dividends directly on 3a/3b; calculate on Form 8814, transfer the final result to 3a/3b, and check 3C. (If not using Form 8814, the child files their own return).',
    answerBn:
      'উত্তর: সরাসরি 3a/3b-তে না বসিয়ে আগে Form 8814-এ হিসাব করে চূড়ান্ত ফল 3a/3b-তে আনতে হবে এবং 3C চেকবক্সে টিক দিতে হবে। (আর Form 8814 ব্যবহার না করলে সন্তান নিজের আলাদা রিটার্ন ফাইল করবে)।',
    proSeriesTipEn: 'In ProSeries, complete Form 8814 so the software transfers the calculated amount and marks checkbox 3C.',
    proSeriesTipBn: 'ProSeries-এ Form 8814 পূরণ করলে সফটওয়্যার হিসাব করে ফল 3a/3b-তে পাঠাবে ও 3C চেক করবে।',
  },
  {
    id: 'q15',
    session: 'Session 05',
    topicTag: 'Line 4 · IRA Rollover & Early',
    questionEn:
      'Client A withdrew $25,000 from an IRA (Form 1099-R) and rolled it over to another eligible IRA. Client B took an early IRA distribution of $6,000. How are they handled?',
    questionBn:
      'ক্লায়েন্ট A তাঁর IRA থেকে $25,000 তুলে আরেকটি eligible IRA-তে Rollover করেছেন। ক্লায়েন্ট B সময়ের আগে $6,000 Early IRA distribution নিয়েছেন। কীভাবে রিপোর্ট হবে?',
    options: [
      { label: 'A', textEn: 'Client A: 4a=$25k, 4b=$0 (check Rollover on 4c). Client B: 4a/4b=$6k + penalty on Sch 2/Form 5329', textBn: 'ক্লায়েন্ট A: 4a=$25k, 4b=$0 (4c Rollover)। ক্লায়েন্ট B: 4a/4b=$6k + Sch 2/Form 5329-এ পেনাল্টি' },
      { label: 'B', textEn: 'Both clients report $0 on Line 4b', textBn: 'দুজনই Line 4b-তে $0 বসাবেন' },
      { label: 'C', textEn: 'Both go on Line 5a/5b', textBn: 'দুটোই Line 5a/5b-তে যাবে' },
      { label: 'D', textEn: 'Client A skips reporting on 4a', textBn: 'ক্লায়েন্ট A 4a-তে রিপোর্টই করবেন না' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Client A reports gross $25,000 on 4a, $0 on 4b, and checks Rollover on 4c. Client B reports $6,000 on 4a/4b, and penalty may apply separately on Schedule 2 / Form 5329.',
    answerBn:
      'উত্তর: ক্লায়েন্ট A 4a-তে $25,000 ও 4b-তে $0 বসাবেন এবং 4c-তে Rollover চেক করবেন। ক্লায়েন্ট B 4a/4b-তে $6,000 রিপোর্ট করবেন এবং আলাদাভাবে Schedule 2 / Form 5329-এ পেনাল্টি লাগতে পারে।',
    proSeriesTipEn: 'Even when taxable amount is $0 for an IRA rollover, gross distribution still shows on Line 4a.',
    proSeriesTipBn: 'Rollover-এ 4b = $0 হলেও Gross পরিমাণ অবশ্যই Line 4a-তে দেখাতে হবে।',
  },
  {
    id: 'q16',
    session: 'Session 05',
    topicTag: 'Line 4c · QCD',
    questionEn:
      'A 72-year-old client transfers $20,000 directly from their IRA to a qualified charity (QCD). What is the annual QCD limit and how does it show on Form 1040?',
    questionBn:
      '৭২ বছর বয়সী এক ক্লায়েন্ট IRA থেকে সরাসরি একটি চ্যারিটিতে $20,000 (QCD) দান করেছেন। বার্ষিক QCD সীমা কত এবং Form 1040-এ কীভাবে বসবে?',
    options: [
      { label: 'A', textEn: 'Limit up to $111,000 (age 70½+); 4a=$20,000, 4b=$0, check QCD on 4c; lowers AGI & satisfies RMD', textBn: 'সীমা সর্বোচ্চ $111,000 (বয়স ৭০.৫+); 4a=$20,000, 4b=$0, 4c QCD চেক; AGI বাড়ায় না ও RMD পূরণ করে' },
      { label: 'B', textEn: 'Limit $3,000; 4b=$20,000', textBn: 'সীমা $3,000; 4b=$20,000' },
      { label: 'C', textEn: 'Goes on Line 5c as PSO', textBn: 'PSO হিসেবে Line 5c-তে যায়' },
      { label: 'D', textEn: 'Adds $20,000 to Line 9', textBn: 'Line 9-এ $20,000 যোগ করে' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Up to $111,000 annually for individuals age 70½ and older. Report gross on 4a, $0 taxable on 4b, check QCD on 4c — it lowers AGI and satisfies RMDs without adding to taxable income.',
    answerBn:
      'উত্তর: ৭০.৫ বছর বা তদূর্ধ্ব বয়সীরা বছরে সর্বোচ্চ $111,000 পর্যন্ত সরাসরি চ্যারিটিতে করমুক্তভাবে দিতে পারেন। 4a-তে $20,000, 4b-তে $0 এবং 4c-তে QCD বক্সে টিক দেবেন; এটি করযোগ্য আয় না বাড়িয়ে RMD পূরণ করে।',
    proSeriesTipEn: 'In ProSeries, mark the QCD indicator on the 1099-R screen so 4b becomes $0 and box 4c is checked.',
    proSeriesTipBn: 'ProSeries-এ 1099-R স্ক্রিনে QCD অপশন মার্ক করলে 4b শূন্য হবে ও 4c চেকবক্স অন হবে।',
  },
  {
    id: 'q17',
    session: 'Session 05',
    topicTag: 'Line 5 · 401(k) & PSO',
    questionEn:
      'Client rolled over an entire $40,000 401(k) distribution into an IRA (Form 1099-R). What must appear on Line 5a, 5b, and 5c?',
    questionBn:
      'ক্লায়েন্ট 401(k)-এর পুরো $40,000 একটি IRA-তে Rollover করেছেন (Form 1099-R)। Line 5a, 5b এবং 5c-তে কী থাকবে?',
    options: [
      { label: 'A', textEn: '5a=$40,000, 5b=$0, check 5c Rollover box, and write "Rollover" next to line 5b', textBn: '5a=$40,000, 5b=$0, 5c Rollover বক্সে টিক এবং 5b-এর পাশে "Rollover" লেখা' },
      { label: 'B', textEn: '4a=$40,000, 4b=$0, check 4c QCD', textBn: '4a=$40,000, 4b=$0, 4c QCD চেক' },
      { label: 'C', textEn: '5a=$40,000, 5b=$40,000, check 5c PSO', textBn: '5a=$40,000, 5b=$40,000, 5c PSO চেক' },
      { label: 'D', textEn: '5a=$0, 5b=$0', textBn: '5a=$0, 5b=$0' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: 401(k)/403(b)/Pension/Annuity go on Line 5 (not Line 4). Put $40,000 on 5a, $0 on 5b, check Rollover on 5c, and write "Rollover" next to line 5b. (Box 2 PSO on 5c is for retired Public Safety Officers using healthcare insurance exclusion).',
    answerBn:
      'উত্তর: 401(k)/403(b)/Pension/Annuity যায় Line 5-এ (Line 4-এ নয়)। 5a-তে $40,000, 5b-তে $0, 5c-তে 1 Rollover বক্সে টিক এবং 5b-এর পাশে "Rollover" লিখতে হবে। (2 PSO হলো অবসরপ্রাপ্ত Public Safety Officer-দের জন্য)।',
    proSeriesTipEn: 'Distinguish 1099-R types carefully: IRA -> Line 4; 401(k)/403(b)/Pension/Annuity -> Line 5.',
    proSeriesTipBn: '1099-R দুটির পার্থক্য মনে রাখুন: IRA হলে Line 4, আর 401(k)/Pension হলে Line 5।',
  },
  {
    id: 'q18',
    session: 'Session 05',
    topicTag: 'Line 6a/6b · Social Security',
    questionEn:
      'Client brings Form SSA-1099 showing $20,000 on Line 6a. Should a preparer manually type 85% ($17,000) onto Line 6b for every client?',
    questionBn:
      'ক্লায়েন্টের Form SSA-1099 অনুযায়ী Line 6a = $20,000। সব ক্লায়েন্টের জন্যই কি Line 6b-তে ম্যানুয়ালি ৮৫% ($17,000) বসিয়ে দেবেন?',
    options: [
      { label: 'A', textEn: 'Yes, Social Security is always 85% taxable', textBn: 'হ্যাঁ, সবসময় ৮৫% করযোগ্য হয়' },
      { label: 'B', textEn: 'No — it can be 0%, up to 50%, or up to 85% depending on filing status and other income', textBn: 'না — Filing status ও অন্যান্য আয়ের ওপর নির্ভর করে 0%, up to 50%, বা up to 85% হয়' },
      { label: 'C', textEn: 'No — it is always 100% taxable', textBn: 'না — সবসময় ১০০% করযোগ্য' },
      { label: 'D', textEn: 'Yes, unless they have a W-2', textBn: 'হ্যাঁ, যদি না W-2 থাকে' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: No! Per Chef’s Insight, do not manually assume 85% taxable for every client. Depending on filing status and other income, it may be 0% taxable (low other income -> $0), up to 50% taxable (moderate income -> up to $10,000 max on $20k), or up to 85% taxable (higher income -> up to $17,000 max on $20k).',
    answerBn:
      'উত্তর: না! Chef’s Insight অনুযায়ী কখনোই সবার জন্য ৮৫% ধরে নেবেন না। Filing status ও অন্যান্য আয়ের ওপর ভিত্তি করে 0% (কম আয় -> $0), up to 50% (মাঝারি আয় -> সর্বোচ্চ $10,000), অথবা up to 85% (বেশি আয় -> সর্বোচ্চ $17,000) করযোগ্য হতে পারে।',
    proSeriesTipEn: 'In ProSeries, just enter Form SSA-1099 and let the software compute Line 6b.',
    proSeriesTipBn: 'ProSeries-এ শুধু Form SSA-1099 ইনপুট দিন; সফটওয়্যার নিজেই Line 6b হিসাব করবে।',
  },
  {
    id: 'q19',
    session: 'Session 05',
    topicTag: 'Line 6c & 6d · Checkboxes',
    questionEn:
      'Client A received a lump-sum payment of past-due Social Security benefits and elects prior-year treatment. Client B files Married Filing Separately and lived apart from spouse the entire year. Which boxes apply?',
    questionBn:
      'ক্লায়েন্ট A আগের বছরের বকেয়া Social Security একসাথে (Lump-sum) পেয়েছেন ও পূর্বের বছরের নিয়ম নির্বাচন করেছেন। ক্লায়েন্ট B MFS ফাইল করছেন ও সারা বছর আলাদা থেকেছেন। কোন চেকবক্স লাগবে?',
    options: [
      { label: 'A', textEn: 'Client A -> Line 6c | Client B -> Line 6d', textBn: 'ক্লায়েন্ট A -> Line 6c | ক্লায়েন্ট B -> Line 6d' },
      { label: 'B', textEn: 'Client A -> Line 6d | Client B -> Line 6c', textBn: 'ক্লায়েন্ট A -> Line 6d | ক্লায়েন্ট B -> Line 6c' },
      { label: 'C', textEn: 'Both use Line 4c', textBn: 'দুজনই Line 4c ব্যবহার করবেন' },
      { label: 'D', textEn: 'Both use Line 7b', textBn: 'দুজনই Line 7b ব্যবহার করবেন' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Client A checks Line 6c (Lump-Sum Election); Client B checks Line 6d (Married Filing Separately and lived apart from spouse for the entire tax year).',
    answerBn:
      'উত্তর: ক্লায়েন্ট A দেবেন Line 6c (Lump-Sum Election) এবং ক্লায়েন্ট B দেবেন Line 6d (Married Filing Separately হয়ে পুরো বছর আলাদা থাকলে)।',
    proSeriesTipEn: 'Check 6d carefully in ProSeries for MFS clients who lived apart all 12 months.',
    proSeriesTipBn: 'MFS ক্লায়েন্ট সারা বছর আলাদা থাকলে ProSeries-এ 6d চেক করতে ভুলবেন না।',
  },
  {
    id: 'q20',
    session: 'Session 05',
    topicTag: 'Line 7a · Capital Loss Limit',
    questionEn:
      'Client sold stocks and crypto (Form 8949 / Schedule D) at a net capital loss of -$8,000. How much reduces ordinary income on Line 7a if filing Single vs. Married Filing Separately (MFS)?',
    questionBn:
      'ক্লায়েন্ট স্টক ও ক্রিপ্টো বিক্রি করে নিট -$8,000 ক্যাপিটাল লস করেছেন (Form 8949 / Schedule D)। Single হলে এবং MFS হলে এ বছর Line 7a-তে কত টাকা বাদ যাবে?',
    options: [
      { label: 'A', textEn: 'Single: -$8,000 | MFS: -$4,000', textBn: 'Single: -$8,000 | MFS: -$4,000' },
      { label: 'B', textEn: 'Single: -$3,000 ($5,000 carries forward) | MFS: -$1,500 ($6,500 carries forward)', textBn: 'Single: -$3,000 ($5,000 carry forward) | MFS: -$1,500 ($6,500 carry forward)' },
      { label: 'C', textEn: 'Single: $0 | MFS: $0', textBn: 'Single: $0 | MFS: $0' },
      { label: 'D', textEn: 'Single: -$1,500 | MFS: -$3,000', textBn: 'Single: -$1,500 | MFS: -$3,000' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Generally only up to $3,000 can reduce ordinary income per year ($5,000 carries forward), or $1,500 if Married Filing Separately ($6,500 carries forward).',
    answerBn:
      'উত্তর: সাধারণত বছরে সর্বোচ্চ -$3,000 বাদ দেওয়া যায় ($5,000 পরের বছরে carry forward হবে), আর Married Filing Separately হলে সর্বোচ্চ -$1,500 ($6,500 carry forward হবে)।',
    proSeriesTipEn: 'Second home sales, ETFs, mutual funds, stocks, and crypto all report through Form 8949 / Schedule D -> Line 7a.',
    proSeriesTipBn: 'স্টক, মিউচুয়াল ফান্ড, ETF, ক্রিপ্টো ও দ্বিতীয় বাড়ি বিক্রি—সবই Form 8949 / Schedule D হয়ে Line 7a-তে আসে।',
  },
  {
    id: 'q21',
    session: 'Session 05',
    topicTag: 'Line 8 · Schedule 1 Part I',
    questionEn:
      'Client has $12,000 rental income, $2,000 unemployment, $1,000 gambling income (W-2G), and $3,000 cancellation of debt. Where do these flow into Form 1040?',
    questionBn:
      'ক্লায়েন্টের $12,000 বাড়িভাড়া আয়, $2,000 বেকার ভাতা, $1,000 জুয়া আয় (W-2G) এবং $3,000 ঋণ মওকুফ আছে। এগুলো কোথা হয়ে Form 1040-এ ঢোকে?',
    options: [
      { label: 'A', textEn: 'Line 1h ($18,000)', textBn: 'Line 1h ($18,000)' },
      { label: 'B', textEn: 'Schedule 1 Part I, Line 10 -> Form 1040 Line 8 ($18,000)', textBn: 'Schedule 1 Part I, Line 10 -> Form 1040 Line 8 ($18,000)' },
      { label: 'C', textEn: 'Schedule B -> Line 2b ($18,000)', textBn: 'Schedule B -> Line 2b ($18,000)' },
      { label: 'D', textEn: 'Schedule D -> Line 7a ($18,000)', textBn: 'Schedule D -> Line 7a ($18,000)' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Schedule 1 Part I, Line 10 -> Form 1040 Line 8 ($18,000). Business, rental, K-1, unemployment, gambling, cancellation of debt, and other income flow through Schedule 1 Part I.',
    answerBn:
      'উত্তর: Schedule 1 Part I-এর Line 10 হয়ে Form 1040-এর Line 8-এ ($18,000)। ব্যবসা, ভাড়া, K-1, বেকার ভাতা, জুয়া, ঋণ মওকুফ ও অন্যান্য আয় এখানেই আসে।',
    proSeriesTipEn: 'Attach Form W-2G if federal tax was withheld on gambling winnings.',
    proSeriesTipBn: 'জুয়া/লটারিতে (W-2G) ট্যাক্স কাটা হয়ে থাকলে ফর্মটি সংযুক্ত করতে হয়।',
  },
  {
    id: 'q22',
    session: 'Session 05',
    topicTag: 'Line 9 · Total Income Formula',
    questionEn:
      'Reviewing Form 1040: 1z=$40,000 (1i=$5,000), 2a=$300, 2b=$700, 3a=$500, 3b=$1,200, 4a=$10,000, 4b=$0, 5b=$8,000, 6b=$4,000, 7a=-$3,000, 8=$5,000. What is Line 9?',
    questionBn:
      'Form 1040 রিভিউ করছেন: 1z=$40,000 (1i=$5,000), 2a=$300, 2b=$700, 3a=$500, 3b=$1,200, 4a=$10,000, 4b=$0, 5b=$8,000, 6b=$4,000, 7a=-$3,000, 8=$5,000। Line 9 কত হবে?',
    options: [
      { label: 'A', textEn: '$55,900', textBn: '$55,900' },
      { label: 'B', textEn: '$71,700', textBn: '$71,700' },
      { label: 'C', textEn: '$56,400', textBn: '$56,400' },
      { label: 'D', textEn: '$61,900', textBn: '$61,900' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: $55,900. Formula: Line 9 = 1z ($40,000) + 2b ($700) + 3b ($1,200) + 4b ($0) + 5b ($8,000) + 6b ($4,000) + 7a (-$3,000) + 8 ($5,000) = $55,900. Lines 1i, 2a, 3a, 4a are NOT added.',
    answerBn:
      'উত্তর: $55,900। সূত্র: Line 9 = 1z ($40,000) + 2b ($700) + 3b ($1,200) + 4b ($0) + 5b ($8,000) + 6b ($4,000) + 7a (-$3,000) + 8 ($5,000) = $55,900। 1i, 2a, 3a, 4a যোগ হবে না।',
    proSeriesTipEn: 'This Line 9 total is total income before adjustments.',
    proSeriesTipBn: 'মনে রাখবেন, এই Line 9 হলো Adjustments বাদ দেওয়ার পূর্বের Total Income।',
  },
  {
    id: 'q23',
    session: 'Session 04',
    topicTag: 'Topic 1 · Forms 1040 / SR / NR',
    questionEn:
      'Client A is a 67-year-old U.S. citizen wanting larger print. Client B is a Nonresident Alien with U.S. passive dividend income (NEC) only. Which form fits each?',
    questionBn:
      'ক্লায়েন্ট A ৬৭ বছর বয়সী U.S. নাগরিক (বড় অক্ষরে ফর্ম চান)। ক্লায়েন্ট B একজন Nonresident Alien যাঁর শুধু U.S.-source প্যাসিভ আয় (NEC) আছে। কে কোন ফর্ম ফাইল করবেন?',
    options: [
      { label: 'A', textEn: 'Client A: Form 1040-SR (optional, or 1040) | Client B: Form 1040-NR', textBn: 'ক্লায়েন্ট A: Form 1040-SR (ঐচ্ছিক, অথবা 1040) | ক্লায়েন্ট B: Form 1040-NR' },
      { label: 'B', textEn: 'Client A: Form 1040-NR | Client B: Form 1040', textBn: 'ক্লায়েন্ট A: Form 1040-NR | ক্লায়েন্ট B: Form 1040' },
      { label: 'C', textEn: 'Both file Form 1040-X', textBn: 'দুজনেই Form 1040-X ফাইল করবেন' },
      { label: 'D', textEn: 'Client B gets the $16,100 standard deduction on 1040-NR', textBn: 'ক্লায়েন্ট B 1040-NR-এ $16,100 স্ট্যান্ডার্ড ডিডাকশন পাবেন' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Client A (age 65+) can optionally use Form 1040-SR (same tax rules as 1040, larger print). Client B (Nonresident Alien) files Form 1040-NR, reports U.S.-source income only, and generally cannot claim standard deduction or MFJ (NEC generally taxed at 30% or lower treaty rate).',
    answerBn:
      'উত্তর: ক্লায়েন্ট A (৬৫+) চাইলে Form 1040-SR ব্যবহার করতে পারেন (নিয়ম 1040-এর মতোই, শুধু বড় প্রিন্ট)। ক্লায়েন্ট B (Nonresident Alien) ফাইল করবেন Form 1040-NR—এতে শুধু U.S.-source আয় আসবে এবং সাধারণত স্ট্যান্ডার্ড ডিডাকশন বা MFJ পাওয়া যায় না।',
    proSeriesTipEn: 'A foreign national who passes the Green Card Test or Substantial Presence Test (31 days current year & 183 weighted days over 3 years) generally files Form 1040 and reports worldwide income.',
    proSeriesTipBn: 'কোনো বিদেশি নাগরিক Green Card বা Substantial Presence Test পাস করলে Form 1040-এ worldwide income রিপোর্ট করেন।',
  },
  {
    id: 'q24',
    session: 'Session 04',
    topicTag: 'Topic 1 · Dual-Status & 1040-X',
    questionEn:
      'Client X was a resident alien for part of 2026 and a nonresident alien for the other part. Client Y already filed their 2026 return and discovered a missed W-2. Which forms apply?',
    questionBn:
      'ক্লায়েন্ট X বছরের এক অংশে Resident Alien ও অন্য অংশে Nonresident Alien ছিলেন। ক্লায়েন্ট Y ইতিমধ্যে রিটার্ন জমার পর একটি W-2 বাদ পড়া ধরেছেন। কোন ফর্ম লাগবে?',
    options: [
      { label: 'A', textEn: 'Client X: Dual-Status Return | Client Y: Form 1040-X', textBn: 'ক্লায়েন্ট X: Dual-Status Return | ক্লায়েন্ট Y: Form 1040-X' },
      { label: 'B', textEn: 'Client X: Form 1040-X | Client Y: Form 4852', textBn: 'ক্লায়েন্ট X: Form 1040-X | ক্লায়েন্ট Y: Form 4852' },
      { label: 'C', textEn: 'Both file Form 1040-SR', textBn: 'দুজনেই Form 1040-SR দেবেন' },
      { label: 'D', textEn: 'Client Y files Form 1041', textBn: 'ক্লায়েন্ট Y Form 1041 দেবেন' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Client X files a Dual-Status Return (resident alien part of year + nonresident alien part of year). Client Y files Form 1040-X to correct a previously filed tax return.',
    answerBn:
      'উত্তর: ক্লায়েন্ট X ফাইল করবেন Dual-Status Return, আর ক্লায়েন্ট Y আগের রিটার্ন সংশোধনের জন্য ফাইল করবেন Form 1040-X।',
    proSeriesTipEn: 'Use Form 1040-X whenever amending an already filed return.',
    proSeriesTipBn: 'আগে জমা দেওয়া রিটার্ন সংশোধন (Amend) করতে হলেই Form 1040-X ব্যবহার করতে হয়।',
  },
  {
    id: 'q25',
    session: 'Session 04',
    topicTag: 'Topic 2 · Tax Authority & State',
    questionEn:
      'A client asks why their California or New York state tax return isn’t submitted to the IRS inside Form 1040, and who creates tax laws vs. regulations.',
    questionBn:
      'একজন ক্লায়েন্ট জানতে চাইলেন California বা New York-এর স্টেট ট্যাক্স কি Form 1040-এর ভেতর দিয়ে IRS-এ জমা হয়? আর ট্যাক্স আইন ও রেগুলেশন কে বানায়?',
    options: [
      { label: 'A', textEn: 'State taxes are not filed with the IRS; Congress makes laws, Treasury issues regulations, IRS enforces', textBn: 'স্টেট ট্যাক্স IRS-এ জমা হয় না; Congress আইন বানায়, Treasury রেগুলেশন দেয়, IRS প্রয়োগ করে' },
      { label: 'B', textEn: 'IRS collects state taxes; IRS writes the IRC', textBn: 'IRS স্টেট ট্যাক্স তোলে এবং IRC আইন লিখে' },
      { label: 'C', textEn: 'Treasury conducts audits and makes tax laws', textBn: 'Treasury অডিট করে ও আইন বানায়' },
      { label: 'D', textEn: 'Form 1040 covers both federal and state income tax', textBn: 'Form 1040-এ ফেডারেল ও স্টেট দুটোই একসাথে যায়' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Form 1040 is for Federal Income Tax only; state income taxes (like CA or NY) require separate state returns and are NOT filed with the IRS. Congress makes tax laws (IRC), Treasury issues regulations (IRC § 7805), and the IRS administers and enforces tax laws.',
    answerBn:
      'উত্তর: Form 1040 শুধু Federal Income Tax-এর জন্য; স্টেট ট্যাক্স আলাদাভাবে স্টেটে জমা হয়, IRS-এ নয়। Congress ট্যাক্স আইন বানায়, Treasury রেগুলেশন জারি করে, আর IRS তা পরিচালনা ও প্রয়োগ করে।',
    proSeriesTipEn: 'In ProSeries, Federal Form 1040 and State returns (CA, NY, etc.) are separate modules/filings.',
    proSeriesTipBn: 'ProSeries-এ Federal 1040-এর পাশাপাশি প্রযোজ্য স্টেট রিটার্ন আলাদাভাবে প্রস্তুত ও ফাইল করতে হয়।',
  },
  {
    id: 'q26',
    session: 'Session 04',
    topicTag: 'Topic 3 · Deadlines & Extension',
    questionEn:
      'Client files Form 4868 before April 15, 2027 to extend their 2026 return to October 15, 2027, and owes $4,000. Can they wait until October 15, 2027 to pay the $4,000?',
    questionBn:
      'ক্লায়েন্ট April 15, 2027-এর আগে Form 4868 দিয়ে October 15, 2027 পর্যন্ত এক্সটেনশন নিলেন এবং তাঁর $4,000 ট্যাক্স বাকি আছে। তিনি কি টাকাটা October 15-এ দিতে পারবেন?',
    options: [
      { label: 'A', textEn: 'Yes, Form 4868 extends both filing and payment', textBn: 'হ্যাঁ, ফাইল ও পেমেন্ট দুটোরই সময় বাড়ে' },
      { label: 'B', textEn: 'No — an extension gives additional time to file, NOT to pay; tax due should generally be paid by April 15, 2027', textBn: 'না — Extension শুধু ফাইল করার সময় দেয়, পেমেন্টের নয়; বকেয়া সাধারণত April 15, 2027-এর মধ্যে দিতে হয়' },
      { label: 'C', textEn: 'Payment is due June 15, 2027 for everyone', textBn: 'সবার জন্য পেমেন্টের শেষ দিন June 15, 2027' },
      { label: 'D', textEn: 'Payment is waived when using Form 4868', textBn: 'Form 4868 দিলে ট্যাক্স মওকুফ হয়' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: No! An extension (Form 4868 to October 15, 2027) gives additional time to file, NOT to pay. Any tax due should generally be paid by April 15, 2027. (Eligible taxpayers living abroad receive an automatic extension generally to June 15, 2027).',
    answerBn:
      'উত্তর: না! Extension (Form 4868-এ October 15, 2027) শুধু রিটার্ন ফাইল করার অতিরিক্ত সময় দেয়, টাকা পরিশোধের নয়—বকেয়া ট্যাক্স সাধারণত April 15, 2027-এর মধ্যেই দিতে হয়। (বিদেশে বসবাসরত যোগ্য করদাতাদের জন্য স্বয়ংক্রিয় এক্সটেনশন সাধারণত June 15, 2027)।',
    proSeriesTipEn: 'Always estimate and schedule balance due payment with Form 4868 before April 15, 2027.',
    proSeriesTipBn: 'ProSeries-এ Form 4868 করার সময়ই সম্ভাব্য বকেয়া পেমেন্ট April 15-এর আগে দেওয়ার পরামর্শ দেবেন।',
  },
  {
    id: 'q27',
    session: 'Session 04',
    topicTag: 'Topic 4 · Section 301.9100-2',
    questionEn:
      'A taxpayer missed the deadline to make a qualifying tax election, meets IRS requirements, and files within the automatic relief window. Which checkbox/rule applies?',
    questionBn:
      'একজন করদাতা একটি যোগ্য Tax Election করার সময়সীমা মিস করেছেন, কিন্তু IRS-এর শর্ত পূরণ করে অটোমেটিক রিলিফের আওতায় পড়েন। কোন চেকবক্স ও নিয়ম প্রযোজ্য?',
    options: [
      { label: 'A', textEn: 'Filed Pursuant to Section 301.9100-2 (generally provides an additional 6 months)', textBn: 'Filed Pursuant to Section 301.9100-2 (সাধারণত অতিরিক্ত ৬ মাস সময় দেয়)' },
      { label: 'B', textEn: 'Combat Zone checkbox (180 days)', textBn: 'Combat Zone চেকবক্স (১৮০ দিন)' },
      { label: 'C', textEn: 'Line 6c Lump-Sum Election', textBn: 'Line 6c Lump-Sum Election' },
      { label: 'D', textEn: 'Line 3C Child’s Dividend', textBn: 'Line 3C Child’s Dividend' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Filed Pursuant to Section 301.9100-2 (Treasury Regulation § 301.9100-2). It generally provides an additional six months for certain qualifying elections if IRS requirements are met and the return is filed correctly.',
    answerBn:
      'উত্তর: Filed Pursuant to Section 301.9100-2। এটি নির্দিষ্ট যোগ্য Tax Election-এর জন্য সাধারণত অতিরিক্ত ৬ মাস সময় দেয়, যদি IRS-এর শর্ত মেনে সঠিকভাবে মূল বা সংশোধিত রিটার্ন জমা দেওয়া হয়।',
    proSeriesTipEn: 'Check the Section 301.9100-2 indicator when filing an eligible late election.',
    proSeriesTipBn: 'যোগ্য লেট ইলেকশনের ক্ষেত্রে Form 1040-এর নির্দিষ্ট Section 301.9100-2 বক্সটি চেক করবেন।',
  },
  {
    id: 'q28',
    session: 'Session 04',
    topicTag: 'Topic 5 · Combat Zone',
    questionEn:
      'A U.S. military enlisted member served in an officially designated combat zone and just left the zone. What two major tax benefits apply?',
    questionBn:
      'একজন U.S. সামরিক (Enlisted) সদস্য নির্ধারিত Combat Zone-এ দায়িত্ব পালন করে সবেমাত্র এলাকা ছেড়েছেন। তিনি কোন দুটি প্রধান ট্যাক্স সুবিধা পাবেন?',
    options: [
      { label: 'A', textEn: 'Automatic deadline extension (generally 180 days after leaving + additional time) AND full exclusion of qualifying combat pay', textBn: 'এলাকা ছাড়ার পর সাধারণত ১৮০ দিন + অতিরিক্ত সময় এক্সটেনশন এবং যোগ্য কমব্যাট পে সম্পূর্ণ করমুক্ত' },
      { label: 'B', textEn: '30-day extension and 50% exclusion', textBn: '৩০ দিনের এক্সটেনশন ও ৫০% ছাড়' },
      { label: 'C', textEn: 'No extension, only $3,000 deduction', textBn: 'কোনো এক্সটেনশন নেই, শুধু $3,000 ছাড়' },
      { label: 'D', textEn: 'Must file Form 1040-NR', textBn: 'অবশ্যই Form 1040-NR ফাইল করতে হবে' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: (1) Automatic extension of filing, payment, and other deadlines (generally 180 days after leaving the combat zone plus applicable additional time — IRC § 7508); (2) Tax-free combat pay (full exclusion for enlisted members & warrant officers; limit for commissioned officers — IRC § 112).',
    answerBn:
      'উত্তর: ১) কমব্যাট জোন ছাড়ার পর সাধারণত ১৮০ দিন + প্রযোজ্য অতিরিক্ত সময় ফাইলিং ও পেমেন্টের স্বয়ংক্রিয় ছাড় (IRC § 7508); ২) করমুক্ত কমব্যাট পে (Enlisted ও Warrant officer-দের পূর্ণ ছাড়; Commissioned officer-দের সীমা রয়েছে — IRC § 112)।',
    proSeriesTipEn: 'Remember Session 05 Line 1i: combat pay election can be entered on 1i without adding to 1z.',
    proSeriesTipBn: 'Session 05-এর Line 1i মনে রাখুন: কমব্যাট পে 1i-তে দেখালেও 1z-এ যোগ হয় না।',
  },
  {
    id: 'q29',
    session: 'Session 04',
    topicTag: 'Topic 6 · Deceased Taxpayer',
    questionEn:
      'Mr. Miller died on August 10, 2026. His surviving spouse did not remarry before year-end. How is Mr. Miller’s standard deduction treated, and how is post-death estate income reported?',
    questionBn:
      'Mr. Miller ১০ আগস্ট ২০২৬ মারা গেছেন। তাঁর জীবিত স্ত্রী বছর শেষের আগে আর বিয়ে করেননি। Mr. Miller-এর স্ট্যান্ডার্ড ডিডাকশন কি কমবে, এবং মৃত্যুর পরের Estate আয় কোথায় যাবে?',
    options: [
      { label: 'A', textEn: 'Full standard deduction applies (not reduced); surviving spouse may file MFJ; post-death estate income may go on Form 1041', textBn: 'সম্পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পাওয়া যাবে (কমবে না); স্ত্রী MFJ ফাইল করতে পারেন; মৃত্যুর পরের Estate আয় Form 1041-এ যাবে' },
      { label: 'B', textEn: 'Standard deduction is prorated for 8 months only', textBn: 'শুধু ৮ মাসের অনুপাতে স্ট্যান্ডার্ড ডিডাকশন পাওয়া যাবে' },
      { label: 'C', textEn: 'Post-death estate income goes on Form 1040-X', textBn: 'মৃত্যুর পরের Estate আয় Form 1040-X-এ যাবে' },
      { label: 'D', textEn: 'No final Form 1040 is needed', textBn: 'কোনো ফাইনাল Form 1040 লাগবে না' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: File final Form 1040 reporting income through August 10 (check deceased box + enter date of death); surviving spouse may file MFJ if eligible and not remarried; FULL standard deduction is available (not reduced by date of death); estate income after death may be reported on Form 1041.',
    answerBn:
      'উত্তর: ১০ আগস্ট পর্যন্ত আয়ের জন্য ফাইনাল Form 1040 ফাইল করতে হবে (মৃত বক্স + তারিখসহ); যোগ্য হলে স্ত্রী MFJ করতে পারবেন; সম্পূর্ণ স্ট্যান্ডার্ড ডিডাকশন পাওয়া যাবে (তারিখ অনুযায়ী কমে না); মৃত্যুর পরের Estate আয় Form 1041-এ রিপোর্ট হতে পারে।',
    proSeriesTipEn: 'In ProSeries, mark the Deceased checkbox and date of death on the client info screen.',
    proSeriesTipBn: 'ProSeries-এ ক্লায়েন্ট ইনফো স্ক্রিনে অবশ্যই Deceased চেকবক্স এবং Date of Death বসাবেন।',
  },
  {
    id: 'q30',
    session: 'Session 04',
    topicTag: 'Topic 7 · TINs (SSN/ITIN/ATIN/PTIN)',
    questionEn:
      'Which identification number matches: (1) Paid tax preparer; (2) Child in adoption process without SSN in time; (3) Individual ineligible for SSN?',
    questionBn:
      'কোন নম্বরটি কার জন্য: (১) Paid tax preparer; (২) দত্তক প্রক্রিয়ায় থাকা শিশু যার SSN সময়মতো মেলেনি; (৩) যিনি SSN পাওয়ার যোগ্য নন?',
    options: [
      { label: 'A', textEn: '(1) PTIN | (2) ATIN (Form W-7A) | (3) ITIN (Form W-7)', textBn: '(১) PTIN | (২) ATIN (Form W-7A) | (৩) ITIN (Form W-7)' },
      { label: 'B', textEn: '(1) ITIN | (2) PTIN | (3) ATIN', textBn: '(১) ITIN | (২) PTIN | (৩) ATIN' },
      { label: 'C', textEn: '(1) SSN | (2) ITIN | (3) ATIN', textBn: '(১) SSN | (২) ITIN | (৩) ATIN' },
      { label: 'D', textEn: '(1) PTIN | (2) ITIN | (3) SSN', textBn: '(১) PTIN | (২) ITIN | (৩) SSN' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: (1) PTIN — issued by IRS for paid preparers, renewed annually; (2) ATIN — temporary IRS ID for adoption via Form W-7A, generally valid 2 years; (3) ITIN — issued by IRS via Form W-7 for SSN-ineligible individuals (no work auth/SS benefits; expires if unused 3 consecutive years).',
    answerBn:
      'উত্তর: (১) PTIN — Paid preparer-দের জন্য IRS দেয়, প্রতি বছর নবায়ন হয়; (২) ATIN — দত্তক প্রক্রিয়ার শিশুর জন্য Form W-7A-তে ২ বছর মেয়াদী; (৩) ITIN — SSN-অযোগ্যদের জন্য Form W-7-এ IRS দেয় (কাজের অনুমতি বা SS সুবিধা দেয় না; ৩ বছর ব্যবহার না হলে বাতিল হয়)।',
    proSeriesTipEn: 'Your own PTIN goes in the Paid Preparer Use Only section of Form 1040.',
    proSeriesTipBn: 'Form 1040-এর Paid Preparer Use Only অংশে আপনার নিজের PTIN বসবে।',
  },
  {
    id: 'q31',
    session: 'Session 04',
    topicTag: 'Topic 8 · Dec 31 Rule & Deductions',
    questionEn:
      'A couple gets married on December 31, 2026. What is their marital status for 2026, and what is the 2026 Standard Deduction for MFJ vs. Single/MFS vs. HOH?',
    questionBn:
      'এক দম্পতি ৩১ ডিসেম্বর ২০২৬ বিয়ে করেছেন। ২০২৬ সালের জন্য তাঁদের বৈবাহিক অবস্থা কী ধরা হবে এবং MFJ, Single/MFS ও HOH-এর ২০২৬ স্ট্যান্ডার্ড ডিডাকশন কত?',
    options: [
      { label: 'A', textEn: 'Married all year | MFJ: $32,200 | Single/MFS: $16,100 | HOH: $24,150', textBn: 'পুরো বছর Married | MFJ: $32,200 | Single/MFS: $16,100 | HOH: $24,150' },
      { label: 'B', textEn: 'Single for 2026 because married on the last day | MFJ: $24,150', textBn: 'শেষ দিনে বিয়ে হওয়ায় ২০২৬-এ Single | MFJ: $24,150' },
      { label: 'C', textEn: 'Married all year | MFJ: $30,000 | Single: $15,000', textBn: 'পুরো বছর Married | MFJ: $30,000 | Single: $15,000' },
      { label: 'D', textEn: 'Prorated 1 day of MFJ deduction', textBn: 'শুধু ১ দিনের অনুপাতে MFJ ডিডাকশন' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Marital status is determined on December 31 — so they are considered married for the entire 2026 tax year. 2026 Standard Deductions: Single $16,100; MFS $16,100; HOH $24,150; MFJ $32,200; QSS $32,200.',
    answerBn:
      'উত্তর: বৈবাহিক অবস্থা ৩১ ডিসেম্বর অনুযায়ী নির্ধারিত হয়—তাই পুরো ২০২৬ সালের জন্যই তাঁরা বিবাহিত গণ্য হবেন। ২০২৬ স্ট্যান্ডার্ড ডিডাকশন: Single/MFS $16,100; HOH $24,150; MFJ ও QSS $32,200।',
    proSeriesTipEn: 'Setting the correct Filing Status in ProSeries automatically sets the 2026 Standard Deduction.',
    proSeriesTipBn: 'ProSeries-এ সঠিক Filing Status সিলেক্ট করলেই ২০২৬-এর Standard Deduction অটোমেটিক বসে যাবে।',
  },
  {
    id: 'q32',
    session: 'Session 04',
    topicTag: 'Topic 8 · MFS Itemizing Rule',
    questionEn:
      'A married couple chooses Married Filing Separately (MFS). The husband itemizes his deductions. Can the wife claim the $16,100 standard deduction on her separate return?',
    questionBn:
      'এক দম্পতি Married Filing Separately (MFS) ফাইল করছেন। স্বামী Itemize deduction নিলেন। স্ত্রী কি তাঁর আলাদা রিটার্নে $16,100 Standard deduction নিতে পারবেন?',
    options: [
      { label: 'A', textEn: 'Yes, each spouse chooses independently', textBn: 'হ্যাঁ, দুজন আলাদাভাবে ইচ্ছেমতো বেছে নিতে পারেন' },
      { label: 'B', textEn: 'No — if one spouse itemizes deductions, the other generally must also itemize', textBn: 'না — একজন Itemize করলে অন্যজনকেও সাধারণত Itemize করতে হয়' },
      { label: 'C', textEn: 'Only if she files Form 1040-SR', textBn: 'শুধু Form 1040-SR দিলে পারবেন' },
      { label: 'D', textEn: 'She gets the $24,150 HOH deduction instead', textBn: 'তিনি $24,150 HOH ডিডাকশন পাবেন' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: No. Under Married Filing Separately (MFS), if one spouse itemizes deductions, the other generally must also itemize.',
    answerBn:
      'উত্তর: না। Married Filing Separately (MFS) স্ট্যাটাসে এক স্বামী/স্ত্রী Itemize করলে অন্যজনকেও সাধারণত Itemize-ই করতে হয়।',
    proSeriesTipEn: 'Always check what the other spouse is doing before finalizing an MFS return in ProSeries.',
    proSeriesTipBn: 'ProSeries-এ MFS রিটার্ন করার আগে অন্য স্পাউস Itemize করছেন কি না তা অবশ্যই যাচাই করবেন।',
  },
  {
    id: 'q33',
    session: 'Session 04',
    topicTag: 'Topic 8 · Qualifying Surviving Spouse',
    questionEn:
      'A taxpayer’s spouse died in 2024. The taxpayer has not remarried, maintains the home for a qualifying child, and is filing for 2026. Which status and standard deduction apply?',
    questionBn:
      'একজন করদাতার স্বামী ২০২৪ সালে মারা গেছেন। তিনি পুনরায় বিয়ে করেননি, যোগ্য সন্তানের সাথে বাড়ি পরিচালনা করছেন এবং ২০২৬-এর রিটার্ন ফাইল করছেন। কোন স্ট্যাটাস ও ডিডাকশন পাবেন?',
    options: [
      { label: 'A', textEn: 'Qualifying Surviving Spouse (QSS) — $32,200 standard deduction', textBn: 'Qualifying Surviving Spouse (QSS) — $32,200 স্ট্যান্ডার্ড ডিডাকশন' },
      { label: 'B', textEn: 'Single — $16,100 standard deduction', textBn: 'Single — $16,100 স্ট্যান্ডার্ড ডিডাকশন' },
      { label: 'C', textEn: 'Married Filing Separately — $16,100', textBn: 'MFS — $16,100' },
      { label: 'D', textEn: 'Head of Household — $24,150 only', textBn: 'শুধু Head of Household — $24,150' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Qualifying Surviving Spouse (QSS) with $32,200 standard deduction. QSS is available for TWO years following the year of the spouse’s death (2025 and 2026) if not remarried and qualifying child/household maintenance rules are met.',
    answerBn:
      'উত্তর: Qualifying Surviving Spouse (QSS) এবং $32,200 স্ট্যান্ডার্ড ডিডাকশন। স্বামী/স্ত্রীর মৃত্যুর পরের দুই বছর (২০২৫ ও ২০২৬) পর্যন্ত পুনরায় বিয়ে না করলে ও যোগ্য সন্তান থাকলে QSS পাওয়া যায়।',
    proSeriesTipEn: 'In 2027 (year 3 after death), QSS expires and they would typically move to HOH if still eligible.',
    proSeriesTipBn: 'মৃত্যুর ২ বছর পর QSS শেষ হয়ে যায়, তখন শর্ত মানলে HOH-এ যেতে হয়।',
  },
  {
    id: 'q34',
    session: 'Session 04',
    topicTag: 'Topic 9 · Qualifying Child Income',
    questionEn:
      'A 20-year-old full-time college student lives with their parents, does not provide over 50% of their own support, and earned $12,000 from a summer internship. Can the parents claim the student?',
    questionBn:
      '২০ বছর বয়সী এক ফুল-টাইম কলেজছাত্র বাবা-মায়ের সাথে থাকেন, নিজের ৫০%-এর বেশি খরচ দেন না, এবং সামার ইন্টার্নশিপে $12,000 আয় করেছেন। বাবা-মা কি তাঁকে ডিপেন্ডেন্ট ক্লেইম করতে পারবেন?',
    options: [
      { label: 'A', textEn: 'No, because $12,000 exceeds the $5,300 gross income limit', textBn: 'না, কারণ $12,000 আয় $5,300 সীমার বেশি' },
      { label: 'B', textEn: 'Yes — there is NO gross income limit for a Qualifying Child, and age is under 24 (full-time student)', textBn: 'হ্যাঁ — Qualifying Child-এর জন্য কোনো Gross income সীমা নেই এবং ফুল-টাইম ছাত্র হিসেবে বয়স ২৪-এর নিচে' },
      { label: 'C', textEn: 'Only if they file Form 8814', textBn: 'শুধু Form 8814 ফাইল করলে পারবেন' },
      { label: 'D', textEn: 'No, college students cannot be dependents', textBn: 'না, কলেজছাত্র ডিপেন্ডেন্ট হতে পারে না' },
    ],
    correctIndex: 1,
    answerEn:
      'Answer: Yes! There is NO gross income limit for a Qualifying Child (the $5,300 limit applies only to Qualifying Relatives). Since the student is under 24 as a full-time student and meets all five Qualifying Child tests, parents may claim them.',
    answerBn:
      'উত্তর: হ্যাঁ! Qualifying Child-এর জন্য আয়ের কোনো সীমা নেই ($5,300 সীমা শুধু Qualifying Relative-এর জন্য)। ফুল-টাইম ছাত্র হিসেবে বয়স ২৪-এর কম ও ৫টি শর্ত পূরণ হওয়ায় বাবা-মা তাঁকে ক্লেইম করতে পারবেন।',
    proSeriesTipEn: 'Note: Since the student is age 17+, they qualify for the $500 ODC rather than the $2,200 CTC.',
    proSeriesTipBn: 'মনে রাখবেন: বয়স ১৭+ হওয়ায় ২০ বছরের ছাত্রের জন্য CTC ($2,200) নয়, ODC ($500) প্রযোজ্য হবে।',
  },
  {
    id: 'q35',
    session: 'Session 04',
    topicTag: 'Topic 9 · Qualifying Relative',
    questionEn:
      'A taxpayer provides 70% of the total support for their retired mother, whose taxable gross income is $4,200 in 2026. Can the taxpayer claim her, and which credit applies?',
    questionBn:
      'একজন করদাতা তাঁর অবসরপ্রাপ্ত মায়ের ৭০% ভরণপোষণ খরচ বহন করেন এবং ২০২৬ সালে মায়ের করযোগ্য আয় $4,200। তিনি কি মাকে ক্লেইম করতে পারবেন ও কোন ক্রেডিট পাবেন?',
    options: [
      { label: 'A', textEn: 'Yes, as Qualifying Relative (income < $5,300, >50% support) -> ODC up to $500', textBn: 'হ্যাঁ, Qualifying Relative হিসেবে (আয় <$5,300, >৫০% সাপোর্ট) -> ODC সর্বোচ্চ $500' },
      { label: 'B', textEn: 'Yes -> Child Tax Credit (CTC) up to $2,200', textBn: 'হ্যাঁ -> CTC সর্বোচ্চ $2,200' },
      { label: 'C', textEn: 'No, parents cannot be dependents', textBn: 'না, মা-বাবা ডিপেন্ডেন্ট হতে পারেন না' },
      { label: 'D', textEn: 'Only if she is under age 65', textBn: 'শুধু ৬৫ বছরের নিচে হলে পারবেন' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Yes, as a Qualifying Relative (not a Qualifying Child, relationship test met, taxable gross income $4,200 is below the $5,300 2026 limit, and taxpayer provides >50% support). Eligible for Credit for Other Dependents (ODC) up to $500.',
    answerBn:
      'উত্তর: হ্যাঁ, Qualifying Relative হিসেবে ক্লেইম করতে পারবেন (২০২৬-এর $5,300 সীমার নিচে আয় ও ৫০%-এর বেশি সাপোর্ট)। এতে তিনি Credit for Other Dependents (ODC) সর্বোচ্চ $500 পেতে পারেন।',
    proSeriesTipEn: 'Qualifying Relatives can qualify for ODC (up to $500), never CTC.',
    proSeriesTipBn: 'Qualifying Relative-এর জন্য সবসময় ODC (সর্বোচ্চ $500) হয়, CTC নয়।',
  },
  {
    id: 'q36',
    session: 'Session 04',
    topicTag: 'Topic 9 · CTC vs ODC',
    questionEn:
      'A taxpayer has two qualifying children with valid SSNs: Child 1 is age 15, and Child 2 is age 19 (full-time college student). What is the maximum tax credit for each in 2026?',
    questionBn:
      'একজন করদাতার বৈধ SSN-সহ দুটি Qualifying Child আছে: ১ম সন্তানের বয়স ১৫ বছর এবং ২য় সন্তানের বয়স ১৯ বছর (ফুল-টাইম কলেজছাত্র)। ২০২৬ সালে কার জন্য কত ক্রেডিট?',
    options: [
      { label: 'A', textEn: 'Child 1 (age 15): CTC up to $2,200 | Child 2 (age 19): ODC up to $500', textBn: '১৫ বছর: CTC সর্বোচ্চ $2,200 | ১৯ বছর: ODC সর্বোচ্চ $500' },
      { label: 'B', textEn: 'Both get CTC up to $2,200', textBn: 'দুজনই CTC সর্বোচ্চ $2,200 পাবেন' },
      { label: 'C', textEn: 'Both get ODC up to $500', textBn: 'দুজনই ODC সর্বোচ্চ $500 পাবেন' },
      { label: 'D', textEn: 'Child 1: $2,200 | Child 2: $0', textBn: '১৫ বছর: $2,200 | ১৯ বছর: $0' },
    ],
    correctIndex: 0,
    answerEn:
      'Answer: Child 1 (under age 17 with SSN) qualifies for Child Tax Credit (CTC) up to $2,200. Child 2 (age 17 or older, does not qualify for CTC) qualifies for Credit for Other Dependents (ODC) up to $500.',
    answerBn:
      'উত্তর: ১৫ বছর বয়সী সন্তান (১৭-র নিচে এবং SSN-সহ) পাবে CTC সর্বোচ্চ $2,200, আর ১৯ বছর বয়সী সন্তান (CTC-র যোগ্য না হওয়ায়) পাবে ODC সর্বোচ্চ $500।',
    proSeriesTipEn: 'In ProSeries Dependents table, check the applicable credit checkbox (CTC vs ODC) based on age < 17 and SSN.',
    proSeriesTipBn: 'ProSeries-এ Dependents অংশে বয়স ১৭-এর নিচে কি না এবং SSN আছে কি না দেখে CTC/ODC চেকবক্স মিলিয়ে নেবেন।',
  },
];
