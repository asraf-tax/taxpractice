import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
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
import {
  PART2_DOCUMENT_TABLE,
  PART2_INTERVIEW_CHECKLIST,
  PART2_OVERVIEW_FACTS,
  PART2_PHASEOUT_PROSERIES_MATRIX,
  PART2_PROSERIES_CHEF_TIP,
  SCHEDULE_1_PART_2_LINES,
} from '../data/schedule1Part2Data';

interface Schedule1Part1ViewProps {
  showBengali: boolean;
  deepLinkIntent?: { part: 'part1' | 'part2'; itemId?: string; nonce: number };
}

type Sch1Part = 'part1' | 'part2';
type Sch1SubView = 'lines' | 'recipes' | 'checklist' | 'calculator';
type Sch1Part2SubView = 'p2-lines' | 'p2-docs' | 'p2-agi';

export default function Schedule1Part1View({
  showBengali,
  deepLinkIntent,
}: Schedule1Part1ViewProps) {
  const [activePart, setActivePart] = useState<Sch1Part>(deepLinkIntent?.part ?? 'part1');
  const [subView, setSubView] = useState<Sch1SubView>('lines');
  const [selectedId, setSelectedId] = useState<string>(
    deepLinkIntent?.part === 'part1' && deepLinkIntent.itemId
      ? deepLinkIntent.itemId
      : 'before-line-1'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Part II State
  const [part2SubView, setPart2SubView] = useState<Sch1Part2SubView>('p2-lines');
  const [selectedPart2Id, setSelectedPart2Id] = useState<string>(
    deepLinkIntent?.part === 'part2' && deepLinkIntent.itemId
      ? deepLinkIntent.itemId
      : 'p2-line-11'
  );
  const [part2Search, setPart2Search] = useState<string>('');

  useEffect(() => {
    if (!deepLinkIntent) return;
    setActivePart(deepLinkIntent.part);
    if (deepLinkIntent.part === 'part1') {
      setSubView('lines');
      setSearchQuery('');
      if (deepLinkIntent.itemId) setSelectedId(deepLinkIntent.itemId);
    } else {
      setPart2SubView('p2-lines');
      setPart2Search('');
      if (deepLinkIntent.itemId) setSelectedPart2Id(deepLinkIntent.itemId);
    }
  }, [deepLinkIntent]);

  // Live Line 26 & AGI Sandbox State (Part II)
  const [grossIncomeInput, setGrossIncomeInput] = useState<number>(85000);
  const [p2L11Educator, setP2L11Educator] = useState<number>(350);
  const [p2L13Hsa, setP2L13Hsa] = useState<number>(1500);
  const [p2L15SeTaxHalf, setP2L15SeTaxHalf] = useState<number>(2120);
  const [p2L16SepSimple, setP2L16SepSimple] = useState<number>(3000);
  const [p2L17SeHealth, setP2L17SeHealth] = useState<number>(4200);
  const [p2L18CdPenalty, setP2L18CdPenalty] = useState<number>(250);
  const [p2L19aAlimonyPaid, setP2L19aAlimonyPaid] = useState<number>(0);
  const [p2L20Ira, setP2L20Ira] = useState<number>(0);
  const [p2L21StudentLoan, setP2L21StudentLoan] = useState<number>(1800);
  const [p2L24Other, setP2L24Other] = useState<number>(0);

  const line25OtherTotal = p2L24Other;
  const line26TotalAdjustments =
    p2L11Educator +
    p2L13Hsa +
    p2L15SeTaxHalf +
    p2L16SepSimple +
    p2L17SeHealth +
    p2L18CdPenalty +
    p2L19aAlimonyPaid +
    p2L20Ira +
    p2L21StudentLoan +
    line25OtherTotal;
  const calculatedAgi = Math.max(0, grossIncomeInput - line26TotalAdjustments);

  // Live Line 9 & Line 10 Sandbox State (Part I)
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
    const q = searchQuery.trim().toLowerCase().replace(/[–—]/g, '-');
    if (!q) return SCHEDULE_1_LINES;
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return SCHEDULE_1_LINES.filter(
      (item) =>
        norm(item.lineNumber).includes(q) ||
        norm(item.titleEn).includes(q) ||
        norm(item.titleBn).includes(q) ||
        norm(item.shortHookEn).includes(q) ||
        item.whatThisMeansEn.some((w) => norm(w).includes(q)) ||
        (item.termNotes?.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        ) ??
          false)
    );
  }, [searchQuery]);

  const filteredPart2Lines = useMemo(() => {
    const q = part2Search.trim().toLowerCase().replace(/[–—]/g, '-');
    if (!q) return SCHEDULE_1_PART_2_LINES;
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return SCHEDULE_1_PART_2_LINES.filter(
      (item) =>
        norm(item.lineNumber).includes(q) ||
        norm(item.titleEn).includes(q) ||
        norm(item.titleBn).includes(q) ||
        norm(item.shortHookEn).includes(q) ||
        item.commonDocsEn.some((d) => norm(d).includes(q)) ||
        item.keyRulesEn.some((r) => norm(r).includes(q)) ||
        (item.subItems?.some(
          (s) => norm(s.subLine).includes(q) || norm(s.descriptionEn).includes(q)
        ) ??
          false) ||
        (item.termNotes?.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        ) ??
          false) ||
        (item.highPriorityTag ? norm(item.highPriorityTag).includes(q) : false) ||
        (item.phaseOutSingleEn ? norm(item.phaseOutSingleEn).includes(q) : false) ||
        (item.phaseOutJointEn ? norm(item.phaseOutJointEn).includes(q) : false) ||
        (item.proSeriesCommandEn ? norm(item.proSeriesCommandEn).includes(q) : false) ||
        (item.specialTable
          ? norm(item.specialTable.titleEn).includes(q) ||
            item.specialTable.rows.some((r) => r.some((c) => norm(c).includes(q)))
          : false)
    );
  }, [part2Search]);

  const activeItem =
    SCHEDULE_1_LINES.find((i) => i.id === selectedId) || filteredLines[0] || SCHEDULE_1_LINES[0];

  const activePart2Item =
    SCHEDULE_1_PART_2_LINES.find((i) => i.id === selectedPart2Id) ||
    filteredPart2Lines[0] ||
    SCHEDULE_1_PART_2_LINES[0];

  const fmtCurrency = (val: number) =>
    val < 0 ? `-$${Math.abs(val).toLocaleString()}` : `$${val.toLocaleString()}`;

  return (
    <div className="space-y-6">
      {/* Header + Top Part I / Part II Switcher */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-wide text-slate-500">
              {activePart === 'part1'
                ? 'Schedule 1 Part I · Additional Income (Tax Year 2026) · Flows to Form 1040 Line 8'
                : 'Schedule 1 Part II · Adjustments to Income (Tax Year 2026) · Flows to Form 1040 Line 10'}
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
              {activePart === 'part1'
                ? 'Schedule 1, Part I — Complete Line-by-Line Study Guide'
                : 'Schedule 1, Part II — Adjustments to Income (Above-the-Line)'}
            </h1>
            {showBengali && (
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                {activePart === 'part1'
                  ? 'Schedule 1 Part I (Before Line 1 থেকে Line 10) বিস্তারিত ও কুইক গাইড, ২০২৬ সালের নতুন নিয়ম, ক্লায়েন্ট চেকলিস্ট ও Chef’s Recipes একসাথে—যা শেষে Form 1040-এর Line 8-এ যায়।'
                  : 'Schedule 1 Part II (Line 11 থেকে Line 26) সম্পূর্ণ গাইড, ডকুমেন্ট তালিকা, ৯টি ক্লায়েন্ট প্রশ্ন ও লাইভ AGI (Line 10) সিমুলেটর—যা Gross Income কমিয়ে AGI বের করে।'}
              </p>
            )}
          </div>

          {/* Primary Part I vs Part II Selector */}
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1 w-fit shrink-0">
            <button
              type="button"
              onClick={() => setActivePart('part1')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activePart === 'part1'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
              }`}
            >
              Part I: Additional Income (L1–10)
            </button>
            <button
              type="button"
              onClick={() => setActivePart('part2')}
              className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                activePart === 'part2'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-700 hover:bg-white/70 hover:text-slate-900'
              }`}
            >
              Part II: Adjustments (L11–26)
            </button>
          </div>
        </div>

        {/* Sub-view Switcher */}
        {activePart === 'part1' ? (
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
        ) : (
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 w-fit">
            {(
              [
                { id: 'p2-lines', label: 'Lines 11–26 & 24a–24z' },
                { id: 'p2-docs', label: '2026 Phase-Outs, F6 Input & Docs' },
                { id: 'p2-agi', label: 'Line 26 → AGI Simulator' },
              ] as { id: Sch1Part2SubView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPart2SubView(tab.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  part2SubView === tab.id
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PART I VIEWS */}
      {activePart === 'part1' && (
        <>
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

            {/* Key Terms & Concepts Explained (Part I) */}
            {activeItem.termNotes && activeItem.termNotes.length > 0 && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
                  <BookOpen className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                  <span>
                    Key Terms &amp; Concepts Clarified
                    {showBengali ? ' (এই লাইনের মূল শব্দ ও ধারণার সহজ ব্যাখ্যা)' : ''}
                  </span>
                </div>
                <div className="space-y-2">
                  {activeItem.termNotes.map((note) => (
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
        </>
      )}

      {/* PART II VIEWS: ADJUSTMENTS TO INCOME (LINES 11-26 -> FORM 1040 LINE 10) */}
      {activePart === 'part2' && (
        <div className="space-y-6">
          {/* Above-the-Line Concept & Why Adjustments Matter Banner */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-sky-900">
                Above-the-Line Deductions · Core AGI Formula
              </p>
              <span className="font-mono-tabular text-xs font-semibold text-emerald-800">
                Schedule 1 Line 26 &rarr; Form 1040 Line 10
              </span>
            </div>
            <p className="font-mono-tabular text-sm font-semibold text-slate-900">
              {PART2_OVERVIEW_FACTS.formulaEn}
            </p>
            <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-700 md:grid-cols-3 list-disc pl-4">
              {PART2_OVERVIEW_FACTS.whyItMattersEn.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
            {showBengali && (
              <p className="border-t border-sky-200/70 pt-2 text-xs leading-relaxed text-slate-700">
                {PART2_OVERVIEW_FACTS.whyItMattersBn}
              </p>
            )}
          </div>

          {/* High-Impact Quick-Jump Strip: Self-Employed Trio (Lines 15->16->17) + IRA/Roth (Line 20) */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-emerald-950">
                High-Priority Adjustments · Self-Employed Trio (15 &rarr; 16 &rarr; 17) &amp; Line 20 Trad/Roth IRA
              </p>
              {showBengali && (
                <span className="text-[11px] font-medium text-emerald-800">
                  সবচেয়ে গুরুত্বপূর্ণ ধাপসমূহ — ক্লিক করে সরাসরি দেখুন
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'p2-line-15', label: '1. Line 15 · Deductible Part of SE Tax' },
                { id: 'p2-line-16', label: '2. Line 16 · SEP, SIMPLE & Qualified Plans' },
                { id: 'p2-line-17', label: '3. Line 17 · SE Health Insurance' },
                { id: 'p2-line-20', label: 'Line 20 · IRA Deduction (Trad & Roth)' },
              ].map((btn) => {
                const active = part2SubView === 'p2-lines' && activePart2Item.id === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => {
                      setPart2SubView('p2-lines');
                      setSelectedPart2Id(btn.id);
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-emerald-300 bg-white text-emerald-900 hover:bg-emerald-100/70'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* VIEW 1 (PART II): LINES 11-26 EXPLORER */}
          {part2SubView === 'p2-lines' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <aside className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 lg:col-span-4 lg:sticky lg:top-4">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={part2Search}
                    onChange={(e) => setPart2Search(e.target.value)}
                    placeholder="Search Line 15, Solo 401k, Roth, 7206, 8606..."
                    aria-label="Search Schedule 1 Part II lines"
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  />
                </div>

                <div className="max-h-[620px] space-y-1 overflow-y-auto pr-1">
                  {filteredPart2Lines.map((item) => {
                    const isSelected = item.id === activePart2Item.id;
                    const isPriority = Boolean(item.highPriorityTag);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedPart2Id(item.id)}
                        className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                          isSelected
                            ? isPriority
                              ? 'border-emerald-600 bg-emerald-50/70'
                              : 'border-sky-500 bg-sky-50/70'
                            : isPriority
                            ? 'border-emerald-200/80 bg-emerald-50/25 hover:border-emerald-300 hover:bg-emerald-50/50'
                            : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-tabular text-xs font-semibold ${
                              isPriority ? 'text-emerald-800' : 'text-sky-700'
                            }`}
                          >
                            {item.lineNumber}
                          </span>
                          <span
                            className={`text-[11px] font-medium ${
                              isPriority ? 'text-emerald-700 font-semibold' : 'text-slate-500'
                            }`}
                          >
                            {item.highPriorityTag ?? item.category}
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

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 lg:col-span-8">
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-sm font-semibold text-sky-700">
                      Schedule 1, Part II · {activePart2Item.lineNumber}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                      {activePart2Item.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                    {activePart2Item.titleEn}
                  </h2>
                  {showBengali && (
                    <p className="text-sm font-medium text-sky-700">{activePart2Item.titleBn}</p>
                  )}
                </div>

                {/* Quick Recall Hook */}
                <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-900">
                    <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Quick Recall &amp; ProSeries Rule</span>
                  </div>
                  <p className="text-sm font-medium text-slate-900">{activePart2Item.shortHookEn}</p>
                  {showBengali && (
                    <p className="text-sm text-slate-700">{activePart2Item.shortHookBn}</p>
                  )}
                </div>

                {/* Who Qualifies */}
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">Who Qualifies</h3>
                  <ul className="space-y-1 text-sm text-slate-700 list-disc pl-5">
                    {activePart2Item.whoQualifiesEn.map((q, idx) => (
                      <li key={idx}>{q}</li>
                    ))}
                  </ul>
                  {showBengali && (
                    <p className="text-xs leading-relaxed text-slate-600">
                      <strong className="text-slate-900">যোগ্যতা: </strong>
                      {activePart2Item.whoQualifiesBn}
                    </p>
                  )}
                </div>

                {/* Key Rules */}
                <div className="space-y-2.5">
                  <h3 className="text-sm font-semibold text-slate-900">Key Rules &amp; Limits</h3>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700 list-disc pl-5">
                    {activePart2Item.keyRulesEn.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  {showBengali && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-700">
                      <strong className="text-slate-900">সহজ বাংলা ব্যাখ্যা: </strong>
                      {activePart2Item.keyRulesBn}
                    </div>
                  )}
                </div>

                {/* Key Terms & Concepts Explained (Part II) */}
                {activePart2Item.termNotes && activePart2Item.termNotes.length > 0 && (
                  <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
                      <BookOpen className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                      <span>
                        Key Terms &amp; Concepts Clarified
                        {showBengali ? ' (এই সেকশনের জটিল শব্দ ও ধারণার সহজ ব্যাখ্যা)' : ''}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {activePart2Item.termNotes.map((note) => (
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

                {/* Special Breakdown / Comparison Table (Lines 15-17 SE Trio & Line 20 Trad vs Roth IRA) */}
                {activePart2Item.specialTable && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {activePart2Item.specialTable.titleEn}
                      </h3>
                      {showBengali && activePart2Item.specialTable.titleBn && (
                        <span className="text-xs font-medium text-sky-700">
                          {activePart2Item.specialTable.titleBn}
                        </span>
                      )}
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-slate-200">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                          <tr>
                            {activePart2Item.specialTable.headers.map((h) => (
                              <th key={h} className="px-4 py-2.5">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {activePart2Item.specialTable.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-2.5 ${
                                    cIdx === 0
                                      ? 'font-medium text-slate-900'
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

                {/* Sub-Items Table (for 19a-19c & 24a-24z) */}
                {activePart2Item.subItems && (
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-4 py-2.5">Sub-Line</th>
                          <th className="px-4 py-2.5">Official 2026 Schedule 1 Item</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {activePart2Item.subItems.map((sub) => (
                          <tr key={sub.subLine}>
                            <td className="px-4 py-2.5 font-mono-tabular font-semibold text-sky-700 whitespace-nowrap">
                              {sub.subLine}
                            </td>
                            <td className="px-4 py-2.5 text-slate-900">
                              <span>{sub.descriptionEn}</span>
                              {showBengali && (
                                <span className="block text-xs text-slate-500">
                                  {sub.descriptionBn}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Example */}
                {activePart2Item.exampleEn && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                    <p className="text-xs font-semibold text-emerald-900">Practical Example</p>
                    <p className="text-sm leading-relaxed text-slate-900">
                      {activePart2Item.exampleEn}
                    </p>
                    {showBengali && activePart2Item.exampleBn && (
                      <p className="text-sm leading-relaxed text-slate-700">
                        {activePart2Item.exampleBn}
                      </p>
                    )}
                  </div>
                )}

                {/* Common Documents & ProSeries Tip */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                      <FileText className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>Common Documents</span>
                    </div>
                    <ul className="space-y-1 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                      {activePart2Item.commonDocsEn.map((doc, idx) => (
                        <li key={idx}>{doc}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span>Preparer &amp; ProSeries Reminder</span>
                    </div>
                    {activePart2Item.proSeriesCommandEn && (
                      <p className="rounded-md border border-sky-200 bg-sky-50/80 px-2.5 py-1.5 font-mono-tabular text-[11px] font-semibold text-sky-900">
                        {activePart2Item.proSeriesCommandEn}
                      </p>
                    )}
                    <p className="text-xs leading-relaxed text-slate-800">
                      {activePart2Item.proSeriesTipEn}
                    </p>
                    {showBengali && (
                      <p className="text-xs leading-relaxed text-slate-600">
                        {activePart2Item.proSeriesTipBn}
                      </p>
                    )}
                    {(activePart2Item.phaseOutSingleEn || activePart2Item.phaseOutJointEn) && (
                      <p className="border-t border-slate-200 pt-2 text-[11px] text-slate-700">
                        <strong>2026 MAGI Phase-out:</strong> Single:{' '}
                        <span className="font-mono-tabular">{activePart2Item.phaseOutSingleEn}</span> · Joint:{' '}
                        <span className="font-mono-tabular">{activePart2Item.phaseOutJointEn}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2 (PART II): PHASE-OUTS, F6 PROSERIES MATRIX, DOCS & 9 INTAKE QUESTIONS */}
          {part2SubView === 'p2-docs' && (
            <div className="space-y-6">
              {/* 2026 Schedule 1 Part II Master Phase-Out, Conditions & ProSeries F6 Table */}
              <div className="rounded-xl border border-sky-200 bg-white p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      2026 Schedule 1 Part II: Phase-Outs, Conditions &amp; ProSeries F6 Input
                    </h2>
                    {showBengali && (
                      <p className="text-xs text-slate-600 mt-0.5">
                        ২০২৬ সালের কোন লাইনে কত আয়সীমা (Phase-Out), কঠোর শর্ত ও ProSeries F6 শর্টকাটে কোথায় ইনপুট দেবেন তার সম্পূর্ণ চার্ট।
                      </p>
                    )}
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-sky-800">
                    Press F6 Quick-Jump Guide
                  </span>
                </div>

                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-3.5 py-2.5">Line</th>
                        <th className="px-3.5 py-2.5">Tax Break Item</th>
                        <th className="px-3.5 py-2.5">2026 Phase-Out (Single)</th>
                        <th className="px-3.5 py-2.5">2026 Phase-Out (Joint)</th>
                        <th className="px-3.5 py-2.5">Hard Restrictions / Conditions</th>
                        <th className="px-3.5 py-2.5">ProSeries F6 Command &amp; Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {PART2_PHASEOUT_PROSERIES_MATRIX.map((row) => (
                        <tr key={row.line}>
                          <td className="px-3.5 py-2.5 font-mono-tabular text-xs font-semibold text-sky-700 whitespace-nowrap">
                            {row.line}
                          </td>
                          <td className="px-3.5 py-2.5 text-slate-900">
                            <span className="font-medium">{row.itemEn}</span>
                            {showBengali && (
                              <span className="block text-[11px] text-slate-500">{row.itemBn}</span>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono-tabular text-xs text-slate-800">
                            {row.phaseOutSingleEn}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono-tabular text-xs text-slate-800">
                            {row.phaseOutJointEn}
                          </td>
                          <td className="px-3.5 py-2.5 text-xs text-slate-700">
                            <span>{row.hardConditionsEn}</span>
                            {showBengali && (
                              <span className="block pt-0.5 text-[11px] text-slate-500">
                                {row.hardConditionsBn}
                              </span>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 font-mono-tabular text-[11px] font-medium text-emerald-900 bg-emerald-50/35">
                            {row.proSeriesCommandEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Chef's Insight: ProSeries Pro-Tip for Phase-Outs */}
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-950">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{PART2_PROSERIES_CHEF_TIP.titleEn}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-900">
                    {PART2_PROSERIES_CHEF_TIP.bodyEn}
                  </p>
                  {showBengali && (
                    <p className="text-xs leading-relaxed text-slate-700">
                      {PART2_PROSERIES_CHEF_TIP.bodyBn}
                    </p>
                  )}
                </div>
              </div>

              {/* Self-Employed Trio Deep-Dive Map (Lines 15 -> 16 -> 17) */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-semibold text-emerald-950">
                      Self-Employed Trio (Schedule C / F / 1065 Partner) — Exact Calculation Sequence!
                    </h2>
                    {showBengali && (
                      <p className="text-xs text-emerald-900 mt-0.5">
                        স্ব-কর্মসংস্থিত ক্লায়েন্টের জন্য Line 15 &rarr; Line 16 &rarr; Line 17 ঠিক এই ধারাবাহিকতায় হিসাব হয়; একটা ভুল হলে পরেরগুলো এবং Form 8995 (QBI) ভুল হয়ে যায়!
                      </p>
                    )}
                  </div>
                  <span className="font-mono-tabular text-xs font-semibold text-emerald-800">
                    Order: L15 &rarr; L16 &rarr; L17 &rarr; QBI
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setPart2SubView('p2-lines');
                      setSelectedPart2Id('p2-line-15');
                    }}
                    className="rounded-lg border border-emerald-200 bg-white p-3.5 text-left hover:border-emerald-500 transition-colors space-y-1"
                  >
                    <p className="font-mono-tabular font-bold text-emerald-800">STEP 1 · Line 15</p>
                    <p className="font-semibold text-slate-900">50% Deductible SE Tax</p>
                    <p className="text-slate-600 leading-relaxed">
                      Auto 50% of Schedule SE (15.3% on 92.35% profit; $184,500 SS cap). Excludes 0.9% Addl Medicare. Subtracts FIRST before L16 &amp; L17!
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPart2SubView('p2-lines');
                      setSelectedPart2Id('p2-line-16');
                    }}
                    className="rounded-lg border border-emerald-200 bg-white p-3.5 text-left hover:border-emerald-500 transition-colors space-y-1"
                  >
                    <p className="font-mono-tabular font-bold text-emerald-800">STEP 2 · Line 16</p>
                    <p className="font-semibold text-slate-900">SEP / SIMPLE / Solo 401(k)</p>
                    <p className="text-slate-600 leading-relaxed">
                      2026 max $72,000 ($80k 50+ / $83,250 ages 60–63). Employer 20% calculates AFTER Line 15; Line 16 then lowers profit ceiling for Line 17!
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setPart2SubView('p2-lines');
                      setSelectedPart2Id('p2-line-17');
                    }}
                    className="rounded-lg border border-emerald-200 bg-white p-3.5 text-left hover:border-emerald-500 transition-colors space-y-1"
                  >
                    <p className="font-mono-tabular font-bold text-emerald-800">STEP 3 · Line 17</p>
                    <p className="font-semibold text-slate-900">SE Health Insurance (Form 7206)</p>
                    <p className="text-slate-600 leading-relaxed">
                      Capped at remaining profit (Net &minus; L15 &minus; L16). No subsidized spouse-plan months; runs Form 1095-A / Form 8962 iterative loop.
                    </p>
                  </button>
                </div>
              </div>

              {/* Document Mapping Table */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  Adjustments to Income — Document Quick Reference Table
                </h2>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Line</th>
                        <th className="px-4 py-3">Adjustment</th>
                        <th className="px-4 py-3">Common Document</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {PART2_DOCUMENT_TABLE.map((row) => (
                        <tr key={row.line}>
                          <td className="px-4 py-2.5 font-mono-tabular text-xs font-semibold text-sky-700 whitespace-nowrap">
                            {row.line}
                          </td>
                          <td className="px-4 py-2.5 text-slate-900">
                            <span className="font-medium">{row.adjustmentEn}</span>
                            {showBengali && (
                              <span className="block text-xs text-slate-500">
                                {row.adjustmentBn}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2.5 text-xs font-medium text-slate-700">
                            {row.commonDocument}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Client Interview 9 Questions */}
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <ClipboardCheck className="h-5 w-5 text-sky-700" aria-hidden="true" />
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                      Client Interview Questions (9 Essential Adjustment Checks)
                    </h2>
                    {showBengali && (
                      <p className="text-xs text-slate-600">
                        প্রতিটি ক্লায়েন্টকে ইনটেক বা রিভিউয়ের সময় যে ৯টি প্রশ্ন করে অ্যাডজাস্টমেন্ট খুঁজে বের করবেন।
                      </p>
                    )}
                  </div>
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Ask the Client</th>
                        <th className="px-4 py-3">Schedule 1 Line</th>
                        <th className="px-4 py-3">Document / Verification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {PART2_INTERVIEW_CHECKLIST.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 text-slate-900">
                            <span className="font-medium">{item.questionEn}</span>
                            {showBengali && (
                              <span className="block pt-0.5 text-xs text-slate-500">
                                {item.questionBn}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 font-mono-tabular text-xs font-semibold text-sky-800 whitespace-nowrap">
                            {item.lineRef}
                          </td>
                          <td className="px-4 py-3 text-xs text-slate-700">
                            {item.whatToCollectEn}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 3 (PART II): LIVE LINE 26 -> FORM 1040 LINE 10 -> AGI SIMULATOR */}
          {part2SubView === 'p2-agi' && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-7">
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Calculator className="h-5 w-5 text-sky-700" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      Schedule 1 Line 26 &amp; Form 1040 AGI Sandbox
                    </h2>
                    <p className="text-xs text-slate-500">
                      Gross Income (1040 Line 9) &minus; Schedule 1 Line 26 (&rarr; 1040 Line 10) = Form 1040 Line 11 (AGI)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                  <label className="space-y-1 sm:col-span-2">
                    <span className="font-semibold text-slate-900">
                      Form 1040 Line 9 · Total Gross Income (Before Adjustments)
                    </span>
                    <input
                      type="number"
                      value={grossIncomeInput}
                      onChange={(e) => setGrossIncomeInput(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-sky-300 bg-sky-50/40 px-3 py-2 font-mono-tabular text-sm font-semibold text-slate-900"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">
                      Line 11 · Educator Expenses{' '}
                      <span className="text-[11px] font-normal text-slate-500">
                        (2026 max $350 / $700 MFJ · Pre-K–12; excess &rarr; Sch A)
                      </span>
                    </span>
                    <input
                      type="number"
                      value={p2L11Educator}
                      onChange={(e) => setP2L11Educator(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 13 · HSA Deduction (8889)</span>
                    <input
                      type="number"
                      value={p2L13Hsa}
                      onChange={(e) => setP2L13Hsa(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 15 · Deductible Part of SE Tax</span>
                    <input
                      type="number"
                      value={p2L15SeTaxHalf}
                      onChange={(e) => setP2L15SeTaxHalf(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 16 · Self-Employed SEP, SIMPLE &amp; Qualified Plans</span>
                    <input
                      type="number"
                      value={p2L16SepSimple}
                      onChange={(e) => setP2L16SepSimple(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 17 · Self-Employed Health Insurance</span>
                    <input
                      type="number"
                      value={p2L17SeHealth}
                      onChange={(e) => setP2L17SeHealth(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 18 · Penalty on Early Withdrawal of Savings</span>
                    <input
                      type="number"
                      value={p2L18CdPenalty}
                      onChange={(e) => setP2L18CdPenalty(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 19a · Alimony Paid (Pre-2019)</span>
                    <input
                      type="number"
                      value={p2L19aAlimonyPaid}
                      onChange={(e) => setP2L19aAlimonyPaid(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 20 · IRA Deduction</span>
                    <input
                      type="number"
                      value={p2L20Ira}
                      onChange={(e) => setP2L20Ira(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 21 · Student Loan Interest (1098-E)</span>
                    <input
                      type="number"
                      value={p2L21StudentLoan}
                      onChange={(e) => setP2L21StudentLoan(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="font-medium text-slate-700">Line 25 · Other (24a–24z Total)</span>
                    <input
                      type="number"
                      value={p2L24Other}
                      onChange={(e) => setP2L24Other(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono-tabular text-sm"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-5">
                <h2 className="text-base font-semibold text-slate-900 border-b border-slate-100 pb-3">
                  Live Roll-Up to Form 1040 Line 10 &amp; Line 11 (AGI)
                </h2>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                    <div>
                      <p className="font-semibold text-slate-900">Schedule 1, Line 25</p>
                      <p className="text-xs text-slate-500">Total Other Adjustments (24a–24z)</p>
                    </div>
                    <span className="font-mono-tabular text-base font-semibold text-slate-900">
                      {fmtCurrency(line25OtherTotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-sky-300 bg-sky-50/70 px-4 py-3">
                    <div>
                      <p className="font-semibold text-sky-950">Schedule 1, Line 26</p>
                      <p className="text-xs text-sky-800">Flows to Form 1040 Line 10 (Adjustments)</p>
                    </div>
                    <span className="font-mono-tabular text-lg font-bold text-sky-800">
                      &minus;{fmtCurrency(line26TotalAdjustments)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-emerald-300 bg-emerald-50/70 px-4 py-3.5">
                    <div>
                      <p className="font-semibold text-emerald-950">Form 1040, Line 11 (AGI)</p>
                      <p className="text-xs text-emerald-800">Gross Income &minus; Line 10 Adjustments</p>
                    </div>
                    <span className="font-mono-tabular text-xl font-bold text-emerald-800">
                      {fmtCurrency(calculatedAgi)}
                    </span>
                  </div>
                </div>

                {showBengali && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    মনে রাখবেন: Line 19b (প্রাপকের SSN) ও Line 19c (চুক্তির তারিখ) এবং Line 22 (Reserved)
                    যোগফলে আসে না। Line 11–23 + Line 25 মিলে Schedule 1 Line 26 হয় এবং তা Form 1040
                    Line 10-এ গিয়ে মোট আয় কমিয়ে AGI বের করে।
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
