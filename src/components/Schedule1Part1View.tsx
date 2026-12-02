import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  Search,
} from 'lucide-react';
import {
  CHEFS_MISTAKES,
  CHEFS_SECRET_RECIPES,
  PRACTICAL_CHECKLIST,
  SCHEDULE_1_LINES,
} from '../data/schedule1Part1Data';

interface Schedule1Part1ViewProps {
  showBengali: boolean;
}

type Sch1SubView = 'lines' | 'recipes' | 'checklist' | 'calculator';

export default function Schedule1Part1View({ showBengali }: Schedule1Part1ViewProps) {
  const [subView, setSubView] = useState<Sch1SubView>('lines');
  const [selectedId, setSelectedId] = useState<string>('before-line-1');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Live Line 9 & Line 10 Sandbox State
  const [l1StateRefund, setL1StateRefund] = useState<number>(900);
  const [l2aAlimony, setL2aAlimony] = useState<number>(12000);
  const [l2bDateInfo] = useState<string>('06/15/2017');
  const [l3SchC, setL3SchC] = useState<number>(55000);
  const [l4Form4797, setL4Form4797] = useState<number>(7000);
  const [l5SchE, setL5SchE] = useState<number>(6000);
  const [l6SchF, setL6SchF] = useState<number>(0);
  const [l7Unemp, setL7Unemp] = useState<number>(6500);
  const [l8aNolNeg, setL8aNolNeg] = useState<number>(-12000);
  const [l8bGambling, setL8bGambling] = useState<number>(10000);
  const [l8cDebtCancel, setL8cDebtCancel] = useState<number>(0);
  const [l8dFeieNeg, setL8dFeieNeg] = useState<number>(0);
  const [l8pEblAddback, setL8pEblAddback] = useState<number>(0);
  const [l8sMedicaidNeg, setL8sMedicaidNeg] = useState<number>(0);
  const [l8OtherPos, setL8OtherPos] = useState<number>(1200);

  const line9TotalOtherIncome =
    l8aNolNeg + l8bGambling + l8cDebtCancel + l8dFeieNeg + l8pEblAddback + l8sMedicaidNeg + l8OtherPos;
  const line10AdditionalIncome =
    l1StateRefund + l2aAlimony + l3SchC + l4Form4797 + l5SchE + l6SchF + l7Unemp + line9TotalOtherIncome;

  const filteredLines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SCHEDULE_1_LINES;
    return SCHEDULE_1_LINES.filter(
      (item) =>
        item.lineNumber.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.titleBn.toLowerCase().includes(q) ||
        item.shortHookEn.toLowerCase().includes(q) ||
        item.whatThisMeansEn.some((w) => w.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const activeItem =
    SCHEDULE_1_LINES.find((i) => i.id === selectedId) || filteredLines[0] || SCHEDULE_1_LINES[0];

  const fmtCurrency = (val: number) =>
    val < 0 ? `-$${Math.abs(val).toLocaleString()}` : `$${val.toLocaleString()}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Schedule 1 Part I · Additional Income (Tax Year 2026) · Flows to Form 1040 Line 8
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Schedule 1, Part I — Complete Line-by-Line Study Guide
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              Schedule 1 Part I (Before Line 1 থেকে Line 10) বিস্তারিত ও কুইক গাইড, ২০২৬ সালের নতুন নিয়ম,
              ক্লায়েন্ট চেকলিস্ট ও Chef’s Recipes একসাথে—যা শেষে Form 1040-এর Line 8-এ যায়।
            </p>
          )}
        </div>

        {/* Sub-view Switcher */}
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 w-fit">
          {(
            [
              { id: 'lines', label: 'Lines (Before 1 – 10)' },
              { id: 'recipes', label: "Chef's Recipes (6 Mistakes)" },
              { id: 'checklist', label: 'Intake Checklist (17)' },
              { id: 'calculator', label: 'Line 10 Simulator' },
            ] as { id: Sch1SubView; label: string }[]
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

      {/* VIEW 1: LINE-BY-LINE EXPLORER */}
      {subView === 'lines' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Line Selector */}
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
                placeholder="Search 1099-K, 8b, 8c, 8v, NOL..."
                aria-label="Search Schedule 1 lines"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
            </div>

            <div className="max-h-[620px] space-y-1 overflow-y-auto pr-1">
              {filteredLines.map((item) => {
                const isSelected = item.id === activeItem.id;
                const badgeText =
                  item.flowEffect === 'negative'
                    ? 'Negative (-)'
                    : item.flowEffect === 'info'
                    ? 'Date Only'
                    : item.flowEffect === 'adjustment'
                    ? 'Top Adj.'
                    : item.flowEffect === 'mixed'
                    ? '+ / -'
                    : 'Income';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70'
                        : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-sky-700">
                        {item.lineNumber}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          item.flowEffect === 'negative'
                            ? 'text-amber-700'
                            : item.flowEffect === 'info'
                            ? 'text-slate-500'
                            : 'text-emerald-700'
                        }`}
                      >
                        {badgeText}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-slate-900 line-clamp-2">
                      {item.titleEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Detail Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 lg:col-span-8">
            <div className="space-y-2 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tabular text-sm font-semibold text-sky-700">
                  Schedule 1, Part I · {activeItem.lineNumber}
                </span>
                {activeItem.updates2026En && (
                  <span className="text-xs font-semibold text-amber-800">
                    Includes 2026 Tax Law Update
                  </span>
                )}
              </div>
              <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                {activeItem.titleEn}
              </h2>
              {showBengali && (
                <p className="text-sm font-medium text-sky-700">{activeItem.titleBn}</p>
              )}
            </div>

            {/* Instant ProSeries Hook */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-900">
                <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Quick Recall &amp; ProSeries Rule</span>
              </div>
              <p className="text-sm font-medium text-slate-900">{activeItem.shortHookEn}</p>
              {showBengali && <p className="text-sm text-slate-700">{activeItem.shortHookBn}</p>}
            </div>

            {/* What This Means */}
            <div className="space-y-2.5">
              <h3 className="text-sm font-semibold text-slate-900">What This Means</h3>
              <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700 list-disc pl-5">
                {activeItem.whatThisMeansEn.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
              {showBengali && (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                  <strong className="text-slate-900">সহজ বাংলা ব্যাখ্যা: </strong>
                  {activeItem.whatThisMeansBn}
                </div>
              )}
            </div>

            {/* 2026 Updates Box */}
            {activeItem.updates2026En && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>2026 Law &amp; Threshold Update (Strictly From Sheet)</span>
                </div>
                <ul className="space-y-1 text-sm text-amber-950 list-disc pl-5">
                  {activeItem.updates2026En.map((u, idx) => (
                    <li key={idx}>{u}</li>
                  ))}
                </ul>
                {showBengali && activeItem.updates2026Bn && (
                  <p className="pt-1 text-xs leading-relaxed text-amber-950">
                    {activeItem.updates2026Bn}
                  </p>
                )}
              </div>
            )}

            {/* Special Table (1099-K / 4797 / Hobby / 461(l) / Digital Assets) */}
            {activeItem.specialTable && (
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      {activeItem.specialTable.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {activeItem.specialTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 ${
                              cIdx === 0 ? 'font-medium text-slate-900' : 'text-slate-700'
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
            )}

            {/* Concrete Example */}
            {(activeItem.exampleEn || activeItem.exampleRows) && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                <p className="text-xs font-semibold text-emerald-900">
                  {activeItem.exampleTitleEn || 'Scenario Example'}
                </p>

                {activeItem.exampleRows && (
                  <div className="overflow-x-auto rounded-lg border border-emerald-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <tbody className="divide-y divide-emerald-100">
                        {activeItem.exampleRows.map((er, i) => (
                          <tr key={i}>
                            <td className="px-3.5 py-2 font-medium text-slate-900">{er.label}</td>
                            <td className="px-3.5 py-2 font-mono-tabular font-semibold text-emerald-800 text-right">
                              {er.amount}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeItem.exampleEn && (
                  <p className="text-sm leading-relaxed text-slate-900">{activeItem.exampleEn}</p>
                )}
                {showBengali && activeItem.exampleBn && (
                  <p className="text-sm leading-relaxed text-slate-700">{activeItem.exampleBn}</p>
                )}
              </div>
            )}

            {/* Common Source Documents & Preparer Review Points */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activeItem.commonSources && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                    <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>Common Source Documents</span>
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                    {activeItem.commonSources.map((doc, idx) => (
                      <li key={idx}>{doc}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div
                className={`rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2 ${
                  activeItem.commonSources ? '' : 'md:col-span-2'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>Preparer Review Point &amp; ProSeries Note</span>
                </div>
                <ul className="space-y-1 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                  {activeItem.preparerReviewEn.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
                {showBengali && (
                  <p className="pt-1 text-xs leading-relaxed text-slate-600">
                    {activeItem.preparerReviewBn}
                  </p>
                )}
                <p className="border-t border-slate-200 pt-2 text-xs font-medium text-sky-900">
                  ProSeries: {activeItem.proSeriesTipEn}
                  {showBengali ? ` — ${activeItem.proSeriesTipBn}` : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: CHEF'S RECIPES (6 MISTAKES + 9 SECRET RECIPES) */}
      {subView === 'recipes' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="space-y-1 border-b border-slate-100 pb-3">
              <h2 className="text-lg font-semibold text-slate-900">
                Chef’s Recipes — 6 Common Mistakes on Schedule 1 Part I
              </h2>
              {showBengali && (
                <p className="text-xs text-slate-600">
                  ProSeries-এ রিটার্ন প্রস্তুত করার সময় যে ৬টি ভুল সবচেয়ে বেশি হয় এবং তার সঠিক সমাধান।
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CHEFS_MISTAKES.map((m) => (
                <div
                  key={m.number}
                  className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span className="font-mono-tabular text-xs font-semibold text-amber-900">
                      {m.number}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{m.titleEn}</h3>
                  {showBengali && <p className="text-xs font-medium text-amber-900">{m.titleBn}</p>}
                  <p className="text-xs leading-relaxed text-slate-700">{m.ruleEn}</p>
                  {m.exampleEn && (
                    <p className="text-xs italic text-slate-600">Example: {m.exampleEn}</p>
                  )}
                  {showBengali && <p className="text-xs leading-relaxed text-slate-700">{m.ruleBn}</p>}
                  <div className="border-t border-amber-200/80 pt-2 text-xs text-emerald-900">
                    <strong>ProSeries Fix:</strong> {m.proSeriesFixEn}
                    {showBengali ? ` — ${m.proSeriesFixBn}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-slate-900">
                Chef’s Secret Recipes — 9 Most Common Lines in Regular Tax Practice
              </h2>
              {showBengali && (
                <p className="text-xs text-slate-600">
                  বাস্তব ক্লায়েন্টের কাজে সবচেয়ে বেশি ব্যবহৃত Schedule 1 Part I-এর ৯টি লাইন।
                </p>
              )}
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5">Common Line</th>
                    <th className="px-4 py-2.5">What It Usually Means</th>
                    <th className="px-4 py-2.5">Key Form / Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {CHEFS_SECRET_RECIPES.map((row) => (
                    <tr key={row.line}>
                      <td className="px-4 py-2.5 font-mono-tabular font-semibold text-sky-700 whitespace-nowrap">
                        {row.line}
                      </td>
                      <td className="px-4 py-2.5 text-slate-900">
                        <span>{row.meaningEn}</span>
                        {showBengali && (
                          <span className="block text-xs text-slate-500">{row.meaningBn}</span>
                        )}
                      </td>
                      <td className="px-4 py-2.5 font-mono-tabular text-xs text-slate-700">
                        {row.keyForm}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: PRACTICAL INTAKE CHECKLIST */}
      {subView === 'checklist' && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ClipboardCheck className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Practical Schedule 1 Part I Client Review Checklist (2026 1040)
              </h2>
              {showBengali && (
                <p className="text-xs text-slate-600">
                  প্রতিটি রিটার্ন রিভিউয়ের সময় ক্লায়েন্টকে যে ১৭টি প্রশ্ন করে নিশ্চিত হবেন।
                </p>
              )}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Ask Client</th>
                  <th className="px-4 py-3">Possible Schedule 1 Line</th>
                  <th className="px-4 py-3">ProSeries Review Reminder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRACTICAL_CHECKLIST.map((item, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 text-slate-900">
                      <span className="font-medium">{item.askClientEn}</span>
                      {showBengali && (
                        <span className="block pt-0.5 text-xs text-slate-500">
                          {item.askClientBn}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-mono-tabular text-xs font-semibold text-sky-800 whitespace-nowrap">
                      {item.schedule1Line}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">{item.proSeriesNoteEn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 4: LINE 9 & LINE 10 FORMULA SIMULATOR */}
      {subView === 'calculator' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calculator className="h-5 w-5 text-sky-700" aria-hidden="true" />
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Schedule 1 Line 9 &amp; Line 10 Formula Sandbox
                </h2>
                <p className="text-xs text-slate-500">
                  Line 10 = Line 1 + Line 2a + Line 3 + Line 4 + Line 5 + Line 6 + Line 7 + Line 9 (Flows to Form 1040 Line 8)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 1 · Taxable State Refund</span>
                <input
                  type="number"
                  value={l1StateRefund}
                  onChange={(e) => setL1StateRefund(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 2a · Alimony Received (Pre-2019)</span>
                <input
                  type="number"
                  value={l2aAlimony}
                  onChange={(e) => setL2aAlimony(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <div className="space-y-1">
                <span className="font-medium text-amber-800">
                  Line 2b · Divorce Date (Info ONLY — Excluded)
                </span>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 font-mono-tabular text-sm text-amber-900">
                  {l2bDateInfo} (Not added)
                </div>
              </div>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 3 · Business Profit/Loss (Sch C)</span>
                <input
                  type="number"
                  value={l3SchC}
                  onChange={(e) => setL3SchC(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 4 · Form 4797 Gains/Losses</span>
                <input
                  type="number"
                  value={l4Form4797}
                  onChange={(e) => setL4Form4797(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 5 · Schedule E (Rental / K-1)</span>
                <input
                  type="number"
                  value={l5SchE}
                  onChange={(e) => setL5SchE(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 6 · Schedule F (Farm)</span>
                <input
                  type="number"
                  value={l6SchF}
                  onChange={(e) => setL6SchF(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 7 · Unemployment (1099-G)</span>
                <input
                  type="number"
                  value={l7Unemp}
                  onChange={(e) => setL7Unemp(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-amber-800">Line 8a · NOL Deduction (Negative)</span>
                <input
                  type="number"
                  value={l8aNolNeg}
                  onChange={(e) => setL8aNolNeg(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 8b · Gross Gambling Winnings</span>
                <input
                  type="number"
                  value={l8bGambling}
                  onChange={(e) => setL8bGambling(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">Line 8c · Canceled Debt (1099-C)</span>
                <input
                  type="number"
                  value={l8cDebtCancel}
                  onChange={(e) => setL8cDebtCancel(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-amber-800">
                  Line 8d · Foreign Exclusion (Negative)
                </span>
                <input
                  type="number"
                  value={l8dFeieNeg}
                  onChange={(e) => setL8dFeieNeg(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-slate-700">
                  Line 8p · Sec 461(l) Add-Back (Positive)
                </span>
                <input
                  type="number"
                  value={l8pEblAddback}
                  onChange={(e) => setL8pEblAddback(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1">
                <span className="font-medium text-amber-800">
                  Line 8s · Nontaxable Medicaid Back-out (Neg)
                </span>
                <input
                  type="number"
                  value={l8sMedicaidNeg}
                  onChange={(e) => setL8sMedicaidNeg(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>

              <label className="space-y-1 sm:col-span-2">
                <span className="font-medium text-slate-700">
                  Other 8h/8i/8j/8r/8v/8z Items (e.g., Prize / Hobby / Staking / Legal Settlement)
                </span>
                <input
                  type="number"
                  value={l8OtherPos}
                  onChange={(e) => setL8OtherPos(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-5">
            <h2 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">
              Live Roll-Up to Form 1040 Line 8
            </h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-semibold text-slate-900">Schedule 1, Line 9</p>
                  <p className="text-xs text-slate-500">Total Other Income (8a through 8z only)</p>
                </div>
                <span className="font-mono-tabular text-base font-semibold text-slate-900">
                  {fmtCurrency(line9TotalOtherIncome)}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-emerald-300 bg-emerald-50/70 px-4 py-3.5">
                <div>
                  <p className="font-semibold text-emerald-950">Schedule 1, Line 10</p>
                  <p className="text-xs text-emerald-800">Flows directly to Form 1040, Line 8</p>
                </div>
                <span className="font-mono-tabular text-xl font-bold text-emerald-800">
                  {fmtCurrency(line10AdditionalIncome)}
                </span>
              </div>
            </div>

            {showBengali && (
              <p className="text-xs leading-relaxed text-slate-600">
                মনে রাখবেন: Line 9-এ শুধু 8a–8z (ধনাত্মক ও ঋণাত্মক চিহ্নসহ) যোগ হয়। এরপর Line 10 =
                Line 1 + 2a + 3 + 4 + 5 + 6 + 7 + 9 (Line 2b তারিখ হওয়ায় যোগ হয় না) এবং এটি Form 1040
                Line 8-এ যায়।
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
