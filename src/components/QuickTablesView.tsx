interface QuickTablesViewProps {
  showBengali: boolean;
}

export default function QuickTablesView({ showBengali }: QuickTablesViewProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Session 04, Session 05, Schedule 1 Part I &amp; Payroll 2026 · Consolidated Reference Tables
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          Quick Reference Tables &amp; Forms (Tax Year 2026)
        </h1>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            সেশন-০৪, সেশন-০৫, Schedule 1 Part I এবং Payroll 2026-এর সমস্ত তুলনামূলক ছক, ডেডলাইন,
            ২০২৬ সীমা, স্ট্যান্ডার্ড ডিডাকশন এবং ডকুমেন্টস এক জায়গায়।
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Table 1: 2026 Standard Deduction */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            2026 Standard Deduction (Session 04 · Topic 8)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Filing Status</th>
                  <th className="px-3.5 py-2.5">2026 Standard Deduction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Single</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">$16,100</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Married Filing Jointly
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">$32,200</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Married Filing Separately
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">$16,100</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Head of Household</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">$24,150</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Qualifying Surviving Spouse
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">$32,200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: Important Tax Deadlines */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Important Tax Deadlines (Session 04 · Topic 3)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Particulars</th>
                  <th className="px-3.5 py-2.5">Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Regular filing and payment
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">April 15, 2027</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Extended filing deadline (Form 4868)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    October 15, 2027
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">
                    Automatic extension for eligible taxpayers living abroad
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Generally June 15, 2027
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600">
            Important: An extension gives additional time to file, not to pay. Any tax due should
            generally be paid by April 15, 2027.
          </p>
        </div>

        {/* Table 3: TINs Quick Comparison */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Taxpayer Identification Numbers (Session 04 · Topic 7)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Number</th>
                  <th className="px-3.5 py-2.5">Issued By</th>
                  <th className="px-3.5 py-2.5">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-slate-900">
                    SSN
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">SSA</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Individual identification</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-slate-900">
                    ITIN
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">IRS</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Tax identification for SSN-ineligible individuals (Form W-7)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-slate-900">
                    ATIN
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">IRS</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Certain children in the adoption process (Form W-7A)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-slate-900">
                    PTIN
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">IRS</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Paid tax preparers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 4: Qualifying Child vs Qualifying Relative */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Qualifying Child vs. Qualifying Relative (Session 04 · Topic 9)
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Requirement</th>
                  <th className="px-3.5 py-2.5">Qualifying Child</th>
                  <th className="px-3.5 py-2.5">Qualifying Relative</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Age limit</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Yes, generally</td>
                  <td className="px-3.5 py-2.5 text-slate-700">No</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Residency</td>
                  <td className="px-3.5 py-2.5 text-slate-700">More than half the year</td>
                  <td className="px-3.5 py-2.5 text-slate-700">All year if unrelated</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Gross income limit</td>
                  <td className="px-3.5 py-2.5 text-slate-700">No</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Yes ($5,300 for 2026)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Support test</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Child does not provide over 50% of own support
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">Taxpayer provides over 50%</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Possible credit</td>
                  <td className="px-3.5 py-2.5 text-slate-700">CTC (up to $2,200) or ODC</td>
                  <td className="px-3.5 py-2.5 text-slate-700">ODC (up to $500)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 5: Key Documents & Forms Mentioned in Session 05 */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900">
            Session 05 Income Documents & Related Forms Directory
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Form / Document</th>
                  <th className="px-3.5 py-2.5">1040 Line</th>
                  <th className="px-3.5 py-2.5">Purpose (Per Sheet)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form W-2
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 1a</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Regular W-2 Box 1 wage amount</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 4852
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 1a</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Substitute for Form W-2 if still not received after contacting employer
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 2441 / Form 8839 / Form 8919
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Lines 1e / 1f / 1g
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Taxable dependent care benefits (2441), adoption benefits (8839), contractor
                    treated as employee wages (8919)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 1099-INT / Brokerage / Foreign Bank Statement
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 2a / 2b</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Bank, CD, Treasury, brokerage, and foreign bank interest (even without 1099)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 1099-DIV / Form 8814
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Line 3a / 3b / 3C
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Qualified and ordinary dividends; Form 8814 for child’s dividends
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 1099-R
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Line 4a–4c / 5a–5c
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    IRA distributions, 401(k), 403(b), pensions, annuities
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form SSA-1099
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 6a–6d</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Gross Social Security benefits (0%, up to 50%, or up to 85% taxable)
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Form 8949 / Schedule D
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 7a / 7b</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Stock, mutual fund, ETF, crypto, second home sales, capital gain distributions
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Schedule C → Schedule 1 (Part I, Line 10)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">Line 8</td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    1099-NEC contractor/business income, rental, K-1, unemployment, gambling,
                    cancellation of debt, other income
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 6: Schedule 1 Part I 2026 Key Thresholds & Rules */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900">
            Schedule 1 Part I — 2026 Thresholds, Law Updates &amp; Key Rules
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Schedule 1 Area</th>
                  <th className="px-3.5 py-2.5">2026 Rule / Threshold</th>
                  <th className="px-3.5 py-2.5">ProSeries Key Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Before Line 1 (1099-K)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    &gt;$20,000 AND &gt;200 txns
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Top adjustment removes errors &amp; personal-loss sales (not a deduction); business → Sch C, personal gain → 8949/Sch D
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 3 (1099-NEC)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    $2,000 threshold (up from $600)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    All taxable business income must still be reported on Sch C even if no 1099 is issued; Airbnb → Sch E unless substantial services
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8a (Post-2017 NOL)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    80% taxable-income limit (Negative)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Report allowable NOL as negative (-); carry forward unused balance
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8b (Gambling)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Losses capped at 90% (or winnings)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Gross winnings on Line 8b (never net); casual losses deductible only on Schedule A if itemizing
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8c (Canceled Debt)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Post-2025 QPRI &amp; Student Loan exclusions expired
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    IDR student loan forgiveness generally taxable in 2026; check bankruptcy/insolvency on Form 982
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8d (Form 2555 FEIE)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Up to $132,900 (Negative)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Report income first; exclude on 8d; does NOT eliminate U.S. Self-Employment tax
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8p (Form 461 EBL)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    $512,000 MFJ / $256,000 Other (+)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Apply basis, at-risk, passive rules first; disallowed loss added back positively on 8p → becomes NOL carryover
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8q (ABLE Form 1099-QA)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Disability onset before age 46
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Expanded from age 26 to age 46 in 2026; only excess earnings taxable
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                    Line 8v (Digital Assets)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                    Form 1099-DA (2026 checklist)
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">
                    Nonbusiness staking/mining/airdrop rewards → 8v (FMV); crypto sales/trades → Form 8949 / Schedule D
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        {/* Table 8: Payroll & Payroll Tax 2026 Summary */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900">
            Payroll &amp; Payroll Tax — 2026 Rates, W-2 Codes &amp; EFTPS Rules
          </h2>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Payroll Rule / Item</th>
                  <th className="px-3.5 py-2.5">2026 Figure / Threshold</th>
                  <th className="px-3.5 py-2.5">Key Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Social Security (FICA)</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">6.2% each · $184,500 cap (max $11,439)</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Employee + employer match; 401(k) does NOT lower FICA</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">Medicare &amp; Additional Medicare</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">1.45% each (no cap) · 0.9% &gt;$200,000</td>
                  <td className="px-3.5 py-2.5 text-slate-700">0.9% Additional Medicare is Employee ONLY (no employer match)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">FUTA &amp; SUTA</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">FUTA 0.6% on $7,000 ($42 max) · TX SUTA $9,000</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Employer only; Form 940 annually due Feb 1, 2027</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">New 2026 W-2 Codes (OBBBA)</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">TT (0.5× OT) · TP (Cash Tips) · 14b (Occ) · TA ($2,500)</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Code TT = extra 0.5× half only; TA = Trump account contribution</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">EFTPS Deposit &amp; Penalties</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">≤$50k Monthly (15th) · &gt;$50k Semiweekly · $100k+ Next-day</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Lookback Jul 1, 2024–Jun 30, 2025; Late penalties: 2% (1–5d), 5% (6–15d), 10% (16+d)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-medium text-slate-900">New-Hire &amp; Record Retention</td>
                  <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">I-9 (3 days) · State Report (20 days) · Keep 4+ yrs</td>
                  <td className="px-3.5 py-2.5 text-slate-700">Missing W-4 = Single (no adjustments); 1099-NEC = $2,000+ in 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 9: Complete Acronyms & Full Forms Glossary (All 5 Sheets) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Tax &amp; Payroll Acronyms / Full Forms Glossary (All 5 Sheets)
            </h2>
            {showBengali && (
              <p className="text-xs text-slate-600">
                ফোটা (FUTA), সোটা (SUTA), কিউবিআই (QBAI), FICA, QCD, NCTI-সহ সব সংক্ষিপ্ত শব্দের পূর্ণরূপ ও সহজ অর্থ।
              </p>
            )}
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-3.5 py-2.5">Short Word</th>
                  <th className="px-3.5 py-2.5">Full Form</th>
                  <th className="px-3.5 py-2.5">Sheet Meaning &amp; Where Used</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">FUTA</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Federal Unemployment Tax Act</td>
                  <td className="px-3.5 py-2 text-slate-700">Employer-only 0.6% on first $7,000 ($42 max), annual Form 940</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">SUTA</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">State Unemployment Tax Act</td>
                  <td className="px-3.5 py-2 text-slate-700">State unemployment tax (every state has it; TX base $9,000), usually employer-only</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">FICA</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Federal Insurance Contributions Act</td>
                  <td className="px-3.5 py-2 text-slate-700">Social Security (6.2% up to $184,500) + Medicare (1.45%); employee &amp; employer each pay</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">FIT</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Federal Income Tax withholding</td>
                  <td className="px-3.5 py-2 text-slate-700">Tax withheld from employee pay via W-4 &amp; Pub. 15-T tables</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">EFTPS</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Electronic Federal Tax Payment System</td>
                  <td className="px-3.5 py-2 text-slate-700">IRS system for depositing payroll taxes (Monthly / Semiweekly / Next-day)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">YTD / OBBBA</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Year to Date / One Big Beautiful Bill Act</td>
                  <td className="px-3.5 py-2 text-slate-700">YTD = totals since Jan 1; OBBBA added 2026 W-2 codes TT, TP, 14b, TA</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">QBAI</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Qualified Business Asset Investment</td>
                  <td className="px-3.5 py-2 text-slate-700">Former tangible return offset under old GILTI; removed in 2026 NCTI (Schedule 1 Line 8o)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">NCTI / CFC</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Net CFC Tested Income / Controlled Foreign Corporation</td>
                  <td className="px-3.5 py-2 text-slate-700">Replaced GILTI on Schedule 1 Line 8o (Section 951A(a) inclusion) starting after 2025</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">NOL / EBL</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Net Operating Loss / Excess Business Loss</td>
                  <td className="px-3.5 py-2 text-slate-700">NOL = Line 8a (-); EBL = Form 461 / Line 8p (+) ($512k MFJ / $256k Other)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">QCD / RMD / PSO</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Qualified Charitable Dist. / Required Min. Dist. / Public Safety Officer</td>
                  <td className="px-3.5 py-2 text-slate-700">QCD ($111,000 at 70½+) on Line 4c; PSO health exclusion on Line 5c Box 2</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">ECI / NEC</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Effectively Connected / Not Effectively Connected Income</td>
                  <td className="px-3.5 py-2 text-slate-700">Form 1040-NR categories (graduated rates vs. 30%/treaty); also 1099-NEC = Nonemployee Comp</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">ITIN / ATIN / PTIN</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">Individual / Adoption / Preparer Taxpayer ID Number</td>
                  <td className="px-3.5 py-2 text-slate-700">W-7 (expires 3 yrs unused), W-7A (2 yrs), Paid Preparer ID (annual renewal)</td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2 font-mono-tabular font-semibold text-slate-900">SALT / PFD / FMV</td>
                  <td className="px-3.5 py-2 font-medium text-slate-900">State &amp; Local Tax / Permanent Fund Dividend / Fair Market Value</td>
                  <td className="px-3.5 py-2 text-slate-700">SALT refund (Line 1), Alaska PFD (Line 8g), noncash prizes/crypto FMV (8b, 8i, 8v)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
