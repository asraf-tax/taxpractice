import {
  AUDIT_CORRECTIONS,
  CRITICAL_CASES,
  MASTER_MATRIX_ROWS,
} from '../data/taxatlas/auditAndCases';
import {
  AUDIT_CORRECTIONS_EN,
  CRITICAL_CASES_EN,
  MATRIX_NOTES_EN,
} from '../data/taxatlas/auditAndCasesEn';
import { GeneratorFn } from './topicGenerators';

const LABELS = ['A', 'B', 'C', 'D'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const CASE_GENERATORS: GeneratorFn[] = CRITICAL_CASES.map((c) => (uid) => {
  const en = CRITICAL_CASES_EN[c.id];
  const tagged = c.options.map((opt, idx) => ({
    textEn: en?.optionsEn[idx] ?? opt,
    textBn: opt,
    isCorrect: idx === c.correctIndex,
  }));
  const shuffled = shuffle(tagged);
  const correctIdx = shuffled.findIndex((o) => o.isCorrect);
  const formsStr = c.formsRequired.join(', ');

  const factsEn = en ? en.factsEn.join(' ') : c.titleEn;
  const questionTextEn = en ? `${factsEn} ${en.questionEn}` : c.titleEn;
  const questionTextBn = `${c.clientFactsBn.join(' ')} ${c.questionBn}`;

  const correctAnsEn = en?.optionsEn[c.correctIndex] ?? c.options[c.correctIndex];
  const explanationEn = en?.deepExplanationEn ?? `Review ${formsStr}.`;

  return {
    id: uid,
    session: 'Form 1040 & IRS',
    topicTag: `IRS Case · ${c.difficulty} · ${c.formsRequired[0] ?? 'Form 1040'}`,
    questionEn: questionTextEn,
    questionBn: questionTextBn,
    options: shuffled.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.textEn,
      textBn: o.textBn,
    })),
    correctIndex: correctIdx,
    isMultiSelect: false,
    answerEn: `Answer: ${correctAnsEn}. ${explanationEn} (Forms: ${formsStr})`,
    answerBn: `উত্তর: ${c.options[c.correctIndex]}। ${c.deepExplanationBn}`,
    proSeriesTipEn: `Forms to verify (${formsStr}): Check ${c.connectedDomains.join(', ')}.`,
    proSeriesTipBn: `প্রয়োজনীয় ফর্ম (${formsStr}): ${c.connectedDomains.join(', ')} চেক করুন।`,
  };
});

type StatusKey = 'single' | 'mfj' | 'mfs' | 'hoh' | 'qss';

const STATUS_META: { key: StatusKey; labelEn: string; labelBn: string }[] = [
  { key: 'single', labelEn: 'Single', labelBn: 'Single' },
  { key: 'mfj', labelEn: 'Married Filing Jointly (MFJ)', labelBn: 'MFJ (Married Filing Jointly)' },
  { key: 'mfs', labelEn: 'Married Filing Separately (MFS)', labelBn: 'MFS (Married Filing Separately)' },
  { key: 'hoh', labelEn: 'Head of Household (HOH)', labelBn: 'HOH (Head of Household)' },
  { key: 'qss', labelEn: 'Qualifying Surviving Spouse (QSS)', labelBn: 'QSS (Qualifying Surviving Spouse)' },
];

const MATRIX_GENERATORS: GeneratorFn[] = MASTER_MATRIX_ROWS.map((row) => (uid) => {
  const chosenStatus = pick(STATUS_META);
  const correctValue = row[chosenStatus.key];
  const noteEn = MATRIX_NOTES_EN[row.id] ?? '';

  const wrongValues: string[] = [];
  const usedLower = new Set([correctValue.toLowerCase()]);

  // First prefer contrasting values from other filing statuses in the SAME row
  for (const st of shuffle(STATUS_META)) {
    const val = row[st.key];
    if (!usedLower.has(val.toLowerCase())) {
      usedLower.add(val.toLowerCase());
      wrongValues.push(val);
      if (wrongValues.length >= 3) break;
    }
  }

  // Fallback to values from other matrix rows if fewer than 3 distinct values in same row
  if (wrongValues.length < 3) {
    for (const otherRow of shuffle(MASTER_MATRIX_ROWS)) {
      if (otherRow.id === row.id) continue;
      const val = otherRow[chosenStatus.key];
      if (!usedLower.has(val.toLowerCase())) {
        usedLower.add(val.toLowerCase());
        wrongValues.push(val);
        if (wrongValues.length >= 3) break;
      }
    }
  }

  const opts = shuffle([
    { text: correctValue, isCorrect: true },
    ...wrongValues.slice(0, 3).map((v) => ({ text: v, isCorrect: false })),
  ]);

  return {
    id: uid,
    session: 'Form 1040 & IRS',
    topicTag: `Decision Matrix · ${row.domain} · ${row.dimension}`,
    questionEn: `In the Form 1040 Filing Status Matrix (${row.domain}), what rule or limit applies for ${chosenStatus.labelEn} under "${row.dimension}"?`,
    questionBn: `Form 1040 ডিসিশন ম্যাট্রিক্স (${row.domain}) অনুযায়ী ${chosenStatus.labelBn}-এর জন্য "${row.dimensionBn}"-এ কোন নিয়ম/সীমা প্রযোজ্য?`,
    options: opts.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.text,
      textBn: o.text,
    })),
    correctIndex: opts.findIndex((o) => o.isCorrect),
    isMultiSelect: false,
    answerEn: `Answer for ${chosenStatus.labelEn} (${row.dimension}): ${correctValue}.${noteEn ? ` ${noteEn}` : ''}`,
    answerBn: `${chosenStatus.labelBn}-এর উত্তর (${row.dimensionBn}): ${correctValue}। ${row.preparerNoteBn}`,
    proSeriesTipEn: `Compare all 5 statuses for ${row.dimension}: Single=${row.single} | MFJ=${row.mfj} | MFS=${row.mfs} | HOH=${row.hoh} | QSS=${row.qss}.${noteEn ? ` Key note: ${noteEn}` : ''}`,
    proSeriesTipBn: `সবগুলো স্ট্যাটাসে "${row.dimensionBn}": ${row.preparerNoteBn}`,
  };
});

const AUDIT_GENERATORS: GeneratorFn[] = AUDIT_CORRECTIONS.map((audit) => (uid) => {
  const en = AUDIT_CORRECTIONS_EN[audit.id];
  const opts = shuffle([
    {
      textEn: en?.correctOptionEn ?? audit.irsCorrectionBn,
      textBn: en?.correctOptionBn ?? audit.irsCorrectionBn,
      isCorrect: true,
    },
    ...(en?.distractors ?? []).slice(0, 3).map((d) => ({
      textEn: d.en,
      textBn: d.bn,
      isCorrect: false,
    })),
  ]);

  return {
    id: uid,
    session: 'Form 1040 & IRS',
    topicTag: `IRS Audit Fix · ${audit.irsRef}`,
    questionEn: en?.questionEn ?? `What is the accurate IRS rule under ${audit.irsRef}?`,
    questionBn: en?.questionBnClean ?? `${audit.topicBn} — সঠিক IRS নিয়ম কোনটি?`,
    options: opts.map((o, idx) => ({
      label: LABELS[idx],
      textEn: o.textEn,
      textBn: o.textBn,
    })),
    correctIndex: opts.findIndex((o) => o.isCorrect),
    isMultiSelect: false,
    answerEn: en
      ? `IRS Rule (${audit.irsRef}): ${en.correctOptionEn} ${en.explanationEn}`
      : `IRS Rule (${audit.irsRef})`,
    answerBn: `সঠিক IRS নিয়ম (${audit.irsRef}): ${(en?.correctOptionBn ?? audit.irsCorrectionBn).replace(/।+$/, '')}। গুরুত্ব: ${audit.whyItMattersBn}`,
    proSeriesTipEn: en ? `${en.tipEn} (Ref: ${audit.irsRef})` : `Ref: ${audit.irsRef}`,
    proSeriesTipBn: `${audit.whyItMattersBn} (সূত্র: ${audit.irsRef})`,
  };
});

interface MultiFactItem {
  textEn: string;
  textBn: string;
}

function buildDomainMultiGenerator(
  categoryTitleEn: string,
  categoryTitleBn: string,
  irsRefSummary: string,
  correctPool: MultiFactItem[],
  distractorPool: MultiFactItem[]
): GeneratorFn {
  return (uid) => {
    const numCorrect = Math.min(correctPool.length, Math.random() > 0.5 ? 3 : 2);
    const pickedTrue = shuffle(correctPool).slice(0, numCorrect);
    const pickedFalse = shuffle(distractorPool).slice(0, 4 - numCorrect);

    const combined = shuffle([
      ...pickedTrue.map((t) => ({ ...t, isCorrect: true })),
      ...pickedFalse.map((f) => ({ ...f, isCorrect: false })),
    ]);

    const correctIndices: number[] = [];
    combined.forEach((o, idx) => {
      if (o.isCorrect) correctIndices.push(idx);
    });

    return {
      id: uid,
      session: 'Form 1040 & IRS',
      topicTag: `Multi-Select · ${categoryTitleEn}`,
      questionEn: `Reviewing IRS rules for ${categoryTitleEn}, which of the following statements are TRUE? Select all that apply.`,
      questionBn: `${categoryTitleBn} সম্পর্কিত নিচের কোন IRS নিয়মগুলো সঠিক? সঠিক সবগুলো সিলেক্ট করুন।`,
      options: combined.map((o, idx) => ({
        label: LABELS[idx],
        textEn: o.textEn,
        textBn: o.textBn,
      })),
      correctIndex: correctIndices[0] ?? 0,
      correctIndices,
      isMultiSelect: true,
      answerEn: `Correct rules: ${pickedTrue.map((t) => t.textEn).join(' | ')}`,
      answerBn: `সঠিক নিয়মগুলো: ${pickedTrue.map((t) => t.textBn).join(' | ')}`,
      proSeriesTipEn: `Cross-check IRS references (${irsRefSummary}) before finalizing the return.`,
      proSeriesTipBn: `রিটার্ন ফাইনাল করার আগে সংশ্লিষ্ট IRS রেফারেন্স (${irsRefSummary}) যাচাই করুন।`,
    };
  };
}

export const TAXATLAS_SINGLES: GeneratorFn[] = [
  ...CASE_GENERATORS,
  ...MATRIX_GENERATORS,
  ...AUDIT_GENERATORS,
];

export const TAXATLAS_MULTIS: GeneratorFn[] = [
  buildDomainMultiGenerator(
    'Filing Status (Single, MFJ, MFS, HOH, QSS)',
    'ফাইলিং স্ট্যাটাস (Single, MFJ, MFS, HOH, QSS)',
    'IRS Pub 501 · IRC §2(b) · §7703(b) · Form 8958',
    [
      {
        textEn: 'Marital status for the entire tax year is determined by your legal marital status on December 31 (living apart without a court decree does NOT make you Single)',
        textBn: 'পুরো বছরের বৈবাহিক অবস্থা ৩১ ডিসেম্বরের আইনগত অবস্থার ওপর নির্ভর করে (কোর্ট ডিক্রি ছাড়া আলাদা থাকলে Single হওয়া যায় না)',
      },
      {
        textEn: 'Under IRC §7703(b), a separated custodial parent who lived apart the last 6 months can still file HOH and claim EITC even after signing Form 8332 for the child',
        textBn: 'IRC §7703(b) অনুযায়ী শেষ ৬ মাস আলাদা থাকা কাস্টডিয়াল প্যারেন্ট Form 8332 দিলেও HOH ও EITC বজায় রাখতে পারেন',
      },
      {
        textEn: 'In 9 Community Property States (including CA & TX), MFS spouses must generally split earned income and withholding 50/50 using Form 8958',
        textBn: '৯টি Community Property State-এ (যেমন CA, TX) MFS করলে উপার্জিত আয় ও উইথহোল্ডিং ৫০/৫০ ভাগ করে Form 8958 দিতে হয়',
      },
      {
        textEn: 'In MFS, if one spouse itemizes on Schedule A, the other spouse cannot take the Standard Deduction ($0 Standard Deduction lock)',
        textBn: 'MFS-এ একজন স্পাউস Schedule A নিলে অপরজন আর Standard Deduction ($0) নিতে পারেন না',
      },
    ],
    [
      {
        textEn: 'An unrelated live-in friend or partner who qualifies as a Qualifying Relative also qualifies the taxpayer for Head of Household (HOH) status',
        textBn: 'অ-আত্মীয় বন্ধু বা পার্টনার Qualifying Relative হলে করদাতা তাঁর মাধ্যমে Head of Household (HOH) স্ট্যাটাস পান',
      },
      {
        textEn: 'QSS filers use the $32,000 / $44,000 MFJ threshold for Social Security benefit taxability rather than $25,000 / $34,000',
        textBn: 'QSS স্ট্যাটাসে Social Security ট্যাক্সের জন্য $25k/$34k-এর বদলে MFJ-এর মতো $32,000/$44,000 বেস প্রযোজ্য হয়',
      },
      {
        textEn: 'Living in separate bedrooms inside the same house during the last 6 months satisfies the IRS "lived apart" rule for HOH',
        textBn: 'শেষ ৬ মাস একই বাড়ির আলাদা রুমে বসবাস করলেও HOH-এর জন্য "lived apart" শর্ত পূরণ হয়',
      },
    ]
  ),
  buildDomainMultiGenerator(
    'Dependents, Form 8332 & Kiddie Tax',
    'ডিপেন্ডেন্ট, Form 8332 ও কিডি ট্যাক্স (Form 8615)',
    'IRS Pub 501 · Form 8332 · Form 2120 · Form 8615',
    [
      {
        textEn: 'Qualifying Child has no $5,300 gross income limit, and scholarships received by a full-time student are excluded from the Support Test',
        textBn: 'Qualifying Child-এর $5,300 আয়ের সীমা নেই এবং ফুল-টাইম ছাত্রের স্কলারশিপ Support Test-এ গণ্য হয় না',
      },
      {
        textEn: 'Money a child earns and puts into a savings account (unspent) does not count as self-support in the >50% Support Test',
        textBn: 'সন্তানের উপার্জিত অর্থ খরচ না করে ব্যাংক সেভিংসে জমা রাখলে তা নিজের সাপোর্ট হিসেবে গণ্য হয় না',
      },
      {
        textEn: 'Under Multiple Support (Form 2120), the person paying >10% can claim a Qualifying Relative ($500 ODC), but cannot claim HOH without paying >50% of home costs',
        textBn: 'Form 2120-এ >১০% সাপোর্ট দিয়ে QR ($500 ODC) ক্লেম করা গেলেও একা >৫০% না দেওয়ায় HOH পাওয়া যায় না',
      },
      {
        textEn: 'Kiddie Tax (Form 8615) applies when a child’s unearned income exceeds $2,700, taxing the excess at the higher-earning parent’s rate if parents file MFS',
        textBn: 'সন্তানের বিনিয়োগ আয় $2,700 ছাড়ালে Form 8615 (Kiddie Tax) বসে এবং বাবা-মা MFS করলে বেশি আয়ের প্যারেন্টের রেট ব্যবহৃত হয়',
      },
    ],
    [
      {
        textEn: 'Form 8332 transfers Head of Household (HOH) filing status and EITC to the noncustodial parent along with the Child Tax Credit',
        textBn: 'Form 8332 স্বাক্ষর করলে Child Tax Credit-এর সাথে সাথে HOH স্ট্যাটাস ও EITC-ও নন-কাস্টডিয়াল প্যারেন্টের কাছে চলে যায়',
      },
      {
        textEn: 'Dependents living permanently in Bangladesh who are not U.S. citizens can be claimed as Qualifying Relatives with an ITIN',
        textBn: 'বাংলাদেশে স্থায়ীভাবে বসবাসরত নন-সিটিজেন মা-বাবাকেও ITIN দিয়ে আমেরিকান রিটার্নে ডিপেন্ডেন্ট হিসেবে ক্লেম করা যায়',
      },
    ]
  ),
  buildDomainMultiGenerator(
    'Income, Schedule C/E, Retirement & Cap Gains',
    'আয়, Schedule C/E, রিটায়ারমেন্ট ও ক্যাপিটাল গেইন',
    'IRC §183 · §199A · §469(i)(5) · Form 8606 · Form 8960',
    [
      {
        textEn: 'If Schedule C activity lacks profit motive and is classified as a Hobby (IRC §183), gross income is fully taxable with $0 business expenses deductible',
        textBn: 'লাভের উদ্দেশ্য না থাকায় ব্যবসা Hobby (§183) ঘোষিত হলে পুরো Gross Income ট্যাক্সেবল হয়, কিন্তু $0 খরচ বাদ দেওয়া যায় না',
      },
      {
        textEn: 'MFS taxpayers who lived together ANY day of the year lose the entire $25,000 Rental Passive Loss allowance ($0 on Form 8582) and get a $0 Social Security base',
        textBn: 'MFS-এ বছরের ১ দিনও একসাথে থাকলে $25k রেন্টাল লস ছাড় ($0) এবং Social Security-র $0 বেস—দুইটিই প্রযোজ্য হয়',
      },
      {
        textEn: 'Crypto-to-crypto swaps trigger Capital Gain/Loss (Form 8949 / 1099-DA), while staking rewards and airdrops are taxable ordinary income when received',
        textBn: 'ক্রিপ্টো সোয়াপ করলে সাথে সাথে Capital Gain/Loss (Form 8949) হয় এবং Staking/Airdrop পাওয়া মাত্রই Ordinary Income হয়',
      },
      {
        textEn: 'Under the Form 8606 Pro-Rata Rule, existing Dec 31 Traditional/SEP/SIMPLE IRA pre-tax balances are aggregated when taxing a Backdoor Roth conversion',
        textBn: 'Form 8606 Pro-Rata নিয়মে ৩১ ডিসেম্বরে থাকা Traditional/SEP/SIMPLE IRA ব্যালেন্স যোগ করে Backdoor Roth কনভার্সনের ট্যাক্স হিসাব হয়',
      },
    ],
    [
      {
        textEn: 'Zelle, Venmo, or cash business payments under $600 without a 1099-NEC/1099-K are completely tax-free and need not be reported',
        textBn: '$600-এর নিচে Zelle বা নগদ আয়ে 1099-NEC না পেলে সেটি করমুক্ত এবং রিটার্নে দেখাতে হয় না',
      },
      {
        textEn: 'Net Capital Loss deduction limit remains $3,000 per year for Married Filing Separately (MFS) taxpayers',
        textBn: 'Married Filing Separately (MFS) স্ট্যাটাসেও বার্ষিক Net Capital Loss ডিডাকশনের সীমা $3,000 থাকে',
      },
    ]
  ),
  buildDomainMultiGenerator(
    'Deductions, Credits, IRA & HSA',
    'ডিডাকশন, ক্রেডিট, IRA ও HSA',
    'IRC §24 · §111 · Form 2441 · Form 8863 · Form 8889',
    [
      {
        textEn: 'The 2026 Child Tax Credit (max $2,200) requires a child under 17 with a valid SSN; dependents age 17+ or with an ITIN instead qualify for up to $500 ODC',
        textBn: '২০২৬ CTC (সর্বোচ্চ $2,200) পেতে <১৭ বছর ও valid SSN লাগে; ১৭+ বয়স বা ITIN থাকলে সর্বোচ্চ $500 ODC পাওয়া যায়',
      },
      {
        textEn: 'Student Loan Interest (max $2,500) and Education Credits (Form 8863: AOTC/LLC) are completely disallowed ($0) when filing Married Filing Separately (MFS)',
        textBn: 'MFS স্ট্যাটাসে Student Loan Interest ($2,500) এবং Education Credits (Form 8863) এক ডলারও পাওয়া যায় না',
      },
      {
        textEn: 'Under the Tax Benefit Rule (IRC §111), a Form 1099-G State Tax Refund is 100% nontaxable if the taxpayer took the Standard Deduction in the prior year',
        textBn: 'Tax Benefit Rule (§111) অনুযায়ী আগের বছর Standard Deduction নিয়ে থাকলে Form 1099-G স্টেট ট্যাক্স রিফান্ড সম্পূর্ণ করমুক্ত',
      },
      {
        textEn: 'Child & Dependent Care Credit (Form 2441) applies only to qualifying children under age 13 and disallows overnight camp or payments to your own dependent',
        textBn: 'Child Care Credit (Form 2441) শুধু <১৩ বছর সন্তানের জন্য প্রযোজ্য; Overnight Camp বা ডিপেন্ডেন্টকে দেওয়া টাকা গণ্য নয়',
      },
    ],
    [
      {
        textEn: 'Employer HSA contributions reported in W-2 Box 12 Code W can be deducted a second time on Schedule 1 Line 13 / Form 8889',
        textBn: 'W-2 Box 12 Code W-তে থাকা নিয়োগকর্তার HSA অবদান Form 8889-এ দ্বিতীয়বার ডিডাকশন নেওয়া যায়',
      },
      {
        textEn: 'If a U.S. Citizen lives with a Nonresident Alien spouse and claims HOH via §2(b)(2)(C), they automatically qualify for EITC as well',
        textBn: 'NRA স্পাউসের সাথে একসাথে থেকে §2(b)(2)(C) অনুযায়ী HOH পেলে স্বয়ংক্রিয়ভাবে EITC ক্রেডিটও পাওয়া যায়',
      },
    ]
  ),
  buildDomainMultiGenerator(
    'Payments, FBAR, 1040-X & Form 8867 Compliance',
    'পেমেন্ট, FBAR, 1040-X ও Form 8867 কমপ্লায়েন্স',
    'FinCEN 114 · Form 2210 · Form 4868 · Form 1040-X · Form 8867',
    [
      {
        textEn: 'If aggregate maximum balances across all non-U.S. financial accounts exceed $10,000 on ANY day, FinCEN Form 114 (FBAR) and Schedule B Part III "Yes" are mandatory',
        textBn: 'বছরের যেকোনো একদিনে আমেরিকার বাইরের সব ব্যাংক অ্যাকাউন্ট মিলিয়ে ব্যালেন্স >$10,000 হলে FBAR (FinCEN 114) ও Schedule B "Yes" বাধ্যতামূলক',
      },
      {
        textEn: 'Form 2210 high-income 110% Estimated Tax Safe Harbor triggers at prior-year AGI > $150,000, but drops to > $75,000 for MFS filers',
        textBn: 'Form 2210-এর ১১০% Safe Harbor সাধারণত >$150,000 AGI-তে শুরু হলেও MFS স্ট্যাটাসে >$75,000 AGI-তেই চালু হয়',
      },
      {
        textEn: 'After the April 15 due date, taxpayers can amend MFS to MFJ within 3 years on Form 1040-X, but cannot switch MFJ back to MFS',
        textBn: '১৫ এপ্রিলের পর ৩ বছরের মধ্যে Form 1040-X দিয়ে MFS থেকে MFJ করা যায়, কিন্তু MFJ থেকে MFS-এ ফিরে আসা যায় না',
      },
      {
        textEn: 'Form 8867 Due Diligence penalties ($635+ per failure) stack separately for HOH, EITC, CTC/ACTC/ODC, and AOTC on the same return',
        textBn: 'একই রিটার্নে HOH, EITC, CTC ও AOTC ভুল হলে Form 8867-এর প্রতিটিতে আলাদাভাবে $635+ পেনাল্টি যোগ হয়',
      },
    ],
    [
      {
        textEn: 'Filing Form 4868 extends both the deadline to file Form 1040 AND the deadline to pay taxes due until October 15 with zero interest',
        textBn: 'Form 4868 ফাইল করলে রিটার্ন জমার পাশাপাশি ট্যাক্স পরিশোধের সময়ও ১৫ অক্টোবর পর্যন্ত সুদ ছাড়াই বেড়ে যায়',
      },
      {
        textEn: 'Foreign bank accounts only require FBAR reporting if a single individual account exceeds $50,000 at year-end',
        textBn: 'বিদেশি ব্যাংক অ্যাকাউন্টে কেবল বছর শেষে এককভাবে $50,000-এর বেশি থাকলেই FBAR রিপোর্ট করতে হয়',
      },
    ]
  ),
];

