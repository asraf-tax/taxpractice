export interface AuditCorrectionEn {
  topicEn: string;
  questionEn: string;
  questionBnClean: string;
  correctOptionEn: string;
  correctOptionBn: string;
  distractors: { en: string; bn: string }[];
  explanationEn: string;
  tipEn: string;
}

export interface CriticalCaseEn {
  factsEn: string[];
  questionEn: string;
  optionsEn: string[];
  deepExplanationEn: string;
}

export const AUDIT_CORRECTIONS_EN: Record<string, AuditCorrectionEn> = {
  audit_1: {
    topicEn: 'HOH Household Cost Test (Rent vs. Owned Home Expenses)',
    questionEn:
      'When calculating whether a taxpayer paid over 50% of keeping up a home for Head of Household (HOH), which expenses properly count?',
    questionBnClean:
      'Head of Household (HOH)-এর জন্য বাড়ির ৫০%-এর বেশি খরচ হিসাব করার সময় কোন খরচগুলো সঠিকভাবে গণ্য হয়?',
    correctOptionEn:
      'Rent (if renting) OR mortgage interest, property taxes & homeowner insurance (if owned), plus utilities, food & repairs — NEVER mortgage principal.',
    correctOptionBn:
      'ভাড়া বাসা হলে Rent; নিজের বাড়ি হলে Mortgage Interest + Property Tax + Home Insurance (আসল/Principal নয়), সাথে utilities, food ও repairs।',
    distractors: [
      {
        en: 'Always add both rent AND property taxes plus full mortgage principal payments for every taxpayer.',
        bn: 'ভাড়া বাড়িতেও Rent-এর সাথে Property Tax এবং মর্টগেজের আসল (Principal) যোগ করতে হয়।',
      },
      {
        en: 'Count mortgage principal, life insurance, clothing, and vacation travel toward the >50% home cost test.',
        bn: 'মর্টগেজ প্রিন্সিপাল, লাইফ ইনস্যুরেন্স, পোশাক ও ভ্রমণ খরচ বাড়ির >৫০% খরচে গণ্য হয়।',
      },
      {
        en: 'Only rent or mortgage interest counts; food eaten in the home and utility bills are excluded.',
        bn: 'শুধু ভাড়া বা মর্টগেজ সুদ গণ্য হয়; ঘরের খাবার ও বিদ্যুৎ/গ্যাস বিল বাদ দেওয়া হয়।',
      },
    ],
    explanationEn:
      'Per IRS Pub 501, renters include rent while homeowners include mortgage interest (never principal), property taxes, and homeowner insurance, plus shared household costs like food, utilities, and repairs.',
    tipEn:
      'Clients often quote their total monthly mortgage payment (Principal + Interest); strip out Principal before running the >50% HOH cost test.',
  },
  audit_2: {
    topicEn: 'Considered Unmarried HOH Rule After Signing Form 8332',
    questionEn:
      'A married parent lived apart from their spouse for the last 6 months, paid >50% of the home costs for a child, and signed Form 8332 letting the other parent claim the child. What is the custodial parent’s filing status?',
    questionBnClean:
      'বিবাহিত প্যারেন্ট শেষ ৬ মাস আলাদা থেকে সন্তানের >৫০% বাড়ির খরচ দিয়েছেন এবং Form 8332-এ অন্য স্পাউসকে সন্তান ক্লেম করতে দিয়েছেন। কাস্টডিয়াল প্যারেন্টের স্ট্যাটাস কী হবে?',
    correctOptionEn:
      'Considered Unmarried — can still file Head of Household (HOH) and claim EITC (though a dependent parent does NOT grant Considered Unmarried status).',
    correctOptionBn:
      'Considered Unmarried হিসেবে HOH এবং EITC উভয়ই পাবেন (তবে বাবা-মাকে দিয়ে §7703(b) HOH হয় না)।',
    distractors: [
      {
        en: 'Must file Married Filing Separately (MFS) because signing Form 8332 forfeits Head of Household and EITC.',
        bn: 'Form 8332-এ সই করলে HOH ও EITC বাতিল হয়ে যায়, তাই বাধ্যতামূলক MFS করতে হবে।',
      },
      {
        en: 'Both parents can file Head of Household for the same child once Form 8332 is attached.',
        bn: 'Form 8332 সংযুক্ত করলে বাবা ও মা দুজনই একই সন্তানের জন্য HOH ফাইল করতে পারবেন।',
      },
      {
        en: 'Can file Single without a divorce decree because living apart for 6 months legally ends the marriage.',
        bn: 'শেষ ৬ মাস আলাদা থাকলে কোর্টের ডিভোর্স ডিক্রি ছাড়াই Single ফাইল করা যায়।',
      },
    ],
    explanationEn:
      'Under IRC §7703(b), the child only needs to qualify as the custodial parent’s dependent absent Form 8332. Signing Form 8332 transfers dependency/CTC/ODC to the noncustodial parent while leaving HOH and EITC with the custodial parent.',
    tipEn:
      'A taxpayer living apart without a court decree can qualify as Considered Unmarried with a child/stepchild/foster child, NOT with a parent.',
  },
  audit_3: {
    topicEn: 'Unrelated Household Member (Friend / Partner / Cousin) & HOH',
    questionEn:
      'A taxpayer supported an unrelated live-in friend or partner (gross income < $5,300) for all 12 months. How does this affect Qualifying Relative status and Filing Status?',
    questionBnClean:
      'করদাতা পুরো ১২ মাস বাসায় থাকা অ-আত্মীয় বন্ধু/পার্টনার বা কাজিনের (আয় <$5,300) খরচ বহন করলে ডিপেন্ডেন্ট ও ফাইলিং স্ট্যাটাস কী হবে?',
    correctOptionEn:
      'The person qualifies as a Qualifying Relative ($500 ODC), but an unrelated household member NEVER qualifies the taxpayer for HOH — status stays Single.',
    correctOptionBn:
      'তাঁরা Qualifying Relative ($500 ODC) হতে পারবেন, কিন্তু অ-আত্মীয় হওয়ায় HOH পাওয়া যাবে না—স্ট্যাটাস Single-ই থাকবে।',
    distractors: [
      {
        en: 'Because the person qualifies as a Qualifying Relative and lived there all year, the taxpayer automatically gets Head of Household.',
        bn: 'সারা বছর বাসায় থাকায় ও Qualifying Relative হওয়ায় করদাতা স্বয়ংক্রিয়ভাবে Head of Household পাবেন।',
      },
      {
        en: 'Unrelated friends can never be claimed as dependents under any rule, even if they lived with the taxpayer all year.',
        bn: 'অ-আত্মীয় বন্ধু সারা বছর বাসায় থাকলেও কখনোই Qualifying Relative ডিপেন্ডেন্ট হতে পারেন না।',
      },
      {
        en: 'The taxpayer can claim the $2,200 Child Tax Credit and file Qualifying Surviving Spouse.',
        bn: 'করদাতা তাঁর জন্য $2,200 Child Tax Credit ও QSS স্ট্যাটাস নিতে পারবেন।',
      },
    ],
    explanationEn:
      'Under IRC §2(b)(1)(A)(ii), only qualifying relatives related by blood, marriage, or adoption (such as parents, siblings, or children) can unlock Head of Household. Unrelated household members only yield the $500 Credit for Other Dependents.',
    tipEn:
      'Do not override tax software to HOH when the only dependent is an unrelated live-in partner, friend, or cousin.',
  },
  audit_4: {
    topicEn: 'MFS Income Splitting in the 9 Community Property States',
    questionEn:
      'A married couple living together in California (one of the 9 Community Property States) decides to file Married Filing Separately (MFS) where Spouse A earned $90,000 W-2 and Spouse B earned $30,000 W-2. How must income be reported?',
    questionBnClean:
      'ক্যালিফোর্নিয়া (Community Property State)-য় বসবাসরত দম্পতি MFS ফাইল করলে এবং একজনের $90,000 ও অপরজনের $30,000 W-2 আয় থাকলে কীভাবে রিপোর্ট করতে হবে?',
    correctOptionEn:
      'Combined earned income and withholding are generally split 50/50 ($60,000 each) across both MFS returns, with Form 8958 attached.',
    correctOptionBn:
      'দুজনের উপার্জিত আয় ও উইথহোল্ডিং ৫০/৫০ ভাগ হবে ($60,000 করে) এবং উভয় রিটার্নে Form 8958 জমা দিতে হবে।',
    distractors: [
      {
        en: 'Spouse A reports only $90,000 and Spouse B reports only $30,000 with no splitting required in California.',
        bn: 'ক্যালিফোর্নিয়াতেও স্বামী শুধু $90,000 এবং স্ত্রী শুধু $30,000 দেখাবেন—কোনো ভাগ করার দরকার নেই।',
      },
      {
        en: 'All $120,000 must be reported solely on the higher-earning spouse’s MFS return.',
        bn: 'মোট $120,000 শুধু বেশি আয়ের স্পাউসের MFS রিটার্নেই দেখাতে হবে।',
      },
      {
        en: 'Community property rules double the Standard Deduction for both MFS filers to $32,200 each.',
        bn: 'Community Property নিয়মে MFS করলে দুজনই $32,200 করে Standard Deduction পান।',
      },
    ],
    explanationEn:
      'In the 9 Community Property States (AZ, CA, ID, LA, NV, NM, TX, WA, WI), MFS spouses living together generally split community wages and tax withholding equally on Form 8958 — often eliminating any student-loan IBR benefit.',
    tipEn:
      'Always check the taxpayer’s state of residence before recommending MFS in Form 1040 returns.',
  },
  audit_5: {
    topicEn: 'MFS "Last 6 Months Apart" vs. "Entire 12 Months Apart" Rules',
    questionEn:
      'An MFS taxpayer lived with their spouse from January through May and lived apart for the last 7 months of the year. Which MFS rule still applies?',
    questionBnClean:
      'একজন MFS করদাতা জানুয়ারি–মে স্পাউসের সাথে একসাথে ছিলেন এবং শেষ ৭ মাস আলাদা ছিলেন। তাঁর ওপর কোন MFS নিয়ম প্রযোজ্য হবে?',
    correctOptionEn:
      'The $0 Social Security base, $0–$10k IRA limit, and $0 Rental $25k Passive Loss ban still apply because they lived together at ANY time during the year.',
    correctOptionBn:
      'বছরের ১ দিনও একসাথে থাকায় Social Security ($0 বেস), IRA ($0–$10k) ও Rental $25k লস ছাড় ($0)-এর কঠোর নিষেধাজ্ঞা প্রযোজ্য হবে।',
    distractors: [
      {
        en: 'Living apart for 6+ months removes all MFS penalties on Social Security, IRAs, and the $25,000 rental loss allowance.',
        bn: '৬ মাসের বেশি আলাদা থাকলে Social Security, IRA ও $25,000 রেন্টাল লসের কোনো MFS শাস্তি থাকে না।',
      },
      {
        en: 'Rental passive losses and Social Security exemptions are cut in half (50%) when separated for 6+ months.',
        bn: '৬ মাসের বেশি আলাদা থাকলে রেন্টাল লস ও সোশ্যাল সিকিউরিটি সীমা অর্ধেক (৫০%) হয়ে যায়।',
      },
      {
        en: 'Living apart for 6+ months turns Married Filing Separately into Single status automatically.',
        bn: '৬ মাসের বেশি আলাদা থাকলে MFS স্বয়ংক্রিয়ভাবে Single স্ট্যাটাস হয়ে যায়।',
      },
    ],
    explanationEn:
      'MFS uses two distinct time thresholds: "Last 6 months apart" unlocks HOH and EITC, whereas "did NOT live together at ANY time during the year" (all 12 months apart) is required to escape the MFS $0 Social Security base, $0–$10k IRA limit, and $0 rental loss rule.',
    tipEn:
      'Verify whether the couple lived together even one day in January before allowing Rental $25k losses or $25k SS base on MFS.',
  },
  audit_6: {
    topicEn: 'Qualifying Child Support Test: Scholarships & Unspent Savings',
    questionEn:
      'A 20-year-old full-time college student lives with parents, received a $20,000 scholarship, earned $12,000 at a summer job, and deposited $10,000 into savings (spending only $2,000). How are the scholarship and savings treated in the Qualifying Child Support Test?',
    questionBnClean:
      'একজন ২০ বছরের ফুল-টাইম কলেজ ছাত্র $20,000 স্কলারশিপ পেয়েছে, $12,000 আয় করে $10,000 সেভিংসে জমা রেখে মাত্র $2,000 খরচ করেছে। Support Test-এ এগুলো কীভাবে গণ্য হবে?',
    correctOptionEn:
      'Scholarships received by a full-time student and unspent earnings put into savings do NOT count as support provided by the child.',
    correctOptionBn:
      'ফুল-টাইম ছাত্রের স্কলারশিপ Support Test-এ বাদ যায় এবং খরচ না করে সেভিংসে জমানো অর্থও নিজের সাপোর্ট হিসেবে গণ্য হয় না।',
    distractors: [
      {
        en: 'Both the $20,000 scholarship and the $10,000 saved in the bank count as self-support, failing the Qualifying Child test.',
        bn: 'স্কলারশিপ এবং ব্যাংকে জমানো টাকা—উভয়ই ছাত্রের নিজের সাপোর্ট হিসেবে গণ্য হয়ে QC টেস্ট ফেল করে।',
      },
      {
        en: 'Earning $12,000 fails the $5,300 gross income limit for a Qualifying Child.',
        bn: '$12,000 আয় করায় Qualifying Child-এর $5,300 গ্রস ইনকাম সীমা অতিক্রম করে গেছে।',
      },
      {
        en: 'Scholarships count 50% toward self-support and disqualify parents from claiming the American Opportunity Tax Credit (AOTC).',
        bn: 'স্কলারশিপের ৫০% নিজের সাপোর্ট হিসেবে গণ্য হয় এবং বাবা-মায়ের AOTC ক্রেডিট বাতিল করে।',
      },
    ],
    explanationEn:
      'Under IRC §152(f)(5) and IRS Pub 501, scholarships for full-time students are ignored in the Support Test, money placed into savings is not spent on support, and Qualifying Child has NO $5,300 gross income limit.',
    tipEn:
      'Always ask what portion of a college student’s wages was actually spent on living costs versus saved before disqualifying them as a Qualifying Child.',
  },
  audit_7: {
    topicEn: 'Nonresident Alien (NRA) Spouse: HOH (§2(b)(2)(C)) vs. EITC (§32(d))',
    questionEn:
      'A U.S. citizen lives all year with their Nonresident Alien (NRA) spouse (no SSN) and their 5-year-old U.S. citizen child (valid SSN). What can the U.S. citizen claim?',
    questionBnClean:
      'একজন U.S. Citizen করদাতা Nonresident Alien (NRA) স্পাউসের সাথে একসাথে বসবাস করেন এবং তাঁদের ৫ বছরের U.S. Citizen সন্তান আছে। তিনি কী কী পাবেন?',
    correctOptionEn:
      'Can file HOH (§2(b)(2)(C)) and claim the $2,200 Child Tax Credit, but CANNOT claim EITC (§32(d)) because they lived with their spouse.',
    correctOptionBn:
      'IRC §2(b)(2)(C) অনুযায়ী HOH ও $2,200 CTC পাবেন, কিন্তু স্পাউসের সাথে একসাথে থাকায় §32(d) অনুযায়ী EITC পাবেন না!',
    distractors: [
      {
        en: 'Qualifies for HOH, the $2,200 Child Tax Credit, AND full EITC since Head of Household automatically unlocks EITC.',
        bn: 'HOH পেলেই স্বয়ংক্রিয়ভাবে EITC পাওয়া যায়—তাই HOH, $2,200 CTC এবং EITC সবই পাবেন।',
      },
      {
        en: 'Cannot file HOH while living with an NRA spouse; must file MFS with $0 CTC.',
        bn: 'NRA স্পাউসের সাথে একসাথে থাকলে HOH পাওয়া যায় না; বাধ্যতামূলক MFS করতে হবে।',
      },
      {
        en: 'Filing MFJ via §6013(g) with an ITIN (Form W-7) for the spouse unlocks full EITC.',
        bn: 'স্পাউসের জন্য W-7 (ITIN) দিয়ে §6013(g)-তে MFJ করলে পূর্ণ EITC পাওয়া যাবে।',
      },
    ],
    explanationEn:
      'IRC §2(b)(2)(C) treats a taxpayer with an NRA spouse as unmarried for HOH if another qualifying person (like a child) lives with them, allowing HOH + $2,200 CTC. However, IRC §32(d) still bars EITC unless spouses live apart the last 6 months (and MFJ with an ITIN spouse also fails EITC SSN rules).',
    tipEn:
      'Verify Form 8867 carefully: do NOT claim EITC when a client lives with an NRA spouse, even when HOH is completely valid.',
  },
  audit_8: {
    topicEn: '2026 Child Tax Credit ($2,200 & SSN) vs. ODC ($500 & ITIN)',
    questionEn:
      'Under 2025/2026 IRS rules, what separates the Child Tax Credit (CTC) from the Credit for Other Dependents (ODC) regarding maximum amount and Taxpayer ID?',
    questionBnClean:
      '২০২৫/২০২৬ নিয়মে Child Tax Credit (CTC) এবং Credit for Other Dependents (ODC)-এর টাকার পরিমাণ ও SSN/ITIN শর্তের পার্থক্য কী?',
    correctOptionEn:
      'CTC provides up to $2,200 per child under age 17 ONLY with a valid SSN issued by the due date; an ITIN dependent or child age 17+ qualifies only for up to $500 ODC.',
    correctOptionBn:
      'CTC সর্বোচ্চ $2,200 (<১৭ বছর ও ডিউ ডেটের আগে ইস্যুকৃত valid SSN বাধ্যতামূলক); শুধু ITIN থাকলে বা বয়স ১৭+ হলে সর্বোচ্চ $500 ODC মেলে।',
    distractors: [
      {
        en: 'CTC is capped at $2,000 and allows either an SSN or an ITIN for any child under age 19.',
        bn: 'CTC সর্বোচ্চ $2,000 এবং ১৯ বছরের নিচের যেকোনো সন্তানের ITIN বা SSN উভয়েই পাওয়া যায়।',
      },
      {
        en: 'Dependents with an ITIN qualify for $2,200 CTC as long as they are U.S. residents for tax purposes.',
        bn: 'আমেরিকান রেসিডেন্ট হলে শুধু ITIN দিয়েই $2,200 CTC পাওয়া যায়।',
      },
      {
        en: 'ODC is a refundable credit worth $1,400 per dependent of any citizenship or country.',
        bn: 'ODC একটি রিফান্ডেবল ক্রেডিট যার পরিমাণ প্রতি ডিপেন্ডেন্টে $1,400।',
      },
    ],
    explanationEn:
      'The updated Child Tax Credit is up to $2,200 per qualifying child under age 17 who holds a valid SSN issued on or before the return due date. Dependents age 17+ or holding an ITIN/ATIN qualify instead for the $500 nonrefundable ODC (Schedule 8812).',
    tipEn:
      'Verify the child’s actual Social Security card issue date before claiming CTC on newborn or new-immigrant returns.',
  },
  audit_9: {
    topicEn: 'QSS 12-Month Child Rule & Social Security Base ($25k vs. $32k)',
    questionEn:
      'Which subtle rule applies to Qualifying Surviving Spouse (QSS) compared to Married Filing Jointly (MFJ)?',
    questionBnClean:
      'Married Filing Jointly (MFJ)-এর তুলনায় Qualifying Surviving Spouse (QSS)-এ কোন সূক্ষ্ম পার্থক্য ও নিয়ম প্রযোজ্য?',
    correctOptionEn:
      'QSS matches MFJ’s $32,200 Standard Deduction, requires claiming a child who lived in the home all 12 months (no Form 8332 release), and uses the $25,000 / $34,000 Social Security base (NOT $32k).',
    correctOptionBn:
      'QSS-এ Standard Deduction MFJ-এর সমান ($32,200), সন্তানকে ১২ মাস থাকতে ও ক্লেম করতে হয় (8332 নয়), কিন্তু Social Security বেস $25k/$34k ($32k নয়)।',
    distractors: [
      {
        en: 'QSS uses the $32,000 / $44,000 MFJ Social Security threshold and lets you file QSS even if you release the child via Form 8332.',
        bn: 'QSS-এ Social Security বেস $32,000 / $44,000 এবং Form 8332 দিয়ে সন্তান ছেড়ে দিলেও QSS পাওয়া যায়।',
      },
      {
        en: 'QSS is available forever after a spouse passes away, even after remarrying, and uses the $24,150 Standard Deduction.',
        bn: 'পুনরায় বিয়ে করলেও আজীবন QSS ফাইল করা যায় এবং এর Standard Deduction $24,150।',
      },
      {
        en: 'QSS allows claiming an unrelated friend or elderly parent as the qualifying person.',
        bn: 'সন্তান ছাড়াও বৃদ্ধ মা-বাবা বা বন্ধুকে দেখিয়ে QSS স্ট্যাটাস নেওয়া যায়।',
      },
    ],
    explanationEn:
      'Per IRC §2(a) and IRS Pub 915, QSS lasts for 2 tax years following the year of death (if not remarried) with a claimed child living in the home all year, but uses the $25,000 / $34,000 Social Security base rather than MFJ’s $32,000 / $44,000.',
    tipEn:
      'Also remember that some U.S. states (like FL, TX, PA, GA, MD) do not issue formal court legal separation decrees, so separated couples without divorce cannot file Single.',
  },
  audit_10: {
    topicEn: 'Schedule C QBI Deduction (Form 8995) & Hobby Loss Trap (IRC §183)',
    questionEn:
      'How do the 20% QBI Deduction (IRC §199A) and the Hobby Loss rule (IRC §183) affect Schedule C self-employed clients?',
    questionBnClean:
      'Schedule C ফ্রিল্যান্সারদের ক্ষেত্রে ২০% QBI Deduction (Form 8995) এবং Hobby Loss (IRC §183) কীভাবে কাজ করে?',
    correctOptionEn:
      'Eligible Schedule C businesses get an extra 20% QBI deduction (Form 8995), whereas an activity declared a Hobby (§183) taxes 100% of gross income with $0 business expenses deductible.',
    correctOptionBn:
      'যোগ্য ব্যবসায় নিট আয়ের ওপর ২০% QBI (Form 8995) মেলে; কিন্তু লাভের উদ্দেশ্য না থাকায় Hobby (§183) হলে পুরো গ্রস আয় ট্যাক্সেবল হয় ও $0 খরচ বাদ যায়।',
    distractors: [
      {
        en: 'Hobby activities allow deducting expenses up to hobby income directly on Schedule C to wipe out profit.',
        bn: 'Hobby আয়ের সমপরিমাণ খরচ সরাসরি Schedule C-তে বাদ দিয়ে লাভ শূন্য করা যায়।',
      },
      {
        en: 'The 20% QBI deduction reduces Self-Employment tax on Schedule SE as well as income tax.',
        bn: '২০% QBI ডিডাকশন ইনকাম ট্যাক্সের পাশাপাশি Schedule SE-র ১৫.৩% ট্যাক্সও কমিয়ে দেয়।',
      },
      {
        en: 'Every Schedule C business automatically gets QBI regardless of SSTB rules or high taxable income.',
        bn: 'আয়ের পরিমাণ বা SSTB যাই হোক না কেন, সব ব্যবসাই সীমাহীনভাবে QBI পায়।',
      },
    ],
    explanationEn:
      'Form 8995 calculates the 20% Qualified Business Income deduction against income tax (subject to filing-status SSTB phaseouts). Conversely, if an activity lacks profit motive under §183, gross income goes to Schedule 1 Line 8j and hobby expenses are disallowed.',
    tipEn:
      'Document business bank accounts, marketing, and the 3-of-5 profitable years presumption to protect multi-year Schedule C startups from §183 Hobby classification.',
  },
  audit_11: {
    topicEn: 'Child Care Credit (2441), Kiddie Tax (8615) & Backdoor Roth (8606)',
    questionEn:
      'Which set of rules is ACCURATE for Form 2441 (Child Care), Form 8615 (Kiddie Tax), and Form 8606 (Backdoor Roth)?',
    questionBnClean:
      'Form 2441 (চাইল্ড কেয়ার), Form 8615 (Kiddie Tax) এবং Form 8606 (Backdoor Roth)-এর ক্ষেত্রে কোন নিয়মগুচ্ছ সঠিক?',
    correctOptionEn:
      'Form 2441 covers children under age 13 (no dependent providers); Kiddie Tax (8615) applies above $2,700 unearned income (using higher parent’s rate if MFS); Form 8606 aggregates Dec 31 Trad/SEP/SIMPLE IRA balances.',
    correctOptionBn:
      'Form 2441 শুধু <১৩ বছর সন্তানের জন্য (ডিপেন্ডেন্ট কেয়ারার নয়); Kiddie Tax (8615) >$2,700 বিনিয়োগ আয়ে (MFS হলে বেশি আয়ের প্যারেন্টের রেট); Form 8606 ৩১ ডিসেম্বরের সব Trad/SEP/SIMPLE IRA যোগ করে।',
    distractors: [
      {
        en: 'Form 2441 applies up to age 16 including overnight summer camp, and Backdoor Roth ignores pre-existing SEP IRA balances.',
        bn: 'Form 2441 ১৬ বছর পর্যন্ত ও ওভারনাইট ক্যাম্পে পাওয়া যায়, আর Backdoor Roth-এ পুরনো SEP IRA ধরা হয় না।',
      },
      {
        en: 'Kiddie Tax (Form 8615) lets MFS parents choose the lower-earning spouse’s tax bracket, and Backdoor Roth requires Form 8889.',
        bn: 'Kiddie Tax-এ MFS বাবা-মায়ের মধ্যে কম আয়ের স্পাউসের রেট নেওয়া যায় এবং Backdoor Roth-এ Form 8889 লাগে।',
      },
      {
        en: 'Payments to your own 16-year-old dependent child for babysitting qualify for Form 2441 Child Care Credit.',
        bn: 'নিজের ১৬ বছর বয়সী ডিপেন্ডেন্ট সন্তানকে বাচ্চা দেখার বেতন দিলে Form 2441 ক্রেডিট পাওয়া যায়।',
      },
    ],
    explanationEn:
      'Form 2441 requires the child to be under 13 and bars overnight camp or payments to your spouse/dependent/child under 19; Form 8615 taxes unearned income over $2,700 using the higher-earning MFS parent’s bracket; Form 8606 applies the Dec 31 IRA Pro-Rata rule.',
    tipEn:
      'Always verify Forms 2441, 8615, and 8606 before finalizing returns for families or high-income Roth converters.',
  },
  audit_12: {
    topicEn: 'Form 4868 Extension, MFJ→MFS Lock & $75k MFS Safe Harbor',
    questionEn:
      'Which compliance rule governs Form 4868 extensions, amending MFJ vs. MFS on Form 1040-X, and Form 2210 Estimated Tax Safe Harbor?',
    questionBnClean:
      'Form 4868 এক্সটেনশন, Form 1040-X-এ MFJ বনাম MFS পরিবর্তন এবং Form 2210 Safe Harbor নিয়ে কোন নিয়মটি সঠিক?',
    correctOptionEn:
      'Form 4868 extends filing ONLY (not payment); after April 15 you can amend MFS→MFJ within 3 years (but NOT MFJ→MFS); and the 110% Safe Harbor triggers at >$75,000 AGI for MFS ($150k others).',
    correctOptionBn:
      'Form 4868 শুধু ফাইলিং বাড়ায় (পেমেন্ট নয়); ১৫ এপ্রিলের পর MFS→MFJ করা যায় (MFJ→MFS বন্ধ); আর MFS-এ ১১০% Safe Harbor >$75,000 AGI-তেই চালু হয় ($150k নয়)।',
    distractors: [
      {
        en: 'Filing Form 4868 stops all interest on unpaid taxes until October 15, and MFJ can be amended to MFS for up to 3 years.',
        bn: 'Form 4868 দিলে ১৫ অক্টোবর পর্যন্ত কোনো সুদ আসে না, এবং ৩ বছরের মধ্যে MFJ থেকে MFS করা যায়।',
      },
      {
        en: 'The 110% Estimated Tax Safe Harbor starts at prior-year AGI > $150,000 for every status including MFS.',
        bn: 'MFS সহ সব স্ট্যাটাসেই ১১০% Safe Harbor-এর সীমা আগের বছরের $150,000 AGI।',
      },
      {
        en: 'Neither MFS→MFJ nor MFJ→MFS is permitted on Form 1040-X once the original return is e-filed.',
        bn: 'একবার ই-ফাইল হয়ে গেলে Form 1040-X দিয়ে MFS→MFJ বা MFJ→MFS কোনোটিই করা যায় না।',
      },
    ],
    explanationEn:
      'IRC §6654 halves the high-income 110% Safe Harbor threshold from $150,000 down to $75,000 for MFS. Under Treas. Reg. §1.6013-1, MFJ cannot be amended to MFS after the due date, and Form 4868 never extends time to pay.',
    tipEn:
      'Only a superseding return filed ON OR BEFORE the April 15 due date can switch an MFJ return to MFS.',
  },
  audit_13: {
    topicEn: 'Under-$600 Zelle/Cash Income & Dual-Job Excess Social Security Credit',
    questionEn:
      'A taxpayer earned $350 via Zelle without a 1099 and also worked two W-2 jobs whose combined wages exceeded $184,500 in 2026. How should both items be handled?',
    questionBnClean:
      'একজন করদাতা 1099 ছাড়াই Zelle-তে $350 কাজ করেছেন এবং দুটি W-2 চাকরিতে মোট আয় ২০২৬-এর $184,500 সীমা ছাড়িয়েছে। কীভাবে হ্যান্ডেল করবেন?',
    correctOptionEn:
      'Report the $350 Zelle income from dollar one (Schedule SE applies if net profit >= $400), and claim excess Social Security tax withheld across the two employers on Schedule 3, Line 11.',
    correctOptionBn:
      'Zelle-র $350 প্রথম ডলার থেকেই রিপোর্ট করতে হবে (নিট লাভ >=$400 হলে Schedule SE), এবং দুটি জবে অতিরিক্ত কাটা SS ট্যাক্স Schedule 3, Line 11-এ ফেরত নিতে হবে।',
    distractors: [
      {
        en: 'Skip reporting cash/Zelle under $600 because no 1099 was issued, and ask the second employer for a W-2c instead of using Schedule 3.',
        bn: '1099 না থাকায় $600-এর নিচের Zelle বাদ দিন, আর বাড়তি SS ট্যাক্স রিটার্নে না নিয়ে দ্বিতীয় কোম্পানির কাছ থেকে W-2c চান।',
      },
      {
        en: 'Combine both spouses’ W-2 wages to exceed $184,500 and claim excess Social Security tax on Form 1040 Line 1a.',
        bn: 'স্বামী-স্ত্রীর W-2 যোগ করে $184,500 পার হলে অতিরিক্ত SS ট্যাক্স Line 1a-তে কমানো যায়।',
      },
      {
        en: 'Excess Social Security withholding is nonrefundable and permanently lost once withheld by separate employers.',
        bn: 'দুটি আলাদা কোম্পানি থেকে বেশি SS ট্যাক্স কাটা হলে তা আর কখনো ফেরত পাওয়া যায় না।',
      },
    ],
    explanationEn:
      '1099 thresholds apply to the payer, not the taxpayer—all earned income is taxable from dollar one. Meanwhile, when an individual changes jobs or holds two jobs whose combined 2026 W-2 wages exceed $184,500 (max SS tax $11,439), Schedule 3 Line 11 refunds the excess.',
    tipEn:
      'Always check W-2 Box 4 totals on multi-W-2 returns, remembering the $184,500 cap is per person (never combine spouses).',
  },
  audit_14: {
    topicEn: 'Form 1099-G State Tax Refund & Tax Benefit Rule (IRC §111)',
    questionEn:
      'A preparer sees Form 1099-G (Box 2 State Tax Refund) and wants to report it directly onto Schedule 1, Line 1. Under the Tax Benefit Rule (IRC §111), what must be checked first?',
    questionBnClean:
      'ক্লায়েন্ট Form 1099-G (Box 2 স্টেট ট্যাক্স রিফান্ড) আনলে সরাসরি Schedule 1 Line 1-এ বসানোর আগে Tax Benefit Rule (IRC §111) অনুযায়ী কী যাচাই করতে হবে?',
    correctOptionEn:
      'Check the prior-year return: if the taxpayer claimed the Standard Deduction (did not itemize on Schedule A), the state tax refund is 100% nontaxable ($0 on Line 1).',
    correctOptionBn:
      'আগের বছরের রিটার্ন চেক করুন: Standard Deduction নিয়ে থাকলে (Schedule A Itemize না করলে) স্টেট ট্যাক্স রিফান্ড ১০০% করমুক্ত ($0)।',
    distractors: [
      {
        en: 'Always add the full Form 1099-G Box 2 amount onto Schedule 1, Line 1 as taxable income regardless of prior deductions.',
        bn: 'আগের বছর যাই নিয়ে থাকুক না কেন, Form 1099-G Box 2-এর পুরো টাকা সবসময় Schedule 1 Line 1-এ যোগ করতে হয়।',
      },
      {
        en: 'Only state tax refunds exceeding $600 are taxable; any refund under $600 is excluded for itemizers.',
        bn: 'কেবল $600-এর বেশি স্টেট রিফান্ড ট্যাক্সেবল হয়; Itemize করলেও $600-এর নিচের রিফান্ড করমুক্ত।',
      },
      {
        en: 'Report Form 1099-G Box 2 state tax refunds on Form 1040 Line 1a alongside W-2 wages.',
        bn: 'Form 1099-G Box 2-এর স্টেট রিফান্ড W-2 বেতনের সাথে Form 1040 Line 1a-তে বসাতে হয়।',
      },
    ],
    explanationEn:
      'Under IRC §111 (Tax Benefit Rule), a state/local income tax refund is only taxable if deducting that tax on prior-year Schedule A actually reduced federal tax (and even itemizers hit by the SALT cap may owe $0 tax on the refund).',
    tipEn:
      'Since ~80–90% of individual filers take the Standard Deduction, blindly entering Form 1099-G Box 2 onto Schedule 1 Line 1 overtaxes clients.',
  },
  audit_15: {
    topicEn: 'Crypto-to-Crypto Swaps, Staking & Airdrops (No Cash-Out to Bank)',
    questionEn:
      'A client swapped Bitcoin directly for Ethereum (never withdrawing USD to a bank) and also received staking rewards. How does the IRS treat both?',
    questionBnClean:
      'একজন ক্লায়েন্ট ব্যাংকে কোনো টাকা না তুলেই শুধু Bitcoin থেকে Ethereum-এ swap করেছেন এবং কিছু Staking Reward পেয়েছেন। IRS নিয়মে এগুলোর ট্যাক্স কী?',
    correctOptionEn:
      'Swapping one crypto for another triggers a taxable Capital Gain/Loss (Form 8949 / 1099-DA), while staking/airdrops are ordinary income (Schedule 1 Line 8v) at FMV when received.',
    correctOptionBn:
      'এক ক্রিপ্টো দিয়ে আরেক ক্রিপ্টো swap করলেই Capital Gain/Loss (Form 8949) হয়, আর Staking/Airdrop পাওয়া মাত্রই বাজারমূল্যে Ordinary Income (Schedule 1 Line 8v) হয়।',
    distractors: [
      {
        en: 'Crypto gains are only taxable once converted to U.S. dollars and withdrawn to a bank account.',
        bn: 'ব্যাংক অ্যাকাউন্টে ইউএস ডলার না তোলা পর্যন্ত ক্রিপ্টোকারেন্সি Swap বা ট্রেডে কোনো ট্যাক্স আসে না।',
      },
      {
        en: 'Crypto-to-crypto swaps qualify as tax-deferred Like-Kind Exchanges (§1031) with $0 immediate gain.',
        bn: 'ক্রিপ্টো থেকে ক্রিপ্টো Swap করলে Like-Kind Exchange (§1031) হিসেবে কোনো ট্যাক্স লাগে না।',
      },
      {
        en: 'Answer "No" to the Form 1040 Digital Assets question whenever all transactions occur inside one exchange.',
        bn: 'একই এক্সচেঞ্জের ভেতর লেনদেন হলে Form 1040-এর Digital Assets প্রশ্নে "No" দেওয়া যায়।',
      },
    ],
    explanationEn:
      'Per IRS Notice 2014-21 and Form 1099-DA rules, exchanging one digital asset for another is a taxable disposition on Form 8949/Schedule D, and staking/mining/airdrops are ordinary income on receipt (Schedule 1 Line 8v).',
    tipEn:
      'Always answer "Yes" on the Form 1040 Digital Assets question when swaps, sales, or staking rewards occurred.',
  },
  audit_16: {
    topicEn: 'FBAR (FinCEN Form 114): $10,000 Aggregate Foreign Account Limit',
    questionEn:
      'A U.S. taxpayer holds three foreign bank accounts abroad with peak balances of $4,000, $4,000, and $3,000 on a single day. When is FBAR (FinCEN Form 114) required?',
    questionBnClean:
      'একজন করদাতার আমেরিকার বাইরের ৩টি ব্যাংক অ্যাকাউন্টে একই দিনে যথাক্রমে $4,000, $4,000 ও $3,000 সর্বোচ্চ ব্যালেন্স ছিল। কখন FBAR (FinCEN 114) বাধ্যতামূলক?',
    correctOptionEn:
      'Mandatory now — FBAR is triggered whenever the AGGREGATE maximum balance across all non-U.S. accounts exceeds $10,000 on ANY day ($11,000 > $10,000), plus Schedule B Part III "Yes".',
    correctOptionBn:
      'এখনই বাধ্যতামূলক—সবগুলো বিদেশি অ্যাকাউন্টের যোগফল বছরের যেকোনো একদিনে >$10,000 ($11,000) হলেই FinCEN 114 ও Schedule B Part III "Yes" দিতে হবে।',
    distractors: [
      {
        en: 'Not required because no single foreign bank account individually exceeded $10,000.',
        bn: 'কোনো একক অ্যাকাউন্টে $10,000 না থাকায় FBAR রিপোর্ট করার প্রয়োজন নেই।',
      },
      {
        en: 'Foreign accounts in Bangladesh or India only require FBAR if the year-end balance exceeds $50,000.',
        bn: 'বাংলাদেশ বা বিদেশের অ্যাকাউন্টে বছর শেষে $50,000 ছাড়ালেই কেবল FBAR দিতে হয়।',
      },
      {
        en: 'FBAR is reported only if the foreign accounts earned over $1,500 in taxable bank interest.',
        bn: 'বিদেশি ব্যাংক অ্যাকাউন্ট থেকে $1,500-এর বেশি সুদ পেলেই কেবল FBAR জমা দিতে হয়।',
      },
    ],
    explanationEn:
      'Under 31 USC §5314, if the combined maximum value of all foreign financial accounts (savings, checking, fixed deposits) exceeds $10,000 at any point in the year, FinCEN Form 114 and Schedule B Part III are mandatory — penalties start at $10,000+ per report.',
    tipEn:
      'Ask every immigrant or dual-national client about joint, family, or savings accounts abroad even if interest is small.',
  },
  audit_17: {
    topicEn: 'Separate Bedrooms Under the Same Roof ("Lived Apart" Trap)',
    questionEn:
      'A married couple lived in separate bedrooms inside the same house during the last 6 months and split household bills. Can one spouse file Head of Household (HOH) as "Considered Unmarried"?',
    questionBnClean:
      'বিবাহিত দম্পতি শেষ ৬ মাস একই বাসার আলাদা বেডরুমে বসবাস করেছেন ও খরচ ভাগ করে নিয়েছেন। তাঁদের একজন কি "Considered Unmarried" হিসেবে HOH পাবেন?',
    correctOptionEn:
      'No — living under the same roof (same residence) fails the IRS "lived apart" test under IRC §7703(b), even in separate bedrooms with separate bills.',
    correctOptionBn:
      'না—IRC §7703(b) অনুযায়ী একই ছাদের নিচে (একই বাসায়) আলাদা রুমে থাকলেও তাঁরা "lived apart" হিসেবে গণ্য হন না; ভিন্ন বাসস্থান বাধ্যতামূলক।',
    distractors: [
      {
        en: 'Yes — keeping separate bedrooms and separate grocery/utility bills satisfies the 6-month lived-apart rule for HOH.',
        bn: 'হ্যাঁ—আলাদা রুম ব্যবহার করলে এবং বিল ভাগ করে দিলে ৬ মাসের lived-apart শর্ত পূরণ হয়ে যায়।',
      },
      {
        en: 'Yes — they can both file Single without a divorce decree once they live in separate rooms.',
        bn: 'হ্যাঁ—আলাদা রুমে থাকলে ডিভোর্স ডিক্রি ছাড়াই দুজন Single ফাইল করতে পারবেন।',
      },
      {
        en: 'Yes — as long as they slept apart for at least 90 days before December 31.',
        bn: 'হ্যাঁ—৩১ ডিসেম্বরের আগে অন্তত ৯০ দিন আলাদা রুমে থাকলেই HOH হয়ে যায়।',
      },
    ],
    explanationEn:
      'Tax Court precedent (Chavarria / Sydnes) and Treas. Reg. §1.7703-1 hold that spouses residing in the same dwelling are NOT living apart for HOH §7703(b), triggering Form 8867 Due Diligence penalties ($635+) if HOH is claimed.',
    tipEn:
      'Confirm separate physical residential addresses before claiming Considered Unmarried HOH on Form 8867.',
  },
};

export const CRITICAL_CASES_EN: Record<string, CriticalCaseEn> = {
  case_1: {
    factsEn: [
      'Amina and Tareq are legally married (no divorce decree) but have lived in completely separate homes since May 15 (apart the last 6+ months).',
      'Their 8-year-old child (valid SSN) lived with Amina all year, and Amina paid 70% of household costs ($28,000 W-2; Tareq earns $85,000).',
      'Amina signed Form 8332 releasing the dependency claim to Tareq.',
    ],
    questionEn: 'What are the correct Filing Statuses and credits for Amina and Tareq?',
    optionsEn: [
      'Amina: MFS (no credits) | Tareq: HOH + CTC',
      'Amina: HOH + EITC (despite Form 8332) | Tareq: MFS + $2,200 CTC (no HOH or EITC)',
      'Amina: Single + CTC | Tareq: MFS + EITC',
      'Both must file MFJ because they have no divorce decree',
    ],
    deepExplanationEn:
      'Amina lived apart the last 6 months, paid >50% of home costs, and the child lived with her >6 months—so under IRC §7703(b) she keeps Considered Unmarried HOH ($24,150) and EITC even after signing Form 8332. Tareq did not live with the child, so he files MFS and receives only dependency + $2,200 CTC via Form 8332.',
  },
  case_2: {
    factsEn: [
      'Riya (age 21) is a full-time university student living at her parents’ home.',
      'She earned $18,000 in a summer internship, saved $15,000 in the bank (spent only $3,000), and received a $22,000 merit scholarship. Parents paid $10,000 toward her support.',
    ],
    questionEn: 'Can Riya’s parents still claim her as a dependent despite her $18,000 wages and $22,000 scholarship?',
    optionsEn: [
      'No, because Riya’s income exceeds the $5,300 limit',
      'No, because her scholarship + earnings mean she provided >50% of her own support',
      'Yes — Riya is a Qualifying Child ($500 ODC + parents get AOTC), because QC has no income cap, bank savings aren’t support, and scholarships are excluded',
      'Only as a Qualifying Relative',
    ],
    deepExplanationEn:
      'Three classic rules combine here: (1) Qualifying Child has NO $5,300 gross income cap; (2) full-time student scholarships ($22k) are excluded from the Support Test; (3) unspent money put into savings ($15k) is not support spent. Out of $13,000 actual support, Riya spent $3,000 (23% < 50%), so parents claim her as QC ($500 ODC + up to $2,500 AOTC).',
  },
  case_3: {
    factsEn: [
      'Alex ($130,000 W-2) and Maya ($20,000 W-2) are married and live together in California (a Community Property State).',
      'Maya has $45,000 in federal student loans ($2,200 interest paid) and wants MFS to lower IBR payments; Alex plans to itemize $21,000 on Schedule A.',
    ],
    questionEn: 'If Alex and Maya file Married Filing Separately (MFS), what happens?',
    optionsEn: [
      'Maya reports only $20,000 income, keeps the $16,100 Standard Deduction, and deducts $2,200 Student Loan Interest',
      'Maya’s wages split 50/50 to $75,000 (Form 8958), Student Loan Interest becomes $0, and Maya’s Standard Deduction is LOCKED to $0 because Alex itemizes',
      'Only Student Loan Interest is lost; everything else stays unchanged',
      'Maya can file HOH and claim $24,150',
    ],
    deepExplanationEn:
      'Triple MFS trap: (1) California is a Community Property State, splitting combined $150k wages 50/50 to $75k each via Form 8958; (2) MFS disallows Student Loan Interest ($0); (3) when one MFS spouse itemizes on Schedule A, the other spouse gets $0 Standard Deduction.',
  },
  case_4: {
    factsEn: [
      'Tanvir is a U.S. citizen ($34,000 W-2). His wife Nusrat is a Nonresident Alien (no SSN/Green Card, $0 income) and lived WITH Tanvir in the U.S. for 8 months.',
      'Their 5-year-old U.S. citizen child (valid SSN) lived with Tanvir all year, and Tanvir paid 100% of household costs.',
    ],
    questionEn: 'What are Tanvir’s valid Filing Status, CTC, and EITC eligibility?',
    optionsEn: [
      'Tanvir gets HOH ($24,150), $2,200 CTC, and full EITC',
      'Tanvir gets HOH ($24,150) and $2,200 CTC (§2(b)(2)(C)), but is DENIED EITC (§32(d)) because he lived with his spouse',
      'Living with an NRA spouse disqualifies HOH; he must file MFS',
      'Filing MFJ with Form W-7 (ITIN) unlocks full EITC',
    ],
    deepExplanationEn:
      'Under IRC §2(b)(2)(C), a U.S. citizen with an NRA spouse and a qualifying child can file HOH ($24,150) and claim $2,200 CTC even while living together. However, IRC §32(d) denies EITC unless separated for the last 6 months (and MFJ with an ITIN spouse also lacks EITC SSN eligibility).',
  },
  case_5: {
    factsEn: [
      'David is unmarried ($85,000 income). His girlfriend Elena lived with him all 12 months ($2,000 income, David paid 100% support).',
      'Meanwhile, David’s mother ($14,000 tax-exempt Social Security + $1,500 bank interest) lives in a nursing home, and David pays 70% of her total support.',
    ],
    questionEn: 'Whom can David claim as dependents, and what is his Filing Status?',
    optionsEn: [
      'Both Elena and his mother are Qualifying Relatives ($1,000 ODC total), and his mother unlocks HOH ($24,150)',
      'Only Elena is QR, and David gets HOH',
      'Only his mother is QR, and David stays Single because she lives separately',
      'His mother fails the $5,300 Gross Income Test because of her $14,000 Social Security',
    ],
    deepExplanationEn:
      'Elena qualifies as QR ($500 ODC) under the 12-month household rule, though unrelated members never grant HOH. His mother’s $14,000 Social Security is tax-exempt so her countable gross income is $1,500 (<$5,300), passing QR ($500 ODC), AND under the Parent Special Rule a parent in a nursing home supported >50% unlocks HOH ($24,150).',
  },
  case_6: {
    factsEn: [
      'Robert’s first wife passed away in February 2026; their 9-year-old child lived with Robert all year.',
      'On December 20, 2026, Robert remarried and lived with his new spouse.',
    ],
    questionEn: 'How must Robert and his deceased spouse file for Tax Year 2026?',
    optionsEn: [
      'MFJ with the deceased spouse and a separate return with his new spouse',
      'MFJ (or MFS) with his new spouse, and the deceased spouse’s final return must be filed MFS',
      'Qualifying Surviving Spouse (QSS) because his first wife died in 2026',
      'Head of Household because his child lived with him all year',
    ],
    deepExplanationEn:
      'Marital status is determined on December 31. Because Robert remarried before Dec 31, 2026, he loses MFJ with his deceased spouse and loses QSS/HOH — he files MFJ (or MFS) with his new spouse, and the deceased spouse’s final return is filed as MFS.',
  },
  case_7: {
    factsEn: [
      'Three U.S. citizen brothers pay 40% ($8k), 35% ($7k), and 25% ($5k) of their mother’s $20,000 annual support (mother has $0 income).',
      'Scenario A: Mother lives permanently in Bangladesh (non-U.S. citizen). Scenario B: Mother lives in Mexico (resident, ITIN).',
    ],
    questionEn: 'What is the tax outcome in Scenario A vs. Scenario B?',
    optionsEn: [
      'In both scenarios, the eldest brother claims his mother via Form 2120 and gets HOH',
      'Scenario A (Bangladesh): Nobody can claim her. Scenario B (Mexico): Eldest brother can claim QR ($500 ODC) via Form 2120, but NO HOH since he didn’t pay >50% alone',
      'Scenario A still allows $500 ODC without HOH',
      'All three brothers split the $500 ODC evenly',
    ],
    deepExplanationEn:
      'Dependents must meet the Citizen/Resident Test (U.S., Canada, or Mexico). Thus a non-citizen mother in Bangladesh cannot be claimed. In Mexico, Form 2120 lets the brother paying >10% (40%) claim QR ($500 ODC) with written waivers, but HOH still requires personally paying >50% of home costs.',
  },
  case_8: {
    factsEn: [
      'Karim (age 66) is a consultant (Schedule C net $120,000) with $22,000 Social Security and $30,000 Long-Term Capital Gain.',
      'His wife (age 64) receives $30,000 pension and they live together. Karim asks to file MFS because his business is separate.',
    ],
    questionEn: 'Which unexpected tax hits occur if Karim files MFS?',
    optionsEn: [
      'Only his Standard Deduction drops to $16,100 with no other downside',
      'Social Security becomes 85% taxable from a $0 base, MAGI exceeds the halved $125k MFS NIIT threshold (3.8% Form 8960), and SSTB QBI limits tighten',
      'Schedule SE Self-Employment tax is waived under MFS',
      'Long-Term Capital Gains drop to 0% under MFS',
    ],
    deepExplanationEn:
      'Filing MFS while living together triggers a $0 Social Security base (85% of $22k taxable immediately) and halves the 3.8% NIIT threshold from $250,000 (MFJ) to $125,000 (Form 8960), while shrinking SSTB QBI limits.',
  },
  case_9: {
    factsEn: [
      'Zahid and his wife lived together Jan 1–Mar 31, then moved into separate homes from April 1 onward (9 months apart, no children).',
      'Zahid has $75,000 W-2 wages, $15,000 Social Security, and $18,000 net Schedule E rental loss, and files MFS.',
    ],
    questionEn: 'Even after living 9 months apart, how are Zahid’s $18,000 rental loss and Social Security treated on MFS?',
    optionsEn: [
      'Living apart >6 months allows the full $18,000 rental loss and $25,000 Social Security base',
      'Both limits are cut by 50% ($9,000 rental loss & $12,500 SS base)',
      'Because they lived together AT ANY TIME (Jan–Mar), Rental Loss allowance = $0 (suspended on Form 8582) and Social Security base = $0',
      'He keeps the rental loss deduction, only losing the Social Security base',
    ],
    deepExplanationEn:
      'While 6 months apart satisfies HOH/EITC, IRC §469(i)(5) (Rental $25k passive loss), IRC §86(c)(1)(C) (Social Security $0 base), and IRA MFS phaseout require living apart ALL 12 months ("not at any time during the year").',
  },
  case_10: {
    factsEn: [
      'Dr. Nabila (Single, $260,000 income) puts $7,000 nondeductible into a Traditional IRA and immediately converts it to Roth IRA (Backdoor Roth).',
      'However, she already held $93,000 pre-tax in an old SEP IRA that remained open on December 31.',
    ],
    questionEn: 'How is Dr. Nabila’s $7,000 Backdoor Roth conversion taxed?',
    optionsEn: [
      '$0 tax because the $7,000 contribution was nondeductible',
      'Under the Form 8606 Pro-Rata Rule, 93% of her $100k aggregated Dec 31 IRAs is pre-tax, making 93% ($6,510) of the $7,000 conversion taxable',
      'The SEP IRA is separate and has no impact',
      'The entire $93,000 SEP IRA becomes immediately taxable',
    ],
    deepExplanationEn:
      'Form 8606 aggregates ALL Traditional, SEP, and SIMPLE IRA balances on Dec 31 ($93k pre-tax + $7k basis = $100k). Because 93% is pre-tax, $6,510 of the $7,000 conversion is taxable (roll SEP IRA into a 401(k) before Dec 31 to avoid Pro-Rata tax).',
  },
  case_11: {
    factsEn: [
      'Hasan (MFJ) sold Tesla stock in his taxable brokerage account on Dec 10 at an $8,000 loss (tax-loss harvesting).',
      'That same week, his wife bought Tesla stock inside her own Roth IRA.',
    ],
    questionEn: 'What happens to Hasan’s $8,000 loss on Schedule D?',
    optionsEn: [
      'Allowed in full ($8,000) because the wife and Roth IRA are separate',
      'Suspended as a Wash Sale and added to the Roth IRA’s cost basis',
      'Under Rev. Rul. 2008-5, it is a Wash Sale and the $8,000 loss is PERMANENTLY disallowed (cannot be added to Roth basis)',
      'Carried forward in full to next year',
    ],
    deepExplanationEn:
      'Wash Sale rules cross between spouses and into IRAs. Per Rev. Rul. 2008-5, selling at a loss in a taxable account and repurchasing inside your or your spouse’s IRA/Roth IRA within 30 days permanently destroys the loss.',
  },
  case_12: {
    factsEn: [
      'Faisal and Tania self-filed MFJ on April 10, then separated in July and asked to amend April’s MFJ return to two MFS returns via Form 1040-X.',
      'Separately, a friend who filed MFS last year had $95,000 AGI and only paid 100% of prior-year tax for estimated safe harbor.',
    ],
    questionEn: 'What are the correct compliance answers for both issues?',
    optionsEn: [
      'MFJ can be amended to MFS within 3 years on Form 1040-X, and 100% satisfies Safe Harbor',
      'After April 15, MFJ → MFS is LOCKED (only MFS → MFJ allowed); and MFS triggers the 110% Safe Harbor at prior AGI > $75,000',
      'Filing Form 4868 now unlocks switching MFJ to MFS',
      'The 110% Safe Harbor threshold stays $150,000 for MFS',
    ],
    deepExplanationEn:
      'Under Treas. Reg. §1.6013-1, taxpayers cannot amend from MFJ to MFS after the due date (only MFS→MFJ within 3 years). Also, Form 2210’s 110% Safe Harbor drops from $150,000 down to $75,000 prior-year AGI for MFS.',
  },
  case_13: {
    factsEn: [
      'Working MFJ couple (each $60k W-2) has a 14-year-old son and a 6-year-old daughter.',
      'They pay the grandmother (NOT their dependent) $2,400 to care for the 6-year-old, and pay $2,000 for overnight summer camp for the 14-year-old.',
    ],
    questionEn: 'How much expense qualifies for the Child & Dependent Care Credit (Form 2441)?',
    optionsEn: [
      '$4,400 ($2,400 + $2,000)',
      'Only $2,400 paid to the grandmother for the 6-year-old (14-year-old is >=13 and overnight camp is disallowed)',
      '$0 because the grandmother is a relative',
      'Only $2,000 for the overnight camp',
    ],
    deepExplanationEn:
      'Form 2441 requires the child to be under age 13 (so age 14 is ineligible), disallows overnight camp, and ALLOWS paying a grandparent/relative as long as that relative is not your dependent (and not your spouse/child under 19).',
  },
  case_14: {
    factsEn: [
      'Sadman (19-year-old full-time student, parents’ dependent in 24% bracket) had $0 W-2 wages in 2026 but made $7,700 Short-Term Capital Gain trading crypto/stocks.',
    ],
    questionEn: 'On Sadman’s own Form 1040, what is his Standard Deduction and how is the $7,700 gain taxed?',
    optionsEn: [
      'He gets the full $16,100 Standard Deduction so his tax is $0',
      'Dependent Standard Deduction is only $1,350 (2026); the excess unearned income above ~$2,700 (~$5,000) is taxed at his parents’ 24% rate via Kiddie Tax (Form 8615)',
      'All $7,700 must be reported directly on his parents’ Form 1040',
      'Kiddie Tax never applies to crypto gains',
    ],
    deepExplanationEn:
      'For dependents without earned income, the 2026 Standard Deduction is capped at $1,350 (not $16,100). Because he is a full-time student under 24 with unearned income >$2,700, Form 8615 (Kiddie Tax) taxes the excess at his parents’ 24% marginal rate.',
  },
  case_15: {
    factsEn: [
      'Tanim (age 35) worked 18 years at the same company ($150k 401(k) balance with a $20,000 loan).',
      'Upon quitting for a new job, he left the $20,000 loan unpaid, withdrew $10,000 cash for a first-time home purchase, and rolled over $120,000 directly to an IRA.',
    ],
    questionEn: 'How are Tanim’s 18 years of service, $20k loan, and $10k first-home withdrawal treated?',
    optionsEn: [
      '18 years of service exempts the entire $30,000 ($20k loan + $10k home) from the 10% penalty',
      '18 years grants 100% vesting only; because he is under age 59½ (and left before age 55), BOTH the unpaid $20k loan (Code M) and $10k first-home 401(k) withdrawal trigger income tax + 10% early penalty (Form 5329)',
      'First-home $10,000 exception applies to 401(k) plans too, so only the loan is penalized',
      'The $120,000 Direct Rollover is also hit with 20% withholding',
    ],
    deepExplanationEn:
      'Vesting depends on years of service, whereas penalty-free withdrawal depends on age (59½ or Rule of 55). Moreover, the $10,000 first-time homebuyer penalty exception applies ONLY to IRAs — NOT 401(k) plans! And an unpaid 401(k) loan after separation becomes a taxable deemed distribution (Code M) + 10% penalty.',
  },
  case_16: {
    factsEn: [
      'Sakib ($52,000 W-2) earned $450 delivering DoorDash and $1,200 via Zelle building a website, receiving zero 1099-NEC or 1099-K forms.',
    ],
    questionEn: 'Without a 1099 form, how must this $1,650 ($450 + $1,200) income be handled?',
    optionsEn: [
      'Completely tax-free since no 1099 was issued',
      'Report only the $1,200 Zelle pay; DoorDash $450 is exempt under $600',
      'Report all $1,650 gross income on Schedule C and pay Self-Employment tax on Schedule SE (net profit >= $400)',
      'Exclude it as a personal gift on Form 1040',
    ],
    deepExplanationEn:
      '1099 thresholds apply to payers, not recipients. All business income is taxable from dollar one on Schedule C (net expenses/mileage allowed), and net SE profit >= $400 triggers Schedule SE (15.3%).',
  },
  case_17: {
    factsEn: [
      'Arif changed employers mid-year in 2026 and received two W-2s: Job A Box 1 = $120,000 (Box 4 SS = $7,440) and Job B Box 1 = $100,000 (Box 4 SS = $6,200).',
      'Total wages = $220,000 vs. 2026 Social Security wage base of $184,500 (max annual SS tax = $11,439).',
    ],
    questionEn: 'How should the $2,201 excess Social Security tax withheld ($13,640 − $11,439) be recovered?',
    optionsEn: [
      'Ask Job B’s employer to issue Form W-2c; nothing can be claimed on Form 1040',
      'Claim $2,201 directly on Schedule 3, Line 11 ("Excess Social Security tax withheld") as a credit/refund',
      'Combine with spouse’s wages to offset the limit',
      'Excess Social Security withholding is never refundable',
    ],
    deepExplanationEn:
      'Each unrelated employer withholds 6.2% up to $184,500 independently. When one employee’s combined W-2 Box 4 exceeds the annual $11,439 max (2026), claim the excess on Form 1040 Schedule 3, Line 11.',
  },
  case_18: {
    factsEn: [
      'Nilufa (Single) took the Standard Deduction on her 2025 tax return (did NOT itemize on Schedule A).',
      'In January 2026, she received Form 1099-G showing Box 2 = $1,600 state income tax refund.',
    ],
    questionEn: 'How much of Nilufa’s $1,600 Form 1099-G state tax refund is taxable on her 2026 Form 1040?',
    optionsEn: [
      'All $1,600 must be reported on Schedule 1, Line 1',
      '$0 (100% nontaxable) under the Tax Benefit Rule because she took the Standard Deduction in 2025',
      'Half ($800) is taxable',
      'Only $1,000 (amount over $600) is taxable',
    ],
    deepExplanationEn:
      'Under IRC §111 (Tax Benefit Rule), a state tax refund is $0 taxable if the taxpayer took the Standard Deduction in the prior year because the state tax never reduced prior-year federal taxable income.',
  },
  case_19: {
    factsEn: [
      'Rafi bought Bitcoin for $10,000 in 2025, swapped it for $18,000 of Ethereum in 2026 without cashing out USD, and later sold the Ethereum for $15,000.',
    ],
    questionEn: 'How must Rafi report the Digital Assets question and Capital Gains/Losses for 2026?',
    optionsEn: [
      'Report only the net $5,000 cash profit since the swap stayed inside crypto',
      'Check "Yes" on Digital Assets; report TWO transactions on Form 8949: +$8,000 gain on the BTC→ETH swap and -$3,000 loss on the ETH→USD sale (net +$5,000)',
      'If Form 1099-DA omits cost basis, tax the entire $15,000 as profit',
      'Crypto swaps are tax-free if no USD hits a bank account',
    ],
    deepExplanationEn:
      'Swapping BTC for ETH is a taxable sale triggering +$8,000 gain and resetting ETH’s cost basis to $18,000; selling ETH later for $15,000 yields a -$3,000 loss on Form 8949, and the Digital Assets checkbox must be marked "Yes".',
  },
  case_20: {
    factsEn: [
      'Farjana’s W-2 Box 1 = $78,000, while Box 12 shows Code D = $9,000 (401k) and Code W = $3,500 (HSA).',
      'She asks you to deduct another $12,500 ($9,000 + $3,500) from her $78,000 wages on Form 1040.',
    ],
    questionEn: 'What is the preparer’s correct action?',
    optionsEn: [
      'Deduct both $9,000 on Schedule 1 and $3,500 on Form 8889',
      'Deduct NEITHER again — W-2 Box 1 ($78,000) has ALREADY excluded Box 12 Code D & Code W (though Form 8889 must still be filed to report Code W)',
      'Deduct only the $9,000 401(k)',
      'Deduct only the $3,500 HSA on Form 8889 Line 2',
    ],
    deepExplanationEn:
      'Pre-tax payroll deferrals (Box 12 Code D 401k and Code W HSA) were already subtracted from gross pay ($90,500) to arrive at Box 1 ($78,000). Deducting them again on Form 1040 is an illegal double deduction—yet Form 8889 MUST be filed with Code W on Line 9.',
  },
};

export const MATRIX_NOTES_EN: Record<string, string> = {
  row_std_ded: 'Age 65+ or blindness adds extra amounts ($2,050 Single/HOH; $1,650 per spouse/condition Married). Dependents are capped at max($1,350 or Earned + $450).',
  row_marital: 'Living apart without a court divorce/separate maintenance decree NEVER makes you Single — only MFJ, MFS, or Considered Unmarried HOH (6-month rule).',
  row_dep: 'Unrelated friends/partners can be Qualifying Relatives ($500 ODC) if living all year, but NEVER grant HOH. QSS requires claiming a child who lived all 12 months.',
  row_8332: 'Form 8332 transfers dependency and $2,200 CTC/$500 ODC only; HOH, EITC, and Form 2441 Child Care Credit stay with the custodial parent.',
  row_itemized: 'If one MFS spouse itemizes on Schedule A, the other spouse gets $0 Standard Deduction. MFS also halves the SALT deduction cap.',
  row_eitc: 'Everyone on an EITC claim needs a valid SSN by the due date; living with an NRA spouse bars EITC (§32(d)) even if HOH (§2(b)(2)(C)) applies.',
  row_care: 'Form 2441 applies only to qualifying children under age 13 (NOT <17); overnight camp and payments to dependents/children under 19 are ineligible.',
  row_edu: 'MFS taxpayers are completely barred ($0) from claiming AOTC or Lifetime Learning Credit (Form 8863).',
  row_student_loan: 'Student Loan Interest deduction (up to $2,500, Form 1098-E) is an adjustment available with Standard Deduction, but disallowed ($0) in MFS.',
  row_ira: 'Living together ANY day in MFS drops the IRA deduction/Roth phaseout to $0–$10,000 (6% excess penalty above $10k). Check Form 8606 Pro-Rata for Backdoor Roth.',
  row_ss: 'Living together ANY day in MFS sets the Social Security base to $0 (up to 85% immediately taxable). Note QSS also uses $25k/$34k (NOT MFJ’s $32k/$44k).',
  row_rental: 'Living together ANY day in MFS eliminates the $25,000 passive rental loss allowance ($0 on Form 8582).',
  row_caploss: 'Net capital loss deduction cap is $3,000/yr ($1,500 MFS); repurchasing in a spouse’s Roth IRA within 30 days permanently destroys the loss (Rev. Rul. 2008-5).',
  row_niit: '3.8% NIIT (Form 8960) and 0.9% Additional Medicare Tax drop from $250,000 MFJ down to $125,000 MAGI for MFS.',
  row_kiddie: 'When parents file MFS, Form 8615 (Kiddie Tax on unearned income >$2,700) uses the tax bracket of the HIGHER-earning parent.',
  row_qbi: 'Section 199A QBI 20% deduction (Form 8995) has roughly double the SSTB phaseout threshold on MFJ/QSS compared to Single/MFS.',
  row_safe_harbor: 'Form 2210 110% Estimated Tax Safe Harbor starts at prior AGI > $150,000 for most statuses, but halves to > $75,000 for MFS.',
  row_8867: 'Form 8867 Due Diligence ($635+ stacked penalty per credit/status) is mandatory on all HOH, EITC, CTC/ACTC/ODC, and AOTC returns; MFJ cannot amend to MFS after Apr 15.',
};
