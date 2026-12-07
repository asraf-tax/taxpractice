import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Info,
  RotateCcw,
  Search,
} from 'lucide-react';
import { SESSION_05_META, SESSION_05_SECTIONS, SubLineItem } from '../data/session05Data';

interface Session05ViewProps {
  showBengali: boolean;
  itemIntent?: { itemId?: string; nonce: number };
}

interface SimulatorValues {
  l1a: number;
  l1b: number;
  l1c: number;
  l1d: number;
  l1e: number;
  l1f: number;
  l1g: number;
  l1h: number;
  l1i: number;
  l2a: number;
  l2b: number;
  l3a: number;
  l3b: number;
  l4a: number;
  l4b: number;
  l5a: number;
  l5b: number;
  l6a: number;
  l6b: number;
  l7aRaw: number;
  isMfs: boolean;
  l8: number;
}

const DEFAULT_SIM: SimulatorValues = {
  l1a: 50000,
  l1b: 0,
  l1c: 1000,
  l1d: 0,
  l1e: 0,
  l1f: 0,
  l1g: 0,
  l1h: 0,
  l1i: 0,
  l2a: 250,
  l2b: 500,
  l3a: 1000,
  l3b: 1500,
  l4a: 4000,
  l4b: 0,
  l5a: 6000,
  l5b: 6000,
  l6a: 0,
  l6b: 0,
  l7aRaw: -2000,
  isMfs: false,
  l8: 10000,
};

export default function Session05View({ showBengali, itemIntent }: Session05ViewProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    itemIntent?.itemId ?? 'line-1'
  );
  const [selectedSubLineId, setSelectedSubLineId] = useState<string>('1a');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sim, setSim] = useState<SimulatorValues>(DEFAULT_SIM);

  useEffect(() => {
    if (itemIntent?.itemId) {
      setSearchQuery('');
      setSelectedSectionId(itemIntent.itemId);
    }
  }, [itemIntent]);

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase().replace(/[–—]/g, '-');
    if (!q) return SESSION_05_SECTIONS;
    const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
    return SESSION_05_SECTIONS.filter((sec) => {
      const matchSection =
        norm(sec.titleEn).includes(q) ||
        norm(sec.titleBn).includes(q) ||
        norm(sec.lineNumber).includes(q) ||
        (sec.chefsInsight ? norm(sec.chefsInsight.en).includes(q) : false) ||
        (sec.termNotes?.some(
          (t) => norm(t.term).includes(q) || norm(t.meaningEn).includes(q)
        ) ??
          false);
      const matchSub = sec.subLines.some(
        (sub) =>
          norm(sub.line).includes(q) ||
          norm(sub.whatToReport).includes(q) ||
          norm(sub.explanationEn).includes(q) ||
          norm(sub.explanationBn).includes(q)
      );
      return matchSection || matchSub;
    });
  }, [searchQuery]);

  const activeSection = useMemo(() => {
    return (
      filteredSections.find((s) => s.id === selectedSectionId) ||
      filteredSections[0] ||
      SESSION_05_SECTIONS[0]
    );
  }, [filteredSections, selectedSectionId]);

  const activeSubLine: SubLineItem = useMemo(() => {
    return (
      activeSection.subLines.find((s) => s.id === selectedSubLineId) ||
      activeSection.subLines[0]
    );
  }, [activeSection, selectedSubLineId]);

  const line1z =
    sim.l1a + sim.l1b + sim.l1c + sim.l1d + sim.l1e + sim.l1f + sim.l1g + sim.l1h;

  const lossLimit = sim.isMfs ? -1500 : -3000;
  const line7aEffective = sim.l7aRaw < lossLimit ? lossLimit : sim.l7aRaw;
  const capitalLossCarryforward =
    sim.l7aRaw < lossLimit ? Math.abs(sim.l7aRaw - lossLimit) : 0;

  const line9Total =
    line1z + sim.l2b + sim.l3b + sim.l4b + sim.l5b + sim.l6b + line7aEffective + sim.l8;

  const updateSimField = (key: keyof SimulatorValues, val: string) => {
    const parsed = Number(val);
    setSim((prev) => ({
      ...prev,
      [key]: Number.isNaN(parsed) ? 0 : parsed,
    }));
  };

  const applyPreset = (preset: 'employee' | 'retiree' | 'contractor') => {
    if (preset === 'employee') {
      setSim({
        ...DEFAULT_SIM,
        l1a: 65000,
        l1b: 0,
        l1c: 1200,
        l2a: 250,
        l2b: 700,
        l3a: 1400,
        l3b: 2000,
        l4a: 0,
        l4b: 0,
        l5a: 0,
        l5b: 0,
        l6a: 0,
        l6b: 0,
        l7aRaw: -5000,
        isMfs: false,
        l8: 0,
      });
    } else if (preset === 'retiree') {
      setSim({
        ...DEFAULT_SIM,
        l1a: 0,
        l1c: 0,
        l2a: 400,
        l2b: 1800,
        l3a: 900,
        l3b: 1600,
        l4a: 15000,
        l4b: 0,
        l5a: 24000,
        l5b: 24000,
        l6a: 20000,
        l6b: 17000,
        l7aRaw: 0,
        isMfs: false,
        l8: 0,
      });
    } else {
      setSim({
        ...DEFAULT_SIM,
        l1a: 0,
        l1c: 0,
        l2a: 0,
        l2b: 350,
        l3a: 0,
        l3b: 0,
        l4a: 0,
        l4b: 0,
        l5a: 0,
        l5b: 0,
        l6a: 0,
        l6b: 0,
        l7aRaw: 2500,
        isMfs: false,
        l8: 42000,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            {SESSION_05_META.sessionLabel} · {SESSION_05_META.taxYear}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {SESSION_05_META.sectionTitle}
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              সেশন-০৫ এর শিট অনুযায়ী ২০২৬ সালের Form 1040-এর প্রতিটি ইনকাম লাইন (Line 1a থেকে Line 9)
              মূল ইংরেজি লেখাসহ বাংলা ব্যাখ্যা ও উদাহরণ।
            </p>
          )}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search line (e.g. 1a, QCD, 1099-NEC)..."
            aria-label="Search Session 05 lines"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {/* Horizontal Line 1 - 9 Selector */}
      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
        {filteredSections.map((sec) => {
          const isActive = sec.id === activeSection.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                setSelectedSectionId(sec.id);
                setSelectedSubLineId(sec.subLines[0].id);
              }}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                isActive
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {sec.lineNumber}
            </button>
          );
        })}
      </div>

      {/* Two-Zone Educational Layout: Left Stage (~64%) + Right Formula Sandbox (~36%) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT STAGE: Selected Line Study View */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="space-y-1 border-b border-slate-100 pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono-tabular font-medium text-sky-700">
                  {activeSection.lineNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>2026 Form 1040</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-900">{activeSection.titleEn}</h2>
              {showBengali && (
                <p className="text-sm font-medium text-slate-700">{activeSection.titleBn}</p>
              )}
              {activeSection.introEn && (
                <p className="pt-2 text-sm leading-relaxed text-slate-600">
                  {activeSection.introEn}
                </p>
              )}
              {showBengali && (
                <p className="text-sm leading-relaxed text-slate-600">{activeSection.introBn}</p>
              )}
              {activeSection.formulaEn && (
                <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50/70 px-4 py-3">
                  <p className="text-xs font-medium text-sky-800">Formula (From Sheet)</p>
                  <p className="mt-1 font-mono-tabular text-sm font-semibold text-slate-900">
                    {activeSection.formulaEn}
                  </p>
                </div>
              )}
            </div>

            {/* Sub-line Selector Tabs when a line has multiple sub-lines */}
            {activeSection.subLines.length > 1 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-medium text-slate-500">
                  Select Sub-Line ({activeSection.subLines.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeSection.subLines.map((sub) => {
                    const isSubActive = sub.id === activeSubLine.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSelectedSubLineId(sub.id)}
                        className={`min-h-[40px] rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                          isSubActive
                            ? 'border-sky-600 bg-sky-50 text-sky-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        Line {sub.line}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Focused Sub-Line Deep Dive */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono-tabular text-base font-semibold text-slate-900">
                    Line {activeSubLine.line}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-sm font-medium text-slate-800">
                    {activeSubLine.whatToReport}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium">
                  {activeSubLine.flowsInto === 'Line 9' ||
                  activeSubLine.flowsInto === 'Line 1z' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Flows into {activeSubLine.flowsInto}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700">
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeSubLine.flowsInto}
                    </span>
                  )}
                </div>
              </div>

              {/* Exact English Explanation from Sheet */}
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500">
                  Original Sheet Text (English)
                </p>
                <p className="text-sm leading-relaxed text-slate-900">
                  <span className="font-medium">What to report:</span> {activeSubLine.whatToReport}
                </p>
                <p className="text-sm leading-relaxed text-slate-800">
                  <span className="font-medium">Explanation:</span> {activeSubLine.explanationEn}
                </p>
              </div>

              {/* Bengali Explanation */}
              {showBengali && (
                <div className="space-y-1.5 border-t border-slate-200 pt-3">
                  <p className="text-xs font-medium text-sky-700">সহজ বাংলা ব্যাখ্যা</p>
                  <p className="text-sm leading-relaxed text-slate-800">
                    {activeSubLine.explanationBn}
                  </p>
                </div>
              )}

              {/* Worked Example */}
              <div className="space-y-1.5 border-t border-slate-200 pt-3">
                <p className="text-xs font-medium text-slate-500">
                  {showBengali ? 'Worked Example (উদাহরণ)' : 'Worked Example'}
                </p>
                <p className="text-sm leading-relaxed text-slate-900">{activeSubLine.exampleEn}</p>
                {showBengali && (
                  <p className="text-sm leading-relaxed text-slate-700">
                    {activeSubLine.exampleBn}
                  </p>
                )}
              </div>
            </div>

            {/* Complete Table of All Sub-Lines in This Section */}
            {activeSection.subLines.length > 1 && (
              <div className="mt-6">
                <h3 className="mb-3 text-sm font-semibold text-slate-900">
                  All {activeSection.lineNumber} Sub-Lines Overview (Click any row to inspect)
                </h3>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-3.5 py-2.5">Line</th>
                        <th className="px-3.5 py-2.5">What to report</th>
                        <th className="px-3.5 py-2.5">Explanation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeSection.subLines.map((sub) => {
                        const selected = sub.id === activeSubLine.id;
                        return (
                          <tr
                            key={sub.id}
                            onClick={() => setSelectedSubLineId(sub.id)}
                            className={`cursor-pointer transition-colors ${
                              selected ? 'bg-sky-50/70' : 'hover:bg-slate-50'
                            }`}
                          >
                            <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900 whitespace-nowrap">
                              {sub.line}
                            </td>
                            <td className="px-3.5 py-2.5 font-medium text-slate-800">
                              {sub.whatToReport}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-600">{sub.explanationEn}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Key Terms & Concepts Clarified (Session 05) */}
          {activeSection.termNotes && activeSection.termNotes.length > 0 && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
                <BookOpen className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                <span>
                  Key Terms &amp; Concepts Clarified
                  {showBengali ? ' (এই সেকশনের জটিল শব্দ ও ধারণার সহজ ব্যাখ্যা)' : ''}
                </span>
              </div>
              <div className="space-y-2">
                {activeSection.termNotes.map((note) => (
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

          {/* Chef's Insight / Additional Info / Common Documents / Extra Table */}
          {(activeSection.chefsInsight ||
            activeSection.additionalInfoPoints ||
            activeSection.commonDocuments ||
            activeSection.extraTableRows) && (
            <div className="space-y-4">
              {activeSection.chefsInsight && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold tracking-wide text-amber-800">
                        CHEF’S INSIGHT
                      </p>
                      <p className="text-sm font-medium leading-relaxed text-slate-900">
                        {activeSection.chefsInsight.en}
                      </p>
                      {showBengali && (
                        <p className="text-sm leading-relaxed text-slate-700">
                          {activeSection.chefsInsight.bn}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeSection.additionalInfoPoints && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-slate-900">
                      {activeSection.additionalInfoTitle}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {activeSection.additionalInfoPoints.map((pt, idx) => (
                      <li key={idx} className="space-y-0.5 text-sm">
                        <p className="leading-relaxed text-slate-900">{pt.en}</p>
                        {showBengali && (
                          <p className="leading-relaxed text-slate-600">{pt.bn}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeSection.commonDocuments && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-slate-600" aria-hidden="true" />
                    <h3 className="text-sm font-semibold text-slate-900">Common Documents</h3>
                  </div>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5">Document</th>
                          <th className="px-3.5 py-2.5">Use</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {activeSection.commonDocuments.map((doc, idx) => (
                          <tr key={idx}>
                            <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900 whitespace-nowrap">
                              {doc.document}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-700">
                              <span>{doc.use}</span>
                              {showBengali && (
                                <span className="block text-xs text-slate-500">{doc.useBn}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeSection.extraTableRows && activeSection.extraTableColumns && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {activeSection.extraTableTitle}
                  </h3>
                  <div className="overflow-x-auto rounded-lg border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5">{activeSection.extraTableColumns[0]}</th>
                          <th className="px-3.5 py-2.5">{activeSection.extraTableColumns[1]}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {activeSection.extraTableRows.map((row, idx) => (
                          <tr key={idx}>
                            <td className="px-3.5 py-2.5 font-medium text-slate-900">
                              {row.col1}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-700">
                              <span>{row.col2}</span>
                              {showBengali && (
                                <span className="block pt-0.5 text-xs text-slate-500">
                                  {row.col2Bn}
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT DECK: Interactive Line 9 Total Income Formula Sandbox */}
        <aside className="rounded-xl border border-slate-200 bg-white p-5 space-y-5 lg:col-span-4 lg:sticky lg:top-6">
          <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Line 9 Total Income Sandbox
              </h2>
              <p className="text-xs text-slate-500">
                {showBengali
                  ? 'শিটের সূত্র অনুযায়ী লাইভ হিসাব দেখুন'
                  : 'Live calculation using sheet formula'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSim(DEFAULT_SIM)}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* Preset Scenarios */}
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-500">Sample Sheet Scenarios</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('employee')}
                className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                W-2 + Tips + Loss
              </button>
              <button
                type="button"
                onClick={() => applyPreset('retiree')}
                className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                Retiree (QCD + SS)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('contractor')}
                className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                1099-NEC (Line 8)
              </button>
            </div>
          </div>

          {/* Inputs strictly following Session 05 lines */}
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">1a (W-2 Box 1)</span>
                <input
                  type="number"
                  value={sim.l1a}
                  onChange={(e) => updateSimField('l1a', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">1b–1h (Other 1)</span>
                <input
                  type="number"
                  value={sim.l1c}
                  onChange={(e) => updateSimField('l1c', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-amber-700">1i (Combat Elect.)</span>
                <input
                  type="number"
                  value={sim.l1i}
                  onChange={(e) => updateSimField('l1i', e.target.value)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                />
              </label>
              <div className="space-y-1">
                <span className="block font-medium text-emerald-700">1z (Sum 1a–1h)</span>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 px-2.5 py-1.5 font-mono-tabular text-sm font-semibold text-emerald-900">
                  ${line1z.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-amber-700">2a (Tax-exempt)</span>
                <input
                  type="number"
                  value={sim.l2a}
                  onChange={(e) => updateSimField('l2a', e.target.value)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">2b (Taxable Int.)</span>
                <input
                  type="number"
                  value={sim.l2b}
                  onChange={(e) => updateSimField('l2b', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-amber-700">3a (Qualified Div)</span>
                <input
                  type="number"
                  value={sim.l3a}
                  onChange={(e) => updateSimField('l3a', e.target.value)}
                  className="w-full rounded-lg border border-amber-200 bg-amber-50/40 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-amber-600 focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">3b (Ordinary Div)</span>
                <input
                  type="number"
                  value={sim.l3b}
                  onChange={(e) => updateSimField('l3b', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">4b (Taxable IRA)</span>
                <input
                  type="number"
                  value={sim.l4b}
                  onChange={(e) => updateSimField('l4b', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">5b (Taxable Pens.)</span>
                <input
                  type="number"
                  value={sim.l5b}
                  onChange={(e) => updateSimField('l5b', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">6b (Taxable SS)</span>
                <input
                  type="number"
                  value={sim.l6b}
                  onChange={(e) => updateSimField('l6b', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="block font-medium text-slate-700">8 (Schedule 1 L10)</span>
                <input
                  type="number"
                  value={sim.l8}
                  onChange={(e) => updateSimField('l8', e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-700">7a (Capital Gain / Loss)</span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={sim.isMfs}
                    onChange={(e) => setSim((p) => ({ ...p, isMfs: e.target.checked }))}
                    className="rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                  />
                  MFS ($1,500 limit)
                </label>
              </div>
              <input
                type="number"
                value={sim.l7aRaw}
                onChange={(e) => updateSimField('l7aRaw', e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono-tabular text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
              {capitalLossCarryforward > 0 && (
                <p className="text-xs text-amber-800">
                  Loss capped at{' '}
                  <span className="font-mono-tabular font-semibold">
                    -${Math.abs(lossLimit).toLocaleString()}
                  </span>{' '}
                  this year ·{' '}
                  <span className="font-mono-tabular font-semibold">
                    ${capitalLossCarryforward.toLocaleString()}
                  </span>{' '}
                  carries forward.
                </p>
              )}
            </div>
          </div>

          {/* Live Line 9 Result */}
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-sky-900">Line 9 — Total Income</span>
              <span className="font-mono-tabular text-xl font-bold text-slate-900">
                ${line9Total.toLocaleString()}
              </span>
            </div>
            <p className="font-mono-tabular text-[11px] leading-relaxed text-slate-600">
              1z ({line1z.toLocaleString()}) + 2b ({sim.l2b.toLocaleString()}) + 3b (
              {sim.l3b.toLocaleString()}) + 4b ({sim.l4b.toLocaleString()}) + 5b (
              {sim.l5b.toLocaleString()}) + 6b ({sim.l6b.toLocaleString()}) + 7a (
              {line7aEffective.toLocaleString()}) + 8 ({sim.l8.toLocaleString()})
            </p>
            <div className="flex items-center gap-1.5 border-t border-sky-200/80 pt-2 text-[11px] text-amber-800">
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Excluded from sum: 1i (${sim.l1i.toLocaleString()}), 2a (${sim.l2a.toLocaleString()}
                ), 3a (${sim.l3a.toLocaleString()})
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
