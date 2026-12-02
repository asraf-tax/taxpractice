import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText } from 'lucide-react';

interface TricksViewProps {
  showBengali: boolean;
}

interface BucketTrick {
  id: string;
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
    watchOutEn: 'Do not put 1099-NEC contractor income on Line 1a.',
    watchOutBn: 'সবচেয়ে বড় ভুল: 1099-NEC ভুলেও Line 1a-তে দেবেন না!',
  },
  {
    id: 'bank-market',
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
        doc: 'Form 8949 / Schedule D (Stocks, ETF, Crypto, 2nd Home)',
        proSeriesActionEn: 'Net gain/loss -> 7a. Loss cap: max -$3,000/yr (-$1,500 MFS); rest carries forward',
        proSeriesActionBn: 'নিট লাভ/লস -> 7a। লস সীমা: বছরে সর্বোচ্চ -$3,000 (MFS -$1,500); বাকিটা carry forward',
        form1040Line: 'Lines 7a / 7b',
      },
    ],
    watchOutEn:
      'Attach Schedule B if taxable interest > $1,500, ordinary dividends > $1,500, or foreign accounts > $10,000. Never add 3a separately to 3b.',
    watchOutBn:
      'সুদ $1,500+, ডিভিডেন্ড $1,500+, বা বিদেশি অ্যাকাউন্ট $10,000+ হলে Schedule B লাগবে। আর 3a আলাদা যোগ করবেন না।',
  },
  {
    id: 'retirement',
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
    ],
    watchOutEn:
      'Do not manually assume 85% taxable for Social Security; early IRA distributions may trigger penalty on Schedule 2 / Form 5329.',
    watchOutBn:
      'সবার Social Security মুখস্থ ৮৫% ধরবেন না! আর বয়সের আগে IRA তুললে Schedule 2 / Form 5329-এ পেনাল্টি চেক করবেন।',
  },
  {
    id: 'other',
    bucketTitleEn: 'Bucket 4 · Everything Else & Final Total (Lines 8 & 9)',
    bucketTitleBn: 'ধাপ ৪ · অন্যান্য আয় ও সর্বমোট যোগফল (Lines 8 ও 9)',
    oneLineTrickEn:
      'Business, rental, K-1, unemployment, gambling, debt cancellation -> Schedule 1 Line 10 -> Line 8. Final Line 9 adds ONLY taxable columns.',
    oneLineTrickBn:
      'ব্যবসা, ভাড়া, K-1, বেকার ভাতা, জুয়া, ঋণ মাফ -> সব Schedule 1 হয়ে Line 8। শেষে Line 9-এ শুধু করযোগ্য লাইনগুলো যোগ হয়।',
    documentToLine: [
      {
        doc: 'Schedule 1 Part I (Business, Rental, K-1, Unemployment, Gambling W-2G, Debt Cancel, Other)',
        proSeriesActionEn: 'Flows from Schedule 1, line 10 directly into Form 1040 Line 8',
        proSeriesActionBn: 'Schedule 1 line 10 থেকে সরাসরি Form 1040 Line 8-এ আসে',
        form1040Line: 'Line 8',
      },
      {
        doc: 'Form 1040 Total Income Check',
        proSeriesActionEn: 'Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 (Never add 1i, 2a, 3a, 4a, 5a, 6a)',
        proSeriesActionBn: 'Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8 (ভুলেও 1i, 2a, 3a, 4a, 5a, 6a যোগ করবেন না)',
        form1040Line: 'Line 9',
      },
    ],
    watchOutEn: 'Line 9 is total income before adjustments.',
    watchOutBn: 'মনে রাখবেন: Line 9 হলো Adjustments বাদ দেওয়ার আগের Total Income।',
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

export default function TricksView({ showBengali }: TricksViewProps) {
  const [activeBucketId, setActiveBucketId] = useState<string>('work');

  const activeBucket = BUCKETS.find((b) => b.id === activeBucketId) || BUCKETS[0];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          ProSeries Workflow · Visual &amp; Document Memory System
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          Line Meaning Hooks &amp; 4-Bucket Tricks (Sessions 04, 05, Schedule 1 &amp; Payroll)
        </h1>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            প্রতিটি লাইন নম্বর (যেমন 1e বা Line 6) দেখলেই যেন মনে পড়ে এর ভেতরে কী থাকে—তার জন্য অক্ষর ও
            সংখ্যার সহজ সংযোগ এবং কাগজ দেখে ফর্ম চেনার উপায়।
          </p>
        )}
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
                {LETTER_HOOKS.map((item) => (
                  <tr key={item.line}>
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
                {NUMBER_HOOKS.map((item) => (
                  <tr key={item.line}>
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
        </div>
      </div>

      {/* 4 Bucket Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
        {BUCKETS.map((b, i) => {
          const isActive = b.id === activeBucket.id;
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
              Bucket {i + 1}
            </button>
          );
        })}
      </div>

      {/* Active Bucket Card */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="space-y-1.5 border-b border-slate-100 pb-4">
          <h2 className="text-xl font-semibold text-slate-900">{activeBucket.bucketTitleEn}</h2>
          {showBengali && (
            <p className="text-sm font-medium text-sky-700">{activeBucket.bucketTitleBn}</p>
          )}
          <div className="mt-2 rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 space-y-1">
            <p className="text-xs font-semibold text-sky-900">One-Line Memory Rule</p>
            <p className="text-sm font-medium text-slate-900">{activeBucket.oneLineTrickEn}</p>
            {showBengali && (
              <p className="text-sm text-slate-700">{activeBucket.oneLineTrickBn}</p>
            )}
          </div>
        </div>

        {/* Document -> ProSeries Action -> 1040 Line Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">Document / Situation</th>
                <th className="px-4 py-3">ProSeries Action (Per Sheet)</th>
                <th className="px-4 py-3">1040 Destination</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {activeBucket.documentToLine.map((row, idx) => (
                <tr key={idx}>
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
            <p className="text-xs font-semibold text-amber-900">ProSeries Review Trap</p>
            <p className="text-sm font-medium text-slate-900">{activeBucket.watchOutEn}</p>
            {showBengali && (
              <p className="text-sm text-slate-700">{activeBucket.watchOutBn}</p>
            )}
          </div>
        </div>
      </div>

      {/* Session 04 4-Second Recall Strip */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Session 04 · 4-Second Client Setup Tricks
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-900">
              Forms &amp; IDs (Topics 1 &amp; 7)
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              Citizen/Resident → <strong>1040</strong> (65+ optional <strong>1040-SR</strong>) ·
              Nonresident → <strong>1040-NR</strong> · Fix error → <strong>1040-X</strong> ·
              Estate after death → <strong>1041</strong>
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                IDs: নাগরিক SSN (SSA) · SSN-হীন ITIN (W-7) · দত্তক ATIN (W-7A) · প্রিপেয়ার PTIN
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1">
            <p className="text-xs font-semibold text-slate-900">
              2026 Standard Deduction &amp; Credits (Topics 8 &amp; 9)
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              Single/MFS: <strong>$16,100</strong> · MFJ/QSS (2x): <strong>$32,200</strong> ·
              HOH (middle): <strong>$24,150</strong>
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                Child (&lt;17, SSN, no income cap) → CTC up to $2,200 · Relative (income &lt;$5,300) → ODC up to $500
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Schedule 1 Part I ProSeries Tricks & Negative-Sign Hooks */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Schedule 1 Part I · 2026 High-Frequency Hooks &amp; 3 Negative Lines
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              3 Negative (-) Lines in 8a–8z (Don’t Flip Signs!)
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              <strong>8a</strong> NOL (80% post-2017 limit) · <strong>8d</strong> FEIE Form 2555
              (2026 max $132,900) · <strong>8s</strong> Nontaxable Medicaid Waiver back-out
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                ৮০% NOL (8a), বিদেশি আয় ছাড় (8d) এবং Medicaid waiver বাদ (8s)—এই তিনটি সবসময় (-) হয়;
                আর <strong>8p</strong> Form 461 ($256k / $512k MFJ) (+) হিসেবে Add back হয়!
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              Schedule 1 → Form 1040 Line 8 Quick Trap Check
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              <strong>1099-K</strong> errors/personal-loss → Top area (not Sch C) ·{' '}
              <strong>1099-NEC</strong> $2,000 threshold (report even &lt;$2k on Sch C) ·{' '}
              <strong>8b</strong> Gross gambling (2026 Sch A 90% loss limit) ·{' '}
              <strong>8v</strong> Crypto rewards only (sales → 8949/Sch D)
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                মনে রাখবেন: Schedule 1 Line 10 = Line 1 + 2a + 3..7 + 9 (Line 2b তারিখ যোগ হয় না) →
                সরাসরি Form 1040 Line 8-এ যায়।
              </p>
            )}
          </div>
        </div>
      </div>
      {/* Payroll 2026 Quick Memory Hooks */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900">
            Payroll &amp; Payroll Tax 2026 · Quick Memory Hooks
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              2026 W-2 OBBBA Codes &amp; 401(k) vs. Sec. 125 Trap
            </p>
            <p className="font-mono-tabular text-xs leading-relaxed text-slate-700">
              <strong>TT</strong> = Two-halves (extra 0.5× OT only) · <strong>TP</strong> = Tips ·{' '}
              <strong>14b</strong> = Tipped Occ Code · <strong>TA</strong> = Trump Acct ($2,500)
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                মনে রাখুন: Traditional 401(k) শুধু FIT কমায় (FICA নয়); কিন্তু Section 125 হেলথ প্রিমিয়াম
                FIT + FICA উভয়ই কমায়!
              </p>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-900">
              941 vs. 940, Lookback &amp; 2% / 5% / 10% Penalties
            </p>
            <p className="text-xs leading-relaxed text-slate-700">
              <strong>941</strong> = Quarterly FIT/FICA · <strong>940</strong> = Annual FUTA ($7k / $42) ·{' '}
              <strong>W-3</strong> = W-2 Summary to SSA · Missing W-4 → <strong>Single</strong>
            </p>
            {showBengali && (
              <p className="text-xs text-slate-500">
                Lookback ≤$50k Monthly (১৫ তারিখ), &gt;$50k Semiweekly (বুধ/শুক্র), $100k+ Next-day; আর দেরিতে
                জরিমানা ১–৫ দিনে ২%, ৬–১৫ দিনে ৫%, ১৬+ দিনে ১০%।
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
