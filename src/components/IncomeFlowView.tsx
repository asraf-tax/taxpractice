import { useState } from 'react';
import { AlertTriangle, ArrowDown, ArrowRight, CheckCircle2, Info } from 'lucide-react';

interface IncomeFlowViewProps {
  showBengali: boolean;
}

export default function IncomeFlowView({ showBengali }: IncomeFlowViewProps) {
  const [taxableInterest, setTaxableInterest] = useState<number>(1600);
  const [ordinaryDividends, setOrdinaryDividends] = useState<number>(800);
  const [foreignAccountsMax, setForeignAccountsMax] = useState<number>(5000);
  const [otherSchBCondition, setOtherSchBCondition] = useState<boolean>(false);

  const schBTriggered =
    taxableInterest > 1500 ||
    ordinaryDividends > 1500 ||
    foreignAccountsMax > 10000 ||
    otherSchBCondition;

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Session 05 · Form 1040 Visual Flow
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          How Income Lines Flow into Line 9 (Total Income)
        </h1>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            কোন লাইনগুলো যোগ হয়ে Line 9-এ যায়, কোনগুলো শুধু রিপোর্ট হয় (যোগ হয় না), এবং 1099-NEC ও
            Schedule B কীভাবে কাজ করে তার চিত্র।
          </p>
        )}
      </div>

      {/* Two-Column Flow Architecture */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Form 1040 Line 1 -> Line 9 Flow */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8
            </h2>
            {showBengali && (
              <p className="text-xs text-slate-600">
                সবুজ চিহ্নিত লাইনগুলো যোগফলে আসে; হলুদ/অ্যাম্বার চিহ্নিত লাইনগুলো শুধু তথ্য হিসেবে বসে
                (সরাসরি যোগ হয় না)।
              </p>
            )}
          </div>

          <div className="space-y-3">
            {/* Line 1 block */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-sm font-semibold text-slate-900">
                  Line 1 (1a through 1h) → Line 1z
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  1z Flows into Line 9
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700">
                1a (W-2 Box 1) + 1b (Household) + 1c (Unreported Tips) + 1d (Medicaid Waiver) + 1e
                (Form 2441) + 1f (Form 8839) + 1g (Form 8919) + 1h (Other Earned) ={' '}
                <strong className="font-mono-tabular text-slate-900">1z</strong>
              </p>
              <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-900">
                <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  <strong>1i (Nontaxable combat pay election):</strong> Used for certain military
                  taxpayers; <strong>NOT added</strong> to 1z (Total of lines 1a through 1h).
                </span>
              </div>
            </div>

            {/* Lines 2 through 7 pairs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 2 — Interest Income
                </p>
                <p className="text-xs text-amber-800">
                  • <strong>2a</strong> Tax-exempt interest → Reported only (not added)
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>2b</strong> Taxable interest → <strong>Added to Line 9</strong>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 3 — Dividend Income
                </p>
                <p className="text-xs text-amber-800">
                  • <strong>3a</strong> Qualified dividends → Already inside 3b (not added separately)
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>3b</strong> Ordinary dividends → <strong>Added to Line 9</strong>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 4 — IRA Distributions
                </p>
                <p className="text-xs text-amber-800">
                  • <strong>4a</strong> Gross IRA distribution → Reported only
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>4b</strong> Taxable IRA amount → <strong>Added to Line 9</strong>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 5 — Pensions & Annuities
                </p>
                <p className="text-xs text-amber-800">
                  • <strong>5a</strong> Gross pension/401(k)/403(b) → Reported only
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>5b</strong> Taxable amount → <strong>Added to Line 9</strong>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 6 — Social Security
                </p>
                <p className="text-xs text-amber-800">
                  • <strong>6a</strong> Gross SSA-1099 → Reported only
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>6b</strong> Taxable portion (0% / up to 50% / up to 85%) →{' '}
                  <strong>Added to Line 9</strong>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1.5">
                <p className="font-mono-tabular text-xs font-semibold text-slate-900">
                  Line 7 — Capital Gain or Loss
                </p>
                <p className="text-xs text-emerald-800">
                  • <strong>7a</strong> Net capital gain or loss (Schedule D / direct) →{' '}
                  <strong>Added to Line 9</strong>
                </p>
                <p className="text-xs text-slate-600">
                  Net capital loss limit: up to <strong>$3,000</strong>/yr (<strong>$1,500</strong>{' '}
                  MFS). Remaining carries forward.
                </p>
              </div>
            </div>

            {/* Schedule 1 Part I & 1099-NEC Routing Flow */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Schedule 1 Part I &amp; 1099-NEC Flow (NEVER put 1099-NEC on Line 1a!)</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-xs font-medium text-slate-900">
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1">
                  Form 1099-NEC / Sch C
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1">
                  Sch 1, Line 3
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1">
                  Sch 1 Line 10 (1+2a+3..7+9)
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                <span className="rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-emerald-900">
                  Form 1040, Line 8
                </span>
              </div>
              <p className="text-[11px] text-amber-900">
                Schedule 1 Line 9 adds ONLY Lines 8a–8z (preserving negative signs on 8a NOL, 8d FEIE, 8s Medicaid Waiver). Line 2b divorce date is excluded from Line 10.
              </p>
            </div>

            <div className="flex justify-center py-1">
              <ArrowDown className="h-5 w-5 text-sky-600" aria-hidden="true" />
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-4 text-center space-y-1">
              <p className="font-mono-tabular text-sm font-semibold text-slate-900">
                Form 1040 Line 9 — Total Income (Before Adjustments)
              </p>
              <p className="font-mono-tabular text-xs text-sky-900">
                Line 9 = 1z + 2b + 3b + 4b + 5b + 6b + 7a + 8
              </p>
            </div>
          </div>
        </div>

        {/* Right: Schedule B Requirement Checker (From Session 05 Page 3) */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-5">
          <div className="space-y-1 border-b border-slate-100 pb-3">
            <h2 className="text-base font-semibold text-slate-900">
              Schedule B Requirement Checker
            </h2>
            <p className="text-xs text-slate-500">
              ADDITIONAL INFO ON 1040 FORM (LEFT PART): Attach Sch. B if required.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block space-y-1">
              <span className="font-medium text-slate-700">
                Gross Taxable Interest (Trigger: exceeds $1,500)
              </span>
              <input
                type="number"
                value={taxableInterest}
                onChange={(e) => setTaxableInterest(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="font-medium text-slate-700">
                Gross Ordinary Dividends (Trigger: exceeds $1,500)
              </span>
              <input
                type="number"
                value={ordinaryDividends}
                onChange={(e) => setOrdinaryDividends(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="font-medium text-slate-700">
                Foreign Financial Accounts Value at any point (Trigger: &gt; $10,000)
              </span>
              <input
                type="number"
                value={foreignAccountsMax}
                onChange={(e) => setForeignAccountsMax(Number(e.target.value) || 0)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </label>

            <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <input
                type="checkbox"
                checked={otherSchBCondition}
                onChange={(e) => setOtherSchBCondition(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
              />
              <span className="leading-relaxed text-slate-700">
                Other Conditions: Received tax-exempt interest, claimed an exclusion for Series EE/I
                savings bonds, or received interest as a nominee.
              </span>
            </label>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-1 ${
              schBTriggered
                ? 'border-amber-300 bg-amber-50/70 text-amber-950'
                : 'border-emerald-200 bg-emerald-50/60 text-emerald-950'
            }`}
          >
            <p className="text-sm font-semibold">
              {schBTriggered ? 'Schedule B Required' : 'Schedule B Not Triggered'}
            </p>
            {showBengali && (
              <p className="text-xs leading-relaxed">
                {schBTriggered
                  ? 'উপরোক্ত শর্তের অন্তত একটি পূরণ হওয়ায় Form 1040-এর সাথে Schedule B সংযুক্ত করতে হবে।'
                  : 'উপরোক্ত শর্তগুলোর কোনোটি অতিক্রম করেনি।'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
