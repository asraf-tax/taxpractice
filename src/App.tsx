/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Session05View from './components/Session05View';
import Session04View from './components/Session04View';
import IncomeFlowView from './components/IncomeFlowView';
import PracticeQAView from './components/PracticeQAView';
import TricksAndTablesView from './components/TricksAndTablesView';
import Schedule1Part1View from './components/Schedule1Part1View';
import PayrollView from './components/PayrollView';
import Sessions010203View from './components/Sessions010203View';
import AllSchedulesView from './components/AllSchedulesView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';

type ActiveTab =
  | 'practice-qa'
  | 'sessions-01-03'
  | 'session-04'
  | 'session-05'
  | 'schedule-1'
  | 'schedules-hub'
  | 'payroll'
  | 'income-flow'
  | 'tricks-tables';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('practice-qa');
  const [showBengali, setShowBengali] = useState<boolean>(true);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'practice-qa', label: 'Practice Q&A' },
    { id: 'sessions-01-03', label: 'Sessions 01–03' },
    { id: 'session-04', label: 'Session 04' },
    { id: 'session-05', label: 'Session 05' },
    { id: 'schedule-1', label: 'Schedule 1' },
    { id: 'schedules-hub', label: 'Schedules & 1099s' },
    { id: 'payroll', label: 'Payroll 2026' },
    { id: 'income-flow', label: 'Line 9 Flow' },
    { id: 'tricks-tables', label: 'Tricks & Tables' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: 3-zone contract (Brand wordmark — nav links — primary actions) */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-3.5">
          <a
            href="#practice-qa"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('practice-qa');
            }}
            className="font-display text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg"
          >
            Form 1040 · Tax Year 2026
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-2.5 xl:gap-4">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isActive
                      ? 'text-sky-700 underline decoration-2 underline-offset-8'
                      : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton showBengali={showBengali} />
            <button
              type="button"
              onClick={() => setShowBengali((prev) => !prev)}
              className="min-h-[40px] rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 sm:px-4"
            >
              {showBengali ? 'English + বাংলা' : 'English Only'}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Nav Bar (Single-line scrollable tabs below lg) */}
        <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  isActive ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'practice-qa' && <PracticeQAView showBengali={showBengali} />}
        {activeTab === 'sessions-01-03' && <Sessions010203View showBengali={showBengali} />}
        {activeTab === 'session-05' && <Session05View showBengali={showBengali} />}
        {activeTab === 'schedule-1' && <Schedule1Part1View showBengali={showBengali} />}
        {activeTab === 'schedules-hub' && <AllSchedulesView showBengali={showBengali} />}
        {activeTab === 'session-04' && <Session04View showBengali={showBengali} />}
        {activeTab === 'payroll' && <PayrollView showBengali={showBengali} />}
        {activeTab === 'income-flow' && <IncomeFlowView showBengali={showBengali} />}
        {activeTab === 'tricks-tables' && <TricksAndTablesView showBengali={showBengali} />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>U.S. Individual Taxation, Business Tax, EA Part 3 &amp; Payroll (2026)</span>
          <span>Prepared from Sessions 01–05, All 14 Schedules &amp; Form 1099s, Payroll 2026 &amp; Form 1040 Rules</span>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
