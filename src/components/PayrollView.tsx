import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  Search,
} from 'lucide-react';
import {
  PAYROLL_2026_W2_UPDATES,
  PAYROLL_PENALTY_TIERS,
  PAYROLL_TOPICS,
  PAYROLL_UPCOMING_DUE_DATES,
} from '../data/payroll2026Data';

interface PayrollViewProps {
  showBengali: boolean;
  itemIntent?: { itemId?: string; nonce: number };
}

type PayrollSubView = 'topics' | 'rates-deadlines' | 'simulator' | 'checklist';

export default function PayrollView({ showBengali, itemIntent }: PayrollViewProps) {
  const [subView, setSubView] = useState<PayrollSubView>('topics');
  const [selectedId, setSelectedId] = useState<string>(itemIntent?.itemId ?? 'payroll-cycle');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (itemIntent?.itemId) {
      setSubView('topics');
      setSearchQuery('');
      setSelectedId(itemIntent.itemId);
    }
  }, [itemIntent]);

  // Gross-to-Net & Overtime Sandbox State (defaults match PDF Section 4 & Section 6)
  const [hourlyRate, setHourlyRate] = useState<number>(25);
  const [hoursWorked, setHoursWorked] = useState<number>(40);
  const [k401Percent, setK401Percent] = useState<number>(5);
  const [sec125Health, setSec125Health] = useState<number>(0);
  const [fitRatePercent, setFitRatePercent] = useState<number>(8.42); // ~$80 on $950
  const [sutaRatePercent, setSutaRatePercent] = useState<number>(2.7);
  const [ytdBeforePaycheck, setYtdBeforePaycheck] = useState<number>(0);
  const [checkedOnboarding, setCheckedOnboarding] = useState<Record<string, boolean>>({});

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/[–—]/g, '-');
    if (!q) return PAYROLL_TOPICS;
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return PAYROLL_TOPICS.filter(
      (item) =>
        norm(item.sectionNumber).includes(q) ||
        norm(item.titleEn).includes(q) ||
        norm(item.titleBn).includes(q) ||
        norm(item.shortHookEn).includes(q) ||
        norm(item.summaryEn).includes(q) ||
        item.keyPointsEn.some((p) => norm(p).includes(q)) ||
        (item.termNotes?.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        ) ??
          false)
    );
  }, [searchQuery]);

  const activeTopic =
    PAYROLL_TOPICS.find((t) => t.id === selectedId) || filteredTopics[0] || PAYROLL_TOPICS[0];

  // Live Gross-to-Net Calculations grounded strictly in PDF rules
  const regularHours = Math.min(hoursWorked, 40);
  const overtimeHours = Math.max(0, hoursWorked - 40);
  const regularPay = Number((regularHours * hourlyRate).toFixed(2));
  const overtimePay = Number((overtimeHours * hourlyRate * 1.5).toFixed(2));
  const box12CodeTT = Number((overtimeHours * hourlyRate * 0.5).toFixed(2)); // Only extra 0.5x!
  const grossPay = Number((regularPay + overtimePay).toFixed(2));

  const k401Deduction = Number(((grossPay * k401Percent) / 100).toFixed(2));
  const ficaTaxableWages = Math.max(0, Number((grossPay - sec125Health).toFixed(2)));
  const fitTaxableWages = Math.max(0, Number((grossPay - sec125Health - k401Deduction).toFixed(2)));

  // Social Security 6.2% capped at $184,500
  const ssRemainingRoom = Math.max(0, 184500 - ytdBeforePaycheck);
  const ssTaxable = Math.min(ficaTaxableWages, ssRemainingRoom);
  const ssEmployee = Number((ssTaxable * 0.062).toFixed(2));

  // Medicare 1.45% (no cap) + 0.9% Additional Medicare over $200,000 (employee only)
  const medicareEmployee = Number((ficaTaxableWages * 0.0145).toFixed(2));
  const addlMedicareBase = Math.max(
    0,
    ytdBeforePaycheck + ficaTaxableWages - Math.max(200000, ytdBeforePaycheck)
  );
  const addlMedicareEmployee = Number((addlMedicareBase * 0.009).toFixed(2));

  const fitEmployee = Number(((fitTaxableWages * fitRatePercent) / 100).toFixed(2));
  const netPay = Number(
    (
      grossPay -
      k401Deduction -
      sec125Health -
      ssEmployee -
      medicareEmployee -
      addlMedicareEmployee -
      fitEmployee
    ).toFixed(2)
  );

  // Employer Taxes on Top
  const futaRemaining = Math.max(0, 7000 - ytdBeforePaycheck);
  const futaEmployer = Number((Math.min(ficaTaxableWages, futaRemaining) * 0.006).toFixed(2));
  const sutaRemaining = Math.max(0, 9000 - ytdBeforePaycheck); // TX $9,000 example from sheet
  const sutaEmployer = Number(
    (Math.min(ficaTaxableWages, sutaRemaining) * (sutaRatePercent / 100)).toFixed(2)
  );
  const totalEmployerTaxes = Number(
    (ssEmployee + medicareEmployee + futaEmployer + sutaEmployer).toFixed(2)
  );

  const fmtMoney = (n: number) =>
    `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const checklistItems = [
    {
      id: 'ein-suta',
      phase: 'Before 1st Paycheck',
      titleEn: 'Obtain Federal EIN & State Unemployment (SUTA) Account',
      titleBn: 'প্রথম বেতনের আগেই ফেডারেল EIN এবং স্টেট SUTA অ্যাকাউন্ট খোলা',
      detailEn: 'Every state (including Texas, $9,000 wage base) requires SUTA even if there is no state income tax.',
      detailBn: 'Texas-এ স্টেট ইনকাম ট্যাক্স না থাকলেও প্রতি স্টেটেই SUTA অ্যাকাউন্ট লাগে।',
    },
    {
      id: 'pub15t-w4',
      phase: 'Software Setup',
      titleEn: 'Load 2026 IRS Publication 15-T Withholding Tables & Updated 2026 Form W-4',
      titleBn: 'পেরোল সফটওয়্যারে ২০২৬ সালের নতুন Pub. 15-T ও W-4 টেবিল আপডেট করা',
      detailEn: 'Required for accurate 2026 federal income tax withholding (FIT).',
      detailBn: 'সঠিক ফেডারেল ইনকাম ট্যাক্স কাটার জন্য নতুন টেবিল বাধ্যতামূলক।',
    },
    {
      id: 'i9-3days',
      phase: 'Each New Hire',
      titleEn: 'Collect Form I-9 within 3 business days of start date',
      titleBn: 'কাজ শুরুর ৩ বিজনেস দিনের মধ্যে Form I-9 যাচাই ও সংরক্ষণ',
      detailEn: 'Verifies employee identity and work authorization. Employer keeps Form I-9 on file.',
      detailBn: 'কর্মচারীর পরিচয় ও কাজের বৈধতা যাচাই করে নিয়োগকর্তা নিজ রেকর্ডে রাখেন।',
    },
    {
      id: 'w4-default',
      phase: 'Each New Hire',
      titleEn: 'Collect Form W-4 (or withhold as Single with no adjustments if missing)',
      titleBn: 'Form W-4 সংগ্রহ (না দিলে ডিফল্টভাবে Single ধরে ট্যাক্স কাটা)',
      detailEn: 'Employer keeps W-4. Never guess allowances; use Single / no adjustments until W-4 is turned in.',
      detailBn: 'W-4 জমা না দেওয়া পর্যন্ত কোনো adjustment ছাড়া Single হিসেবে ট্যাক্স কাটতে হয়।',
    },
    {
      id: 'state-20days',
      phase: 'Each New Hire',
      titleEn: 'File State New Hire Report within 20 days of hire',
      titleBn: 'নিয়োগের ২০ দিনের মধ্যে State New Hire Report জমা দেওয়া',
      detailEn: 'Some states require reporting sooner than 20 days.',
      detailBn: 'কিছু স্টেটে ২০ দিনের চেয়েও কম সময়ে রিপোর্ট করতে হয়।',
    },
    {
      id: 'classification-minwage',
      phase: 'Classification & Pay',
      titleEn: 'Verify Employee vs. 1099-NEC ($2,000+ in 2026) & Higher of Federal ($7.25/hr) or State Minimum Wage',
      titleBn: 'কর্মচারী বনাম কন্ট্রাক্টর যাচাই এবং ন্যূনতম মজুরি ($7.25/ঘণ্টা বা স্টেটের বেশিটি) নিশ্চিত করা',
      detailEn: 'Apply Behavioral, Financial, and Relationship control tests; follow federal/state overtime rule giving more.',
      detailBn: 'নিয়ন্ত্রণ পরীক্ষা মিলিয়ে কর্মচারীকে W-2 দিন; ওভারটাইমে কর্মচারী যেটায় বেশি পান সেই নিয়ম মানুন।',
    },
    {
      id: 'w2-2026-codes',
      phase: 'Year-End 2026 W-2 (OBBBA)',
      titleEn: 'Configure 2026 W-2 Box 12 Codes TT (0.5× OT), TP (Cash Tips), TA (Trump Acct) & Box 14b (Occ Code)',
      titleBn: '২০২৬ W-2-তে Box 12 কোড TT (০.৫× OT), TP (টিপস), TA (Trump Acct) এবং Box 14b সেট করা',
      detailEn: 'Code TT counts ONLY the extra 0.5× overtime premium ($75 on 6 hrs @ $25/hr), NOT full 1.5× ($225).',
      detailBn: 'Code TT-তে পুরো ১.৫× নয়, শুধু বাড়তি ০.৫× ওভারটাইম অংশ বসাতে হয়।',
    },
    {
      id: 'records-4yrs',
      phase: 'Compliance & Retention',
      titleEn: 'Keep Payroll Records for at Least 4 Years & Deposit Trust Fund Taxes on Time via EFTPS',
      titleBn: 'কমপক্ষে ৪ বছর পেরোল রেকর্ড সংরক্ষণ ও সময়মতো EFTPS-এ Trust Fund ট্যাক্স জমা দেওয়া',
      detailEn: 'Withheld FIT + employee FICA are trust fund taxes; owners can be personally liable if unpaid.',
      detailBn: 'কেটে রাখা FIT ও কর্মচারীর FICA সময়মতো জমা না দিলে মালিক ব্যক্তিগতভাবে দায়ী হন।',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Payroll &amp; Payroll Tax · Tax Year 2026 (IRS Pub 15 / OBBBA Updates)
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Payroll &amp; Payroll Tax — Complete 2026 Study Guide
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              পেরোল চক্র (Section 1–10), ২০২৬ FICA/FUTA/SUTA সীমা, নতুন W-2 কোড (TT, TP, 14b, TA),
              EFTPS ডিপোজিট নিয়ম এবং লাইভ Gross-to-Net ক্যালকুলেটর।
            </p>
          )}
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 w-fit">
          {(
            [
              { id: 'topics', label: 'Topics (1–10)' },
              { id: 'rates-deadlines', label: 'Rates, Codes & Deadlines' },
              { id: 'simulator', label: 'Gross-to-Net Simulator' },
              { id: 'checklist', label: 'New-Hire & 2026 Checklist' },
            ] as { id: PayrollSubView; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubView(tab.id)}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                subView === tab.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* VIEW 1: TOPICS 1–10 */}
      {subView === 'topics' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Selector */}
          <aside className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 lg:col-span-4 lg:sticky lg:top-4">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search payroll topic, form, code..."
                aria-label="Search payroll topics"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
            </div>

            <div className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
              {filteredTopics.map((item) => {
                const isSelected = activeTopic.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50'
                        : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <p
                      className={`font-mono-tabular text-[11px] font-semibold ${
                        isSelected ? 'text-sky-700' : 'text-slate-500'
                      }`}
                    >
                      {item.sectionNumber}
                    </p>
                    <p className="text-xs font-medium text-slate-900 line-clamp-1">{item.titleEn}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{item.shortHookEn}</p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Detailed Topic Card */}
          <section className="space-y-5 lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
              <div className="space-y-1.5 border-b border-slate-200 pb-4">
                <p className="font-mono-tabular text-xs font-semibold text-sky-700">
                  {activeTopic.sectionNumber} · {activeTopic.shortHookEn}
                </p>
                <h2 className="text-xl font-semibold text-slate-900">{activeTopic.titleEn}</h2>
                {showBengali && (
                  <p className="text-sm font-medium text-slate-600">{activeTopic.titleBn}</p>
                )}
              </div>

              {/* Summary */}
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1.5">
                <p className="text-sm leading-relaxed text-slate-900">{activeTopic.summaryEn}</p>
                {showBengali && (
                  <p className="text-sm leading-relaxed text-slate-600">{activeTopic.summaryBn}</p>
                )}
              </div>

              {/* Key Points */}
              <div className="space-y-2.5">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600">
                  <FileText className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                  Key Rules &amp; Details
                </h3>
                <ul className="space-y-2">
                  {activeTopic.keyPointsEn.map((pt, i) => (
                    <li key={i} className="rounded-lg border border-slate-200 bg-white p-3 space-y-1">
                      <p className="text-sm text-slate-900">{pt}</p>
                      {showBengali && activeTopic.keyPointsBn[i] && (
                        <p className="text-xs leading-relaxed text-slate-600">
                          {activeTopic.keyPointsBn[i]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Comparison Table if present */}
              {activeTopic.table && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                    Quick Sheet Reference Table
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                        <tr>
                          {activeTopic.table.headers.map((h, i) => (
                            <th key={i} className="px-3.5 py-2.5">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {activeTopic.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 ${
                                  cIdx === 0
                                    ? 'font-medium text-slate-900 whitespace-nowrap'
                                    : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Worked Example if present */}
              {activeTopic.exampleEn && (
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4 space-y-2">
                  <p className="text-xs font-semibold text-sky-900">
                    {activeTopic.exampleTitleEn}
                  </p>
                  <div className="space-y-1">
                    {activeTopic.exampleEn.map((line, idx) => (
                      <p key={idx} className="font-mono-tabular text-xs sm:text-sm text-slate-900">
                        {line}
                      </p>
                    ))}
                  </div>
                  {showBengali && activeTopic.exampleBn && (
                    <div className="border-t border-sky-200 pt-2 space-y-1">
                      {activeTopic.exampleBn.map((line, idx) => (
                        <p key={idx} className="text-xs leading-relaxed text-slate-700">
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Key Terms & Concepts Clarified (Payroll 2026) */}
              {activeTopic.termNotes && activeTopic.termNotes.length > 0 && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
                    <BookOpen className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                    <span>
                      Key Terms &amp; Concepts Clarified
                      {showBengali ? ' (এই সেকশনের জটিল শব্দ ও ধারণার সহজ ব্যাখ্যা)' : ''}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {activeTopic.termNotes.map((note) => (
                      <div
                        key={note.term}
                        className="rounded-lg border border-indigo-100 bg-white px-3.5 py-2.5 space-y-1"
                      >
                        <p className="text-xs font-semibold text-indigo-900">{note.term}</p>
                        <p className="text-xs leading-relaxed text-slate-700">{note.meaningEn}</p>
                        {showBengali && (
                          <p className="text-xs leading-relaxed text-slate-600">{note.meaningBn}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Software / Preparer Tip */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 space-y-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                  <Lightbulb className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  Payroll Preparer &amp; Software Tip
                </p>
                <p className="text-xs sm:text-sm text-emerald-950">{activeTopic.softwareTipEn}</p>
                {showBengali && (
                  <p className="text-xs text-emerald-900">{activeTopic.softwareTipBn}</p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* VIEW 2: RATES, 2026 W-2 CODES & DEADLINES */}
      {subView === 'rates-deadlines' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* 2026 W-2 Box 12 & 14b Updates */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                New on 2026 Form W-2 (One Big Beautiful Bill Act) &amp; Form W-4
              </h2>
              {showBengali && (
                <p className="text-xs text-slate-600">
                  ২০২৬ সালের নতুন W-2 কোডসমূহ এবং Pub. 15-T ও W-4 আপডেট
                </p>
              )}
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {PAYROLL_2026_W2_UPDATES.map((item) => (
                <div key={item.code} className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-1">
                  <p className="font-mono-tabular text-xs font-semibold text-sky-700">{item.code}</p>
                  <p className="text-sm font-semibold text-slate-900">{item.titleEn}</p>
                  <p className="text-xs leading-relaxed text-slate-700">{item.ruleEn}</p>
                  {showBengali && (
                    <p className="text-xs leading-relaxed text-slate-600">{item.ruleBn}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Due Dates */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <CalendarClock className="h-4 w-4 text-sky-600" aria-hidden="true" />
              Upcoming 2026 Payroll Due Dates &amp; Quarterly 941
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-3.5 py-2.5">Due Date</th>
                    <th className="px-3.5 py-2.5">Return / Form</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PAYROLL_UPCOMING_DUE_DATES.map((d, idx) => (
                    <tr key={idx}>
                      <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
                        {d.date}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-700">
                        <p>{d.item}</p>
                        {showBengali && <p className="text-xs text-slate-500">{d.bn}</p>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-600">
              Form 941 is due the last day of the month after each quarter (Apr 30, Jul 31, Oct 31, Jan 31),
              moved to the next business day if it falls on a weekend.
            </p>
          </div>

          {/* EFTPS Lookback & Late Penalties */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
              EFTPS Deposit Rules &amp; Late Deposit Penalties
            </h2>
            <p className="text-xs text-slate-600">
              Lookback Period: Total Form 941 taxes from <strong>July 1, 2024 to June 30, 2025</strong> (not
              pay frequency).
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-700">
                  <tr>
                    <th className="px-3 py-2">Lookback Total</th>
                    <th className="px-3 py-2">Schedule</th>
                    <th className="px-3 py-2">Deposit Due</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-900">$50,000 or less (and new employers)</td>
                    <td className="px-3 py-2 font-semibold text-sky-700">Monthly</td>
                    <td className="px-3 py-2 text-slate-700">15th of the next month</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-900">More than $50,000</td>
                    <td className="px-3 py-2 font-semibold text-sky-700">Semiweekly</td>
                    <td className="px-3 py-2 text-slate-700">
                      Wed–Fri payday -&gt; next Wed; Sat–Tue payday -&gt; next Fri
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium text-slate-900">$100,000+ owed on any day</td>
                    <td className="px-3 py-2 font-semibold text-amber-700">Next-day</td>
                    <td className="px-3 py-2 text-slate-700">Next business day</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {PAYROLL_PENALTY_TIERS.map((p) => (
                <div key={p.delay} className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-center">
                  <p className="font-mono-tabular text-lg font-bold text-rose-800">{p.rate}</p>
                  <p className="text-[11px] font-medium text-rose-900">{p.delay}</p>
                  {showBengali && <p className="text-[10px] text-rose-800 mt-0.5">{p.bn}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: INTERACTIVE GROSS-TO-NET & OVERTIME SIMULATOR */}
      {subView === 'simulator' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
                <Calculator className="h-4 w-4 text-sky-600" aria-hidden="true" />
                Paycheck &amp; Overtime Inputs
              </h2>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setHourlyRate(25);
                    setHoursWorked(40);
                    setK401Percent(5);
                    setSec125Health(0);
                    setFitRatePercent(8.42);
                    setSutaRatePercent(2.7);
                    setYtdBeforePaycheck(0);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  Texas $1k Preset
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHourlyRate(25);
                    setHoursWorked(46);
                    setK401Percent(0);
                    setSec125Health(0);
                    setFitRatePercent(10);
                    setSutaRatePercent(2.7);
                    setYtdBeforePaycheck(0);
                  }}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                >
                  46-Hr Overtime Preset
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Hourly Rate ($)</span>
                <input
                  type="number"
                  min={7.25}
                  step={0.5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Hours Worked (Week)</span>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={hoursWorked}
                  onChange={(e) => setHoursWorked(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Trad. 401(k) (%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  step={1}
                  value={k401Percent}
                  onChange={(e) => setK401Percent(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Sec. 125 Health ($)</span>
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={sec125Health}
                  onChange={(e) => setSec125Health(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700">FIT Withholding (%)</span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  step={0.5}
                  value={fitRatePercent}
                  onChange={(e) => setFitRatePercent(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium text-slate-700">SUTA Rate (%)</span>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.1}
                  value={sutaRatePercent}
                  onChange={(e) => setSutaRatePercent(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
              <label className="col-span-2 space-y-1">
                <span className="font-medium text-slate-700">Prior YTD Wages ($) — Tests $7k FUTA / $184.5k SS / $200k Addl. Med</span>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={ytdBeforePaycheck}
                  onChange={(e) => setYtdBeforePaycheck(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-slate-900"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 lg:col-span-7">
            <h2 className="text-base font-semibold text-slate-900">
              Live Employee Paycheck &amp; Employer Cost Breakdown
            </h2>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Gross Pay</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">{fmtMoney(grossPay)}</p>
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-3">
                <p className="text-[11px] text-sky-700">Employee Net Pay</p>
                <p className="font-mono-tabular text-lg font-bold text-sky-900">{fmtMoney(netPay)}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="text-[11px] text-slate-500">Employer Taxes</p>
                <p className="font-mono-tabular text-lg font-bold text-slate-900">{fmtMoney(totalEmployerTaxes)}</p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                <p className="text-[11px] text-emerald-700">2026 Box 12 Code TT (0.5×)</p>
                <p className="font-mono-tabular text-lg font-bold text-emerald-900">{fmtMoney(box12CodeTT)}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5 text-xs">
                <p className="font-semibold text-slate-900">Employee Withholding Order</p>
                <div className="flex justify-between">
                  <span className="text-slate-600">Regular ({regularHours}h) + OT ({overtimeHours}h × 1.5)</span>
                  <span className="font-mono-tabular font-medium">{fmtMoney(grossPay)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Sec. 125 Health (lowers FIT &amp; FICA)</span>
                  <span className="font-mono-tabular text-rose-700">−{fmtMoney(sec125Health)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Trad. 401(k) {k401Percent}% (lowers FIT only)</span>
                  <span className="font-mono-tabular text-rose-700">−{fmtMoney(k401Deduction)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Social Security 6.2% on {fmtMoney(ssTaxable)}</span>
                  <span className="font-mono-tabular text-rose-700">−{fmtMoney(ssEmployee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Medicare 1.45% on {fmtMoney(ficaTaxableWages)}</span>
                  <span className="font-mono-tabular text-rose-700">−{fmtMoney(medicareEmployee)}</span>
                </div>
                {addlMedicareEmployee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Addl. Medicare 0.9% (&gt;$200k, Emp only)</span>
                    <span className="font-mono-tabular text-rose-700">−{fmtMoney(addlMedicareEmployee)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-600">FIT ({fitRatePercent}% on {fmtMoney(fitTaxableWages)})</span>
                  <span className="font-mono-tabular text-rose-700">−{fmtMoney(fitEmployee)}</span>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 p-3.5 space-y-1.5 text-xs">
                <p className="font-semibold text-slate-900">Employer Tax Cost on Top</p>
                <div className="flex justify-between">
                  <span className="text-slate-600">Social Security Match (6.2%)</span>
                  <span className="font-mono-tabular font-medium">{fmtMoney(ssEmployee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Medicare Match (1.45%)</span>
                  <span className="font-mono-tabular font-medium">{fmtMoney(medicareEmployee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">FUTA 0.6% (first $7,000 YTD)</span>
                  <span className="font-mono-tabular font-medium">{fmtMoney(futaEmployer)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">SUTA {sutaRatePercent}% (first $9,000 YTD)</span>
                  <span className="font-mono-tabular font-medium">{fmtMoney(sutaEmployer)}</span>
                </div>
                <div className="border-t border-slate-200 pt-1.5 flex justify-between font-semibold text-slate-900">
                  <span>Total Employer Taxes</span>
                  <span className="font-mono-tabular">{fmtMoney(totalEmployerTaxes)}</span>
                </div>
                <p className="pt-2 text-[11px] leading-relaxed text-slate-600">
                  Notice: FIT Taxable Wages = <strong>{fmtMoney(fitTaxableWages)}</strong> vs. FICA Taxable
                  Wages = <strong>{fmtMoney(ficaTaxableWages)}</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: EMPLOYER & NEW-HIRE CHECKLIST */}
      {subView === 'checklist' && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
                <ClipboardCheck className="h-4 w-4 text-sky-600" aria-hidden="true" />
                Employer Setup, New-Hire &amp; 2026 Compliance Checklist
              </h2>
              {showBengali && (
                <p className="text-xs text-slate-600">
                  পেরোল চালু করার আগে ও নতুন কর্মী নেওয়ার সময় এই ৮টি ধাপ মিলিয়ে টিক দিন।
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCheckedOnboarding({})}
              className="w-fit rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Reset Checklist
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {checklistItems.map((item) => {
              const checked = !!checkedOnboarding[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setCheckedOnboarding((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`flex items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                    checked
                      ? 'border-emerald-300 bg-emerald-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      checked ? 'text-emerald-600' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-mono-tabular text-[11px] font-semibold text-sky-700">
                      {item.phase}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900">{item.titleEn}</p>
                    {showBengali && (
                      <p className="text-xs font-medium text-slate-700">{item.titleBn}</p>
                    )}
                    <p className="text-xs text-slate-600">{item.detailEn}</p>
                    {showBengali && <p className="text-[11px] text-slate-500">{item.detailBn}</p>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
