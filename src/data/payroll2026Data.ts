export interface PayrollTopic {
  id: string;
  sectionNumber: string;
  titleEn: string;
  titleBn: string;
  shortHookEn: string;
  summaryEn: string;
  summaryBn: string;
  keyPointsEn: string[];
  keyPointsBn: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  exampleTitleEn?: string;
  exampleEn?: string[];
  exampleBn?: string[];
  softwareTipEn: string;
  softwareTipBn: string;
  termNotes?: { term: string; meaningEn: string; meaningBn: string }[];
}

export const PAYROLL_TOPICS: PayrollTopic[] = [
  {
    id: 'payroll-cycle',
    sectionNumber: 'Section 1',
    titleEn: 'What Is Payroll? (6-Step Cycle & 3 Agencies)',
    titleBn: 'Payroll কী? (৬ ধাপের চক্র ও ৩টি সরকারি সংস্থা)',
    shortHookEn: 'Collect -> Gross-to-Net -> Pay -> Deposit -> File -> Keep 4 Years',
    summaryEn:
      'Payroll means paying employees accurately and on time, withholding employee taxes, paying employer taxes, and reporting everything to federal and state agencies every pay period.',
    summaryBn:
      'Payroll হলো কর্মচারীদের সঠিক সময়ে সঠিক বেতন দেওয়া, তাদের ট্যাক্স কেটে রাখা (Withholding), নিয়োগকর্তার নিজের অংশের ট্যাক্স দেওয়া এবং সরকারকে রিপোর্ট করা।',
    keyPointsEn: [
      'Step 1 — Collect time & pay data: hours, salary, overtime, bonuses, tips, and paid time off.',
      'Step 2 — Calculate gross-to-net: gross pay, pre-tax deductions, taxes, post-tax deductions, and net pay.',
      'Step 3 — Pay employees by direct deposit or check on the scheduled payday.',
      'Step 4 — Deposit taxes with the IRS (via EFTPS) and the state on time.',
      'Step 5 — File returns: quarterly (Form 941, state reports) and annually (Form 940, W-2s).',
      'Step 6 — Keep payroll records for at least 4 years, as required by the IRS.',
      'Three federal/payroll agencies: IRS (federal taxes), SSA (receives W-2s/W-3), and Department of Labor (minimum wage & overtime). States add income tax, unemployment tax (SUTA), and new hire reporting.',
    ],
    keyPointsBn: [
      'ধাপ ১: সময় ও বেতনের তথ্য সংগ্রহ (ঘণ্টা, বেতন, ওভারটাইম, বোনাস, টিপস, ছুটির টাকা)।',
      'ধাপ ২: Gross-to-Net হিসাব (মোট বেতন থেকে প্রি-ট্যাক্স, ট্যাক্স ও পোস্ট-ট্যাক্স বাদ দিয়ে হাতে পাওয়া টাকা বের করা)।',
      'ধাপ ৩: নির্ধারিত বেতনের দিনে Direct deposit বা চেকে পরিশোধ।',
      'ধাপ ৪: সময়মতো IRS (EFTPS দিয়ে) ও স্টেটে ট্যাক্স জমা দেওয়া।',
      'ধাপ ৫: রিটার্ন জমা — প্রতি কোয়ার্টারে Form 941 ও স্টেট রিপোর্ট এবং বছরে Form 940 ও W-2।',
      'ধাপ ৬: IRS নিয়ম অনুযায়ী সব পেরোল রেকর্ড কমপক্ষে ৪ বছর সংরক্ষণ করা।',
      '৩টি সংস্থা যুক্ত: IRS (ফেডারেল ট্যাক্স), SSA (W-2/W-3 গ্রহণ করে), এবং Department of Labor (ন্যূনতম মজুরি ও ওভারটাইম)। পাশাপাশি স্টেট নিজের ইনকাম ট্যাক্স, SUTA ও New hire রিপোর্ট নেয়।',
    ],
    exampleTitleEn: 'Practical Example — Biweekly Paycheck Through All 6 Steps',
    exampleEn: [
      'Payday Friday: Employee logs 80 hours @ $20/hr ($1,600 Gross) -> Step 2 deducts $122.40 FICA + $145 FIT = $1,332.60 Net Pay.',
      'Steps 4–6: Employer deposits employee + employer FICA ($244.80) + $145 FIT via EFTPS, reports on Q1 Form 941, sends W-2 to SSA, and archives paystubs/941 for 4+ years.',
    ],
    exampleBn: [
      'উদাহরণ: ৮০ ঘণ্টায় $20/ঘণ্টা = $1,600 Gross Pay থেকে FICA ($122.40) ও FIT ($145) বাদে Net Pay = $1,332.60।',
      'মালিক নিজের ম্যাচসহ ট্যাক্স EFTPS-এ জমা করে কোয়ার্টারলি Form 941 ও বার্ষিক W-2 দেবেন এবং রেকর্ড ৪ বছর সংরক্ষণ করবেন।',
    ],
    softwareTipEn:
      'Keep quarterly Form 941 filings, EFTPS confirmations, W-4s, and pay registers archived for at least 4 years for IRS audits.',
    softwareTipBn:
      'IRS অডিটের জন্য প্রতিটি Form 941, EFTPS জমার রসিদ, W-4 এবং বেতনের রেজিস্টার কমপক্ষে ৪ বছর সংরক্ষণ রাখুন।',
    termNotes: [
      {
        term: 'Gross-to-Net Calculation',
        meaningEn:
          'The step-by-step paycheck math starting from total earnings (Gross Pay), subtracting pre-tax items and payroll taxes, and ending at the check or direct deposit amount (Net Pay).',
        meaningBn:
          'কর্মীর মোট অর্জিত বেতন (Gross Pay) থেকে প্রি-ট্যাক্স, ট্যাক্স ও পোস্ট-ট্যাক্স বাদ দিয়ে হাতে পাওয়া চূড়ান্ত বেতন (Net Pay) বের করার হিসাব।',
      },
      {
        term: 'IRS vs. SSA vs. DOL Roles in Payroll',
        meaningEn:
          'IRS handles tax money and returns (941, 940, EFTPS deposits); SSA receives annual employee wage summaries (W-2/W-3) to credit Social Security benefits; DOL enforces minimum wage, overtime, and child labor laws.',
        meaningBn:
          'IRS ট্যাক্সের টাকা ও 941/940 রিটার্ন নেয়; SSA কর্মীদের W-2/W-3 রেকর্ড জমা রাখে অবসর সুবিধার জন্য; আর DOL ন্যূনতম মজুরি ও ওভারটাইম আইন তদারকি করে।',
      },
      {
        term: '4-Year Record Retention Rule',
        meaningEn:
          'IRS requires employers to retain all employment tax records (pay registers, W-4s, 941s, EFTPS receipts, tip reports) for at least 4 years after the tax due date or payment date, whichever is later.',
        meaningBn:
          'IRS-এর নিয়ম অনুযায়ী বেতন জমা, W-4, Form 941 এবং EFTPS রসিদ ট্যাক্স জমার তারিখের পর কমপক্ষে ৪ বছর সংরক্ষণ করা বাধ্যতামূলক।',
      },
    ],
  },
  {
    id: 'payroll-terms',
    sectionNumber: 'Section 2',
    titleEn: 'Important Payroll Terms (17 Core Definitions)',
    titleBn: 'গুরুত্বপূর্ণ পেরোল পরিভাষা (১৭টি মূল শব্দ)',
    shortHookEn: 'FIT · FICA · FUTA · SUTA · EFTPS · Wage Base · Pre vs Post-Tax',
    summaryEn:
      'Every paystub, payroll register, and tax return relies on 17 core payroll terms separating gross vs. net pay, pre-tax vs. post-tax deductions, and employer vs. employee taxes.',
    summaryBn:
      'পে-স্লিপ ও পেরোল সফটওয়্যারে কাজ করার সময় এই ১৭টি মূল শব্দ ও ফর্মের অর্থ স্পষ্ট থাকা জরুরি।',
    keyPointsEn: [
      'Pre-tax deductions (e.g., traditional 401(k), health premiums) come out BEFORE taxes and lower taxable wages.',
      'Post-tax deductions (e.g., Roth 401(k), wage garnishments) come out AFTER taxes and do not lower taxable wages.',
      'Wage base is the yearly earnings cap a tax applies to (e.g., $184,500 for Social Security; $7,000 for FUTA); wages above the cap are not taxed for that specific tax.',
    ],
    keyPointsBn: [
      'Pre-tax deduction (যেমন: Traditional 401(k), স্বাস্থ্য বিমা প্রিমিয়াম) ট্যাক্সের আগে কাটা হয় বলে করযোগ্য আয় কমে।',
      'Post-tax deduction (যেমন: Roth 401(k), Garnishment) ট্যাক্স কাটার পরে কাটা হয়।',
      'Wage base হলো একটি নির্দিষ্ট ট্যাক্সের বাৎসরিক সর্বোচ্চ সীমা—এই সীমার পরের আয়ে আর ওই ট্যাক্স বসে না।',
    ],
    table: {
      headers: ['Term', 'Simple Meaning'],
      rows: [
        ['Gross pay', 'Total earned before any deductions'],
        ['Net pay', 'Take-home pay after all deductions'],
        ['Withholding', 'Tax the employer takes from pay and sends to the government for the employee'],
        ['Pre-tax deduction', 'Taken out before taxes, lowering taxable wages (401(k), health premiums)'],
        ['Post-tax deduction', 'Taken out after taxes (Roth 401(k), garnishments)'],
        ['Wage base', "Yearly earnings cap a tax applies to; wages above it aren't taxed"],
        ['YTD', 'Year to date: totals since January 1'],
        ['FIT', 'Federal income tax withholding'],
        ['FICA', 'Social Security + Medicare; employee and employer each pay'],
        ['FUTA', 'Federal unemployment tax; employer only'],
        ['SUTA', 'State unemployment tax; usually employer only'],
        ['EFTPS', 'IRS system for depositing payroll taxes electronically'],
        ['W-4', "Employee's federal withholding form"],
        ['W-2', 'Annual wage and tax statement for each employee'],
        ['W-3', 'Summary of all W-2s, sent to the SSA'],
        ['Form 941', 'Quarterly federal payroll tax return'],
        ['Form 940', 'Annual federal unemployment (FUTA) return'],
      ],
    },
    exampleTitleEn: 'Practical Example — YTD Wage Base Stop ($184,500 SS Cap in 2026)',
    exampleEn: [
      'Executive earns $180,000 YTD before a December paycheck of $10,000 (new YTD = $190,000).',
      'Social Security 6.2% applies ONLY to the first $4,500 ($184,500 − $180,000) = $279 SS tax (remaining $5,500 pays $0 SS!), while 1.45% Medicare ($145) still applies to all $10,000.',
    ],
    exampleBn: [
      'উদাহরণ: ডিসেম্বরের আগে কর্মীর YTD বেতন $180,000 থাকলে নতুন $10,000 চেকে শুধু $4,500-এর ওপর ৬.২% Social Security ($279) কাটবে ($184,500 সীমায় বন্ধ)।',
      'তবে ১.৪৫% Medicare-এর কোনো সীমা না থাকায় পুরো $10,000-এর ওপর $145 কাটবে।',
    ],
    softwareTipEn:
      'In payroll software, always check YTD totals before running paychecks so Social Security ($184,500), FUTA ($7,000), and SUTA stop automatically at the wage base.',
    softwareTipBn:
      'পেরোল সফটওয়্যারে রান দেওয়ার আগে YTD অঙ্ক দেখুন যেন Social Security ($184,500), FUTA ($7,000) এবং SUTA সীমায় পৌঁছে অটো বন্ধ হয়।',
    termNotes: [
      {
        term: 'Pre-Tax vs. Post-Tax Deductions',
        meaningEn:
          'Pre-tax items (Traditional 401(k), Sec. 125 health premiums) come out BEFORE tax calculation, shrinking taxable pay. Post-tax items (Roth 401(k), court garnishments) come out AFTER taxes are withheld.',
        meaningBn:
          'Pre-tax ডিডাকশন (যেমন Traditional 401k) বেতন থেকে আগে কাটা হয় বলে ট্যাক্স কমে। Post-tax (যেমন Roth 401k, Garnishment) ট্যাক্স কাটার পরে কাটা হয় বলে ট্যাক্স কমায় না।',
      },
      {
        term: 'Wage Base (Yearly Taxable Cap)',
        meaningEn:
          'The dollar ceiling per employee each calendar year after which a specific payroll tax stops applying (2026: $184,500 for Social Security; $7,000 for FUTA; $9,000 for Texas SUTA). Medicare has NO cap.',
        meaningBn:
          'প্রতি বছর কর্মীপ্রতি যে নির্দিষ্ট আয়ের পর কোনো ট্যাক্স কাটা বন্ধ হয়ে যায় (যেমন ২০২৬-এ Social Security $184,500 এবং FUTA $7,000)। Medicare-এর কোনো সীমা নেই।',
      },
      {
        term: 'YTD (Year-to-Date) & Form W-3 Transmittal',
        meaningEn:
          'YTD tracks cumulative pay and taxes since January 1 to detect wage caps accurately. Form W-3 is the master summary cover sheet totaling ALL employees’ W-2 boxes sent to the SSA.',
        meaningBn:
          'YTD মানে ১ জানুয়ারি থেকে আজ পর্যন্ত মোট হিসাব। আর Form W-3 হলো কোম্পানির সব কর্মচারীর W-2-এর সম্মিলিত সারসংক্ষেপ যা SSA-তে পাঠানো হয়।',
      },
    ],
  },
  {
    id: 'employee-vs-contractor',
    sectionNumber: 'Section 3',
    titleEn: 'Employee (W-2) vs. Independent Contractor (1099-NEC)',
    titleBn: 'কর্মচারী (W-2) বনাম স্বাধীন ঠিকাদার (1099-NEC)',
    shortHookEn: '2026: $2,000+ 1099-NEC · 3 Control Tests (Behavioral, Financial, Relationship)',
    summaryEn:
      'Misclassifying an employee as an independent contractor triggers IRS back taxes, penalties, and interest. The IRS determines worker status by examining control.',
    summaryBn:
      'নিয়মিত কর্মচারীকে ভুল করে কন্ট্রাক্টর (1099-NEC) দেখালে IRS বকেয়া ট্যাক্স, জরিমানা ও সুদ আরোপ করে। IRS তিনটি নিয়ন্ত্রণের (Control) ভিত্তিতে এটি যাচাই করে।',
    keyPointsEn: [
      'Behavioral control: Does the business control HOW the work is done (schedule, instructions, training)?',
      'Financial control: Does the business control pay method, unreimbursed expenses, and tools/equipment?',
      'Relationship: Are there employee-type benefits, a written contract, or ongoing indefinite work?',
      '2026 rule: Independent contractors receive Form 1099-NEC if paid $2,000+ in 2026 (up from $600), and pay their own taxes including self-employment tax.',
      'If a misclassified worker was treated as a contractor but should be an employee, remember Form 8919 flows to Form 1040 Line 1g (Session 05 cross-reference).',
    ],
    keyPointsBn: [
      'Behavioral Control: কাজটি কীভাবে ও কখন করা হবে তা ব্যবসা নিয়ন্ত্রণ করে কি না।',
      'Financial Control: বেতন, খরচ এবং যন্ত্রপাতি ব্যবসা নিয়ন্ত্রণ করে কি না।',
      'Relationship: স্থায়ী কাজ বা বেনিফিট (হেলথ/ছুটি) আছে কি না।',
      '২০২৬ নিয়ম: কন্ট্রাক্টরকে ২০২৬ সালে $2,000 বা বেশি দিলে Form 1099-NEC দিতে হয়; নিয়োগকর্তা FICA/FUTA/SUTA দেন না, কন্ট্রাক্টর নিজেই Self-employment tax দেন।',
    ],
    table: {
      headers: ['Comparison', 'Employee', 'Independent Contractor'],
      rows: [
        ['Year-end form', 'Form W-2', 'Form 1099-NEC (if paid $2,000+ in 2026)'],
        ['Taxes withheld?', 'Yes: income tax, Social Security, Medicare', 'No; pays own taxes, including self-employment tax'],
        ['Employer pays FICA match, FUTA, SUTA?', 'Yes', 'No'],
      ],
    },
    exampleTitleEn: 'Practical Example — Receptionist (W-2) vs. Freelance Web Designer (1099-NEC)',
    exampleEn: [
      'Front-desk receptionist works Mon–Fri 9–5 at employer’s clinic using clinic’s PC -> MUST be Form W-2 employee (employer pays 7.65% FICA + FUTA/SUTA).',
      'Outside web designer builds a site from home using own laptop for a $2,800 flat fee -> Legitimate Form 1099-NEC contractor (2026 >= $2,000 threshold).',
    ],
    exampleBn: [
      'উদাহরণ: ৯–৫টা অফিসে মালিকের পিসিতে কাজ করা রিসেপশনিস্ট বাধ্যতামূলকভাবে W-2 কর্মচারী (FICA/FUTA দিতে হবে)।',
      'কিন্তু নিজের ল্যাপটপে বাড়ি থেকে $2,800 ফিতে ওয়েবসাইট বানানো ডিজাইনার বৈধ Form 1099-NEC কন্ট্রাক্টর (২০২৬-এ >= $2,000 সীমা)।',
    ],
    softwareTipEn:
      'Never issue Form 1099-NEC just to avoid FICA/FUTA when the business controls hours and methods.',
    softwareTipBn:
      'ব্যবসা যদি কাজের সময় ও পদ্ধতি নিয়ন্ত্রণ করে, তাহলে FICA/FUTA বাঁচাতে কন্ট্রাক্টর হিসেবে 1099-NEC দেবেন না।',
    termNotes: [
      {
        term: 'Behavioral, Financial & Relationship Control (IRS Common Law Rules)',
        meaningEn:
          'Even if a worker signs a "contractor agreement," the IRS treats them as a W-2 employee if the company dictates work hours/methods (Behavioral), provides tools/reimbursements (Financial), or maintains an ongoing benefits-style role (Relationship).',
        meaningBn:
          'লিখিত চুক্তি থাকলেও কোম্পানি যদি কাজের সময় ও নিয়ম ঠিক করে দেয়, যন্ত্রপাতি দেয় এবং কাজটি ব্যবসার নিয়মিত অংশ হয়—তবে IRS তাকে W-2 কর্মচারী হিসেবেই ধরে।',
      },
      {
        term: '2026 Form 1099-NEC $2,000 Reporting Threshold',
        meaningEn:
          'Under Tax Year 2026 OBBBA updates, businesses issue Form 1099-NEC to non-employee contractors paid $2,000 or more during the year (up from the legacy $600 rule). Still, the contractor must report all income regardless of receiving a form.',
        meaningBn:
          '২০২৬ সালের নিয়ম অনুযায়ী কোনো কন্ট্রাক্টরকে বছরে $2,000+ পরিশোধ করলে ব্যবসা প্রতিষ্ঠান Form 1099-NEC দেবে (পুরনো $600 সীমা বেড়ে $2,000 হয়েছে)।',
      },
      {
        term: 'Misclassification Fix: Form SS-8 & Form 8919',
        meaningEn:
          'Workers wrongly given a 1099-NEC can file Form SS-8 for an IRS determination and report unpaid employee FICA share on Form 8919 (Form 1040 Line 1g), exposing the employer to back payroll taxes and penalties.',
        meaningBn:
          'ভুলভাবে কর্মচারীকে 1099-NEC দিলে কর্মী Form SS-8 ও Form 8919 ব্যবহার করে নিজের অংশের FICA শোধ করতে পারেন—যাতে নিয়োগকর্তার ওপর বড় অডিট জরিমানা আসে।',
      },
    ],
  },
  {
    id: 'exempt-vs-nonexempt',
    sectionNumber: 'Section 4',
    titleEn: 'Exempt vs. Non-Exempt & Overtime Calculation',
    titleBn: 'Exempt বনাম Non-Exempt এবং ওভারটাইম হিসাব',
    shortHookEn: 'Non-Exempt = 1.5× over 40 hrs/week · State > Federal if higher',
    summaryEn:
      'Exempt employees satisfy salary and job-duty tests and are not owed federal overtime. Non-exempt workers must receive 1.5× their regular rate for hours over 40 in a workweek.',
    summaryBn:
      'Exempt কর্মীরা (সাধারণত ম্যানেজার/পেশাদার) বেতন ও কাজের ধরন অনুযায়ী ফেডারেল ওভারটাইম পান না; কিন্তু Non-exempt কর্মীরা সপ্তাহে ৪০ ঘণ্টার বেশি কাজ করলে ১.৫ গুণ হারে ওভারটাইম পান।',
    keyPointsEn: [
      'Exempt: Meets federal salary and job-duty tests (typically managers and professionals). Not owed federal overtime.',
      'Non-exempt: Owed overtime at 1.5× the regular rate for hours worked over 40 in a workweek (most hourly workers).',
      'Federal vs. State conflict: Some states enforce daily overtime (e.g., over 8 hrs/day). When federal and state rules differ, follow the rule that gives the employee MORE.',
    ],
    keyPointsBn: [
      'Exempt: ফেডারেল বেতন ও দায়িত্বের শর্ত পূরণ করলে ফেডারেল ওভারটাইম প্রযোজ্য নয়।',
      'Non-exempt: সপ্তাহে ৪০ ঘণ্টার বেশি প্রতি ঘণ্টার জন্য নিয়মিত হারের ১.৫× দিতে হয়।',
      'স্টেট বনাম ফেডারেল নিয়ম: কোনো স্টেটে দৈনিক ওভারটাইম বা বেশি সুবিধা থাকলে কর্মচারী যেটায় বেশি পান সেটাই মানতে হবে।',
    ],
    exampleTitleEn: 'Sheet Example — Michael ($25/hr, 46 hours in one week)',
    exampleEn: [
      'Regular pay: 40 hours × $25.00 = $1,000.00',
      'Overtime rate: $25.00 × 1.5 = $37.50/hr',
      'Overtime pay: 6 hours × $37.50 = $225.00',
      'Gross pay: $1,000.00 + $225.00 = $1,225.00',
      '2026 W-2 Box 12 Code TT note: Qualified overtime reports ONLY the extra half (0.5× = $12.50/hr): 6 × $12.50 = $75.00 (NOT the full $225.00).',
    ],
    exampleBn: [
      'উদাহরণ: একজন Non-exempt কর্মী $25/ঘণ্টায় সপ্তাহে ৪৬ ঘণ্টা কাজ করেছেন:',
      'Regular pay: ৪০ × $25 = $1,000',
      'Overtime pay (১.৫×): ৬ × $37.50 = $225',
      'মোট Gross pay = $1,225',
      '২০২৬ W-2 Box 12 Code TT: শুধু বাড়তি অর্ধেক (০.৫× = $12.50) বসবে, অর্থাৎ ৬ × $12.50 = $75 (পুরো $225 নয়)।',
    ],
    softwareTipEn:
      'Separate regular wages, full 1.5× overtime pay on the paycheck, and the 0.5× qualified overtime premium for 2026 W-2 Box 12 Code TT.',
    softwareTipBn:
      'সফটওয়্যারে পে-চেকের জন্য ১.৫× ধরলেও ২০২৬ W-2 Box 12 Code TT-তে শুধু ০.৫× বাড়তি অংশ আলাদা ট্র্যাক করতে হবে।',
    termNotes: [
      {
        term: 'Salary Alone Does NOT Make Someone Exempt',
        meaningEn:
          'An employer cannot skip overtime just by putting an employee on a fixed weekly salary. Under FLSA, the worker must pass BOTH the minimum salary threshold AND strict executive/administrative/professional job-duty tests to be Exempt.',
        meaningBn:
          'কাউকে মাসিক বা সাপ্তাহিক ফিক্সড বেতন দিলেই সে Exempt হয়ে যায় না—ওভারটাইম ছাড় পেতে হলে বেতন সীমার পাশাপাশি ম্যানেজার বা পেশাগত দায়িত্বের (Duties test) শর্তও পূরণ করতে হয়।',
      },
      {
        term: 'Full 1.5× Paycheck vs. 0.5× Qualified Overtime Premium',
        meaningEn:
          'On the paycheck, 6 overtime hours at $25/hr pay 1.5× = $37.50/hr ($225 total). Under 2026 tax law, ONLY the extra half-time premium (0.5× = $12.50/hr = $75) qualifies for the W-2 Box 12 Code TT overtime reporting.',
        meaningBn:
          'বেতনের চেকে কর্মী ১.৫× হারেই ($37.50/ঘণ্টা = $225) টাকা পান। তবে ২০২৬ W-2 Box 12 Code TT-তে শুধু বাড়তি ০.৫× ($12.50/ঘণ্টা = $75) অংশ আলাদা দেখাতে হয়।',
      },
      {
        term: 'Highest-Protection State Law Prevails',
        meaningEn:
          'If federal FLSA pays weekly overtime over 40 hours, while a state law (like California) also mandates daily overtime over 8 hours/day, the employer must follow whichever rule gives the worker MORE pay.',
        meaningBn:
          'ফেডারেল আইনে ৪০ ঘণ্টার পর ওভারটাইম হলেও কোনো স্টেটে যদি দৈনিক ৮ ঘণ্টার পর ওভারটাইমের নিয়ম থাকে, তবে কর্মচারী যে নিয়মে বেশি টাকা পাবেন সেটাই মানতে হবে।',
      },
    ],
  },
  {
    id: 'payroll-tax-types',
    sectionNumber: 'Section 5',
    titleEn: '2026 Payroll Tax Types, Rates & Wage Caps + Trust Fund Rule',
    titleBn: '২০২৬ পেরোল ট্যাক্সের হার, সীমা ও Trust Fund নিয়ম',
    shortHookEn: 'SS 6.2% ($184,500) · Med 1.45% · Addl 0.9% >$200k · FUTA 0.6% ($7k)',
    summaryEn:
      'Knowing exactly who pays each tax (Employee, Employer, or Both) and each 2026 wage cap prevents over-withholding and personal trust-fund liability.',
    summaryBn:
      'কোন ট্যাক্স কে দেয় (কর্মচারী, নিয়োগকর্তা, নাকি উভয়) এবং ২০২৬ সালের সর্বোচ্চ সীমা (Wage cap) জানা থাকা জরুরি।',
    keyPointsEn: [
      'Employer matches employee Social Security (6.2% up to $184,500 = max $11,439 each side) and regular Medicare (1.45%, no cap), but does NOT match the 0.9% Additional Medicare tax.',
      'Additional Medicare (0.9%) applies only to Employee wages over $200,000.',
      'FUTA (0.6% after state credit on first $7,000 = max $42/employee) is paid by the Employer only.',
      'State taxes: Most states have state income tax withholding; Texas has NO state income tax, but EVERY state (including Texas, $9,000 wage base) has state unemployment tax (SUTA).',
      'Bonuses (supplemental wages): 22% flat withholding allowed (37% over $1 million), employee-paid.',
      'Trust fund taxes: Withheld FIT and employee FICA belong to the employee and the government. Business owners can be held PERSONALLY LIABLE if they fail to pay them.',
    ],
    keyPointsBn: [
      'নিয়োগকর্তা ৬.২% Social Security ($184,500 সীমা, সর্বোচ্চ $11,439) এবং ১.৪৫% Medicare (কোনো সীমা নেই) সমানভাবে ম্যাচ করে, কিন্তু ০.৯% Additional Medicare ম্যাচ করে না (এটি শুধু কর্মচারীর $200,000-এর বেশি বেতনে)।',
      'FUTA (০.৬% স্টেট ক্রেডিটের পর, প্রথম $7,000-এ সর্বোচ্চ $42) শুধু নিয়োগকর্তা দেন।',
      'স্টেট ট্যাক্স: Texas-এ স্টেট ইনকাম ট্যাক্স নেই, তবে Texas-সহ আমেরিকার প্রতিটি স্টেটেই SUTA (Texas-এ $9,000 সীমা) আছে।',
      'বোনাস (Supplemental): সাধারণত ২২% ফ্ল্যাট এবং $১ মিলিয়নের উপরে ৩৭%।',
      'Trust fund taxes: কর্মচারীর বেতন থেকে কেটে রাখা FIT এবং FICA সরকারের আমানত—এগুলো জমা না দিলে মালিক ব্যক্তিগতভাবে দায়ী (Personally liable) হন।',
    ],
    table: {
      headers: ['Tax', '2026 Rate', '2026 Wage Limit', 'Paid By'],
      rows: [
        ['Social Security', '6.2% each', 'First $184,500 (max $11,439 each side)', 'Employee + employer'],
        ['Medicare', '1.45% each', 'No limit', 'Employee + employer'],
        ['Additional Medicare', '0.9%', 'Wages over $200,000', 'Employee only'],
        ['FUTA', '0.6% (after state credit)', 'First $7,000 (max $42)', 'Employer only'],
        ['SUTA', 'Set by each state', 'Set by each state (Texas: $9,000)', 'Usually employer only'],
        ['Federal income tax', 'Based on W-4 & IRS tables', 'None', 'Employee'],
        ['Bonuses (supplemental)', '22% flat rate allowed', '37% over $1 million', 'Employee'],
      ],
    },
    exampleTitleEn: 'Practical Example — $215,000 Earner (0.9% Additional Medicare Split)',
    exampleEn: [
      'Employee earns $215,000 in 2026: SS stops at $184,500 ($11,439 employee + $11,439 employer); regular 1.45% Medicare applies to all $215,000 ($3,117.50 each side).',
      'Employee ONLY pays extra 0.9% Additional Medicare on $15,000 over $200k = $135 (Employer match = $0; FUTA = $42 max on first $7k).',
    ],
    exampleBn: [
      'উদাহরণ: কর্মীর বেতন $215,000 হলে SS থামবে $184,500-তে ($11,439 উভয় পক্ষ); সাধারণ Medicare পুরো $215,000-এ ($3,117.50 করে)।',
      'কিন্তু $200k-এর বেশি $15,000-এর ওপর অতিরিক্ত ০.৯% Medicare ($135) শুধু কর্মচারীর থেকেই কাটা হবে—মালিক ম্যাচ করবেন না।',
    ],
    softwareTipEn:
      'Never use employee trust-fund taxes (withheld FIT + employee FICA) to cover business cash shortages; owners face personal IRS liability.',
    softwareTipBn:
      'ব্যবসার খরচের জন্য কখনোই কর্মচারীদের কেটে রাখা FIT ও FICA টাকা ব্যবহার করবেন না—এতে মালিক ব্যক্তিগতভাবে দায়ী হন।',
    termNotes: [
      {
        term: '0.9% Additional Medicare Tax (Employee-Only Over $200k)',
        meaningEn:
          'Once an employee’s Medicare-taxable wages cross $200,000 in the calendar year, the employer must withhold an extra 0.9% Medicare from the employee’s pay—but the employer NEVER matches this 0.9%.',
        meaningBn:
          'কোনো কর্মীর বাৎসরিক বেতন $200,000 পেরোলে বাড়তি ০.৯% Additional Medicare কেবল কর্মীর বেতন থেকেই কাটা হয়; নিয়োগকর্তা এটি ম্যাচ করেন না।',
      },
      {
        term: 'FUTA 0.6% Rate (6.0% Minus 5.4% SUTA Credit)',
        meaningEn:
          'The statutory FUTA rate is 6.0% on the first $7,000 per employee, but employers who pay state unemployment (SUTA) on time receive up to a 5.4% credit—making the net FUTA rate 0.6% (max $42 per worker per year).',
        meaningBn:
          'FUTA-র মূল হার ৬.০% হলেও সময়মতো স্টেট SUTA দিলে ৫.৪% ক্রেডিট বাদ দিয়ে নিট FUTA দাঁড়ায় মাত্র ০.৬% (প্রথম $7,000-এ কর্মীপ্রতি সর্বোচ্চ $42)।',
      },
      {
        term: 'Trust Fund Recovery Penalty (TFRP — IRC § 6672)',
        meaningEn:
          'Employee income tax + employee Social Security/Medicare held out of paychecks belong to the U.S. government ("Trust Fund" taxes). Even inside an LLC or Corporation, responsible owners/officers face a 100% personal penalty if left unpaid.',
        meaningBn:
          'কর্মীর বেতন থেকে কেটে নেওয়া ট্যাক্স কোম্পানির টাকা নয়—এটি সরকারি আমানত। এটি জমা না দিলে LLC বা Corp সুরক্ষা থাকা সত্ত্বেও মালিকের ব্যক্তিগত সম্পদ থেকে ১০০% জরিমানা আদায় করা হয়।',
      },
    ],
  },
  {
    id: 'gross-to-net',
    sectionNumber: 'Section 6',
    titleEn: 'How to Calculate Payroll: Gross-to-Net & 401(k) vs. Section 125 Rule',
    titleBn: 'পেরোল হিসাবের নিয়ম: Gross-to-Net এবং 401(k) বনাম Sec 125',
    shortHookEn: '401(k) lowers FIT ONLY · Sec 125 Health lowers BOTH FIT & FICA',
    summaryEn:
      'Paychecks follow a strict 6-step order from Gross Pay to Net Pay, and different pre-tax deductions affect FIT vs. FICA wages differently.',
    summaryBn:
      'Gross Pay থেকে Net Pay বের করার নির্দিষ্ট ৬টি ধাপ আছে এবং কোন প্রি-ট্যাক্স ডিডাকশন কোন ট্যাক্সের ভিত্তি কমায় তা খুব গুরুত্বপূর্ণ।',
    keyPointsEn: [
      'Order: 1) Gross pay -> 2) Minus pre-tax deductions -> 3) Minus FIT, Social Security & Medicare -> 4) Minus state & local tax -> 5) Minus post-tax deductions -> 6) = Net pay.',
      'Critical Rule: Traditional 401(k) lowers federal income tax wages ($950) ONLY, NOT FICA (Social Security & Medicare stay on $1,000).',
      'Health premiums under a cafeteria (Section 125) plan lower BOTH income tax wages AND FICA wages.',
    ],
    keyPointsBn: [
      'হিসাবের ক্রম: ১) Gross pay -> ২) প্রি-ট্যাক্স বাদ -> ৩) FIT, Social Security ও Medicare বাদ -> ৪) স্টেট ও লোকাল ট্যাক্স বাদ -> ৫) পোস্ট-ট্যাক্স বাদ -> ৬) = Net pay।',
      'গুরুত্বপূর্ণ পার্থক্য: Traditional 401(k) শুধু ইনকাম ট্যাক্সের (FIT) আয় কমায় ($950), কিন্তু FICA (SS + Medicare) পুরো $1,000-এর ওপরই কাটা হয়।',
      'Section 125 Cafeteria প্ল্যানের স্বাস্থ্য বিমা প্রিমিয়াম ইনকাম ট্যাক্স (FIT) এবং FICA—উভয়েরই করযোগ্য বেতন কমায়।',
    ],
    exampleTitleEn: 'Sheet Example — Texas Employee ($1,000/wk, 5% Traditional 401(k), SUTA 2.7%)',
    exampleEn: [
      'Employee Paycheck: Gross $1,000.00 − $50.00 (401k pre-tax)',
      '• Social Security (6.2% on $1,000) = −$62.00 | Medicare (1.45% on $1,000) = −$14.50',
      '• Federal Income Tax (on $950, illustrative W-4/tables) = −$80.00 | Texas State Income Tax = $0.00',
      '• Employee Net Pay = $793.50 ($1,000 − $50 − $62 − $14.50 − $80)',
      'Employer Cost on Top: SS Match ($62.00) + Medicare Match ($14.50) + FUTA 0.6% ($6.00 up to $7k YTD) + TX SUTA 2.7% ($27.00 up to $9k YTD) = $109.50 total employer taxes.',
    ],
    exampleBn: [
      'Texas কর্মীর সাপ্তাহিক $1,000 বেতন ও ৫% ($50) Traditional 401(k):',
      '• Social Security ও Medicare পুরো $1,000-এর ওপর কাটা হবে: −$62.00 এবং −$14.50',
      '• FIT কাটা হবে $950 ($1,000 − $50)-এর ওপর: −$80.00; আর Texas স্টেট ইনকাম ট্যাক্স $0.00',
      '• কর্মচারীর হাতে পাওয়া Net Pay = $793.50',
      '• নিয়োগকর্তার বাড়তি খরচ: SS Match ($62) + Medicare Match ($14.50) + FUTA ০.৬% ($6) + TX SUTA ২.৭% ($27) = মোট $109.50।',
    ],
    softwareTipEn:
      'In payroll setup, verify 401(k) is tagged FIT-exempt only while Section 125 health is tagged FIT + FICA exempt.',
    softwareTipBn:
      'সফটওয়্যারে 401(k)-কে শুধু FIT-মুক্ত এবং Section 125 স্বাস্থ্য প্রিমিয়ামকে FIT + FICA উভয়-মুক্ত হিসেবে সেট করুন।',
    termNotes: [
      {
        term: 'Traditional 401(k) = FIT-Exempt Only (Still Pays FICA!)',
        meaningEn:
          'A Traditional 401(k) lowers Box 1 (Federal Income Tax wages), so FIT is calculated on $950 instead of $1,000—but Social Security (6.2%) and Medicare (1.45%) are still charged on the full $1,000.',
        meaningBn:
          'Traditional 401(k) করলে শুধু ইনকাম ট্যাক্সের আয় ($950) কমে, কিন্তু Social Security ও Medicare পুরো $1,000 বেতনের ওপরই কাটা হয়।',
      },
      {
        term: 'Section 125 Cafeteria Plan (Lowers BOTH FIT & FICA)',
        meaningEn:
          'Qualified employee pre-tax health, dental, vision, or HSA contributions under IRC § 125 reduce Federal Income Tax wages AND Social Security/Medicare/FUTA wages for both employee and employer.',
        meaningBn:
          'Section 125 প্ল্যানের মাধ্যমে কাটা হেলথ/ডেন্টাল/HSA প্রিমিয়াম ইনকাম ট্যাক্স (FIT) ও FICA (SS + Medicare)—দুই জায়গাতেই করযোগ্য বেতন কমায়।',
      },
      {
        term: 'Supplemental Wages (Bonuses — 22% / 37% Flat Option)',
        meaningEn:
          'Bonuses, commissions, and severance may be taxed using the optional 22% flat federal withholding rate (or mandatory 37% on amounts exceeding $1 million in the year), plus normal FICA.',
        meaningBn:
          'বোনাস বা কমিশনের ওপর পেরোলে সাধারণত ২২% ফ্ল্যাট রেটে (আর বছরে ১ মিলিয়ন ডলার পেরোলে ৩৭%) ফেডারেল ইনকাম ট্যাক্স এবং স্বাভাবিক FICA কাটা যায়।',
      },
    ],
  },
  {
    id: 'employer-newhire',
    sectionNumber: 'Section 7',
    titleEn: 'Employer Responsibilities & New-Hire Onboarding',
    titleBn: 'নিয়োগকর্তার দায়িত্ব ও নতুন কর্মী অনবোর্ডিং',
    shortHookEn: 'EIN + SUTA first · I-9 (3 days) · W-4 (default Single) · State (20 days)',
    summaryEn:
      'Employers must secure an EIN and SUTA account before the first paycheck, pay at least the higher of federal ($7.25/hr) or state minimum wage, and collect mandatory new-hire forms.',
    summaryBn:
      'প্রথম বেতন দেওয়ার আগেই EIN ও স্টেট SUTA অ্যাকাউন্ট খুলতে হয় এবং নতুন কর্মী নেওয়ার পর নির্দিষ্ট সময়ের মধ্যে প্রয়োজনীয় ফর্ম নিতে হয়।',
    keyPointsEn: [
      'Employer must: (1) Pay on time at least the higher of federal ($7.25/hr) or state minimum wage, (2) Withhold employee taxes accurately, (3) Pay employer share, (4) Deposit on schedule, (5) File returns & W-2s, (6) Keep records 4+ years.',
      'Before 1st paycheck: Obtain a federal EIN and state unemployment (SUTA) account.',
      'Form I-9: Verify identity and work authorization within 3 business days of start date (employer keeps it).',
      'Form W-4: Federal withholding certificate; if none is turned in, withhold as Single with no adjustments.',
      'State new hire report: Due within 20 days of hire (some states require it sooner).',
      'Also collect direct deposit info and benefit elections (401(k), health, HSA/FSA).',
    ],
    keyPointsBn: [
      'নিয়োগকর্তার ৬টি দায়িত্ব: ন্যূনতম মজুরি (ফেডারেল $7.25/ঘণ্টা বা স্টেটের বেশিটি), সঠিক ট্যাক্স কাটা, নিজের অংশ দেওয়া, সময়মতো জমা, রিটার্ন/W-2 ফাইল এবং ৪+ বছর রেকর্ড রাখা।',
      'প্রথম পে-চেকের আগে: EIN এবং স্টেট SUTA অ্যাকাউন্ট থাকতে হবে।',
      'Form I-9: কাজ শুরুর ৩ বিজনেস দিনের মধ্যে পরিচয় ও কাজের অনুমতি যাচাই করতে হবে।',
      'Form W-4: কর্মী জমা না দিলে ডিফল্টভাবে Single (কোনো adjustment ছাড়া) ধরে ট্যাক্স কাটতে হবে।',
      'State new hire report: নিয়োগের ২০ দিনের মধ্যে জমা দিতে হবে (কিছু স্টেটে আরও কম)।',
    ],
    exampleTitleEn: 'Practical Example — Monday Hire With Missing Form W-4',
    exampleEn: [
      'Employee starts Monday, May 4: complete Form I-9 Section 1 on May 4, inspect ID & sign Section 2 by Thursday, May 7 (3 business days), and file State New Hire Report by May 24 (20 days).',
      'If employee has not submitted Form W-4 before Friday’s paycheck, run FIT withholding at default Single with $0 adjustments.',
    ],
    exampleBn: [
      'উদাহরণ: ৪ মে সোমবার কর্মী যোগ দিলে ১ম দিনে I-9 Section 1, ৭ মে (৩ কার্যদিবস)-এর মধ্যে Section 2 এবং ২৪ মে-র মধ্যে স্টেট New Hire রিপোর্ট দিতে হবে।',
      'বেতনের আগে কর্মী Form W-4 না দিলে ডিফল্টভাবে Single (কোনো ছাড় ছাড়া) ধরে FIT কাটতে হবে।',
    ],
    softwareTipEn:
      'If an employee starts work without handing in Form W-4, configure payroll software as Single / no adjustments immediately.',
    softwareTipBn:
      'নতুন কর্মী Form W-4 না দিলে সফটওয়্যারে বাধ্যতামূলকভাবে Single (কোনো adjustment ছাড়া) সেট করে প্রথম বেতন দেবেন।',
    termNotes: [
      {
        term: 'Form I-9 (3-Business-Day Verification Rule)',
        meaningEn:
          'Employee completes Section 1 by Day 1 of paid work, and the employer must inspect original ID/work-authorization documents and sign Section 2 within 3 business days. Do NOT mail I-9 to the IRS; store it safely on file.',
        meaningBn:
          'নতুন কর্মী কাজে যোগ দেওয়ার প্রথম দিনেই Section 1 পূরণ করবেন এবং ৩ কর্মদিবসের মধ্যে আসল কাগজ দেখে মালিক Section 2 সই করে নিজ অফিসে সংরক্ষণ করবেন।',
      },
      {
        term: 'Missing Form W-4 Default Rule',
        meaningEn:
          'Never guess dependents or withhold $0 tax. If a new hire has not submitted a signed Form W-4 by payday, the IRS requires withholding as Single or Married Filing Separately with NO other entries/adjustments.',
        meaningBn:
          'বেতন দেওয়ার আগ পর্যন্ত কর্মী W-4 না দিলে অনুমান করে কোনো ছাড় দেবেন না—IRS নিয়মে বাধ্যতামূলকভাবে Single ধরে কোনো Adjustment ছাড়াই ট্যাক্স কাটতে হবে।',
      },
      {
        term: 'State New Hire Directory (20-Day Rule)',
        meaningEn:
          'Federal law requires reporting every new or rehired employee to the state New Hire registry within 20 days (shorter in some states) mainly to enforce child-support orders and detect unemployment fraud.',
        meaningBn:
          'নতুন বা পুনঃনিয়োগ পাওয়া কর্মীর তথ্য ২০ দিনের মধ্যে (কিছু স্টেটে আরও কম) স্টেট অফিসে জানাতে হয়—মূলত Child Support ও বেকার ভাতা জালিয়াতি রোধের জন্য।',
      },
    ],
  },
  {
    id: 'forms-2026-w2',
    sectionNumber: 'Section 8',
    titleEn: 'Payroll Forms & New 2026 W-2 / W-4 Updates (OBBBA)',
    titleBn: 'পেরোল ফর্মসমূহ এবং ২০২৬ W-2 / W-4 নতুন আপডেট',
    shortHookEn: 'Code TT (0.5× OT) · Code TP (Tips) · Box 14b (Occ Code) · Code TA (Trump Acct)',
    summaryEn:
      'Summary of the 8 core payroll forms plus major Tax Year 2026 W-2 reporting additions from the One Big Beautiful Bill Act and updated 2026 Form W-4 / Pub. 15-T tables.',
    summaryBn:
      '৮টি মূল পেরোল ফর্মের পাশাপাশি One Big Beautiful Bill Act অনুযায়ী ২০২৬ সালের W-2-তে ৪টি নতুন কোড যুক্ত হয়েছে।',
    keyPointsEn: [
      'Box 12, code TT: Qualified overtime — count ONLY the extra half (0.5×), NOT the full 1.5×! (In the $25/hr, 46-hr example: 6 × $12.50 = $75).',
      'Box 12, code TP: Cash tips reported to the employer.',
      "Box 14b: Tipped employee's occupation code.",
      'Box 12, code TA: Employer contributions to a Trump account (up to $2,500).',
      '2026 Form W-4 is updated, and new IRS withholding tables (Publication 15-T) must be loaded in payroll software.',
    ],
    keyPointsBn: [
      'Box 12, Code TT (Qualified overtime): পুরো ১.৫× নয়, শুধুমাত্র বাড়তি ০.৫× অংশ দেখাতে হবে (যেমন: ৬ × $12.50 = $75)।',
      'Box 12, Code TP: নিয়োগকর্তার কাছে রিপোর্ট করা নগদ টিপস (Cash tips)।',
      'Box 14b: টিপস পাওয়া কর্মীর পেশার কোড (Occupation code)।',
      'Box 12, Code TA: Trump account-এ নিয়োগকর্তার অবদান (সর্বোচ্চ $2,500)।',
      '২০২৬ সালের Form W-4 আপডেট হয়েছে এবং পেরোল সফটওয়্যারে নতুন Publication 15-T টেবিল লোড করতে হবে।',
    ],
    table: {
      headers: ['Form', 'Purpose', 'Who Gets It', 'Frequency'],
      rows: [
        ['I-9', 'Work authorization check', 'Employer keeps it', 'At hiring (within 3 business days)'],
        ['W-4', 'Employee withholding information', 'Employer keeps it', 'At hiring / when updated'],
        ['W-2', "Employee's annual wages and taxes withheld", 'Employee + SSA', 'Annually (due Feb 1, 2027)'],
        ['W-3', 'Summary of all W-2s', 'SSA', 'Annually (due Feb 1, 2027)'],
        ['941', 'Federal income tax, Social Security and Medicare', 'IRS', 'Quarterly'],
        ['940', 'Federal unemployment tax (FUTA)', 'IRS', 'Annually (due Feb 1, 2027)'],
        ['1099-NEC', 'Contractor payments ($2,000+ for 2026)', 'Contractor + IRS', 'Annually (due Feb 1, 2027)'],
        ['State reports', 'State unemployment wages and tax', 'State agency', 'Usually quarterly'],
      ],
    },
    exampleTitleEn: 'Practical Example — 2026 W-2 Box 12 Codes TT, TP, TA & Box 14b',
    exampleEn: [
      'Worker earns $25/hr regular + 6 OT hrs (paid 1.5× = $225 OT total), reports $4,200 cash tips, and receives a $1,000 employer Trump Account deposit.',
      '2026 Form W-2 entries: Box 12 Code TT = $75 (0.5× premium ONLY, not $225), Code TP = $4,200 cash tips, Box 14b = tipped occupation code, Code TA = $1,000.',
    ],
    exampleBn: [
      'উদাহরণ: $25/ঘণ্টার কর্মী ৬ ঘণ্টা ওভারটাইম ($225 মোট OT), $4,200 নগদ টিপস এবং $1,000 Trump Account পেলে:',
      '২০২৬ W-2-তে Code TT = $75 (শুধু বাড়তি ০.৫×), Code TP = $4,200, Box 14b = পেশার কোড এবং Code TA = $1,000 বসবে।',
    ],
    softwareTipEn:
      'Audit 2026 W-2 Box 12 Code TT before issuing W-2s so only the 0.5× premium ($75, not $225) prints.',
    softwareTipBn:
      '২০২৬ সালের W-2 দেওয়ার আগে নিশ্চিত করুন Box 12 Code TT-তে পুরো ওভারটাইম নয়, শুধু ০.৫× অংশই প্রিন্ট হচ্ছে।',
    termNotes: [
      {
        term: 'OBBBA Box 12 Code TT (0.5× Qualified Overtime Premium)',
        meaningEn:
          'Added for Tax Year 2026: employees deduct qualified FLSA overtime premium on their personal return, so W-2 Box 12 Code TT reports ONLY the extra 0.5× overtime half—not base hourly pay and not the full 1.5×.',
        meaningBn:
          '২০২৬-এর নতুন OBBBA আইনে Box 12 Code TT-তে কেবল ওভারটাইমের বাড়তি ০.৫× অংশ বসাতে হয়—পুরো ১.৫× নয়, কারণ কর্মী শুধু বাড়তি অর্ধেক অংশের ওপর ট্যাক্স ছাড় পাবেন।',
      },
      {
        term: 'Box 12 Code TP (Cash Tips) & Box 14b (Occupation Code)',
        meaningEn:
          'Box 12 Code TP tracks qualified cash tips reported by the worker to the employer, while new Box 14b lists the Treasury/IRS tipped-occupation code so tipped workers can claim the 2026 tip deduction on Form 1040.',
        meaningBn:
          'Code TP-তে রিপোর্ট করা নগদ টিপস এবং Box 14b-তে টিপস পাওয়া কর্মীর পেশার কোড থাকে, যাতে কর্মী ব্যক্তিগত রিটার্নে নতুন টিপস ডিডাকশন নিতে পারেন।',
      },
      {
        term: 'Box 12 Code TA (Trump Account) & Pub. 15-T',
        meaningEn:
          'Code TA reports employer contributions (up to $2,500) to an eligible employee/dependent Trump Account. Publication 15-T provides the official 2026 Percentage & Wage-Bracket tables matching updated Form W-4 Steps 2–4.',
        meaningBn:
          'Code TA হলো Trump Account-এ মালিকের অনুদান (সর্বোচ্চ $2,500)। আর Pub. 15-T হলো ২০২৬-এর আপডেট W-4 অনুযায়ী ইনকাম ট্যাক্স কাটার সরকারি টেবিল।',
      },
    ],
  },
  {
    id: 'deadlines-deposits',
    sectionNumber: 'Section 9',
    titleEn: 'Deposit Schedules (EFTPS), Filing Deadlines & Late Penalties',
    titleBn: 'EFTPS জমা দেওয়ার সময়সূচি, ডেডলাইন ও জরিমানা',
    shortHookEn: 'Lookback Jul 24–Jun 25 · ≤$50k Monthly · >$50k Semiweekly · $100k+ Next-Day',
    summaryEn:
      'Federal payroll deposit timing depends on the employer’s Lookback Period 941 tax total (July 1, 2024 – June 30, 2025 for 2026), NOT on how often employees are paid.',
    summaryBn:
      'ট্যাক্স কবে EFTPS-এ জমা দিতে হবে তা বেতন দেওয়ার ফ্রিকোয়েন্সির (সাপ্তাহিক/মাসিক) ওপর নয়, বরং Lookback period-এর মোট 941 ট্যাক্সের ওপর নির্ভর করে।',
    keyPointsEn: [
      '2026 Lookback Period: Total Form 941 taxes from July 1, 2024 to June 30, 2025. Deposit electronically via EFTPS.',
      '$50,000 or less (and all new employers) -> Monthly: due the 15th of the next month.',
      'More than $50,000 -> Semiweekly: Wed–Fri payday -> due next Wednesday; Sat–Tue payday -> due next Friday.',
      '$100,000+ owed on any single day -> Next-day rule: due the next business day (immediately triggers semiweekly status too).',
      'Form 941 quarterly due dates: Last day of the month after each quarter (Apr 30, Jul 31, Oct 31, Jan 31), moved to next business day if on a weekend.',
      'Key 2027 due dates for 2026 payroll: Jan 15, 2027 (Dec monthly taxes); Feb 1, 2027 (Q4 Form 941, Form 940 FUTA, W-2s to employees, W-2s + W-3 to SSA, and 1099-NECs).',
      'Late deposit penalties: 2% if 1–5 days late · 5% if 6–15 days late · 10% if 16+ days late.',
    ],
    keyPointsBn: [
      '২০২৬ Lookback Period: ১ জুলাই ২০২৪ থেকে ৩০ জুন ২০২৫ পর্যন্ত মোট Form 941 ট্যাক্স। জমা দিতে হয় EFTPS দিয়ে।',
      '$50,000 বা কম (এবং সব নতুন নিয়োগকর্তা) -> Monthly: পরের মাসের ১৫ তারিখের মধ্যে।',
      '$50,000-এর বেশি -> Semiweekly: বুধ–শুক্র বেতন হলে পরের বুধবার; শনি–মঙ্গল বেতন হলে পরের শুক্রবার।',
      'যেকোনো দিন $100,000+ বকেয়া হলে -> পরের বিজনেস দিনেই (Next business day) জমা দিতে হবে।',
      'Form 941: প্রতি কোয়ার্টারের পরের মাসের শেষ দিন (Apr 30, Jul 31, Oct 31, Jan 31; ছুটির দিন হলে পরের কার্যদিবস)।',
      'আসন্ন ২০২৭ ডেডলাইন: Jan 15, 2027 (ডিসেম্বরের মাসিক ট্যাক্স); Feb 1, 2027 (Q4 Form 941, Form 940, W-2s, W-3, 1099-NECs)।',
      'দেরিতে জমার জরিমানা: ১–৫ দিন দেরিতে ২%, ৬–১৫ দিনে ৫% এবং ১৬+ দিনে ১০%।',
    ],
    table: {
      headers: ['Lookback Total (Jul 1, 2024 – Jun 30, 2025)', 'Schedule', 'EFTPS Deposit Due'],
      rows: [
        ['$50,000 or less (and all new employers)', 'Monthly', '15th of the next month'],
        ['More than $50,000', 'Semiweekly', 'Wed–Fri payday -> next Wednesday; Sat–Tue payday -> next Friday'],
        ['$100,000+ owed on any day', 'Next-day', 'Next business day'],
      ],
    },
    exampleTitleEn: 'Practical Example — Lookback Rule & $100k Next-Day Jump',
    exampleEn: [
      'Employer reported $62,000 total 941 taxes in Lookback (Jul 1, 2024 – Jun 30, 2025) -> Even if paying workers monthly, deposit schedule is Semiweekly (>$50k).',
      'Bonus payday Friday May 15 accumulates $105,000 tax liability -> Must deposit via EFTPS the VERY NEXT business day (Monday, May 18) or face 2%–10% penalties.',
    ],
    exampleBn: [
      'উদাহরণ: Lookback-এ মোট 941 ট্যাক্স $62,000 হলে (>$50k) মাসে একবার বেতন দিলেও Semiweekly নিয়ম মানতে হবে।',
      'যেকোনো একদিন বকেয়া ট্যাক্স $105,000 ($100k+) হলে পরের কার্যদিবসেই EFTPS-এ জমা না দিলে ২%–১০% জরিমানা হবে।',
    ],
    softwareTipEn:
      'Remember: Semiweekly means Wednesday/Friday deposit rule based on payday—even if the company pays workers only once a month.',
    softwareTipBn:
      'মনে রাখবেন: Lookback >$50k হলে মাসে একবার বেতন দিলেও জমা দেওয়ার নিয়ম Semiweekly (বুধ/শুক্র) মানতেই হবে।',
    termNotes: [
      {
        term: 'Lookback Period (July 1, 2024 – June 30, 2025 for 2026)',
        meaningEn:
          'Your 2026 deposit schedule depends ONLY on total Form 941 taxes reported during the 4 quarters from July 1, 2024 to June 30, 2025 ($50k or less = Monthly; >$50k = Semiweekly)—NOT whether you pay employees weekly or monthly.',
        meaningBn:
          'টাকা কবে EFTPS-এ জমা দিতে হবে তা কর্মীকে কবে বেতন দেন তার ওপর নয়, বরং আগের নির্ধারিত ৪ কোয়ার্টারের (জুলাই ২৪–জুন ২৫) মোট 941 ট্যাক্স $50,000 পেরিয়েছে কি না তার ওপর নির্ভর করে।',
      },
      {
        term: '$100,000 Next-Day Deposit Rule',
        meaningEn:
          'If an employer accumulates $100,000 or more in Form 941 taxes on ANY single payday, that deposit is due the VERY NEXT business day AND a Monthly depositor automatically converts to Semiweekly for the rest of 2026 and all of 2027.',
        meaningBn:
          'যেকোনো একদিন বকেয়া ট্যাক্স $100,000+ হলেই পরের কর্মদিবসে টাকা জমা দিতে হবে এবং মাসিক জমাদানকারী স্বয়ংক্রিয়ভাবে Semiweekly নিয়মে চলে যাবে।',
      },
      {
        term: 'Weekend / Holiday Rule (Jan 31, 2027 → Feb 1, 2027)',
        meaningEn:
          'When any IRS filing or deposit deadline falls on a Saturday, Sunday, or legal holiday, the due date shifts to the next business day—which is why 2026 W-2, W-3, Form 940, Q4 941, and 1099-NEC are due Monday, Feb 1, 2027.',
        meaningBn:
          'কোনো সরকারি ডেডলাইন শনি, রবি বা ছুটির দিনে পড়লে তা পরের কার্যদিবসে সরে যায়—৩১ জানু ২০২৭ রোববার হওয়ায় সব বার্ষিক ফর্মের ডেডলাইন ১ ফেব্রুয়ারি ২০২৭।',
      },
    ],
  },
  {
    id: 'payroll-sources',
    sectionNumber: 'Section 10',
    titleEn: 'Official 2026 IRS Reference Sources',
    titleBn: '২০২৬ সালের অফিসিয়াল IRS রেফারেন্সসমূহ',
    shortHookEn: 'Pub 15 · Pub 15-A · Pub 15-B · Notice 931 · IR-2025-128',
    summaryEn:
      'All rates, withholding tables, deposit rules, fringe benefit guidance, and 2026 inflation limits come from these official IRS publications listed on page 5 of the sheet.',
    summaryBn:
      '২০২৬ সালের সমস্ত পেরোল ট্যাক্স হার, ডেডলাইন, ফ্রিঞ্জ বেনিফিট ও উইথহোল্ডিং নিয়মের মূল IRS প্রকাশনাসমূহ।',
    keyPointsEn: [
      "IRS Publication 15 (2026), Employer's Tax Guide (Circular E)",
      "IRS Publication 15-A (2026), Employer's Supplemental Tax Guide",
      'IRS Publication 15-B (2026), Employer’s Tax Guide to Fringe Benefits',
      'IRS Notice 931 (2026), Deposit Requirements for Employment Taxes',
      'IRS: 2026 standard mileage rate (IR-2025-128)',
      'IRS: 2026 inflation adjustments and standard deduction',
    ],
    keyPointsBn: [
      "IRS Publication 15 (2026) — Employer's Tax Guide",
      "IRS Publication 15-A (2026) — Employer's Supplemental Tax Guide",
      'IRS Publication 15-B (2026) — Fringe Benefits',
      'IRS Notice 931 (2026) — Deposit Requirements',
      'IRS 2026 standard mileage rate (IR-2025-128) ও ২০২৬ inflation adjustments',
    ],
    exampleTitleEn: 'Practical Example — Matching Question to IRS Publication',
    exampleEn: [
      'Need 2026 employee Form W-4 federal withholding brackets -> Use IRS Pub. 15-T and Pub. 15 (Circular E).',
      'Need rules for a company vehicle / $60k group-term life fringe benefit -> Check Pub. 15-B; need Semiweekly EFTPS due date rules -> Check IRS Notice 931.',
    ],
    exampleBn: [
      'উদাহরণ: ২০২৬ বেতন থেকে FIT কাটার টেবিল দেখতে Pub. 15-T ও Pub. 15 ব্যবহার করুন।',
      'কোম্পানির গাড়ি বা ফ্রিঞ্জ বেনিফিটের নিয়মে Pub. 15-B এবং EFTPS জমার তারিখের জন্য Notice 931 দেখুন।',
    ],
    softwareTipEn:
      'Load the 2026 Publication 15-T withholding tables into payroll software before the first 2026 payroll run.',
    softwareTipBn:
      '২০২৬ সালের প্রথম বেতন রান করার আগেই পেরোল সফটওয়্যারে নতুন Publication 15-T টেবিল আপডেট করে নিন।',
    termNotes: [
      {
        term: 'Pub. 15 (Circular E) vs. Pub. 15-A vs. Pub. 15-B',
        meaningEn:
          'Pub. 15 is the core Employer’s Tax Guide (rates, FICA, filing/deposit basics); Pub. 15-A covers special topics (independent contractors, sick pay, statutory employees); Pub. 15-B governs Fringe Benefits (company cars, health plans, group-term life insurance).',
        meaningBn:
          'Pub. 15 মূল পেরোল গাইড; Pub. 15-A হলো বিশেষ কর্মী ও কন্ট্রাক্টর নিয়ম; আর Pub. 15-B হলো বাড়তি কর্মী সুবিধা বা Fringe Benefits (গাড়ি, জীবন বীমা)-এর ট্যাক্স গাইড।',
      },
      {
        term: 'IRS Notice 931 & Notice IR-2025-128',
        meaningEn:
          'Notice 931 explains the exact Monthly, Semiweekly, and $100k Next-Day payroll tax deposit schedules. IR-2025-128 announces the official 2026 IRS standard business mileage rate and annual inflation brackets.',
        meaningBn:
          'Notice 931-এ পেরোল ট্যাক্স জমার বিস্তারিত সময়সূচি থাকে, আর IR-2025-128-এ ২০২৬ সালের বিজনেস মাইলেজ রেট ও মূল্যস্ফীতি অনুযায়ী ট্যাক্স সীমা প্রকাশিত হয়।',
      },
    ],
  },
];

export const PAYROLL_UPCOMING_DUE_DATES = [
  { date: 'Jan 15, 2027', item: 'December taxes (monthly depositors)', bn: 'ডিসেম্বর মাসের ট্যাক্স (Monthly জমাদানকারী)' },
  { date: 'Feb 1, 2027', item: 'Form 941 for Q4 2026', bn: '২০২৬-এর Q4 Form 941 (জানু ৩১ রোববার হওয়ায় ১ ফেব্রুয়ারি)' },
  { date: 'Feb 1, 2027', item: 'Form 940 (2026 FUTA)', bn: 'Form 940 (২০২৬ বাৎসরিক FUTA)' },
  { date: 'Feb 1, 2027', item: 'W-2s to employees; W-2s + W-3 to SSA; 1099-NECs', bn: 'কর্মীদের W-2, SSA-তে W-2+W-3 এবং কন্ট্রাক্টরের 1099-NEC' },
];

export const PAYROLL_PENALTY_TIERS = [
  { delay: '1–5 days late', rate: '2%', bn: '১–৫ দিন দেরি হলে ২% জরিমানা' },
  { delay: '6–15 days late', rate: '5%', bn: '৬–১৫ দিন দেরি হলে ৫% জরিমানা' },
  { delay: '16+ days late', rate: '10%', bn: '১৬+ দিন দেরি হলে ১০% জরিমানা' },
];

export const PAYROLL_2026_W2_UPDATES = [
  {
    code: 'Box 12, code TT',
    titleEn: 'Qualified overtime (OBBBA)',
    ruleEn: "Count ONLY the extra half (0.5×), NOT the full 1.5×. Example ($25/hr, 46 hrs): 6 × $12.50 = $75.",
    ruleBn: 'শুধুমাত্র বাড়তি ০.৫× অংশ দেখাতে হবে, পুরো ১.৫× নয় (যেমন: ৬ × $12.50 = $75)।',
  },
  {
    code: 'Box 12, code TP',
    titleEn: 'Cash tips reported to employer',
    ruleEn: 'Reports qualified cash tips the employee reported to the employer during 2026.',
    ruleBn: 'নিয়োগকর্তার কাছে কর্মচারীর রিপোর্ট করা নগদ টিপস (Cash tips) এখানে বসে।',
  },
  {
    code: 'Box 14b',
    titleEn: "Tipped employee's occupation code",
    ruleEn: 'Identifies the occupation code for tipped employees on the 2026 Form W-2.',
    ruleBn: 'টিপস পাওয়া কর্মীদের পেশার কোড (Occupation code) এখানে লিখতে হয়।',
  },
  {
    code: 'Box 12, code TA',
    titleEn: 'Employer Trump account contributions',
    ruleEn: 'Reports employer contributions to a Trump account (up to $2,500 limit).',
    ruleBn: 'Trump account-এ নিয়োগকর্তার দেওয়া অবদান (সর্বোচ্চ $2,500 পর্যন্ত)।',
  },
];
