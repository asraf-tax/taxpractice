import { useEffect, useState } from 'react';
import TricksView from './TricksView';
import QuickTablesView from './QuickTablesView';
import DecisionLookupView from './DecisionLookupView';
import AcronymsView from './AcronymsView';
import { NavTargetTab } from '../data/taxAcronymsData';

export type CheatSheetSubTab = 'tricks' | 'tables' | 'lookup' | 'acronyms';

interface TricksAndTablesViewProps {
  showBengali: boolean;
  subTabIntent?: { subTab: CheatSheetSubTab; nonce: number };
  onNavigate?: (tab: NavTargetTab, hint?: string) => void;
}

export default function TricksAndTablesView({
  showBengali,
  subTabIntent,
  onNavigate,
}: TricksAndTablesViewProps) {
  const [subTab, setSubTab] = useState<CheatSheetSubTab>(subTabIntent?.subTab ?? 'tricks');

  useEffect(() => {
    if (subTabIntent) {
      setSubTab(subTabIntent.subTab);
    }
  }, [subTabIntent]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5">
          <button
            type="button"
            onClick={() => setSubTab('tricks')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              subTab === 'tricks'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            ProSeries Tricks &amp; Hooks
          </button>
          <button
            type="button"
            onClick={() => setSubTab('tables')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              subTab === 'tables'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Master Quick Tables
          </button>
          <button
            type="button"
            onClick={() => setSubTab('acronyms')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              subTab === 'acronyms'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Acronyms &amp; Full Forms
          </button>
          <button
            type="button"
            onClick={() => setSubTab('lookup')}
            className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
              subTab === 'lookup'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Scenario &amp; Trap Finder
          </button>
        </div>

        <p className="text-xs text-slate-500">
          Sessions 01–05 · Schedule 1 · Payroll 2026 · Form 1040 IRS Rules
        </p>
      </div>

      {subTab === 'tricks' && <TricksView showBengali={showBengali} />}
      {subTab === 'tables' && <QuickTablesView showBengali={showBengali} />}
      {subTab === 'acronyms' && (
        <AcronymsView showBengali={showBengali} onNavigate={onNavigate} />
      )}
      {subTab === 'lookup' && <DecisionLookupView showBengali={showBengali} />}
    </div>
  );
}
