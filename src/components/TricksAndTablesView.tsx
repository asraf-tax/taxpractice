import { useState } from 'react';
import TricksView from './TricksView';
import QuickTablesView from './QuickTablesView';

interface TricksAndTablesViewProps {
  showBengali: boolean;
}

export default function TricksAndTablesView({ showBengali }: TricksAndTablesViewProps) {
  const [subTab, setSubTab] = useState<'tricks' | 'tables'>('tricks');

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1.5 w-fit">
        <button
          type="button"
          onClick={() => setSubTab('tricks')}
          className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            subTab === 'tricks'
              ? 'bg-sky-600 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          ProSeries Tricks
        </button>
        <button
          type="button"
          onClick={() => setSubTab('tables')}
          className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            subTab === 'tables'
              ? 'bg-sky-600 text-white'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          Quick Tables
        </button>
      </div>

      {subTab === 'tricks' ? (
        <TricksView showBengali={showBengali} />
      ) : (
        <QuickTablesView showBengali={showBengali} />
      )}
    </div>
  );
}
