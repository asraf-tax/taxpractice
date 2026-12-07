import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import {
  ACRONYM_CATEGORIES,
  AcronymCategory,
  NavTargetTab,
  TAX_ACRONYMS_DATA,
} from '../data/taxAcronymsData';

interface AcronymsViewProps {
  showBengali: boolean;
  onNavigate?: (tab: NavTargetTab, hint?: string) => void;
}

export default function AcronymsView({ showBengali, onNavigate }: AcronymsViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | AcronymCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TAX_ACRONYMS_DATA.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.acronym.toLowerCase().includes(q) ||
        item.fullForm.toLowerCase().includes(q) ||
        (item.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false) ||
        item.whereReported.toLowerCase().includes(q) ||
        item.key2026RuleEn.toLowerCase().includes(q) ||
        item.meaningEn.toLowerCase().includes(q) ||
        item.meaningBn.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          US Tax Acronyms, Full Forms &amp; Quick Rules · Tax Year 2026
        </p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 text-balance">
          Tax Acronyms &amp; Full Forms Master Dictionary ({TAX_ACRONYMS_DATA.length} Terms)
        </h2>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            SEP, SIMPLE, Solo 401(k)/Keogh, HSA, HDHP, IRA, MAGI, QBI, FICA, FUTA, SUTA, EFTPS,
            OBBBA, TFRP, FBAR-সহ ইউএস ট্যাক্সের গুরুত্বপূর্ণ সব সংক্ষিপ্ত রূপের Full Form, ২০২৬-এর
            নিয়ম, Form 1040-এর কোন লাইনে যায় এবং বাস্তব উদাহরণ।
          </p>
        )}
      </div>

      {/* Filter + Search */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter acronym or full form (e.g. SEP, SIMPLE, HSA, QBI, FICA, EFTPS, 8606)..."
            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', ...ACRONYM_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No matching acronyms found for &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {item.acronym}
                  </h3>
                  <span className="text-xs font-medium text-sky-700">{item.category}</span>
                </div>

                <p className="text-sm font-semibold text-slate-800">
                  Full Form: <span className="text-sky-800">{item.fullForm}</span>
                </p>

                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-700 space-y-1">
                  <p>
                    <span className="font-semibold text-slate-900">Where it goes: </span>
                    {item.whereReported}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-900">2026 Rule / Limit: </span>
                    {item.key2026RuleEn}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-700">{item.meaningEn}</p>
                {showBengali && (
                  <p className="text-sm leading-relaxed text-slate-600">{item.meaningBn}</p>
                )}

                <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/50 p-3 text-xs space-y-1">
                  <p className="flex items-center gap-1.5 font-semibold text-emerald-900">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Practical Example</span>
                  </p>
                  <p className="text-slate-700 leading-relaxed">{item.exampleEn}</p>
                  {showBengali && (
                    <p className="text-slate-600 leading-relaxed">{item.exampleBn}</p>
                  )}
                </div>
              </div>

              {onNavigate && (
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.targetHint || item.targetTab}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.targetTab, item.targetHint)}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition-colors"
                  >
                    <span>Open Topic</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
