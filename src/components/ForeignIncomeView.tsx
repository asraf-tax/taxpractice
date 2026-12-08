import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  BookOpen,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileSpreadsheet,
  Globe,
  Info,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import {
  CLIENT_DOCUMENT_REQUEST_LIST,
  DECISION_MATRIX_ROWS,
  EA_FINAL_COMPARISON_METHODS,
  FEIE_QUALIFYING_INCOME,
  FEIE_VS_FTC_COMPARISON,
  FOREIGN_10_MISTAKES,
  FOREIGN_2026_AMOUNTS,
  FOREIGN_2026_DEADLINES,
  FOREIGN_2026_OVERVIEW,
  FOREIGN_CASE_STUDIES,
  FOREIGN_REPORTING_ROUTING,
  FORM_1116_WORKFLOW_STEPS,
  FORM_2555_WORKFLOW_STEPS,
  FTC_INCOME_CATEGORIES,
  OTHER_INTERNATIONAL_FORMS,
  PART_A_FEIE_DETAILS,
  PART_B_FTC_RULES,
  QUALIFYING_FOREIGN_TAXES,
} from '../data/foreignIncomeData';

interface ForeignIncomeViewProps {
  showBengali: boolean;
  itemIntent?: { itemId?: string; nonce: number };
}

type ForeignSubTab =
  | 'feie'
  | 'ftc'
  | 'compare'
  | 'calculator'
  | 'forms-traps';

const SUB_TABS: {
  id: ForeignSubTab;
  labelEn: string;
  labelBn: string;
}[] = [
  { id: 'feie', labelEn: 'FEIE (Form 2555)', labelBn: 'FEIE (Form 2555 · ছাড়)' },
  { id: 'ftc', labelEn: 'FTC (Form 1116)', labelBn: 'FTC (Form 1116 · ক্রেডিট)' },
  { id: 'compare', labelEn: 'Compare & 4 Cases', labelBn: 'তুলনা ও ৪টি কেস স্টাডি' },
  { id: 'calculator', labelEn: 'FEIE & FTC Calculators', labelBn: 'লাইভ ক্যালকুলেটর' },
  { id: 'forms-traps', labelEn: 'Forms, Deadlines & 10 Traps', labelBn: 'আন্তর্জাতিক ফর্ম ও ১০ ভুল' },
];

export default function ForeignIncomeView({
  showBengali,
  itemIntent,
}: ForeignIncomeViewProps) {
  const [subTab, setSubTab] = useState<ForeignSubTab>('feie');

  // Deep-link sync from Global Search
  useEffect(() => {
    const id = itemIntent?.itemId;
    if (!id) return;
    if (
      id === 'ftc-1116' ||
      id.startsWith('ftc-') ||
      id.startsWith('cat-')
    ) {
      setSubTab('ftc');
    } else if (
      id === 'compare' ||
      id.startsWith('case-')
    ) {
      setSubTab('compare');
    } else if (id === 'calculator') {
      setSubTab('calculator');
    } else if (
      id === 'forms-traps' ||
      id.startsWith('intl-') ||
      id === 'foreign-deadlines' ||
      id === 'foreign-mistakes'
    ) {
      setSubTab('forms-traps');
    } else {
      setSubTab('feie');
    }
  }, [itemIntent]);

  // ---------------------------------------------------------------------------
  // Calculator A: Form 2555 FEIE & Foreign Housing Sandbox
  // ---------------------------------------------------------------------------
  const [workerType, setWorkerType] = useState<'employee' | 'self-employed'>('employee');
  const [qualifyingDays, setQualifyingDays] = useState<number>(365);
  const [foreignEarnedIncome, setForeignEarnedIncome] = useState<number>(150000);
  const [housingExpenses, setHousingExpenses] = useState<number>(35000);

  const prorationRatio = Math.min(1, Math.max(0, qualifyingDays) / 365);
  const proratedFeieCap = Math.round(132900 * prorationRatio);
  const proratedHousingMax = Math.round(39870 * prorationRatio);
  const proratedHousingBase = Math.round(21264 * prorationRatio);

  const actualExcludedIncome = Math.min(Math.max(0, foreignEarnedIncome), proratedFeieCap);
  const cappedHousingExpenses = Math.min(Math.max(0, housingExpenses), proratedHousingMax);
  const rawHousingBenefit = Math.max(0, cappedHousingExpenses - proratedHousingBase);
  const remainingIncomeForHousing = Math.max(0, foreignEarnedIncome - actualExcludedIncome);
  const allowableHousingBenefit = Math.min(rawHousingBenefit, remainingIncomeForHousing);
  const total2555Benefit = actualExcludedIncome + allowableHousingBenefit;
  const remainingTaxableEarned = Math.max(0, foreignEarnedIncome - total2555Benefit);

  // ---------------------------------------------------------------------------
  // Calculator B: Form 1116 Foreign Tax Credit Sandbox
  // ---------------------------------------------------------------------------
  const [ftcFilingStatus, setFtcFilingStatus] = useState<'single' | 'mfj'>('single');
  const [ftcBasket, setFtcBasket] = useState<'passive' | 'general'>('passive');
  const [worldwideTaxable, setWorldwideTaxable] = useState<number>(100000);
  const [foreignSourceTaxable, setForeignSourceTaxable] = useState<number>(30000);
  const [usTaxBeforeFtc, setUsTaxBeforeFtc] = useState<number>(15000);
  const [foreignTaxPaid, setForeignTaxPaid] = useState<number>(7000);

  const safeWorldwide = Math.max(1, worldwideTaxable);
  const cappedForeignSource = Math.min(Math.max(0, foreignSourceTaxable), safeWorldwide);
  const ftcLimit = Math.round(usTaxBeforeFtc * (cappedForeignSource / safeWorldwide));
  const allowedFtc = Math.min(Math.max(0, foreignTaxPaid), ftcLimit);
  const unusedCarryover = Math.max(0, foreignTaxPaid - allowedFtc);
  const directThreshold = ftcFilingStatus === 'mfj' ? 600 : 300;
  const qualifiesForDirectElection =
    ftcBasket === 'passive' && foreignTaxPaid > 0 && foreignTaxPaid <= directThreshold;

  const resetCalculators = () => {
    setWorkerType('employee');
    setQualifyingDays(365);
    setForeignEarnedIncome(150000);
    setHousingExpenses(35000);
    setFtcFilingStatus('single');
    setFtcBasket('passive');
    setWorldwideTaxable(100000);
    setForeignSourceTaxable(30000);
    setUsTaxBeforeFtc(15000);
    setForeignTaxPaid(7000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              Form 1040 · Form 2555 &amp; Form 1116 · Tax Year 2026
            </p>
            <h1 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {FOREIGN_2026_OVERVIEW.titleEn}
            </h1>
            {showBengali && (
              <p className="mt-1 text-sm font-medium text-slate-700">
                {FOREIGN_2026_OVERVIEW.titleBn}
              </p>
            )}
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              {FOREIGN_2026_OVERVIEW.worldwideRuleEn}
            </p>
            {showBengali && (
              <p className="mt-1 max-w-3xl text-xs text-slate-500">
                {FOREIGN_2026_OVERVIEW.worldwideRuleBn}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                2026 FEIE Limit
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-emerald-950">
                $132,900
              </p>
              <p className="text-[11px] text-emerald-800">Sch 1 Line 8d</p>
            </div>
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-sky-800">
                2026 Housing Max
              </p>
              <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-sky-950">
                $39,870
              </p>
              <p className="text-[11px] text-sky-800">Base Floor $21,264</p>
            </div>
          </div>
        </div>

        {/* Two Core Mechanisms Summary */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {FOREIGN_2026_OVERVIEW.twoBenefits.map((b) => (
            <div
              key={b.id}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-slate-900">{b.titleEn}</h2>
                <span className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                  {b.code}
                </span>
              </div>
              {showBengali && (
                <p className="mt-0.5 text-xs font-medium text-sky-800">{b.titleBn}</p>
              )}
              <p className="mt-2 text-xs leading-relaxed text-slate-700">{b.summaryEn}</p>
              {showBengali && (
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{b.summaryBn}</p>
              )}
            </div>
          ))}
        </div>

        {/* Critical No-Double-Benefit Notice */}
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div className="text-xs leading-relaxed text-amber-950">
              <p className="font-semibold">{FOREIGN_2026_OVERVIEW.noDoubleBenefitRuleEn}</p>
              {showBengali && (
                <p className="mt-1 text-amber-900">{FOREIGN_2026_OVERVIEW.noDoubleBenefitRuleBn}</p>
              )}
            </div>
          </div>
        </div>

        {/* Sub-navigation tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          {SUB_TABS.map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {t.id === 'calculator' && <Calculator className="h-3.5 w-3.5" />}
                {t.id === 'feie' && <Globe className="h-3.5 w-3.5" />}
                {t.id === 'ftc' && <FileSpreadsheet className="h-3.5 w-3.5" />}
                {t.id === 'compare' && <ArrowRightLeft className="h-3.5 w-3.5" />}
                {t.id === 'forms-traps' && <ShieldAlert className="h-3.5 w-3.5" />}
                <span>{showBengali ? t.labelBn : t.labelEn}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* TAB 1: PART A — FEIE (FORM 2555) */}
      {/* ===================================================================== */}
      {subTab === 'feie' && (
        <div className="space-y-6">
          {/* 1. 2026 IRS Key Amounts */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              1. Important IRS Amounts for Tax Year 2026 (Form 2555)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Remember: These are full-year amounts. Partial qualifying years must be prorated by qualifying days.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-semibold">Particulars</th>
                    <th className="px-3 py-2.5 font-semibold">2026 Amount</th>
                    <th className="px-3 py-2.5 font-semibold">Practitioner Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FOREIGN_2026_AMOUNTS.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2.5 font-medium text-slate-900">
                        {row.particularEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {row.particularBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 font-mono font-bold tabular-nums text-emerald-800 whitespace-nowrap">
                        {row.amount2026}
                      </td>
                      <td className="px-3 py-2.5 text-slate-700">
                        {row.noteEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] text-slate-500">
                            {row.noteBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Who Qualifies for FEIE + Two Tests */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              3. Who Qualifies for FEIE? (Physical Presence vs. Bona Fide Residence)
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                  3 Mandatory Requirements
                </p>
                <ul className="mt-2 space-y-2 text-xs text-slate-800">
                  {PART_A_FEIE_DETAILS.threeRequirementsEn.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <div>
                        <span>{req}</span>
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] text-slate-500">
                            {PART_A_FEIE_DETAILS.threeRequirementsBn[i]}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-sky-900">
                  Test A — Physical Presence Test (330+ Days)
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-800">
                  {PART_A_FEIE_DETAILS.testAPhysicalEn}
                </p>
                {showBengali && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                    {PART_A_FEIE_DETAILS.testAPhysicalBn}
                  </p>
                )}
              </div>

              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
                  Test B — Bona Fide Residence Test (Full Tax Year)
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-800">
                  {PART_A_FEIE_DETAILS.testBBonaFideEn}
                </p>
                {showBengali && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                    {PART_A_FEIE_DETAILS.testBBonaFideBn}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 3. What Income Qualifies + Remote Worker Sourcing Trap */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              4. What Income Qualifies for FEIE? (Work Location Controls!)
            </h2>
            <div className="mt-3 rounded-lg border border-rose-200 bg-rose-50/70 p-3.5 text-xs text-rose-950">
              <p className="font-semibold">{PART_A_FEIE_DETAILS.remoteWorkTrapEn}</p>
              {showBengali && (
                <p className="mt-1 text-rose-900">{PART_A_FEIE_DETAILS.remoteWorkTrapBn}</p>
              )}
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-semibold">Income Type</th>
                    <th className="px-3 py-2.5 font-semibold">FEIE Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FEIE_QUALIFYING_INCOME.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-medium text-slate-900">
                        {row.incomeTypeEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {row.incomeTypeBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${
                            row.qualifies === 'yes'
                              ? 'bg-emerald-100 text-emerald-900'
                              : row.qualifies === 'maybe'
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-rose-100 text-rose-900'
                          }`}
                        >
                          {row.eligibilityEn}
                        </span>
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] text-slate-600">
                            {row.eligibilityBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Exclusion Math, Tax-Stacking & Housing Example */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                5 &amp; 7. 2026 Exclusion Math &amp; Tax-Stacking Rule
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <p className="font-bold text-slate-900">Below Limit ($100,000 BD)</p>
                  <div className="mt-2 space-y-1 font-mono tabular-nums text-slate-700">
                    <div className="flex justify-between"><span>Foreign salary</span><span>$100,000</span></div>
                    <div className="flex justify-between"><span>2026 Max FEIE</span><span>$132,900</span></div>
                    <div className="flex justify-between text-emerald-700"><span>Actual exclusion</span><span>($100,000)</span></div>
                    <div className="flex justify-between border-t border-slate-200 pt-1 font-bold text-slate-900"><span>Remaining taxable</span><span>$0</span></div>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <p className="font-bold text-slate-900">Above Limit ($180,000)</p>
                  <div className="mt-2 space-y-1 font-mono tabular-nums text-slate-700">
                    <div className="flex justify-between"><span>Foreign salary</span><span>$180,000</span></div>
                    <div className="flex justify-between text-emerald-700"><span>2026 Max FEIE</span><span>($132,900)</span></div>
                    <div className="flex justify-between border-t border-slate-200 pt-1 font-bold text-amber-800"><span>Remaining income</span><span>$47,100</span></div>
                  </div>
                </div>
              </div>
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                <p className="font-semibold">{PART_A_FEIE_DETAILS.taxStackingRuleEn}</p>
                {showBengali && (
                  <p className="mt-1 text-amber-900">{PART_A_FEIE_DETAILS.taxStackingRuleBn}</p>
                )}
              </div>
              <div className="mt-3 text-xs text-slate-700">
                <p className="font-semibold text-slate-900">Where FEIE Appears on Form 1040:</p>
                <ol className="mt-1 list-decimal space-y-1 pl-4">
                  <li>Report the foreign income FIRST on Form 1040 (Wages) or Schedule C.</li>
                  <li>Complete Form 2555 to compute the exclusion.</li>
                  <li>Flow negative exclusion to Schedule 1 Part I Line 8d.</li>
                  <li>Calculate final tax using the Foreign Earned Income Tax Worksheet.</li>
                </ol>
              </div>
            </div>

            {/* 6. Housing Exclusion vs Deduction */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                6. Foreign Housing Exclusion vs. Deduction (2026)
              </h2>
              <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                <p className="font-bold text-slate-900">Example: $35,000 Allowable Housing Expenses</p>
                <div className="mt-2 space-y-1 font-mono tabular-nums text-slate-700">
                  <div className="flex justify-between"><span>Actual housing expenses</span><span>$35,000</span></div>
                  <div className="flex justify-between"><span>Max standard housing limit</span><span>$39,870</span></div>
                  <div className="flex justify-between"><span>Capped allowable expenses</span><span>$35,000</span></div>
                  <div className="flex justify-between text-rose-700"><span>Less: Base housing amount</span><span>($21,264)</span></div>
                  <div className="flex justify-between border-t border-slate-200 pt-1 font-bold text-emerald-800"><span>Potential housing benefit</span><span>$13,736</span></div>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                <div>
                  <p className="font-semibold text-emerald-900">Qualifying Expenses:</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                    {PART_A_FEIE_DETAILS.housingQualifyingEn.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-rose-900">Non-Qualifying:</p>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-700">
                    {PART_A_FEIE_DETAILS.housingNonQualifyingEn.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-3 rounded bg-sky-50 px-3 py-2 text-xs font-medium text-sky-950">
                {PART_A_FEIE_DETAILS.housingEmployeeVsSeEn}
                {showBengali && (
                  <span className="mt-0.5 block text-[11px] font-normal text-sky-800">
                    {PART_A_FEIE_DETAILS.housingEmployeeVsSeBn}
                  </span>
                )}
              </p>
            </div>
          </section>

          {/* 8. Important Issues When Using Form 2555 */}
          <section className="rounded-xl border border-rose-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-rose-950">
              8. Critical Form 2555 Traps (SE Tax, EITC, ACTC &amp; 5-Year Revocation Bar)
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {PART_A_FEIE_DETAILS.trapsSection8.map((t, i) => (
                <div key={i} className="rounded-lg border border-rose-100 bg-rose-50/40 p-3 text-xs">
                  <p className="font-semibold text-rose-950">{t.ruleEn}</p>
                  {showBengali && <p className="mt-1 text-slate-600">{t.ruleBn}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: PART B — FTC (FORM 1116) */}
      {/* ===================================================================== */}
      {subTab === 'ftc' && (
        <div className="space-y-6">
          {/* 9. What is FTC & Which Taxes Qualify */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              9. Foreign Tax Credit (Form 1116) — Qualifying vs. Non-Qualifying Foreign Taxes
            </h2>
            <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-3.5 text-xs text-sky-950">
              <p className="font-semibold">
                Important: A taxpayer does NOT have to live outside the United States to claim the Foreign Tax Credit. Example: A Texas resident earning Bangladesh bank interest with $1,500 tax withheld may claim FTC on Form 1116!
              </p>
              {showBengali && (
                <p className="mt-1 text-sky-900">
                  আমেরিকায় (যেমন টেক্সাসে) বসবাস করেও বাংলাদেশি ব্যাংকের সুদে কাটা $1,500 ট্যাক্সের জন্য Form 1116-এ FTC নেওয়া যায়!
                </p>
              )}
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-semibold">Foreign Tax Paid</th>
                    <th className="px-3 py-2.5 font-semibold">FTC Treatment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {QUALIFYING_FOREIGN_TAXES.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-medium text-slate-900">
                        {row.foreignTaxEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {row.foreignTaxBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${
                            row.qualifies === 'yes'
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-rose-100 text-rose-900'
                          }`}
                        >
                          {row.treatmentEn}
                        </span>
                        {showBengali && (
                          <span className="ml-2 text-[11px] text-slate-600">
                            {row.treatmentBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 10. FTC Limitation Formula + Examples */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              10. How Foreign Tax Credit Limitation Is Calculated
            </h2>
            <div className="mt-3 rounded-lg border border-slate-200 bg-slate-900 p-4 text-white">
              <p className="font-mono text-xs sm:text-sm font-semibold text-sky-300">
                {PART_B_FTC_RULES.formula}
              </p>
              {showBengali && (
                <p className="mt-1 text-xs text-slate-300">{PART_B_FTC_RULES.formulaBn}</p>
              )}
              <p className="mt-2 text-xs text-emerald-300">{PART_B_FTC_RULES.allowedRuleEn}</p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {PART_B_FTC_RULES.examples.map((ex, i) => (
                <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs">
                  <p className="font-bold text-slate-900">{ex.titleEn}</p>
                  {showBengali && <p className="mt-0.5 text-[11px] text-sky-800">{ex.titleBn}</p>}
                  <div className="mt-2.5 space-y-1.5 font-mono tabular-nums">
                    {ex.rows.map((r, ri) => (
                      <div
                        key={ri}
                        className={`flex justify-between ${
                          ri === ex.rows.length - 1
                            ? 'border-t border-slate-200 pt-1.5 font-bold text-slate-950'
                            : 'text-slate-700'
                        }`}
                      >
                        <span className="font-sans">{r.labelEn}</span>
                        <span>{r.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 11. Five FTC Income Categories */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              11. Separate Form 1116 Baskets (Never Mix Categories!)
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Example: Taxpayer with $20,000 Bangladesh bank interest (Passive) + $60,000 BD salary (General) + $15,000 branch income (Foreign Branch) needs THREE separate Forms 1116!
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {FTC_INCOME_CATEGORIES.map((cat) => (
                <div key={cat.id} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
                  <p className="font-bold text-slate-900">{cat.categoryEn}</p>
                  {showBengali && <p className="text-[11px] font-medium text-sky-800">{cat.categoryBn}</p>}
                  <p className="mt-1.5 text-slate-700">{cat.examplesEn}</p>
                  <p className="mt-1.5 rounded bg-white px-2.5 py-1.5 text-[11px] text-slate-600 border border-slate-200">
                    {showBengali ? cat.noteBn : cat.noteEn}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 12, 13, 18: Direct Election ($300/$600), Carryover (1/10) & Paid vs Accrued */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="font-display text-sm font-bold text-slate-900">
                12. When Form 1116 Is NOT Required
              </h3>
              <p className="mt-1 text-slate-600">Direct Form 1040 / Schedule 3 Election ($300 Single / $600 MFJ):</p>
              <ul className="mt-2.5 space-y-1.5 text-slate-700">
                {PART_B_FTC_RULES.directElectionConditionsEn.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <div>
                      <span>{c}</span>
                      {showBengali && (
                        <span className="block text-[11px] text-slate-500">
                          {PART_B_FTC_RULES.directElectionConditionsBn[idx]}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="font-display text-sm font-bold text-slate-900">
                13. Carryback (1 Yr) &amp; Carryforward (10 Yrs)
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono">
                <div className="rounded-lg border border-sky-200 bg-sky-50 p-3 text-center">
                  <p className="text-[11px] font-sans text-sky-800">Carryback</p>
                  <p className="text-base font-bold text-sky-950">1 Year</p>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center">
                  <p className="text-[11px] font-sans text-emerald-800">Carryforward</p>
                  <p className="text-base font-bold text-emerald-950">10 Years</p>
                </div>
              </div>
              <p className="mt-3 leading-relaxed text-slate-700">{PART_B_FTC_RULES.carryoverRuleEn}</p>
              {showBengali && (
                <p className="mt-1.5 leading-relaxed text-slate-500">{PART_B_FTC_RULES.carryoverRuleBn}</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="font-display text-sm font-bold text-slate-900">
                18. Paid vs. Accrued &amp; Currency Conversion
              </h3>
              <p className="mt-2.5 leading-relaxed text-slate-700">{PART_B_FTC_RULES.paidVsAccruedEn}</p>
              {showBengali && (
                <p className="mt-2 leading-relaxed text-slate-500">{PART_B_FTC_RULES.paidVsAccruedBn}</p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: PART C — COMPARE & 4 WORKED CASE STUDIES */}
      {/* ===================================================================== */}
      {subTab === 'compare' && (
        <div className="space-y-6">
          {/* FEIE vs FTC Matrix */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              2. Side-by-Side Comparison: FEIE (Form 2555) vs. FTC (Form 1116)
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-semibold">Feature</th>
                    <th className="px-3 py-2.5 font-semibold text-emerald-900">FEIE — Form 2555</th>
                    <th className="px-3 py-2.5 font-semibold text-sky-900">FTC — Form 1116</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FEIE_VS_FTC_COMPARISON.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2.5 font-semibold text-slate-900">
                        {row.particularEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {row.particularBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-slate-800">
                        {row.feieEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] text-slate-500">{row.feieBn}</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-slate-800">
                        {row.ftcEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] text-slate-500">{row.ftcBn}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 14. Situation Decision Guide */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              14. Decision Guide: Which Method Is Better?
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2 font-semibold">Taxpayer Situation</th>
                    <th className="px-3 py-2 font-semibold">Method to Consider</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DECISION_MATRIX_ROWS.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2 font-medium text-slate-900">
                        {row.situationEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {row.situationBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 font-semibold text-sky-900">
                        {row.methodEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-600">
                            {row.methodBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4 Worked Case Studies */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {FOREIGN_CASE_STUDIES.map((cs) => (
              <div key={cs.id} className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {cs.number} · {cs.countryTag}
                  </span>
                  <span className="rounded bg-sky-100 px-2 py-0.5 font-semibold text-sky-900">
                    {cs.recommendedMethod}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-sm font-bold text-slate-900">
                  {cs.titleEn}
                </h3>
                {showBengali && (
                  <p className="mt-0.5 text-xs font-medium text-sky-800">{cs.titleBn}</p>
                )}

                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono tabular-nums">
                  {cs.tableRows.map((tr, idx) => (
                    <div key={idx} className="flex justify-between py-0.5 text-slate-800">
                      <span className="font-sans">{showBengali ? tr.labelBn : tr.labelEn}</span>
                      <span className="font-bold">{tr.amount}</span>
                    </div>
                  ))}
                </div>

                <ul className="mt-3 space-y-1 text-slate-700">
                  {cs.analysisEn.map((a, idx) => (
                    <li key={idx}>• {a}</li>
                  ))}
                  {showBengali &&
                    cs.analysisBn.map((b, idx) => (
                      <li key={`bn-${idx}`} className="text-slate-500">
                        • {b}
                      </li>
                    ))}
                </ul>

                <p className="mt-3 rounded border border-emerald-200 bg-emerald-50 px-3 py-2 font-semibold text-emerald-950">
                  {showBengali ? cs.keyTakeawayBn : cs.keyTakeawayEn}
                </p>
              </div>
            ))}
          </section>

          {/* 23. Final EA Review + 8 Trainee Takeaways */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              23. Final EA Review — Compare Three Options &amp; Golden Rules
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {EA_FINAL_COMPARISON_METHODS.options.map((opt) => (
                <div key={opt.option} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                  <p className="font-bold text-slate-900">{opt.option}</p>
                  <p className="mt-1.5 text-slate-700">{opt.descEn}</p>
                  {showBengali && <p className="mt-1 text-slate-500">{opt.descBn}</p>}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs font-semibold text-amber-950">
              <p>{EA_FINAL_COMPARISON_METHODS.goldenRuleEn}</p>
              {showBengali && (
                <p className="mt-1 font-normal text-amber-900">{EA_FINAL_COMPARISON_METHODS.goldenRuleBn}</p>
              )}
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="font-bold text-slate-900">8 Core Takeaways for New Tax Trainees</p>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-slate-700">
                  {EA_FINAL_COMPARISON_METHODS.traineeTakeawaysEn.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ol>
              </div>
              {showBengali && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="font-bold text-slate-900">নতুন কর প্রস্তুতকারীদের জন্য ৮টি মূল শিক্ষা</p>
                  <ul className="mt-2 space-y-1 text-slate-700">
                    {EA_FINAL_COMPARISON_METHODS.traineeTakeawaysBn.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: LIVE INTERACTIVE FEIE + HOUSING & FTC LIMITATION CALCULATORS */}
      {/* ===================================================================== */}
      {subTab === 'calculator' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5">
            <div className="text-xs text-slate-700">
              <span className="font-bold text-slate-900">Interactive 2026 Foreign Tax Lab:</span> Adjust salary, qualifying days outside U.S., housing expenses, or foreign income taxes below.
            </div>
            <button
              type="button"
              onClick={resetCalculators}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Calculator A: Form 2555 FEIE & Housing */}
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Form 2555 Simulator (2026 FEIE + Housing)
              </h2>
              {showBengali && (
                <p className="mt-0.5 text-xs text-slate-500">
                  প্রোরেশন, $132,900 সীমা এবং $21,264 বেস বনাম $39,870 হাউজিং হিসাব
                </p>
              )}

              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700">Worker Status</label>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setWorkerType('employee')}
                      className={`rounded-lg px-3 py-2 font-semibold border ${
                        workerType === 'employee'
                          ? 'border-sky-600 bg-sky-50 text-sky-900'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      Foreign Employee (Housing Exclusion → L8d)
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkerType('self-employed')}
                      className={`rounded-lg px-3 py-2 font-semibold border ${
                        workerType === 'self-employed'
                          ? 'border-sky-600 bg-sky-50 text-sky-900'
                          : 'border-slate-200 bg-white text-slate-600'
                      }`}
                    >
                      Self-Employed (Housing Deduction → L24j)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between">
                    <label htmlFor="feie-days" className="font-semibold text-slate-700">
                      Qualifying Days Abroad in 2026 (of 365)
                    </label>
                    <span className="font-mono font-bold text-sky-800">{qualifyingDays} days ({Math.round(prorationRatio * 100)}%)</span>
                  </div>
                  <input
                    id="feie-days"
                    type="range"
                    min={0}
                    max={365}
                    value={qualifyingDays}
                    onChange={(e) => setQualifyingDays(Number(e.target.value))}
                    className="mt-1 w-full accent-sky-600"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="feie-income" className="font-semibold text-slate-700">
                      Foreign Earned Income ($)
                    </label>
                    <input
                      id="feie-income"
                      type="number"
                      min={0}
                      step={1000}
                      value={foreignEarnedIncome}
                      onChange={(e) => setForeignEarnedIncome(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="feie-housing" className="font-semibold text-slate-700">
                      Qualifying Housing Expenses ($)
                    </label>
                    <input
                      id="feie-housing"
                      type="number"
                      min={0}
                      step={500}
                      value={housingExpenses}
                      onChange={(e) => setHousingExpenses(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* Output Summary */}
              <div className="mt-4 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs font-mono tabular-nums">
                <div className="flex justify-between text-slate-600">
                  <span className="font-sans">Prorated FEIE Cap ($132,900 × {qualifyingDays}/365)</span>
                  <span>${proratedFeieCap.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-semibold text-emerald-800">
                  <span className="font-sans">Allowable Income Exclusion (Sch 1 Line 8d)</span>
                  <span>-${actualExcludedIncome.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-600 pt-1 border-t border-slate-200">
                  <span className="font-sans">Housing Capped at ${proratedHousingMax.toLocaleString()} − Base ${proratedHousingBase.toLocaleString()}</span>
                  <span>${allowableHousingBenefit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-semibold text-sky-900">
                  <span className="font-sans">
                    {workerType === 'employee'
                      ? 'Housing Exclusion (Sch 1 Line 8d)'
                      : 'Housing Deduction (Sch 1 Line 24j)'}
                  </span>
                  <span>-${allowableHousingBenefit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-slate-300 pt-2 text-sm font-bold text-slate-950">
                  <span className="font-sans">Remaining Taxable Foreign Earned Income</span>
                  <span>${remainingTaxableEarned.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-[11px] text-amber-950">
                {qualifyingDays < 330 ? (
                  <span>Warning: Under 330 days generally fails the Physical Presence Test unless Bona Fide Residence applies for the full year!</span>
                ) : remainingTaxableEarned > 0 ? (
                  <span>Tax-Stacking applies to the remaining ${remainingTaxableEarned.toLocaleString()}! {workerType === 'self-employed' ? 'Plus 15.3% Schedule SE tax still applies to full business net profit!' : ''}</span>
                ) : (
                  <span>All ${foreignEarnedIncome.toLocaleString()} fits under the 2026 Form 2555 exclusion/housing cap. Remember: no FTC allowed on excluded income &amp; check EITC/ACTC impact!</span>
                )}
              </div>
            </section>

            {/* Calculator B: Form 1116 FTC Limitation & Carryover */}
            <section className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                Form 1116 Simulator (FTC Limitation &amp; Carryover)
              </h2>
              {showBengali && (
                <p className="mt-0.5 text-xs text-slate-500">
                  U.S. Tax × (Foreign Taxable ÷ Worldwide Taxable) সূত্র ও ক্যারীওভার হিসাব
                </p>
              )}

              <div className="mt-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFtcFilingStatus('single')}
                    className={`rounded-lg px-3 py-2 font-semibold border ${
                      ftcFilingStatus === 'single'
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Single / Other ($300 Direct Cap)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFtcFilingStatus('mfj')}
                    className={`rounded-lg px-3 py-2 font-semibold border ${
                      ftcFilingStatus === 'mfj'
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Married Filing Jointly ($600 Cap)
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFtcBasket('passive')}
                    className={`rounded-lg px-3 py-1.5 font-semibold border ${
                      ftcBasket === 'passive'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Passive Basket (Interest / Divs)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFtcBasket('general')}
                    className={`rounded-lg px-3 py-1.5 font-semibold border ${
                      ftcBasket === 'general'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    General Basket (Salary / Wages)
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ftc-foreign-inc" className="font-semibold text-slate-700">
                      Foreign-Source Taxable ($)
                    </label>
                    <input
                      id="ftc-foreign-inc"
                      type="number"
                      min={0}
                      step={1000}
                      value={foreignSourceTaxable}
                      onChange={(e) => setForeignSourceTaxable(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="ftc-world-inc" className="font-semibold text-slate-700">
                      Worldwide Taxable ($)
                    </label>
                    <input
                      id="ftc-world-inc"
                      type="number"
                      min={1}
                      step={1000}
                      value={worldwideTaxable}
                      onChange={(e) => setWorldwideTaxable(Math.max(1, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="ftc-us-tax" className="font-semibold text-slate-700">
                      U.S. Income Tax Before FTC ($)
                    </label>
                    <input
                      id="ftc-us-tax"
                      type="number"
                      min={0}
                      step={500}
                      value={usTaxBeforeFtc}
                      onChange={(e) => setUsTaxBeforeFtc(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="ftc-paid" className="font-semibold text-slate-700">
                      Qualifying Foreign Tax Paid ($)
                    </label>
                    <input
                      id="ftc-paid"
                      type="number"
                      min={0}
                      step={250}
                      value={foreignTaxPaid}
                      onChange={(e) => setForeignTaxPaid(Math.max(0, Number(e.target.value)))}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs font-mono tabular-nums">
                <div className="flex justify-between text-slate-600">
                  <span className="font-sans">Foreign Share Ratio ({cappedForeignSource.toLocaleString()} ÷ {safeWorldwide.toLocaleString()})</span>
                  <span>{((cappedForeignSource / safeWorldwide) * 100).toFixed(1)}%</span>
                </div>
                <div className="flex justify-between text-slate-800">
                  <span className="font-sans">Form 1116 FTC Limitation</span>
                  <span>${ftcLimit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-1.5 text-sm font-bold text-emerald-800">
                  <span className="font-sans">Allowed FTC (Schedule 3 Line 1)</span>
                  <span>${allowedFtc.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sky-900">
                  <span className="font-sans">Unused Carryover (1-Yr Back / 10-Yr Forward)</span>
                  <span>${unusedCarryover.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 p-3 text-[11px] text-sky-950">
                {qualifiesForDirectElection ? (
                  <span>
                    Direct Election Eligible: Since all foreign income is Passive and foreign tax (${foreignTaxPaid}) ≤ ${directThreshold}, taxpayer may elect to skip Form 1116 directly on Schedule 3 Line 1!
                  </span>
                ) : (
                  <span>
                    Form 1116 Required: File Form 1116 ({ftcBasket === 'passive' ? 'Passive' : 'General'} basket){ftcBasket === 'general' ? ' — General category wages ALWAYS require Form 1116 even under $300.' : ` — exceeds $${directThreshold} direct cap.`}
                  </span>
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: PART D/E/F — 1040 MAP, OTHER FORMS, DEADLINES & 10 TRAPS */}
      {/* ===================================================================== */}
      {subTab === 'forms-traps' && (
        <div className="space-y-6">
          {/* 15. Where to Report Foreign Income */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              15. Where Foreign Income &amp; Benefits Appear on Form 1040
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2 font-semibold">Income / Tax Item</th>
                    <th className="px-3 py-2 font-semibold">Form 1040 / Schedule Routing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FOREIGN_REPORTING_ROUTING.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-medium text-slate-900">
                        {r.incomeOrItemEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {r.incomeOrItemBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-sky-900 font-medium">
                        {r.reportingFormEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-600">
                            {r.reportingFormBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 16 & 17. Prep Workflows */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <ClipboardList className="h-4 w-4 text-emerald-700" />
                16. Form 2555 (FEIE) 10-Step Prep Workflow
              </h3>
              <ol className="mt-3 space-y-1.5 text-slate-700">
                {FORM_2555_WORKFLOW_STEPS.map((s) => (
                  <li key={s.step} className="rounded border border-slate-100 bg-slate-50 px-3 py-1.5">
                    <span className="font-mono font-bold text-emerald-800">{s.step}. </span>
                    <span>{s.en}</span>
                    {showBengali && <span className="block text-[11px] text-slate-500">{s.bn}</span>}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <ClipboardList className="h-4 w-4 text-sky-700" />
                17. Form 1116 (FTC) 10-Step Prep Workflow
              </h3>
              <ol className="mt-3 space-y-1.5 text-slate-700">
                {FORM_1116_WORKFLOW_STEPS.map((s) => (
                  <li key={s.step} className="rounded border border-slate-100 bg-slate-50 px-3 py-1.5">
                    <span className="font-mono font-bold text-sky-800">{s.step}. </span>
                    <span>{s.en}</span>
                    {showBengali && <span className="block text-[11px] text-slate-500">{s.bn}</span>}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 19. Other International Forms + 20. Deadlines */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-slate-900">
                19. Other International Reporting Forms (Even When U.S. Tax = $0!)
              </h2>
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
                Example: A U.S. citizen has a Bangladesh bank account reaching $30,000 during 2026 → exceeds $10,000 aggregate FBAR threshold → MUST file FinCEN Form 114 separately. Filing Form 1040 or claiming FEIE does NOT satisfy FBAR or Form 8938!
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                      <th className="px-3 py-2 font-semibold">Form</th>
                      <th className="px-3 py-2 font-semibold">Purpose &amp; Trigger</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {OTHER_INTERNATIONAL_FORMS.map((f) => (
                      <tr key={f.id}>
                        <td className="px-3 py-2 font-mono font-bold text-slate-900 whitespace-nowrap">
                          {f.formCode}
                        </td>
                        <td className="px-3 py-2 text-slate-700">
                          <span className="font-semibold text-slate-900">{f.purposeEn}</span> — {f.thresholdOrTriggerEn}
                          {showBengali && (
                            <span className="mt-0.5 block text-[11px] text-slate-500">
                              {f.purposeBn} — {f.thresholdOrTriggerBn}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-slate-900">
                <CalendarClock className="h-4 w-4 text-sky-700" />
                20. 2026 Expat Deadlines
              </h2>
              <div className="mt-3 space-y-2.5 text-xs">
                {FOREIGN_2026_DEADLINES.map((d, i) => (
                  <div key={i} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-900">{d.particularsEn}</span>
                      <span className="rounded bg-sky-100 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-900 shrink-0">
                        {d.deadline2026}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600">{d.detailEn}</p>
                    {showBengali && (
                      <p className="mt-0.5 text-[11px] text-slate-500">{d.detailBn}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 21. Ten Common Mistakes to Avoid */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              21. Ten Common Foreign Income Mistakes to Avoid (EA Review)
            </h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2 font-semibold">#</th>
                    <th className="px-3 py-2 font-semibold text-rose-900">Common Mistake</th>
                    <th className="px-3 py-2 font-semibold text-emerald-900">Correct Approach</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FOREIGN_10_MISTAKES.map((m) => (
                    <tr key={m.no} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-mono font-bold text-slate-500">{m.no}</td>
                      <td className="px-3 py-2 text-rose-950 font-medium">
                        {m.mistakeEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                            {m.mistakeBn}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2 text-emerald-950 font-medium">
                        {m.correctEn}
                        {showBengali && (
                          <span className="mt-0.5 block text-[11px] font-normal text-slate-600">
                            {m.correctBn}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 22. Client Document Checklist + IRS References */}
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <Info className="h-4 w-4 text-sky-700" />
                22. Documents to Request from Clients
              </h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {CLIENT_DOCUMENT_REQUEST_LIST.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2 rounded border border-slate-100 bg-slate-50 p-2.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <div>
                      <span className="text-slate-800">{doc.en}</span>
                      {showBengali && <span className="block text-[11px] text-slate-500">{doc.bn}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-slate-900">
                <BookOpen className="h-4 w-4 text-sky-700" />
                Official IRS References
              </h3>
              <ul className="mt-3 space-y-2 text-slate-700">
                {EA_FINAL_COMPARISON_METHODS.irsReferences.map((ref, idx) => (
                  <li key={idx} className="rounded border border-slate-200 bg-slate-50 px-3 py-2 font-medium">
                    {ref}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
