import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CornerDownLeft,
  Keyboard,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import {
  SEARCH_QUICK_CHIPS,
  SearchDocument,
  SearchScopeFilter,
  runAdvancedSearch,
} from '../utils/globalSearchEngine';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  showBengali: boolean;
  onNavigateToDoc: (doc: SearchDocument) => void;
  onPracticeKeyword: (keyword: string) => void;
}

const SCOPE_TABS: { id: SearchScopeFilter; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'acronyms', label: 'Acronyms & Full Forms' },
  { id: 'schedule-1', label: 'Schedule 1' },
  { id: 'schedules-1099s', label: 'Schedules & 1099s' },
  { id: 'form-1040', label: 'Form 1040' },
  { id: 'payroll', label: 'Payroll 2026' },
  { id: 'qa-rules', label: 'Rules & Q&A' },
];

export default function GlobalSearchModal({
  isOpen,
  onClose,
  showBengali,
  onNavigateToDoc,
  onPracticeKeyword,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScopeFilter>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const matches = useMemo(() => runAdvancedSearch(query, scope, 40), [query, scope]);

  const scopeCounts = useMemo(() => {
    const allMatches = runAdvancedSearch(query, 'all', 250);
    const counts: Record<SearchScopeFilter, number> = {
      all: allMatches.length,
      acronyms: 0,
      'schedule-1': 0,
      'schedules-1099s': 0,
      'form-1040': 0,
      payroll: 0,
      'qa-rules': 0,
    };
    for (const m of allMatches) {
      counts[m.doc.scope] += 1;
    }
    return counts;
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, scope]);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (matches.length > 0 ? (prev + 1) % matches.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          matches.length > 0 ? (prev - 1 + matches.length) % matches.length : 0
        );
      } else if (e.key === 'Enter' && matches[activeIndex]) {
        const target = e.target as HTMLElement | null;
        if (target?.tagName === 'INPUT') {
          e.preventDefault();
          onNavigateToDoc(matches[activeIndex].doc);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, matches, activeIndex, onClose, onNavigateToDoc]);

  if (!isOpen) return null;

  const selectedDoc: SearchDocument | null = matches[activeIndex]?.doc ?? matches[0]?.doc ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/55 p-3 pt-4 backdrop-blur-[2px] sm:p-6 sm:pt-10"
      role="dialog"
      aria-modal="true"
      aria-label="Advanced Tax Knowledge Search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Search Input Header */}
        <div className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <Search className="h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anything: SEP, SIMPLE, HSA, Backdoor Roth, Pre-K, Line 17, 1099-DA, QBI, FICA..."
              className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Search"
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scope Tabs */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
            {SCOPE_TABS.map((tab) => {
              const active = scope === tab.id;
              const count = scopeCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScope(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-tabular text-[11px] ${
                      active ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Topic Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-400 mr-1">Popular:</span>
            {SEARCH_QUICK_CHIPS.map((chip) => (
              <button
                key={chip.query}
                type="button"
                onClick={() => setQuery(chip.query)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800 transition-colors"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Pane Body: Results List (Left) + Learning Inspector (Right) */}
        <div className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-slate-200 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* Left Results Pane */}
          <div className="max-h-[38vh] overflow-y-auto p-2.5 lg:col-span-5 lg:max-h-[60vh]">
            {matches.length === 0 ? (
              <div className="p-6 text-center space-y-2">
                <p className="text-sm font-semibold text-slate-800">
                  No direct topic matched &ldquo;{query}&rdquo;
                </p>
                <p className="text-xs text-slate-500">
                  Try shorter keywords like <span className="font-semibold">SEP</span>,{' '}
                  <span className="font-semibold">8889</span>,{' '}
                  <span className="font-semibold">1099-K</span>, or{' '}
                  <span className="font-semibold">IRA</span>.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <p className="px-2.5 py-1 text-[11px] font-medium text-slate-400">
                  {query.trim()
                    ? `${matches.length} smart match${matches.length === 1 ? '' : 'es'} ranked by relevance`
                    : 'Essential High-Yield Topics & Full Forms'}
                </p>
                {matches.map((m, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={m.doc.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onDoubleClick={() => onNavigateToDoc(m.doc)}
                      className={`flex w-full flex-col items-start rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-sky-50 text-sky-950 ring-1 ring-sky-200'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-sky-700 truncate">
                          {m.doc.badgeText}
                        </span>
                        <span className="truncate text-slate-400">{m.doc.categoryLabel}</span>
                      </div>
                      <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-900 line-clamp-2">
                        {m.doc.title}
                      </p>
                      {m.doc.fullForm && (
                        <p className="mt-0.5 text-xs font-medium text-emerald-700 line-clamp-1">
                          Full Form: {m.doc.fullForm}
                        </p>
                      )}
                      {showBengali && m.doc.subtitleBn && (
                        <p className="mt-0.5 text-xs text-slate-500 line-clamp-1">
                          {m.doc.subtitleBn}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Instant Learning Inspector */}
          <div className="overflow-y-auto bg-slate-50/60 p-4 sm:p-5 lg:col-span-7 lg:max-h-[60vh]">
            {selectedDoc ? (
              <div className="space-y-4">
                <div className="space-y-1.5 border-b border-slate-200 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-sky-700">{selectedDoc.categoryLabel}</span>
                    {selectedDoc.whereItGoes && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-700">
                          {selectedDoc.whereItGoes}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    {selectedDoc.title}
                  </h3>

                  {selectedDoc.fullForm && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-sm">
                      <span className="font-semibold text-emerald-900">Full Form: </span>
                      <span className="font-semibold text-emerald-800">
                        {selectedDoc.fullForm}
                      </span>
                    </div>
                  )}
                </div>

                {/* Core Explanation */}
                <div className="space-y-2">
                  <p className="text-sm leading-relaxed text-slate-800">{selectedDoc.summaryEn}</p>
                  {showBengali && selectedDoc.summaryBn && (
                    <p className="text-sm leading-relaxed text-slate-600">{selectedDoc.summaryBn}</p>
                  )}
                </div>

                {/* 2026 Limits / Key Rules */}
                {selectedDoc.keyFacts.length > 0 && (
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                      <BookOpen className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      <span>2026 Key Rules &amp; Thresholds</span>
                    </p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                      {selectedDoc.keyFacts.map((fact, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600" />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Phase-out & ProSeries Command */}
                {(selectedDoc.phaseOutSummary || selectedDoc.proSeriesShortcut) && (
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedDoc.phaseOutSummary && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs space-y-1">
                        <p className="font-semibold text-amber-900">2026 Phase-Out Limits</p>
                        <p className="text-amber-950/90 leading-relaxed">
                          {selectedDoc.phaseOutSummary}
                        </p>
                      </div>
                    )}
                    {selectedDoc.proSeriesShortcut && (
                      <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs space-y-1">
                        <p className="flex items-center gap-1 font-semibold text-sky-900">
                          <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>ProSeries F6 / Software Tip</span>
                        </p>
                        <p className="text-sky-950/90 leading-relaxed">
                          {selectedDoc.proSeriesShortcut}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Practical Example */}
                {selectedDoc.exampleEn && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs space-y-1.5">
                    <p className="flex items-center gap-1.5 font-semibold text-emerald-900">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Practical Example</span>
                    </p>
                    <p className="text-slate-700 leading-relaxed">{selectedDoc.exampleEn}</p>
                    {showBengali && selectedDoc.exampleBn && (
                      <p className="text-slate-600 leading-relaxed">{selectedDoc.exampleBn}</p>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 pt-3">
                  {selectedDoc.drillQuery && (
                    <button
                      type="button"
                      onClick={() => onPracticeKeyword(selectedDoc.drillQuery!)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-800 hover:bg-sky-100 transition-colors"
                    >
                      <Target className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Drill Q&amp;A on &ldquo;{selectedDoc.drillQuery}&rdquo;</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onNavigateToDoc(selectedDoc)}
                    className="ml-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                  >
                    <span>Open Full Lesson</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[220px] flex-col items-center justify-center text-center text-slate-400 space-y-2">
                <Sparkles className="h-6 w-6 text-slate-300" aria-hidden="true" />
                <p className="text-sm font-medium text-slate-500">
                  Type any tax term, form number, or Banglish word to learn immediately.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer Shortcut Guide */}
        <div className="hidden sm:flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">
                ↑↓
              </kbd>
              Select
            </span>
            <span className="inline-flex items-center gap-1">
              <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
              Open Full Lesson
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">
                Esc
              </kbd>
              Close
            </span>
          </div>
          <span>Indexes Acronyms, Form 1040, Schedule 1, 14 Schedules, 24 1099s, Payroll &amp; Q&amp;A</span>
        </div>
      </div>
    </div>
  );
}
