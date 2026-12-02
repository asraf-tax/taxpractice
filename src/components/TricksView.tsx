import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, RotateCcw, Search } from 'lucide-react';

interface TricksViewProps {
  showBengali: boolean;
}

interface BucketTrick {
  id: string;
  shortLabel: string;
  bucketTitleEn: string;
  bucketTitleBn: string;
  oneLineTrickEn: string;
  oneLineTrickBn: string;
  documentToLine: {
    doc: string;
    proSeriesActionEn: string;
    proSeriesActionBn: string;
    form1040Line: string;
  }[];
  watchOutEn: string;
  watchOutBn: string;
}

const BUCKETS: BucketTrick[] = [
  {
    id: 'work',
    shortLabel: 'Bucket 1 · Work & W-2',
    bucketTitleEn: 'Bucket 1 · Work & Earned Income (Line 1 vs. Line 8)',
    bucketTitleBn: 'ধাপ ১ · কাজের আয় (Line 1 বনাম Line 8)',
    oneLineTrickEn:
      'Employee W-2 & work-related forms go to Line 1. Contractor 1099-NEC NEVER goes to Line 1 — it goes to Schedule C -> Line 8.',
    oneLineTrickBn:
      'চাকরি বা কাজের টাকা যাবে Line 1-এ। শুধু 1099-NEC (কন্ট্রাক্টর) কখনো Line 1-এ যাবে না—ওটা Schedule C হয়ে Line 8-এ যাবে।',
    documentToLine: [
      {
        doc: 'Form W-2 (Box 1)',
        proSeriesActionEn: 'Enter W-2 Box 1; if missing, contact employer first or use Form 4852',
        proSeriesActionBn: 'W-2 Box 1 ইনপুট দিন; না পেলে এমপ্লয়ারকে বলুন, নাহলে Form 4852',
        form1040Line: 'Line 1a',
      },
      {
        doc: 'No W-2 (Nanny / Cash Tips / Medicaid Waiver)',
        proSeriesActionEn: 'Household wages -> 1b | Unreported tips -> 1c | Medicaid waiver -> 1d',
        proSeriesActionBn: 'বাসার কাজ -> 1b | W-2 ছাড়া টিপস -> 1c | Medicaid waiver -> 1d',
        form1040Line: 'Lines 1b / 1c / 1d',
      },
      {
        doc: 'Form 2441 / Form 8839 / Form 8919',
        proSeriesActionEn: 'Dependent care (2441) -> 1e | Adoption (8839) -> 1f | Misclassified worker (8919) -> 1g',
        proSeriesActionBn: 'ডিপেন্ডেন্ট কেয়ার (2441) -> 1e | দত্তক (8839) -> 1f | কন্ট্রাক্টর ছিল আসলে কর্মী (8919) -> 1g',
        form1040Line: 'Lines 1e / 1f / 1g',
      },
      {
        doc: 'Combat Pay Election',
        proSeriesActionEn: 'Military election only — NOT added to Line 1z total (1a–1h)',
        proSeriesActionBn: 'শুধু সামরিক ইলেকশন — 1z-এর যোগফলে (1a–1h) যোগ হয় না',
        form1040Line: 'Line 1i (Not in 1z)',
      },
      {
        doc: 'Form 1099-NEC (Contractor)',
        proSeriesActionEn: 'Enter in Schedule C -> flows to Schedule 1, line 3 -> Form 1040 Line 8',
        proSeriesActionBn: 'Schedule C-তে ইনপুট দিন -> Schedule 1 line 3 হয়ে Line 8-এ যাবে',
        form1040Line: 'Line 8 (NOT 1a)',
      },
    ],
    watchOutEn: 'Do not put 1099-NEC contractor income on Line 1a, and never skip reporting cash/Zelle work under $2,000.',
    watchOutBn: 'সবচেয়ে বড় ভুল: 1099-NEC ভুলেও Line 1a-তে দেবেন না; $2,000-এর নিচে Zelle/ক্যাশ আয়ও বাদ দেবেন না।',
  },
  {
    id: 'bank-market',
    shortLabel: 'Bucket 2 · Bank & Cap Gains',
    bucketTitleEn: 'Bucket 2 · Bank, Dividends & Asset Sales (Lines 2, 3, 7)',
    bucketTitleBn: 'ধাপ ২ · ব্যাংক সুদ, ডিভিডেন্ড ও শেয়ার বিক্রি (Lines 2, 3, 7)',
    oneLineTrickEn:
      'Read the form name: INT = Line 2, DIV = Line 3, Sales (8949 / Sch D) = Line 7.',
    oneLineTrickBn:
      'কাগজের নাম দেখেই চিনুন: INT মানে Line 2, DIV মানে Line 3, আর কেনাবেচা (8949/Sch D) মানে Line 7।',
    documentToLine: [
      {
        doc: '1099-INT / Brokerage / Foreign Bank',
        proSeriesActionEn: 'Tax-exempt (muni bond) -> 2a (info only) | Taxable & foreign interest -> 2b',
        proSeriesActionBn: 'করমুক্ত সুদ -> 2a (যোগ হয় না) | ব্যাংক, CD, Treasury, বিদেশি সুদ -> 2b',
        form1040Line: 'Lines 2a / 2b',
      },
      {
        doc: 'Form 1099-DIV (+ Form 8814 if child)',
        proSeriesActionEn: 'Qualified -> 3a (inside 3b) | Ordinary -> 3b | Child Form 8814 -> check 3C',
        proSeriesActionBn: 'Qualified -> 3a (3b-র ভেতরে থাকে) | Ordinary -> 3b | সন্তানের Form 8814 -> 3C চেক',
        form1040Line: 'Lines 3a / 3b / 3C',
      },
      {
        doc: 'Form 8949 / Schedule D (Stocks, ETF, Crypto Swap, 2nd Home)',
        proSeriesActionEn: 'Net gain/loss -> 7a. Loss cap: max -$3,000/yr (-$1,500 MFS); rest carries forward',
        proSeriesActionBn: 'নিট লাভ/লস -> 7a। লস সীমা: বছরে সর্বোচ্চ -$3,000 (MFS -$1,500); বাকিটা carry forward',
        form1040Line: 'Lines 7a / 7b',
      },
    ],
    watchOutEn:
      'Attach Schedule B if taxable interest > $1,500, ordinary dividends > $1,500, or foreign accounts > $10,000 (FBAR). Never add 3a separately to 3b.',
    watchOutBn:
      'সুদ $1,500+, ডিভিডেন্ড $1,500+, বা বিদেশি অ্যাকাউন্ট $10,000+ হলে Schedule B লাগবে। আর 3a আলাদা যোগ করবেন না।',
  },
  {
    id: 'retirement',
    shortLabel: 'Bucket 3 · Retirement & SS',
    bucketTitleEn: 'Bucket 3 · Retirement & Social Security (Lines 4, 5, 6)',
    bucketTitleBn: 'ধাপ ৩ · অবসর ও সোশ্যাল সিকিউরিটি (Lines 4, 5, 6)',
    oneLineTrickEn:
      '1099-R splits into two: Personal IRA = Line 4, Job Plan (401k/403b/Pension/Annuity) = Line 5. SSA-1099 = Line 6.',
    oneLineTrickBn:
      '1099-R দুই জায়গায় যায়: ব্যক্তিগত IRA হলে Line 4, অফিসের 401(k)/Pension/Annuity হলে Line 5। আর SSA-1099 যাবে Line 6-এ।',
    documentToLine: [
      {
        doc: 'Form 1099-R (IRA)',
        proSeriesActionEn: 'Gross -> 4a | Taxable -> 4b | 4c Checkboxes: Rollover or QCD (age 70½+, up to $111,000)',
        proSeriesActionBn: 'মোট -> 4a | করযোগ্য -> 4b | 4c চেকবক্স: Rollover বা QCD (৭০.৫+ বয়সে $111,000 পর্যন্ত)',
        form1040Line: 'Lines 4a / 4b / 4c',
      },
      {
        doc: 'Form 1099-R (401k / 403b / Pension / Annuity)',
        proSeriesActionEn: 'Gross -> 5a | Taxable -> 5b | 5c Checkboxes: 1 Rollover (write "Rollover") or 2 PSO',
        proSeriesActionBn: 'মোট -> 5a | করযোগ্য -> 5b | 5c চেকবক্স: 1 Rollover ("Rollover" লিখুন) বা 2 PSO',
        form1040Line: 'Lines 5a / 5b / 5c',
      },
      {
        doc: 'Form SSA-1099',
        proSeriesActionEn: 'Gross -> 6a | Taxable (0%, up to 50%, or up to 85%) -> 6b | 6c Lump-Sum, 6d MFS lived apart',
        proSeriesActionBn: 'মোট -> 6a | করযোগ্য (0%/50%/85%) -> 6b | 6c বকেয়া, 6d MFS সারা বছর আলাদা',
        form1040Line: 'Lines 6a / 6b / 6c / 6d',
      },
      {
        doc: 'Backdoor Roth Conversion (Form 8606)',
        proSeriesActionEn: 'Aggregate ALL Dec 31 Traditional/SEP/SIMPLE IRA balances under Pro-Rata Rule on Form 8606',
        proSeriesActionBn: '৩১ ডিসেম্বরে থাকা সব Trad/SEP/SIMPLE IRA যোগ করে Form 8606 Pro-Rata হিসাব করতে হয়',
        form1040Line: 'Line 4a / 4b + Form 8606',
      },
    ],
    watchOutEn:
      'MFS living together 1+ day = $0 Social Security tax-free base! Also QSS SS base is $25k/$34k (NOT $32k/$44k). Early withdrawals -> Form 5329.',
    watchOutBn:
      'MFS-এ ১ দিন একসাথে থাকলে SS-এর করমুক্ত সীমা $0; আর QSS-এ বেস $25k/$34k ($32k নয়)। অকালে টাকা তুললে Form 5329 চেক করুন।',
  },
  {
    id: 'other',
    shortLabel: 'Bucket 4 · Sch 1 & Line 8',
    bucketTitleEn: 'Bucket 4 · Schedule 1 Part I, Line 8 & Final Line 9',
    bucketTitleBn: 'ধাপ ৪ · Schedule 1 Part I, Line 8 ও সর্বমোট Line 9',
    oneLineTrickEn:
      'Before Line 1 (1099-K errors), Lines 1–7 (1099-G, Sch C/E/F), and Line 9 (Sum of 8a–8z) total into Sch 1 Line 10 -> Form 1040 Line 8.',
    oneLineTrickBn:
      'Before Line 1 (1099-K ভুল বাদ), Lines 1–7 ও Line 9 (8a–8z এর যোগফল) সব Schedule 1 Line 10 হয়ে Form 1040 Line 8-এ যায়।',
    documentToLine: [
      {
        doc: 'Form 1099-K Personal Sales / Errors',
        proSeriesActionEn: 'Use top entry "Before Line 1" to back out personal-loss items or errors (NOT a business expense)',
        proSeriesActionBn: 'ভুল বা ব্যক্তিগত লোকসান বাদ দিতে Schedule 1-এর ওপরে ("Before Line 1") ব্যবহার করুন',
        form1040Line: 'Sch 1 Before Line 1',
      },
      {
        doc: '1099-G (State Refund vs Unemployment)',
        proSeriesActionEn: 'State refund (Tax Benefit Rule) -> Line 1 (nontaxable if Std Ded) | Unemployment -> Line 7',
        proSeriesActionBn: 'স্টেট রিফান্ড -> Line 1 (আগের বছর Std Ded নিলে $0) | বেকার ভাতা -> Line 7',
        form1040Line: 'Sch 1 Line 1 / Line 7',
      },
      {
        doc: '8a (NOL) · 8d (FEIE 2555) · 8s (Medicaid) · 8p (EBL 461)',
        proSeriesActionEn: '8a, 8d ($132,900 max), and 8s are NEGATIVE (-); 8p Form 461 ($512k MFJ / $256k Other) is POSITIVE (+)',
        proSeriesActionBn: '8a, 8d ও 8s সবসময় বিয়োগ (-) হয়; আর 8p (Form 461) অতিরিক্ত লস যোগ (+) হয়',
        form1040Line: 'Sch 1 Lines 8a / 8d / 8p / 8s',
      },
      {
        doc: '8b Gambling · 8c 1099-C · 8j Hobby · 8v Crypto Rewards · 8z Jury/Prizes',
        proSeriesActionEn: 'All flow into Line 9 -> Line 10 -> Form 1040 Line 8 (Line 2b alimony date NOT summed)',
        proSeriesActionBn: 'সবগুলো Line 9 হয়ে Line 10 -> Form 1040 Line 8-এ যায় (Line 2b তারিখ যোগ হয় না)',
        form1040Line: 'Sch 1 Line 10 -> Line 8',
      },
      {
        doc: 'Form 1040 Total Income Check',
        proSeriesActionEn: 'Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 (Never add 1i, 2a, 3a, 4a, 5a, 6a)',
        proSeriesActionBn: 'Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 (ভুলেও 1i, 2a, 3a, 4a, 5a, 6a যোগ করবেন না)',
        form1040Line: 'Line 9',
      },
    ],
    watchOutEn: 'Schedule 1 Line 10 flows to Form 1040 Line 8 (Additional Income) — NOT Form 1040 Line 10 (Adjustments)!',
    watchOutBn: 'মনে রাখবেন: Schedule 1 Line 10 যায় Form 1040 Line 8-এ; আর Schedule 1 Line 26 যায় Form 1040 Line 10-এ!',
  },
  {
    id: 'business-entities',
    shortLabel: 'Bucket 5 · Business (02)',
    bucketTitleEn: 'Bucket 5 · Business Entities, Elections & Deadlines (Session 02)',
    bucketTitleBn: 'ধাপ ৫ · বিজনেস এনটিটি, ইলেকশন ও ডেডলাইন (Session 02)',
    oneLineTrickEn:
      'Pass-throughs (1065 & 1120-S) due March 15 + issue K-1. Sole Prop (Sch C) & C-Corp (1120) due April 15. Form 8832 = C-Corp; Form 2553 = S-Corp.',
    oneLineTrickBn:
      'Partnership (1065) ও S-Corp (1120-S) ডেডলাইন ১৫ মার্চ; Sole Prop (Sch C) ও C-Corp (1120) ১৫ এপ্রিল। 8832 = C-Corp, 2553 = S-Corp।',
    documentToLine: [
      {
        doc: 'Sole Prop / Single-Member LLC (SMLLC)',
        proSeriesActionEn: 'Disregarded entity -> Schedule C + Schedule SE (+ QBI Form 8995 20% deduction)',
        proSeriesActionBn: 'আলাদা কর্পোরেট রিটার্ন নেই -> Schedule C, Schedule SE ও ২০% QBI (Form 8995)',
        form1040Line: 'Sch C -> Sch 1 Line 3',
      },
      {
        doc: 'Partnership / Multi-Member LLC (Form 1065)',
        proSeriesActionEn: 'Due March 15 (Ext Sept 15); issues Schedule K-1; partners pay SE tax on active share + guaranteed payments',
        proSeriesActionBn: 'ডেডলাইন ১৫ মার্চ (এক্সটেনশন ১৫ সেপ্টেম্বর); পার্টনাররা Schedule K-1 পেয়ে Sch E-তে বসান',
        form1040Line: 'Form 1065 -> K-1 -> Sch E',
      },
      {
        doc: 'S-Corporation (Form 1120-S + Form 2553)',
        proSeriesActionEn: 'Elect via Form 2553 by Mar 15; owner MUST take W-2 Reasonable Compensation; remaining profit via K-1 (no SE tax)',
        proSeriesActionBn: 'Form 2553 দিয়ে S-Corp; মালিককে অবশ্যই W-2 বেতন নিতে হবে, বাকি লাভ K-1-এ SE ট্যাক্স মুক্ত',
        form1040Line: '1120-S -> W-2 + K-1',
      },
      {
        doc: 'C-Corporation (Form 1120 + Form 8832)',
        proSeriesActionEn: 'Flat 21% corporate tax; double taxation on dividends (1099-DIV); Form 8832 changes default LLC classification',
        proSeriesActionBn: '২১% ফ্ল্যাট কর্পোরেট ট্যাক্স ও ডিভিডেন্ডে Double Taxation; Form 8832 দিয়ে C-Corp বেছে নেওয়া যায়',
        form1040Line: 'Form 1120 (Due Apr 15)',
      },
    ],
    watchOutEn: 'Hobby Loss (§183): If no profit motive (3-of-5 profitable years presumption failed), gross income goes to Sch 1 Line 8j with $0 expenses!',
    watchOutBn: 'টানা লস ও লাভের উদ্দেশ্য না থাকলে IRS ব্যবসাকে Hobby (§183) ধরে নেয়—পুরো আয় ট্যাক্সেবল, কিন্তু $0 খরচ বাদ যায়!',
  },
  {
    id: 'adj-cred-ea',
    shortLabel: 'Bucket 6 · Line 10, Credits & EA',
    bucketTitleEn: 'Bucket 6 · Adjustments, Credits, Amendments & EA Part 3',
    bucketTitleBn: 'ধাপ ৬ · Adjustments, Credits, 1040-X ও EA Part 3',
    oneLineTrickEn:
      'Form 4868 extends filing NOT payment. MFS -> MFJ OK in 3 yrs (1040-X), MFJ -> MFS LOCKED after Apr 15. Advocate = Form 2848; View = Form 8821.',
    oneLineTrickBn:
      '4868 শুধু ফাইলিং বাড়ায়, পেমেন্ট নয়। MFS->MFJ ৩ বছরে করা যায়, কিন্তু MFJ->MFS বন্ধ। IRS-এ কথা বলতে Form 2848; তথ্য দেখতে 8821।',
    documentToLine: [
      {
        doc: 'Adjustments (Student Loan 1098-E, HSA 8889, Trad IRA)',
        proSeriesActionEn: 'Schedule 1 Part II (Line 26) -> Form 1040 Line 10 (reduces Total Income to AGI); MFS = $0 Student Loan',
        proSeriesActionBn: 'Schedule 1 Line 26 -> Form 1040 Line 10 (AGI কমায়); MFS হলে Student Loan $0',
        form1040Line: 'Sch 1 Line 26 -> Line 10',
      },
      {
        doc: 'Credits (CTC, ODC, 2441, EITC, AOTC 8863)',
        proSeriesActionEn: '2441 (<13) | CTC ($2,200, <=16, SSN) | ODC ($500, 17+/ITIN) | EITC (SSN all, inv <=$12.2k) | MFS bans 8863',
        proSeriesActionBn: '2441 (<১৩) | CTC ($2,200, <=১৬, SSN) | ODC ($500, ITIN) | EITC (সবার SSN) | MFS-এ 8863 বন্ধ',
        form1040Line: 'Lines 19, 27–31 + Sch 3',
      },
      {
        doc: 'Amendments, Safe Harbor & FBAR',
        proSeriesActionEn: 'Form 1040-X (3 yrs) | Form 2210 110% Safe Harbor (>$150k / >$75k MFS) | FBAR FinCEN 114 (>$10k agg)',
        proSeriesActionBn: '1040-X (৩ বছর) | 2210 ১১০% (>$150k / >$75k MFS) | FBAR বিদেশি সব অ্যাকাউন্ট মিলে >$10k',
        form1040Line: '1040-X / 2210 / FinCEN 114',
      },
      {
        doc: 'EA Part 3 (2848, 8821, 9465, 656, 843, 911, CP2000)',
        proSeriesActionEn: '2848 POA (EA/CPA/Attorney unlimited) | 9465 Payment Plan | 656 OIC | 843 Penalty Abate | 911 TAS | CP2000 (30d)',
        proSeriesActionBn: '2848 POA | 9465 কিস্তি | 656 OIC ছাড় | 843 জরিমানা মওকুফ | 911 TAS | CP2000 ৩০ দিনে উত্তর',
        form1040Line: 'EA Part 3 Practice',
      },
    ],
    watchOutEn: 'Form 8867 Due Diligence penalty ($635+ each) stacks separately per failed HOH, EITC, CTC/ACTC/ODC, and AOTC on the same return!',
    watchOutBn: 'একই রিটার্নে HOH, EITC, CTC ও AOTC ভুল হলে Form 8867-এর প্রতিটির জন্য আলাদাভাবে $635+ জরিমানা যোগ হয়!',
  },
];

const LETTER_HOOKS = [
  { line: '1a', hook: 'A = Asol / Primary Job', meaning: 'Wages, salaries, tips from Form W-2 (Box 1)' },
  { line: '1b', hook: 'B = Basa / Babysitter', meaning: 'Household employee wages not reported on W-2 (nanny/housekeeper)' },
  { line: '1c', hook: 'C = Cash Tips', meaning: 'Tip income not reported on line 1a (not in W-2 Box 1)' },
  { line: '1d', hook: 'D = MedicaiD Care', meaning: 'Medicaid waiver payments not reported on W-2 (care-provider)' },
  { line: '1e', hook: 'E = dEpendent Care', meaning: 'Taxable dependent care benefits (Form 2441)' },
  { line: '1f', hook: 'F = Family (Adoption)', meaning: 'Employer-provided adoption benefits (Form 8839)' },
  { line: '1g', hook: 'G = Galti (Error Fix)', meaning: 'Wages from Form 8919 (treated as contractor, should be employee)' },
  { line: '1h', hook: 'H = Horek Rokom', meaning: 'Other earned income not listed above' },
  { line: '1i', hook: 'I = Ignore in 1z', meaning: 'Nontaxable combat pay election (military; excluded from 1z)' },
  { line: '1z', hook: 'Z = Zogfol (Total)', meaning: 'Total of lines 1a through 1h' },
];

const NUMBER_HOOKS = [
  { line: 'Line 1', hook: 'Work / Job', meaning: 'Wages, salaries, tips, and other earned income' },
  { line: 'Line 2', hook: 'Bank (2a/2b)', meaning: 'Interest income (2a Tax-exempt, 2b Taxable)' },
  { line: 'Line 3', hook: '3 letters: D-I-V', meaning: 'Dividend income (3a Qualified inside 3b Ordinary)' },
  { line: 'Line 4', hook: 'Personal IRA', meaning: 'IRA distributions (4a Total, 4b Taxable, 4c Rollover/QCD)' },
  { line: 'Line 5', hook: 'Job Pension (401k)', meaning: 'Pensions and annuities (5a Total, 5b Taxable, 5c Rollover/PSO)' },
  { line: 'Line 6', hook: '65+ = Social Security', meaning: 'Social Security benefits (6a Total, 6b Taxable 0%/50%/85%)' },
  { line: 'Line 7', hook: '7 = Sell Assets', meaning: 'Capital gain or loss (Form 8949 / Schedule D)' },
  { line: 'Line 8', hook: '8 = Extra (Sch. 1)', meaning: 'Additional income from Schedule 1, line 10 (1099-NEC, rental, etc.)' },
  { line: 'Line 9', hook: '9 = Final Total', meaning: 'Total income = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8' },
];

const SCH1_LINE8_HOOKS = [
  { line: 'Before 1', sign: '±', hook: '1099-K Personal / Error', meaning: 'Remove erroneous or personal-loss 1099-K (not a business expense)' },
  { line: 'Line 1 / 7', sign: '+', hook: '1099-G Pair', meaning: 'Line 1 = State tax refund (Tax Benefit Rule) | Line 7 = Unemployment' },
  { line: 'Line 8a', sign: '(-)', hook: 'NOL (80% Cap)', meaning: 'Post-2017 Net Operating Loss deduction (always NEGATIVE)' },
  { line: 'Line 8b', sign: '+', hook: 'b = Bet (W-2G)', meaning: 'Gross gambling winnings (2026 Sch A losses capped at 90%)' },
  { line: 'Line 8c', sign: '+', hook: 'c = Canceled Debt', meaning: '1099-C canceled debt (check Form 982 insolvency/bankruptcy)' },
  { line: 'Line 8d', sign: '(-)', hook: 'd = Desh-Bidesh (2555)', meaning: 'Foreign Earned Income Exclusion up to $132,900 (NEGATIVE; SE still applies)' },
  { line: 'Line 8j', sign: '+', hook: 'j = Joy / Hobby (§183)', meaning: 'Hobby income reported gross ($0 deductible business expenses)' },
  { line: 'Line 8k', sign: '+', hook: 'k = Stock Options', meaning: 'Nonqualified stock option exercise income' },
  { line: 'Line 8o', sign: '+', hook: 'NCTI (old GILTI)', meaning: 'Section 951A(a) Net CFC Tested Income (QBAI removed in 2026)' },
  { line: 'Line 8p', sign: '(+)', hook: 'p = Plus Back (461)', meaning: 'Excess Business Loss add-back: $512k MFJ / $256k Other (POSITIVE)' },
  { line: 'Line 8s', sign: '(-)', hook: 's = Subtract Medicaid', meaning: 'Nontaxable Medicaid waiver back-out from Line 1d (NEGATIVE)' },
  { line: 'Line 8v', sign: '+', hook: 'v = Virtual Rewards', meaning: 'Crypto staking, mining & airdrop rewards (sales -> Form 8949)' },
  { line: 'Line 8z', sign: '+', hook: 'z = Jury / Prizes', meaning: 'Other taxable income (Jury duty, sweepstakes, prizes) -> sums to Line 9' },
];

export default function TricksView({ showBengali }: TricksViewProps) {
  const [activeBucketId, setActiveBucketId] = useState<string>('work');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const q = searchQuery.trim().toLowerCase();

  const activeBucket = BUCKETS.find((b) => b.id === activeBucketId) || BUCKETS[0];

  const filteredLetterHooks = useMemo(
    () =>
      !q
        ? LETTER_HOOKS
        : LETTER_HOOKS.filter(
            (i) =>
              i.line.toLowerCase().includes(q) ||
              i.hook.toLowerCase().includes(q) ||
              i.meaning.toLowerCase().includes(q)
          ),
    [q]
  );

  const filteredNumberHooks = useMemo(
    () =>
      !q
        ? NUMBER_HOOKS
        : NUMBER_HOOKS.filter(
            (i) =>
              i.line.toLowerCase().includes(q) ||
              i.hook.toLowerCase().includes(q) ||
              i.meaning.toLowerCase().includes(q)
          ),
    [q]
  );

  const filteredSch1Hooks = useMemo(
    () =>
      !q
        ? SCH1_LINE8_HOOKS
        : SCH1_LINE8_HOOKS.filter(
            (i) =>
              i.line.toLowerCase().includes(q) ||
              i.hook.toLowerCase().includes(q) ||
              i.meaning.toLowerCase().includes(q)
          ),
    [q]
  );

  const matchingBuckets = useMemo(() => {
    if (!q) return BUCKETS;
    return BUCKETS.filter(
      (b) =>
        b.bucketTitleEn.toLowerCase().includes(q) ||
        b.oneLineTrickEn.toLowerCase().includes(q) ||
        b.watchOutEn.toLowerCase().includes(q) ||
        b.documentToLine.some(
          (r) =>
            r.doc.toLowerCase().includes(q) ||
            r.proSeriesActionEn.toLowerCase().includes(q) ||
            r.form1040Line.toLowerCase().includes(q)
        )
    );
  }, [q]);

  const displayedBucket =
    matchingBuckets.find((b) => b.id === activeBucket.id) || matchingBuckets[0] || activeBucket;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            ProSeries Workflow · Complete Memory Hooks &amp; 6-Bucket System (Sessions 01–05, Schedule 1, Payroll &amp; Form 1040)
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Master Memory Hooks, Line Routing &amp; Trap Playbook
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              প্রতিটি লাইন নম্বর, Schedule 1-এর (-) বনাম (+) চিহ্ন, বিজনেস এনটিটি, পেরোল কোড ও EA Part 3 নিয়ম
              এক নজরে মনে রাখার সম্পূর্ণ সিস্টেম।
            </p>
          )}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter hooks, lines, forms (e.g. 8d, TT, 8332)..."
            aria-label="Filter tricks and memory hooks"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {/* Letter & Number Hooks Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Line 1a–1z Letter Hooks
            </h2>
            {showBengali && (
              <p className="text-xs text-slate-500">
                অক্ষর দেখেই মনে রাখুন কোন সাব-লাইনে কী বসে (যেমন: 1e = dEpendent Care)
              </p>
            )}
          </div>
          {filteredLetterHooks.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">No Line 1a–1z hooks match &ldquo;{searchQuery}&rdquo;.</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Line</th>
                    <th className="px-3 py-2">Memory Hook</th>
                    <th className="px-3 py-2">Sheet Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredLetterHooks.map((item) => (
                    <tr key={item.line} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-700 whitespace-nowrap">
                        {item.line}
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-900 whitespace-nowrap">
                        {item.hook}
                      </td>
                      <td className="px-3 py-2 text-slate-600">{item.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Lines 1–9 Story &amp; Number Hooks
            </h2>
            {showBengali && (
              <p className="text-xs text-slate-500">
                চাকরি → ব্যাংক → শেয়ার → অবসর → বিক্রি → অতিরিক্ত → মোট (জীবনের ধারাবাহিক গল্প)
              </p>
            )}
          </div>
          {filteredNumberHooks.length === 0 ? (
            <p className="text-xs text-slate-500 py-3">No Lines 1–9 hooks match &ldquo;{searchQuery}&rdquo;.</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Line</th>
                    <th className="px-3 py-2">Memory Hook</th>
                    <th className="px-3 py-2">Sheet Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredNumberHooks.map((item) => (
                    <tr key={item.line} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-700 whitespace-nowrap">
                        {item.line}
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-900 whitespace-nowrap">
                        {item.hook}
                      </td>
                      <td className="px-3 py-2 text-slate-600">{item.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* NEW: Schedule 1 Part I (Before Line 1 & Lines 8a–8z) Complete Hook & Sign Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Tricky Line 8 Decoder: Schedule 1 Part I Sign &amp; Code Hooks (Before Line 1 &amp; 8a–8z)
            </h2>
            {showBengali && (
              <p className="text-xs text-slate-500">
                Schedule 1 Part I-এর কোন লাইন বিয়োগ (-) হয় (8a, 8d, 8s), কোনটি যোগ (+) হয় (8p) ও কোনটিতে কী বসে—এক নজরে।
              </p>
            )}
          </div>
          {q && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Clear Search
            </button>
          )}
        </div>

        {filteredSch1Hooks.length === 0 ? (
          <p className="text-xs text-slate-500 py-3">No Schedule 1 hooks match &ldquo;{searchQuery}&rdquo;.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                <tr>
                  <th className="px-3 py-2">Schedule 1 Line</th>
                  <th className="px-3 py-2">Sign</th>
                  <th className="px-3 py-2">Memory Hook</th>
                  <th className="px-3 py-2">Exact 2026 Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredSch1Hooks.map((item) => {
                  const isNeg = item.sign === '(-)';
                  const isAddBack = item.sign === '(+)';
                  return (
                    <tr key={item.line} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-700 whitespace-nowrap">
                        {item.line}
                      </td>
                      <td
                        className={`px-3 py-2 font-mono-tabular font-semibold whitespace-nowrap ${
                          isNeg
                            ? 'text-rose-700'
                            : isAddBack
                            ? 'text-amber-700'
                            : 'text-slate-700'
                        }`}
                      >
                        {item.sign}
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-900 whitespace-nowrap">
                        {item.hook}
                      </td>
                      <td className="px-3 py-2 text-slate-600">{item.meaning}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 6 Bucket Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
        {matchingBuckets.map((b) => {
          const isActive = b.id === displayedBucket.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveBucketId(b.id)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                isActive
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {b.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Active Bucket Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="space-y-1.5 border-b border-slate-100 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">{displayedBucket.bucketTitleEn}</h2>
          {showBengali && (
            <p className="text-sm font-medium text-sky-700">{displayedBucket.bucketTitleBn}</p>
          )}
          <div className="mt-2 rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-sky-900">One-Line Memory Rule</p>
            <p className="text-sm font-medium text-slate-900">{displayedBucket.oneLineTrickEn}</p>
            {showBengali && (
              <p className="text-sm text-slate-700">{displayedBucket.oneLineTrickBn}</p>
            )}
          </div>
        </div>

        {/* Document -> ProSeries Action -> 1040 Line Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">Document / Situation</th>
                <th className="px-4 py-3">Workflow Action</th>
                <th className="px-4 py-3">Destination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {displayedBucket.documentToLine.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    <span className="inline-flex items-center gap-2">
                      <FileText className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                      {row.doc}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    <span>{row.proSeriesActionEn}</span>
                    {showBengali && (
                      <span className="block pt-0.5 text-xs text-slate-500">
                        {row.proSeriesActionBn}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono-tabular font-semibold text-sky-800 whitespace-nowrap">
                    {row.form1040Line}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Watch Out */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-900">Critical Review Trap</p>
            <p className="text-sm font-medium text-slate-900">{displayedBucket.watchOutEn}</p>
            {showBengali && (
              <p className="text-sm text-slate-700">{displayedBucket.watchOutBn}</p>
            )}
          </div>
        </div>
      </div>

      {/* Golden Rapid-Recall Playbook Grid (All Key Traps Across All Sessions) */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            4-Second Rapid Recall Strips (All High-Frequency Exam Traps)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              1. Forms, TINs &amp; Amendments (Session 04 &amp; 1040-X)
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              Citizen/Resident → <strong>1040</strong> (65+ <strong>1040-SR</strong>) · NRA → <strong>1040-NR</strong> ·
              Estate → <strong>1041</strong> · MFS → MFJ OK in 3 yrs (<strong>1040-X</strong>),{' '}
              <strong>MFJ → MFS LOCKED</strong> after Apr 15 · <strong>4868</strong> extends filing only!
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                IDs: SSN (SSA) · ITIN (W-7, ৩ বছর না ব্যবহারে বাতিল) · ATIN (W-7A) · PTIN (বার্ষিক রিনিউ)।
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              2. MFS Split Time Traps: 6-Month vs. 12-Month Rule
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              <strong>Last 6 Months Apart:</strong> HOH (§7703(b)) &amp; EITC allowed ·{' '}
              <strong>Lived Together ANY Day (12-Mo Rule):</strong> Rental $25k Loss = <strong>$0</strong> (8582) ·
              Social Security Base = <strong>$0</strong> · IRA Limit = <strong>$0–$10k</strong> · Safe Harbor 110% at{' '}
              <strong>&gt;$75k</strong>!
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                একই ছাদের নিচে আলাদা রুমে থাকলে "lived apart" হয় না; আর CA/TX সহ ৯টি Community State-এ ৫০/৫০ ভাগ (8958)।
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              3. 2026 Standard Deduction, 65+/Blind &amp; Credits Cutoffs
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              Std Ded: <strong>$16,100</strong> / <strong>$24,150</strong> / <strong>$32,200</strong> (+<strong>$2,050</strong> Single/HOH, +<strong>$1,650</strong> Married) ·
              Child Care (2441) <strong>&lt;13</strong> · CTC <strong>$2,200</strong> (&le;16, SSN) · ODC <strong>$500</strong> (17+/ITIN)
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                ডিপেন্ডেন্ট হলে Std Ded = max($1,350 বা Earned+$450); EITC-তে সবার SSN ও বিনিয়োগ আয় ~$12,200-এর কম লাগে।
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              4. Schedule 1 Negative Lines &amp; Non-Summed Lines
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              <strong>8a</strong> NOL (80%) · <strong>8d</strong> FEIE Form 2555 ($132,900) ·{' '}
              <strong>8s</strong> Medicaid Waiver → Always <strong>(-)</strong> · <strong>8p</strong> Form 461 ($512k/$256k) → <strong>(+)</strong>
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                1040 Line 9-এ 1i, 2a, 3a, 4a, 5a, 6a যোগ হয় না; Sch 1 Line 10 → 1040 Line 8 এবং Sch 1 Line 26 → 1040 Line 10।
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              5. Payroll 2026: OBBBA Codes, Sec. 125 &amp; EFTPS Penalties
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              <strong>TT</strong> = 0.5× OT half only · <strong>TP</strong> = Tips · <strong>14b</strong> = Occ ·{' '}
              <strong>TA</strong> = $2,500 · <strong>401(k)</strong> lowers FIT only · <strong>Sec 125</strong> lowers FIT+FICA
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                Lookback ≤$50k Monthly (১৫ তারিখ), &gt;$50k Semiweekly, $100k+ Next-day; জরিমানা ২% (১–৫d), ৫% (৬–১৫d), ১০% (১৬+d)।
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              6. EA Part 3, Due Diligence (8867) &amp; FBAR Traps
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              <strong>2848</strong> POA vs <strong>8821</strong> Info · <strong>9465</strong> Installment vs <strong>656</strong> OIC vs <strong>CNC</strong> ·{' '}
              <strong>8867</strong> $635+ stacked/credit · <strong>FBAR</strong> &gt;$10k aggregate foreign balance
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                AFSP সীমিত শুধু নিজের তৈরি রিটার্নের অডিটে; CP2000-এর উত্তর ৩০ দিনে দিন; বিদেশি সব অ্যাকাউন্ট মিলে $10k হলেই FBAR।
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
