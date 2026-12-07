import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  GitBranch,
  Lightbulb,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ALL_FORM_1099S,
  FORM_1099_CATEGORIES,
  FORM_1099_INTERCONNECTION_MATRIX,
  FORM_1099_ROUTER_TRIGGERS,
  Form1099CategoryId,
} from '../data/form1099Data';

interface Form1099ExplorerViewProps {
  showBengali: boolean;
  onJumpToSchedule: (scheduleId: string) => void;
  itemIntent?: { itemId?: string; nonce: number };
}

type CategoryFilter = 'all' | Form1099CategoryId;
type SubView1099 = 'explorer' | 'connections' | 'router';

const ROUTER_CATEGORIES_1099 = [
  'Business, Gig & Apps',
  'Investments, Crypto & Real Estate',
  'Distress, Debt & Gov',
  'Retirement, Health & College',
] as const;

export default function Form1099ExplorerView({
  showBengali,
  onJumpToSchedule,
  itemIntent,
}: Form1099ExplorerViewProps) {
  const [subView, setSubView] = useState<SubView1099>('explorer');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(itemIntent?.itemId ?? 'f1099-nec');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTriggerIds, setActiveTriggerIds] = useState<string[]>([
    'r1099-gig',
    'r1099-stocks-crypto',
  ]);
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (itemIntent?.itemId) {
      setSubView('explorer');
      setCategoryFilter('all');
      setSearchQuery('');
      setSelectedId(itemIntent.itemId);
    }
  }, [itemIntent]);

  const formById = useMemo(() => {
    const map = new Map<string, (typeof ALL_FORM_1099S)[number]>();
    for (const f of ALL_FORM_1099S) {
      map.set(f.id, f);
    }
    return map;
  }, []);

  const countByCategory = useMemo(() => {
    const counts: Record<Form1099CategoryId, number> = {
      'business-payments': 0,
      'investments-property': 0,
      'gov-debt-distress': 0,
      'retirement-benefits': 0,
      'health-edu-insurance': 0,
    };
    for (const item of ALL_FORM_1099S) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredForms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/[–—]/g, '-');
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return ALL_FORM_1099S.filter((item) => {
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        norm(item.code).includes(q) ||
        norm(item.officialTitleEn).includes(q) ||
        norm(item.titleBn).includes(q) ||
        norm(item.threshold2026En).includes(q) ||
        norm(item.primaryDestLabel).includes(q) ||
        norm(item.purposeEn).includes(q) ||
        norm(item.purposeBn).includes(q) ||
        item.supportingForms.some((f) => norm(f).includes(q)) ||
        item.keyBoxes.some(
          (b) =>
            norm(b.box).includes(q) ||
            norm(b.boxNameEn).includes(q) ||
            norm(b.destinationLine).includes(q) ||
            norm(b.ruleEn).includes(q)
        ) ||
        item.termNotes.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        )
      );
    });
  }, [categoryFilter, searchQuery]);

  const activeForm =
    formById.get(selectedId) || filteredForms[0] || ALL_FORM_1099S[0];

  const activeCategoryMeta =
    categoryFilter === 'all'
      ? null
      : FORM_1099_CATEGORIES.find((c) => c.id === categoryFilter) ?? null;

  const jumpToForm1099 = (id: string) => {
    if (!formById.has(id)) return;
    setCategoryFilter('all');
    setSearchQuery('');
    setSelectedId(id);
    setSubView('explorer');
    window.setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const toggleTrigger = (id: string) => {
    setActiveTriggerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const routerComputation = useMemo(() => {
    const activeTriggers = FORM_1099_ROUTER_TRIGGERS.filter((t) =>
      activeTriggerIds.includes(t.id)
    );
    const formIds = new Set<string>();
    const supporting = new Set<string>();
    const schIds = new Set<string>();
    const lines = new Set<string>();

    for (const trig of activeTriggers) {
      trig.forms1099Triggered.forEach((fid) => formIds.add(fid));
      trig.supportingForms.forEach((sf) => supporting.add(sf));
      trig.schedulesTriggered.forEach((sid) => schIds.add(sid));
      trig.lines1040.forEach((ln) => lines.add(ln));
    }

    const forms = ALL_FORM_1099S.filter((f) => formIds.has(f.id));
    return {
      activeTriggers,
      forms,
      supportingForms: Array.from(supporting),
      scheduleIds: Array.from(schIds),
      lines1040: Array.from(lines),
    };
  }, [activeTriggerIds]);

  return (
    <div className="space-y-5" ref={detailRef}>
      {/* Sub-view Bar for Information Returns (1099s) */}
      <section className="rounded-xl border border-indigo-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-900">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                Information Returns Hub · 22 Official 1099s + SSA &amp; RRB
              </span>
            </div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              All Form 1099s: Deep Guide, Connections &amp; Router
            </h2>
            {showBengali && (
              <p className="text-xs leading-relaxed text-slate-600">
                এখানে শুধু সব ২৪টি Form 1099 (২২টি অফিশিয়াল + SSA/RRB)-এর জন্য আলাদা বক্স-বাই-বক্স
                বিশ্লেষণ, তাদের নিজস্ব <strong>Interconnection &amp; Flow Matrix</strong> এবং লাইভ{' '}
                <strong>Interactive 1099 Router</strong> দেওয়া হয়েছে।
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSubView('explorer')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                subView === 'explorer'
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Deep Box Explorer (24 Forms)
            </button>
            <button
              type="button"
              onClick={() => setSubView('connections')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                subView === 'connections'
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              1099 Interconnection &amp; Flow Matrix
            </button>
            <button
              type="button"
              onClick={() => setSubView('router')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                subView === 'router'
                  ? 'border-indigo-700 bg-indigo-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Calculator className="h-3.5 w-3.5" />
              Interactive 1099 Router
            </button>
          </div>
        </div>
      </section>

      {/* SUB-VIEW 1: DEEP BOX-BY-BOX EXPLORER */}
      {subView === 'explorer' && (
        <div className="space-y-5">
          {/* Category Filters & Search */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter('all')}
                  className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    categoryFilter === 'all'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  All ({ALL_FORM_1099S.length})
                </button>
                {FORM_1099_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategoryFilter(c.id)}
                    className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      categoryFilter === c.id
                        ? 'border-indigo-700 bg-indigo-700 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {c.labelEn.replace(/^\d+\.\s*/, '')} ({countByCategory[c.id]})
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 1099-DA, 1099-A, Box 7..."
                  aria-label="Search Form 1099s"
                  className="min-h-[38px] w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20"
                />
              </div>
            </div>

            {activeCategoryMeta && (
              <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3.5 py-2.5 text-xs text-slate-700">
                <p className="font-semibold text-indigo-950">{activeCategoryMeta.labelEn}</p>
                <p className="mt-0.5">{activeCategoryMeta.summaryEn}</p>
                {showBengali && (
                  <p className="mt-1 text-slate-600">{activeCategoryMeta.summaryBn}</p>
                )}
              </div>
            )}
          </section>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Selector */}
            <aside className="lg:col-span-4">
              <div className="sticky top-4 space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Select Form ({filteredForms.length})
                  </h3>
                  {(categoryFilter !== 'all' || searchQuery) && (
                    <button
                      type="button"
                      onClick={() => {
                        setCategoryFilter('all');
                        setSearchQuery('');
                      }}
                      className="text-xs font-medium text-indigo-700 hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {filteredForms.length === 0 ? (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No 1099 forms matched "{searchQuery}".
                  </p>
                ) : (
                  <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
                    {filteredForms.map((item) => {
                      const isSelected = activeForm.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`w-full rounded-lg border p-3 text-left transition-colors ${
                            isSelected
                              ? 'border-indigo-600 bg-indigo-50/80 ring-1 ring-indigo-600'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-display text-sm font-bold ${
                                isSelected ? 'text-indigo-950' : 'text-slate-900'
                              }`}
                            >
                              {item.code}
                            </span>
                            <span
                              className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                                item.isOfficial1099Series
                                  ? 'border-slate-200 bg-white text-slate-600'
                                  : 'border-indigo-200 bg-indigo-50 text-indigo-800'
                              }`}
                            >
                              {item.isOfficial1099Series ? '1099 Series' : 'Benefit Stmt'}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-800">
                            {item.officialTitleEn}
                          </p>
                          {showBengali && (
                            <p className="mt-0.5 text-xs text-slate-600">{item.titleBn}</p>
                          )}
                          <p className="mt-1.5 font-mono-tabular text-[11px] font-medium text-indigo-700">
                            {item.primaryDestLabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </aside>

            {/* Right Detail Panel */}
            <div className="space-y-5 lg:col-span-8">
              {/* Header & Purpose */}
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2.5 py-1 font-display text-xs font-bold text-white">
                      {activeForm.code}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {activeForm.categoryLabelEn}
                    </span>
                  </div>
                  <span className="rounded-md border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-mono-tabular text-xs font-semibold text-indigo-900">
                    → {activeForm.primaryDestLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {activeForm.officialTitleEn}
                </h3>
                {showBengali && (
                  <p className="mt-1 text-base font-medium text-indigo-800">
                    {activeForm.titleBn}
                  </p>
                )}

                <p className="mt-2 font-mono-tabular text-xs text-slate-500">
                  Authority: {activeForm.ircAuthority}
                </p>

                {/* 2026 Trigger Threshold Bar */}
                <div className="mt-4 rounded-lg border border-sky-200 bg-sky-50/60 p-3 text-xs">
                  <div className="font-bold text-sky-950">
                    2026 Issuer Trigger / Reporting Rule: {activeForm.threshold2026En}
                  </div>
                  {showBengali && (
                    <p className="mt-1 text-sky-900">{activeForm.threshold2026Bn}</p>
                  )}
                </div>

                <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                  <p className="text-sm leading-relaxed text-slate-800">
                    {activeForm.purposeEn}
                  </p>
                  {showBengali && (
                    <p className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                      {activeForm.purposeBn}
                    </p>
                  )}
                </div>

                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs">
                  <div className="flex items-start gap-2 font-semibold text-slate-900">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>When a Taxpayer Receives It: {activeForm.whenReceivedEn}</span>
                  </div>
                  {showBengali && (
                    <p className="mt-1 pl-6 text-slate-600">{activeForm.whenReceivedBn}</p>
                  )}
                </div>
              </article>

              {/* Connections to 14 Schedules & Form 1040 */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-sky-700" />
                  <h4 className="font-display text-base font-bold text-slate-900">
                    Schedule &amp; Form 1040 Connections (Click to Open Target Schedule)
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeForm.connections.map((conn, idx) => (
                    <div
                      key={idx}
                      className="space-y-1.5 rounded-lg border border-sky-200 bg-sky-50/40 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {conn.targetFormLabel}
                        </span>
                        {conn.targetScheduleId && (
                          <button
                            type="button"
                            onClick={() => onJumpToSchedule(conn.targetScheduleId!)}
                            className="inline-flex items-center gap-1 rounded border border-sky-600 bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700"
                          >
                            Open Schedule
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                      <div className="font-mono-tabular text-xs font-semibold text-emerald-800">
                        {conn.exactLine}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-700">{conn.whyEn}</p>
                      {showBengali && (
                        <p className="text-xs leading-relaxed text-slate-600">{conn.whyBn}</p>
                      )}
                    </div>
                  ))}
                </div>

                {activeForm.supportingForms.length > 0 && (
                  <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs">
                    <span className="font-bold text-slate-800">
                      Supporting Worksheets / Forms:{' '}
                    </span>
                    <span className="font-mono-tabular text-slate-700">
                      {activeForm.supportingForms.join(' · ')}
                    </span>
                  </div>
                )}
              </section>

              {/* Box-by-Box Anatomy */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <h4 className="mb-3 font-display text-base font-bold text-slate-900">
                  Key Boxes &amp; Exact Tax Software Routing
                </h4>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                    <thead className="bg-slate-50 font-semibold uppercase tracking-wide text-slate-600">
                      <tr>
                        <th className="px-3.5 py-3 whitespace-nowrap">Box</th>
                        <th className="px-3.5 py-3">Box Title &amp; Destination</th>
                        <th className="px-3.5 py-3">Rule &amp; Handling</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {activeForm.keyBoxes.map((box, idx) => (
                        <tr key={idx} className="align-top">
                          <td className="px-3.5 py-3 font-mono-tabular font-bold text-indigo-800 whitespace-nowrap">
                            {box.box}
                          </td>
                          <td className="space-y-1 px-3.5 py-3">
                            <div className="font-semibold text-slate-900">{box.boxNameEn}</div>
                            <div className="font-mono-tabular text-[11px] font-medium text-emerald-800">
                              → {box.destinationLine}
                            </div>
                            {box.targetScheduleId && (
                              <button
                                type="button"
                                onClick={() => onJumpToSchedule(box.targetScheduleId!)}
                                className="inline-flex items-center gap-1 rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-800 hover:bg-sky-100"
                              >
                                View Schedule
                                <ArrowRight className="h-2.5 w-2.5" />
                              </button>
                            )}
                          </td>
                          <td className="px-3.5 py-3 leading-relaxed text-slate-700">
                            <p>{box.ruleEn}</p>
                            {showBengali && (
                              <p className="mt-1.5 text-slate-600">{box.ruleBn}</p>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Worked Case */}
              <section className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-emerald-900">
                  <Calculator className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Worked 2026 Numerical Example
                  </span>
                </div>
                <h4 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                  {activeForm.workedCase.titleEn}
                </h4>
                {showBengali && (
                  <p className="mt-0.5 text-sm font-medium text-emerald-900">
                    {activeForm.workedCase.titleBn}
                  </p>
                )}

                <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3.5 text-sm leading-relaxed text-slate-800">
                  <p>{activeForm.workedCase.scenarioEn}</p>
                  {showBengali && (
                    <p className="mt-1.5 text-xs text-slate-600">
                      {activeForm.workedCase.scenarioBn}
                    </p>
                  )}
                </div>

                <div className="mt-3 space-y-2">
                  {activeForm.workedCase.mathStepsEn.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-emerald-200/80 bg-white/90 px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-mono-tabular text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <div className="text-xs leading-relaxed text-slate-800">
                        <p className="font-medium">{step}</p>
                        {showBengali && activeForm.workedCase.mathStepsBn[idx] && (
                          <p className="mt-1 text-slate-600">
                            {activeForm.workedCase.mathStepsBn[idx]}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-emerald-300 bg-emerald-100/80 px-3.5 py-2.5">
                  <div className="font-mono-tabular text-xs font-bold text-emerald-950">
                    Final Routing: {activeForm.workedCase.finalResultEn}
                  </div>
                  {showBengali && (
                    <div className="mt-1 text-xs font-medium text-emerald-900">
                      চূড়ান্ত ফলাফল: {activeForm.workedCase.finalResultBn}
                    </div>
                  )}
                </div>
              </section>

              {/* Common Traps */}
              <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="h-4 w-4" />
                  <h4 className="font-display text-base font-bold">
                    Common Preparer Traps &amp; CP2000 Red Flags
                  </h4>
                </div>
                <ul className="space-y-2">
                  {activeForm.trapsEn.map((trap, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-amber-200 bg-white p-3 text-xs leading-relaxed text-slate-800"
                    >
                      <p className="font-medium text-slate-900">{trap}</p>
                      {showBengali && activeForm.trapsBn[idx] && (
                        <p className="mt-1 text-slate-600">{activeForm.trapsBn[idx]}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Key Terms */}
              {activeForm.termNotes.length > 0 && (
                <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 shadow-xs sm:p-6">
                  <div className="mb-3 flex items-center gap-2 text-indigo-900">
                    <Lightbulb className="h-4 w-4" />
                    <h4 className="font-display text-base font-bold">
                      Key Terms &amp; Concepts Clarified
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {activeForm.termNotes.map((note, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-indigo-200 bg-white p-3.5"
                      >
                        <div className="font-display text-sm font-bold text-indigo-950">
                          {note.term}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-800">
                          {note.meaningEn}
                        </p>
                        {showBengali && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {note.meaningBn}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VIEW 2: 1099 INTERCONNECTION & FLOW MATRIX */}
      {subView === 'connections' && (
        <div className="space-y-6">
          {/* 5-Layer Architecture Flow */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="font-display text-lg font-bold text-slate-900">
              5-Category Information Return Data Flow → Schedules → Form 1040
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Click any Form 1099 to open its Box-by-Box guide, or click any Schedule tag in the
              table below to jump into the 14 Schedules pillar.
            </p>
            {showBengali && (
              <p className="mt-1 text-xs text-slate-600">
                যেকোনো 1099-এ ক্লিক করলে তার বক্স-বাই-বক্স নিয়ম খুলবে, আর টেবিলের Schedule বাটনে
                ক্লিক করলে সরাসরি ১৪টি Schedule-এর বিস্তারিত সেকশনে চলে যাবেন।
              </p>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {FORM_1099_CATEGORIES.map((cat) => {
                const formsInCat = ALL_FORM_1099S.filter((f) => f.category === cat.id);
                return (
                  <div
                    key={cat.id}
                    className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-4"
                  >
                    <div className="font-display text-sm font-bold text-indigo-950">
                      {cat.labelEn}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{cat.summaryEn}</p>
                    {showBengali && (
                      <p className="mt-1 text-xs text-slate-600">{cat.summaryBn}</p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {formsInCat.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => jumpToForm1099(f.id)}
                          className="rounded-md border border-indigo-300 bg-white px-2.5 py-1 text-xs font-bold text-indigo-900 hover:bg-indigo-100"
                        >
                          {f.code.replace('Form ', '')} →
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Complete 24-Row Matrix */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h3 className="mb-3 font-display text-lg font-bold text-slate-900">
              Complete 24-Form 1099 Interconnection &amp; 2026 Routing Matrix
            </h3>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-slate-50 font-semibold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-3.5 py-3 whitespace-nowrap">Category</th>
                    <th className="px-3.5 py-3 whitespace-nowrap">Form 1099</th>
                    <th className="px-3.5 py-3">Issued By / Trigger</th>
                    <th className="px-3.5 py-3">Intermediate Form / Bridge</th>
                    <th className="px-3.5 py-3 whitespace-nowrap">Target Schedule(s)</th>
                    <th className="px-3.5 py-3">Final Form 1040 Line(s)</th>
                    <th className="px-3.5 py-3">Key Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {FORM_1099_INTERCONNECTION_MATRIX.map((row) => (
                    <tr key={row.formId} className="align-top hover:bg-slate-50/70">
                      <td className="px-3.5 py-3 font-medium text-slate-500 whitespace-nowrap">
                        {row.layer}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => jumpToForm1099(row.formId)}
                          className="font-display font-bold text-indigo-700 hover:underline"
                        >
                          {row.code}
                        </button>
                      </td>
                      <td className="px-3.5 py-3 text-slate-700">{row.payerOrIssuerEn}</td>
                      <td className="px-3.5 py-3 font-mono-tabular text-slate-800">
                        {row.intermediateBridgeEn}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          {row.targetScheduleIds.map((sid) => (
                            <button
                              key={sid}
                              type="button"
                              onClick={() => onJumpToSchedule(sid)}
                              className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-sky-800 hover:bg-sky-100"
                            >
                              {sid.replace('sch-', 'Sch ').toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 font-mono-tabular font-medium text-emerald-800">
                        {row.final1040LinesEn}
                      </td>
                      <td className="px-3.5 py-3 text-slate-700">
                        <p>{row.keyRuleEn}</p>
                        {showBengali && (
                          <p className="mt-1 text-slate-500">{row.keyRuleBn}</p>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* SUB-VIEW 3: INTERACTIVE 1099 ROUTER SIMULATOR */}
      {subView === 'router' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Client Event Checkboxes + Quick Presets */}
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Interactive Form 1099 Client Intake Simulator
                </h3>
                <p className="text-xs text-slate-600">
                  Toggle client transactions to see every expected Form 1099, intermediate worksheet
                  (8949, 8889, 982, 4797), target Schedule, and Form 1040 line.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTriggerIds([])}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Clear All
              </button>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['r1099-gig', 'r1099-stocks-crypto'])
                }
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-900 hover:bg-indigo-100"
              >
                Preset: Freelancer + PayPal + 2026 Crypto
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['r1099-retire', 'r1099-bankdiv'])
                }
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Preset: Retiree + SSA-1099 + CD Penalty
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['r1099-foreclosure-debt', 'r1099-homesale'])
                }
                className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
              >
                Preset: Foreclosure (1099-A) + Debt Settlement (1099-C)
              </button>
            </div>

            {/* Trigger Checkboxes */}
            <div className="space-y-4">
              {ROUTER_CATEGORIES_1099.map((category) => {
                const items = FORM_1099_ROUTER_TRIGGERS.filter(
                  (t) => t.category === category
                );
                return (
                  <div key={category} className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {category}
                    </h4>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {items.map((trig) => {
                        const checked = activeTriggerIds.includes(trig.id);
                        return (
                          <label
                            key={trig.id}
                            className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition-colors ${
                              checked
                                ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleTrigger(trig.id)}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                            />
                            <div className="text-xs">
                              <div className="font-semibold text-slate-900">{trig.labelEn}</div>
                              {showBengali && (
                                <div className="mt-0.5 text-slate-600">{trig.labelBn}</div>
                              )}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right: Live 1099 + Supporting + Schedule Output */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="sticky top-4 space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Expected 1099 Slips ({routerComputation.forms.length})
                </h3>
                <span className="font-mono-tabular text-xs font-semibold text-indigo-700">
                  {routerComputation.activeTriggers.length} active trigger(s)
                </span>
              </div>

              {routerComputation.forms.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                  Select any client activity on the left to inspect required 1099 forms, supporting
                  worksheets, and target Form 1040 Schedules.
                </div>
              ) : (
                <>
                  {/* Expected 1099 Badges */}
                  <div>
                    <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      1. Form 1099s / Benefit Slips (Click to Inspect Boxes)
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {routerComputation.forms.map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => jumpToForm1099(f.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-indigo-700 bg-indigo-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-800"
                        >
                          {f.code}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Intermediate / Supporting Forms */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      2. Supporting IRS Forms / Worksheets Needed
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {routerComputation.supportingForms.map((sf) => (
                        <span
                          key={sf}
                          className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-slate-800"
                        >
                          {sf}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Connected Schedules (Clickable Jump) */}
                  <div>
                    <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                      3. Connected IRS Schedules (Click to Open Schedule Guide)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {routerComputation.scheduleIds.map((sid) => (
                        <button
                          key={sid}
                          type="button"
                          onClick={() => onJumpToSchedule(sid)}
                          className="inline-flex items-center gap-1 rounded-md border border-sky-600 bg-sky-50 px-2.5 py-1 font-mono-tabular text-xs font-bold text-sky-900 hover:bg-sky-100"
                        >
                          {sid.replace('sch-', 'Schedule ').toUpperCase()}
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 1040 Landing Lines */}
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                      4. Form 1040 Lines Activated
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {routerComputation.lines1040.map((ln) => (
                        <span
                          key={ln}
                          className="rounded border border-emerald-300 bg-white px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-emerald-900"
                        >
                          {ln}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Routing Breakdown */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Exact Routing Chains
                    </div>
                    {routerComputation.activeTriggers.map((trig) => (
                      <div
                        key={trig.id}
                        className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-3 text-xs"
                      >
                        <div className="font-bold text-slate-900">{trig.labelEn}</div>
                        <p className="mt-1 font-mono-tabular text-[11px] leading-relaxed text-indigo-950">
                          {trig.chainSummaryEn}
                        </p>
                        {showBengali && (
                          <p className="mt-1 text-slate-700">{trig.chainSummaryBn}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
