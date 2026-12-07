import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  GitBranch,
  Layers,
  Lightbulb,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ALL_14_SCHEDULES,
  SCHEDULE_GROUPS,
  SCHEDULE_INTERCONNECTION_MATRIX,
  SCHEDULE_ROUTER_TRIGGERS,
  ScheduleGroupId,
} from '../data/allSchedulesData';
import Form1099ExplorerView from './Form1099ExplorerView';

export type SchedulesHubSection = 'schedules' | 'form-1099s';

interface AllSchedulesViewProps {
  showBengali: boolean;
  sectionIntent?: { section: SchedulesHubSection; itemId?: string; nonce: number };
}

type MainSection = SchedulesHubSection;
type SchedulesSubView = 'explorer' | 'connections' | 'router';
type GroupFilter = 'all' | ScheduleGroupId;

const LOGICAL_SCHEDULE_ORDER = [
  'sch-k1',
  'sch-q',
  'sch-c',
  'sch-e',
  'sch-f',
  'sch-b',
  'sch-d',
  'sch-a',
  'sch-se',
  'sch-8812',
  'sch-eic',
  'sch-1',
  'sch-2',
  'sch-3',
];

const ROUTER_CATEGORIES = [
  'Income & Business',
  'Investments & Foreign',
  'Deductions & Adjustments',
  'Family & Payroll',
] as const;

export default function AllSchedulesView({ showBengali, sectionIntent }: AllSchedulesViewProps) {
  const [mainSection, setMainSection] = useState<MainSection>(sectionIntent?.section ?? 'schedules');
  const [subView, setSubView] = useState<SchedulesSubView>('explorer');
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(
    sectionIntent?.section === 'schedules' && sectionIntent.itemId
      ? sectionIntent.itemId
      : 'sch-1'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (!sectionIntent) return;
    setMainSection(sectionIntent.section);
    if (sectionIntent.section === 'schedules' && sectionIntent.itemId) {
      setSubView('explorer');
      setGroupFilter('all');
      setSearchQuery('');
      setSelectedId(sectionIntent.itemId);
    }
  }, [sectionIntent]);
  const [activeTriggerIds, setActiveTriggerIds] = useState<string[]>([
    'tr-k1-1065',
    'tr-k1-1120s',
  ]);

  const stageTopRef = useRef<HTMLDivElement | null>(null);

  const scheduleById = useMemo(() => {
    const map = new Map<string, (typeof ALL_14_SCHEDULES)[number]>();
    for (const s of ALL_14_SCHEDULES) {
      map.set(s.id, s);
    }
    return map;
  }, []);

  const filteredSchedules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/[–—]/g, '-');
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return ALL_14_SCHEDULES.filter((item) => {
      if (groupFilter !== 'all' && item.group !== groupFilter) return false;
      if (!q) return true;
      return (
        norm(item.code).includes(q) ||
        norm(item.officialTitleEn).includes(q) ||
        norm(item.titleBn).includes(q) ||
        norm(item.shortRoleEn).includes(q) ||
        norm(item.ircAuthority).includes(q) ||
        norm(item.primary1040Target).includes(q) ||
        norm(item.purposeEn).includes(q) ||
        norm(item.purposeBn).includes(q) ||
        item.keyPartsAndLines.some(
          (row) =>
            norm(row.partOrLine).includes(q) ||
            norm(row.titleEn).includes(q) ||
            norm(row.roleEn).includes(q) ||
            norm(row.roleBn).includes(q)
        ) ||
        item.sourceDocuments.some(
          (doc) => norm(doc.doc).includes(q) || norm(doc.useEn).includes(q)
        ) ||
        item.termNotes.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        )
      );
    });
  }, [groupFilter, searchQuery]);

  const activeSchedule =
    scheduleById.get(selectedId) || filteredSchedules[0] || ALL_14_SCHEDULES[0];

  const activeGroupMeta =
    groupFilter === 'all'
      ? null
      : SCHEDULE_GROUPS.find((g) => g.id === groupFilter) ?? null;

  const jumpToSchedule = (id: string) => {
    if (!scheduleById.has(id)) return;
    setMainSection('schedules');
    setGroupFilter('all');
    setSearchQuery('');
    setSelectedId(id);
    setSubView('explorer');
    window.setTimeout(() => {
      stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const toggleTrigger = (id: string) => {
    setActiveTriggerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const routerComputation = useMemo(() => {
    const activeTriggers = SCHEDULE_ROUTER_TRIGGERS.filter((t) =>
      activeTriggerIds.includes(t.id)
    );
    const triggeredSet = new Set<string>();
    for (const trig of activeTriggers) {
      for (const sid of trig.schedulesTriggered) {
        triggeredSet.add(sid);
      }
    }
    const orderedIds = LOGICAL_SCHEDULE_ORDER.filter((id) => triggeredSet.has(id));
    const orderedSchedules = orderedIds
      .map((id) => scheduleById.get(id))
      .filter((s): s is (typeof ALL_14_SCHEDULES)[number] => Boolean(s));

    const target1040Lines = Array.from(
      new Set(orderedSchedules.map((s) => s.primary1040Target))
    );

    return {
      activeTriggers,
      orderedSchedules,
      target1040Lines,
    };
  }, [activeTriggerIds, scheduleById]);

  const countByGroup = useMemo(() => {
    const counts: Record<ScheduleGroupId, number> = {
      'core-numbered': 0,
      'lettered-source': 0,
      'se-family-credits': 0,
      'flow-through': 0,
    };
    for (const s of ALL_14_SCHEDULES) {
      counts[s.group] += 1;
    }
    return counts;
  }, []);

  return (
    <div className="space-y-6" ref={stageTopRef}>
      {/* Hero & Sub-View Navigation */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800">
                <Layers className="h-3.5 w-3.5" />
                Form 1040 Architecture · Tax Year 2026
              </span>
              <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono-tabular text-xs font-medium text-slate-700">
                Schedules (14) + Info Returns (22 1099s + SSA/RRB)
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Form 1040 Schedules &amp; Information Returns (1099s)
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              In U.S. tax terminology, third-party slips (<strong>Information Returns: all 22 Form 1099s, SSA-1099, RRB-1099 &amp; K-1</strong>) report payments to the IRS and flow into <strong>Lettered &amp; Numbered Schedules</strong>, which then bridge onto Form 1040. Explore every Schedule and every 1099 with 2026 rules and direct cross-links.
            </p>
            {showBengali && (
              <p className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                আমেরিকান ট্যাক্স পরিভাষায় ব্যাংক/ক্লায়েন্ট থেকে আসা 1099 বা K-1 ফর্মকে বলা হয় <strong>Information Returns</strong>—আর সেগুলোর হিসাব গুছিয়ে Form 1040-এ নেওয়ার ফর্মগুলোকে বলা হয় <strong>Schedules</strong>। এখানে ১৪টি Schedule এবং সব ২২+২টি 1099 ফর্মের গভীর বিশ্লেষণ ও আন্তঃসংযোগ একসাথে দেওয়া হয়েছে।
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:w-[410px] lg:shrink-0">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="font-mono-tabular text-xl font-bold text-slate-900">14</div>
              <div className="text-xs font-medium text-slate-600">IRS Schedules</div>
            </div>
            <div className="rounded-lg border border-indigo-200 bg-indigo-50/70 p-3">
              <div className="font-mono-tabular text-xl font-bold text-indigo-800">22+2</div>
              <div className="text-xs font-medium text-indigo-900">1099s &amp; SSA/RRB</div>
            </div>
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3">
              <div className="font-mono-tabular text-xl font-bold text-sky-800">3</div>
              <div className="text-xs font-medium text-sky-900">Core (1, 2, 3)</div>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
              <div className="font-mono-tabular text-xl font-bold text-emerald-800">6+5</div>
              <div className="text-xs font-medium text-emerald-900">A–F &amp; SE/Cr/K1</div>
            </div>
          </div>
        </div>

        {/* Primary Pillar Switcher: 14 IRS Schedules vs Information Returns (1099s) */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMainSection('schedules')}
            className={`flex items-center justify-between rounded-xl border p-4 text-left transition-colors ${
              mainSection === 'schedules'
                ? 'border-sky-600 bg-sky-50/90 ring-1 ring-sky-600'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <Layers
                  className={`h-4 w-4 ${
                    mainSection === 'schedules' ? 'text-sky-700' : 'text-slate-500'
                  }`}
                />
                <span className="font-display text-sm font-bold text-slate-900">
                  Pillar 1 · 14 IRS Schedules (Form 1040)
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Includes: 14 Schedules Explorer · Schedules Flow Matrix · Interactive Schedule Router
              </p>
            </div>
            <span
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-bold ${
                mainSection === 'schedules'
                  ? 'bg-sky-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              14 Schedules
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMainSection('form-1099s')}
            className={`flex items-center justify-between rounded-xl border p-4 text-left transition-colors ${
              mainSection === 'form-1099s'
                ? 'border-indigo-600 bg-indigo-50/90 ring-1 ring-indigo-600'
                : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <div>
              <div className="flex items-center gap-2">
                <FileSpreadsheet
                  className={`h-4 w-4 ${
                    mainSection === 'form-1099s' ? 'text-indigo-700' : 'text-slate-500'
                  }`}
                />
                <span className="font-display text-sm font-bold text-slate-900">
                  Pillar 2 · Information Returns (All Form 1099s)
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Includes: 24 Forms Box Explorer · 1099 Flow Matrix · Interactive 1099 Router
              </p>
            </div>
            <span
              className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-bold ${
                mainSection === 'form-1099s'
                  ? 'bg-indigo-700 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              22 + SSA/RRB
            </span>
          </button>
        </div>

        {/* Dedicated Sub-View Bar ONLY for 14 IRS Schedules */}
        {mainSection === 'schedules' && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setSubView('explorer')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                subView === 'explorer'
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              14 Schedules Deep Explorer
            </button>
            <button
              type="button"
              onClick={() => setSubView('connections')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                subView === 'connections'
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <GitBranch className="h-4 w-4" />
              Schedules Interconnection &amp; Flow Matrix
            </button>
            <button
              type="button"
              onClick={() => setSubView('router')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                subView === 'router'
                  ? 'border-sky-600 bg-sky-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Calculator className="h-4 w-4" />
              Interactive Schedule Router
            </button>
          </div>
        )}
      </section>

      {/* PILLAR 1 SUB-VIEW 1: 14 SCHEDULES DEEP EXPLORER */}
      {mainSection === 'schedules' && subView === 'explorer' && (
        <div className="space-y-5">
          {/* Group Filter + Search Bar */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setGroupFilter('all')}
                  className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    groupFilter === 'all'
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  All (14)
                </button>
                {SCHEDULE_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGroupFilter(g.id)}
                    className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      groupFilter === g.id
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {g.labelEn.replace(/^\d+\.\s*/, '')} ({countByGroup[g.id]})
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search schedule, line, IRC §, K-1, 8812..."
                  aria-label="Search 14 IRS Schedules"
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
              </div>
            </div>

            {activeGroupMeta && (
              <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs text-slate-700">
                <p className="font-semibold text-sky-900">{activeGroupMeta.labelEn}</p>
                <p className="mt-0.5 leading-relaxed">{activeGroupMeta.summaryEn}</p>
                {showBengali && (
                  <p className="mt-1 leading-relaxed text-slate-700">{activeGroupMeta.summaryBn}</p>
                )}
              </div>
            )}
          </section>

          {/* Master-Detail Split Grid */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Sticky Schedule Selector */}
            <aside className="lg:col-span-4">
              <div className="sticky top-4 space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    Select Schedule ({filteredSchedules.length})
                  </h2>
                  {(groupFilter !== 'all' || searchQuery) && (
                    <button
                      type="button"
                      onClick={() => {
                        setGroupFilter('all');
                        setSearchQuery('');
                      }}
                      className="text-xs font-medium text-sky-700 hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                {filteredSchedules.length === 0 ? (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No schedules matched "{searchQuery}".
                  </p>
                ) : (
                  <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
                    {filteredSchedules.map((item) => {
                      const isSelected = activeSchedule.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className={`w-full rounded-lg border p-3 text-left transition-colors ${
                            isSelected
                              ? 'border-sky-600 bg-sky-50/80 ring-1 ring-sky-600'
                              : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-display text-sm font-bold ${
                                isSelected ? 'text-sky-900' : 'text-slate-900'
                              }`}
                            >
                              {item.code}
                            </span>
                            <span className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-slate-600">
                              {item.groupLabelEn.split(' ')[0]}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-slate-800">
                            {item.officialTitleEn}
                          </p>
                          {showBengali && (
                            <p className="mt-0.5 text-xs text-slate-600">{item.titleBn}</p>
                          )}
                          <p className="mt-1.5 font-mono-tabular text-[11px] font-medium text-sky-700">
                            {item.primary1040Target}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </aside>

            {/* Right Deep-Dive Stage */}
            <div className="space-y-5 lg:col-span-8">
              {/* 1. Header & Core Purpose */}
              <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2.5 py-1 font-display text-xs font-bold text-white">
                      {activeSchedule.code}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {activeSchedule.groupLabelEn}
                    </span>
                  </div>
                  <span className="rounded-md border border-sky-200 bg-sky-50 px-2.5 py-1 font-mono-tabular text-xs font-semibold text-sky-800">
                    Target: {activeSchedule.primary1040Target}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl">
                  {activeSchedule.officialTitleEn}
                </h2>
                {showBengali && (
                  <p className="mt-1 text-base font-medium text-sky-800">
                    {activeSchedule.titleBn}
                  </p>
                )}

                <p className="mt-2 font-mono-tabular text-xs font-medium text-slate-500">
                  Authority: {activeSchedule.ircAuthority}
                </p>

                <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                  <p className="text-sm leading-relaxed text-slate-800">
                    {activeSchedule.purposeEn}
                  </p>
                  {showBengali && (
                    <p className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                      {activeSchedule.purposeBn}
                    </p>
                  )}
                </div>
              </article>

              {/* 2. Upstream -> Current -> Downstream Connections */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-sky-700" />
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Form Flow &amp; Interconnections (Where Data Comes From &amp; Goes)
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Upstream Inputs */}
                  <div className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Feeds Into {activeSchedule.code} (Upstream Sources)
                    </div>
                    {activeSchedule.flowsFrom.map((ref, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {ref.label}
                          </span>
                          {ref.targetScheduleId && (
                            <button
                              type="button"
                              onClick={() => jumpToSchedule(ref.targetScheduleId!)}
                              className="inline-flex items-center gap-1 rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-800 hover:bg-sky-100"
                            >
                              Open
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                        <div className="font-mono-tabular text-xs font-medium text-sky-700">
                          {ref.exactLine}
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700">{ref.detailEn}</p>
                        {showBengali && (
                          <p className="text-xs leading-relaxed text-slate-600">{ref.detailBn}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Downstream Outputs */}
                  <div className="space-y-2.5 rounded-lg border border-sky-200 bg-sky-50/40 p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-800">
                      {activeSchedule.code} Flows Out To (Downstream Targets)
                    </div>
                    {activeSchedule.flowsInto.map((ref, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg border border-sky-200 bg-white p-3 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {ref.label}
                          </span>
                          {ref.targetScheduleId && (
                            <button
                              type="button"
                              onClick={() => jumpToSchedule(ref.targetScheduleId!)}
                              className="inline-flex items-center gap-1 rounded border border-sky-600 bg-sky-600 px-2 py-0.5 text-xs font-semibold text-white hover:bg-sky-700"
                            >
                              Open Target
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                        <div className="font-mono-tabular text-xs font-medium text-emerald-700">
                          {ref.exactLine}
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700">{ref.detailEn}</p>
                        {showBengali && (
                          <p className="text-xs leading-relaxed text-slate-600">{ref.detailBn}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 3. When Required / Filing Triggers */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-emerald-700" />
                  <h3 className="font-display text-base font-bold text-slate-900">
                    When {activeSchedule.code} Is Required
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {activeSchedule.whenRequiredEn.map((rule, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-800"
                    >
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{rule}</span>
                      </div>
                      {showBengali && activeSchedule.whenRequiredBn[idx] && (
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600">
                          {activeSchedule.whenRequiredBn[idx]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 4. Part-by-Part & Line-by-Line Anatomy */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4 text-slate-700" />
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Deep Part-by-Part &amp; Line Anatomy
                  </h3>
                </div>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                      <tr>
                        <th className="px-4 py-3 whitespace-nowrap">Part / Line</th>
                        <th className="px-4 py-3">Focus</th>
                        <th className="px-4 py-3">Detailed Rule &amp; Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {activeSchedule.keyPartsAndLines.map((row, idx) => (
                        <tr key={idx} className="align-top">
                          <td className="px-4 py-3 font-mono-tabular text-xs font-bold text-sky-800 whitespace-nowrap">
                            {row.partOrLine}
                          </td>
                          <td className="px-4 py-3 text-xs font-semibold text-slate-900">
                            {row.titleEn}
                          </td>
                          <td className="px-4 py-3 text-xs leading-relaxed text-slate-700">
                            <p>{row.roleEn}</p>
                            {showBengali && (
                              <p className="mt-1.5 text-slate-600">{row.roleBn}</p>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 5. Required Source Documents */}
              <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <h3 className="mb-3 font-display text-base font-bold text-slate-900">
                  Source Documents &amp; Supporting Worksheets
                </h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeSchedule.sourceDocuments.map((doc, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-slate-200 bg-slate-50/60 p-3"
                    >
                      <div className="font-mono-tabular text-xs font-bold text-slate-900">
                        {doc.doc}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{doc.useEn}</p>
                      {showBengali && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{doc.useBn}</p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Worked Numerical Case Study */}
              <section className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 shadow-xs sm:p-6">
                <div className="flex items-center gap-2 text-emerald-900">
                  <Calculator className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Worked 2026 Numerical Case
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900">
                  {activeSchedule.workedCase.titleEn}
                </h3>
                {showBengali && (
                  <p className="mt-0.5 text-sm font-medium text-emerald-900">
                    {activeSchedule.workedCase.titleBn}
                  </p>
                )}

                <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3.5 text-sm leading-relaxed text-slate-800">
                  <p>{activeSchedule.workedCase.scenarioEn}</p>
                  {showBengali && (
                    <p className="mt-1.5 text-xs text-slate-600">
                      {activeSchedule.workedCase.scenarioBn}
                    </p>
                  )}
                </div>

                <div className="mt-3 space-y-2">
                  {activeSchedule.workedCase.mathStepsEn.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 rounded-lg border border-emerald-200/80 bg-white/90 px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-mono-tabular text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <div className="text-xs leading-relaxed text-slate-800">
                        <p className="font-medium">{step}</p>
                        {showBengali && activeSchedule.workedCase.mathStepsBn[idx] && (
                          <p className="mt-1 text-slate-600">
                            {activeSchedule.workedCase.mathStepsBn[idx]}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-emerald-300 bg-emerald-100/80 px-3.5 py-2.5">
                  <div className="font-mono-tabular text-xs font-bold text-emerald-950">
                    Final Placement: {activeSchedule.workedCase.finalPlacementEn}
                  </div>
                  {showBengali && (
                    <div className="mt-1 text-xs font-medium text-emerald-900">
                      চূড়ান্ত অবস্থান: {activeSchedule.workedCase.finalPlacementBn}
                    </div>
                  )}
                </div>
              </section>

              {/* 7. Common Traps & Software Checks */}
              <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-5 shadow-xs sm:p-6">
                <div className="mb-3 flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="h-4 w-4" />
                  <h3 className="font-display text-base font-bold">
                    Common Preparer Traps &amp; Audit Red Flags
                  </h3>
                </div>
                <ul className="space-y-2">
                  {activeSchedule.commonTrapsEn.map((trap, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-amber-200 bg-white p-3 text-xs leading-relaxed text-slate-800"
                    >
                      <p className="font-medium text-slate-900">{trap}</p>
                      {showBengali && activeSchedule.commonTrapsBn[idx] && (
                        <p className="mt-1 text-slate-600">
                          {activeSchedule.commonTrapsBn[idx]}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 8. Key Terms & Concepts Clarified */}
              {activeSchedule.termNotes.length > 0 && (
                <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-5 shadow-xs sm:p-6">
                  <div className="mb-3 flex items-center gap-2 text-indigo-900">
                    <Lightbulb className="h-4 w-4" />
                    <h3 className="font-display text-base font-bold">
                      Key Terms &amp; Concepts Clarified
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3">
                    {activeSchedule.termNotes.map((note, idx) => (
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

      {/* PILLAR 1 SUB-VIEW 2: SCHEDULES INTERCONNECTION & FLOW MATRIX */}
      {mainSection === 'schedules' && subView === 'connections' && (
        <div className="space-y-6">
          {/* 4-Layer Architecture Diagram */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              4-Layer Data Flow Architecture → Form 1040
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any schedule button below to jump directly to its Deep Explorer breakdown.
            </p>
            {showBengali && (
              <p className="mt-1 text-xs text-slate-600">
                নিচের যেকোনো Schedule-এ ক্লিক করলে সরাসরি তার সম্পূর্ণ লাইন-বাই-লাইন বিশ্লেষণ ও অঙ্ক
                দেখতে পারবেন।
              </p>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
              {/* Layer 1 */}
              <div className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-4">
                <div className="font-mono-tabular text-xs font-bold uppercase text-indigo-800">
                  Layer 1 · Flow-Through
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">
                  Third-Party Statements
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  External entity profits flow into Lettered Schedules (E, B, D) &amp; SE.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['sch-k1', 'sch-q'].map((id) => {
                    const s = scheduleById.get(id);
                    return (
                      s && (
                        <button
                          key={id}
                          type="button"
                          onClick={() => jumpToSchedule(id)}
                          className="rounded-md border border-indigo-300 bg-white px-2.5 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100"
                        >
                          {s.code} →
                        </button>
                      )
                    );
                  })}
                </div>
              </div>

              {/* Layer 2 */}
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="font-mono-tabular text-xs font-bold uppercase text-emerald-800">
                  Layer 2 · Source Worksheets
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">
                  Lettered Schedules (A–F)
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  C/E/F go to Schedule 1 &amp; SE; A/B/D go straight to Form 1040 lines.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['sch-a', 'sch-b', 'sch-c', 'sch-d', 'sch-e', 'sch-f'].map((id) => {
                    const s = scheduleById.get(id);
                    return (
                      s && (
                        <button
                          key={id}
                          type="button"
                          onClick={() => jumpToSchedule(id)}
                          className="rounded-md border border-emerald-300 bg-white px-2.5 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                        >
                          {s.code} →
                        </button>
                      )
                    );
                  })}
                </div>
              </div>

              {/* Layer 3 */}
              <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-4">
                <div className="font-mono-tabular text-xs font-bold uppercase text-amber-900">
                  Layer 3 · SE &amp; Family Credits
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">
                  SE Tax &amp; Child/EIC Bridges
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  SE splits into Sch 2 &amp; Sch 1; 8812 &amp; EIC flow to 1040 L19, L27, L28.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['sch-se', 'sch-8812', 'sch-eic'].map((id) => {
                    const s = scheduleById.get(id);
                    return (
                      s && (
                        <button
                          key={id}
                          type="button"
                          onClick={() => jumpToSchedule(id)}
                          className="rounded-md border border-amber-300 bg-white px-2.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                        >
                          {s.code} →
                        </button>
                      )
                    );
                  })}
                </div>
              </div>

              {/* Layer 4 */}
              <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-4">
                <div className="font-mono-tabular text-xs font-bold uppercase text-sky-900">
                  Layer 4 · Form 1040 Core
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">
                  Numbered Summary Schedules
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Final bridges feeding 1040 Lines 8, 10, 17, 20, 23, and 31.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['sch-1', 'sch-2', 'sch-3'].map((id) => {
                    const s = scheduleById.get(id);
                    return (
                      s && (
                        <button
                          key={id}
                          type="button"
                          onClick={() => jumpToSchedule(id)}
                          className="rounded-md border border-sky-300 bg-white px-2.5 py-1.5 text-xs font-bold text-sky-900 hover:bg-sky-100"
                        >
                          {s.code} →
                        </button>
                      )
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Complete 14-Row Interconnection Table */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <h2 className="mb-3 font-display text-lg font-bold text-slate-900">
              Complete 14-Schedule Connection &amp; 2026 Rule Matrix
            </h2>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
                <thead className="bg-slate-50 font-semibold uppercase tracking-wide text-slate-600">
                  <tr>
                    <th className="px-3.5 py-3 whitespace-nowrap">Layer</th>
                    <th className="px-3.5 py-3 whitespace-nowrap">Schedule</th>
                    <th className="px-3.5 py-3">Inputs From</th>
                    <th className="px-3.5 py-3">Flows Into</th>
                    <th className="px-3.5 py-3">Net Effect on Form 1040</th>
                    <th className="px-3.5 py-3">Key 2026 Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {SCHEDULE_INTERCONNECTION_MATRIX.map((row) => (
                    <tr key={row.targetId} className="align-top hover:bg-slate-50/70">
                      <td className="px-3.5 py-3 font-medium text-slate-500 whitespace-nowrap">
                        {row.layer}
                      </td>
                      <td className="px-3.5 py-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => jumpToSchedule(row.targetId)}
                          className="font-display font-bold text-sky-700 hover:underline"
                        >
                          {row.schedule}
                        </button>
                      </td>
                      <td className="px-3.5 py-3 font-mono-tabular text-slate-700">
                        {row.inputsEn}
                      </td>
                      <td className="px-3.5 py-3 font-mono-tabular font-medium text-emerald-800">
                        {row.outputsToEn}
                      </td>
                      <td className="px-3.5 py-3 text-slate-700">
                        <p>{row.effectEn}</p>
                        {showBengali && (
                          <p className="mt-1 text-slate-500">{row.effectBn}</p>
                        )}
                      </td>
                      <td className="px-3.5 py-3 font-medium text-slate-800">
                        {row.key2026RuleEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* PILLAR 1 SUB-VIEW 3: INTERACTIVE SCHEDULE ROUTER SIMULATOR */}
      {mainSection === 'schedules' && subView === 'router' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Trigger Checkboxes + Quick Presets */}
          <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Client Document &amp; Situation Simulator
                </h2>
                <p className="text-xs text-slate-600">
                  Select what your taxpayer brought in to see the exact chain of Schedules triggered.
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

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['tr-1099nec', 'tr-k1-1065', 'tr-k1-1120s'])
                }
                className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100"
              >
                Preset: Freelancer + Mixed K-1 (1065 &amp; 1120-S)
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['tr-ctc', 'tr-eitc', 'tr-rental', 'tr-stocks'])
                }
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                Preset: Working Parent + Rental + Stocks
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveTriggerIds(['tr-int-div', 'tr-itemized', 'tr-gambling', 'tr-2w2-ext'])
                }
                className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-900 hover:bg-indigo-100"
              >
                Preset: Foreign Bank + Gambling + Daycare/2 W-2s
              </button>
            </div>

            {/* Categorized Trigger Cards */}
            <div className="space-y-4">
              {ROUTER_CATEGORIES.map((category) => {
                const items = SCHEDULE_ROUTER_TRIGGERS.filter(
                  (t) => t.category === category
                );
                return (
                  <div key={category} className="space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {items.map((trig) => {
                        const checked = activeTriggerIds.includes(trig.id);
                        return (
                          <label
                            key={trig.id}
                            className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition-colors ${
                              checked
                                ? 'border-sky-600 bg-sky-50/70 ring-1 ring-sky-600'
                                : 'border-slate-200 bg-white hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleTrigger(trig.id)}
                              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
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

          {/* Right: Live Computed Routing Output */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="sticky top-4 space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="font-display text-base font-bold text-slate-900">
                  Required IRS Schedules ({routerComputation.orderedSchedules.length})
                </h2>
                <span className="font-mono-tabular text-xs font-semibold text-sky-700">
                  {routerComputation.activeTriggers.length} active trigger(s)
                </span>
              </div>

              {routerComputation.orderedSchedules.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                  No triggers selected yet. A standard W-2 taxpayer claiming the Standard Deduction
                  files Form 1040 cleanly with zero extra Schedules!
                </div>
              ) : (
                <>
                  {/* Ordered Schedule Badges */}
                  <div className="flex flex-wrap gap-2">
                    {routerComputation.orderedSchedules.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => jumpToSchedule(s.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-sky-600 bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-700"
                      >
                        {s.code}
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    ))}
                  </div>

                  {/* Special Mixed K-1 Callout */}
                  {activeTriggerIds.includes('tr-k1-1065') &&
                    activeTriggerIds.includes('tr-k1-1120s') && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                        <div className="font-bold">
                          Mixed 1065 + 1120-S Rule Triggered:
                        </div>
                        <p className="mt-1 leading-relaxed">
                          Both K-1s land separately on Schedule E Part II (Line 28), but ONLY the
                          active 1065 K-1 (Box 14A) goes to Schedule SE. Keep separate QBI and stock/debt
                          basis tracking (Form 7203 for 1120-S)!
                        </p>
                      </div>
                    )}

                  {/* Form 1040 Landing Lines */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Form 1040 Lines Activated
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {routerComputation.target1040Lines.map((line) => (
                        <span
                          key={line}
                          className="rounded border border-slate-300 bg-white px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-slate-800"
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Step-by-Step Routing Breakdown */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Routing Chain Breakdown
                    </div>
                    {routerComputation.activeTriggers.map((trig) => (
                      <div
                        key={trig.id}
                        className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 text-xs"
                      >
                        <div className="font-bold text-slate-900">{trig.labelEn}</div>
                        <p className="mt-1 font-mono-tabular text-[11px] leading-relaxed text-emerald-950">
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
      {/* PILLAR 2: ALL FORM 1099s (DEDICATED EXPLORER + FLOW MATRIX + 1099 ROUTER) */}
      {mainSection === 'form-1099s' && (
        <Form1099ExplorerView
          showBengali={showBengali}
          onJumpToSchedule={jumpToSchedule}
          itemIntent={
            sectionIntent?.section === 'form-1099s' && sectionIntent.itemId
              ? { itemId: sectionIntent.itemId, nonce: sectionIntent.nonce }
              : undefined
          }
        />
      )}
    </div>
  );
}
