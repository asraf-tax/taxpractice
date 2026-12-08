/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import Session05View from './components/Session05View';
import Session04View from './components/Session04View';
import IncomeFlowView from './components/IncomeFlowView';
import PracticeQAView from './components/PracticeQAView';
import TricksAndTablesView, { CheatSheetSubTab } from './components/TricksAndTablesView';
import Schedule1Part1View from './components/Schedule1Part1View';
import PayrollView from './components/PayrollView';
import Sessions010203View from './components/Sessions010203View';
import AllSchedulesView, { SchedulesHubSection } from './components/AllSchedulesView';
import GlobalSearchModal from './components/GlobalSearchModal';
import ForeignIncomeView from './components/ForeignIncomeView';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { NavTargetTab } from './data/taxAcronymsData';
import { SearchDocument } from './utils/globalSearchEngine';

type ActiveTab =
  | 'practice-qa'
  | 'sessions-01-03'
  | 'session-04'
  | 'session-05'
  | 'schedule-1'
  | 'schedules-hub'
  | 'payroll'
  | 'income-flow'
  | 'foreign-income'
  | 'tricks-tables';

type DropdownKey = 'form-1040' | 'schedules-1099s';

interface SubNavOption {
  id: string;
  tab: ActiveTab;
  hubSection?: SchedulesHubSection;
  label: string;
  subtitleEn: string;
  subtitleBn: string;
}

const FORM_1040_ITEMS: SubNavOption[] = [
  {
    id: 'f1040-basics',
    tab: 'sessions-01-03',
    label: 'Basics & Entities',
    subtitleEn: 'Tax Fundamentals, 1065, 1120-S & Due Diligence',
    subtitleBn: 'Sessions 01–03 · ট্যাক্সের ভিত্তি ও বিজনেস এন্টিটি',
  },
  {
    id: 'f1040-status',
    tab: 'session-04',
    label: 'Status & Dependents',
    subtitleEn: 'Filing Status, HOH, Credits & Standard Deduction',
    subtitleBn: 'Session 04 · ফাইলিং স্ট্যাটাস ও ডিপেন্ডেন্ট',
  },
  {
    id: 'f1040-income',
    tab: 'session-05',
    label: 'Income Lines 1–9',
    subtitleEn: 'W-2, 1099-INT/DIV/B/R & Social Security',
    subtitleBn: 'Session 05 · Form 1040 মূল আয়ের লাইনসমূহ',
  },
  {
    id: 'f1040-flow',
    tab: 'income-flow',
    label: 'Line 9 Income Flow',
    subtitleEn: 'End-to-End Routing Diagram from Docs to 1040',
    subtitleBn: 'ডকুমেন্ট থেকে Form 1040 Line 9 ফ্লো চার্ট',
  },
  {
    id: 'f1040-foreign',
    tab: 'foreign-income',
    label: 'Foreign Income (FEIE & FTC)',
    subtitleEn: 'Form 2555 ($132,900), Housing ($39,870), Form 1116 FTC & FBAR',
    subtitleBn: 'Form 2555 ($132,900), হাউজিং, Form 1116 FTC ও FBAR',
  },
];

const SCHEDULES_1099_ITEMS: SubNavOption[] = [
  {
    id: 'sch-1',
    tab: 'schedule-1',
    label: 'Schedule 1 (Part I & II)',
    subtitleEn: 'Additional Income (L1–10) & Adjustments / SE Trio (L11–26)',
    subtitleBn: 'Part I অতিরিক্ত আয় ও Part II অ্যাডজাস্টমেন্ট',
  },
  {
    id: 'sch-hub',
    tab: 'schedules-hub',
    hubSection: 'schedules',
    label: '14 IRS Schedules',
    subtitleEn: 'Schedules A, B, C, D, E, F, SE, K-1, 8812, EIC & Flow',
    subtitleBn: '১৪টি IRS Schedule, ম্যাট্রিক্স ও রাউটার',
  },
  {
    id: 'sch-1099',
    tab: 'schedules-hub',
    hubSection: 'form-1099s',
    label: 'Form 1099 Suite',
    subtitleEn: '24 Information Returns (NEC, K, R, DA, Q, SSA-1099)',
    subtitleBn: 'সব ধরনের Form 1099 ও Flow ম্যাট্রিক্স',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('practice-qa');
  const [hubIntent, setHubIntent] = useState<{
    section: SchedulesHubSection;
    itemId?: string;
    nonce: number;
  }>({
    section: 'schedules',
    nonce: 0,
  });
  const [sch1Intent, setSch1Intent] = useState<
    { part: 'part1' | 'part2'; itemId?: string; nonce: number } | undefined
  >(undefined);
  const [cheatSheetIntent, setCheatSheetIntent] = useState<
    { subTab: CheatSheetSubTab; nonce: number } | undefined
  >(undefined);
  const [itemIntent, setItemIntent] = useState<
    { itemId?: string; nonce: number } | undefined
  >(undefined);
  const [drillIntent, setDrillIntent] = useState<
    { keyword: string; nonce: number } | undefined
  >(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [showBengali, setShowBengali] = useState<boolean>(true);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDropdown(null);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpenDropdown(null);
        setIsSearchOpen((prev) => !prev);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavigateFromSearch = (doc: SearchDocument) => {
    const nonce = Date.now();
    setActiveTab(doc.targetTab);
    setOpenDropdown(null);
    setIsSearchOpen(false);

    if (doc.targetTab === 'schedule-1') {
      const part =
        doc.sch1Part ||
        (doc.whereItGoes?.includes('Part II') || doc.whereItGoes?.includes('Line 13') || doc.whereItGoes?.includes('Line 15') || doc.whereItGoes?.includes('Line 16') || doc.whereItGoes?.includes('Line 17') || doc.whereItGoes?.includes('Line 20')
          ? 'part2'
          : 'part1');
      const inferredItemId =
        doc.itemId ||
        (doc.id === 'acr-sep' || doc.id === 'acr-simple' || doc.id === 'acr-solo401k'
          ? 'p2-line-16'
          : doc.id === 'acr-hsa' || doc.id === 'acr-hdhp'
          ? 'p2-line-13'
          : doc.id === 'acr-seca'
          ? 'p2-line-15'
          : doc.id === 'acr-ira' || doc.id === 'acr-magi'
          ? 'p2-line-20'
          : doc.id === 'acr-msa'
          ? 'p2-line-23'
          : doc.id === 'acr-ptc'
          ? 'p2-line-17'
          : doc.id === 'acr-agi'
          ? 'p2-line-26'
          : undefined);
      setSch1Intent({ part, itemId: inferredItemId, nonce });
    } else if (doc.targetTab === 'schedules-hub') {
      setHubIntent({
        section: doc.hubSection ?? 'schedules',
        itemId: doc.itemId,
        nonce,
      });
    } else if (doc.targetTab === 'tricks-tables') {
      setCheatSheetIntent({ subTab: doc.cheatSheetTab ?? 'acronyms', nonce });
    } else if (doc.itemId) {
      setItemIntent({ itemId: doc.itemId, nonce });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeFromSearch = (keyword: string) => {
    setDrillIntent({ keyword, nonce: Date.now() });
    setActiveTab('practice-qa');
    setOpenDropdown(null);
    setIsSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateFromAcronyms = (tab: NavTargetTab, hint?: string) => {
    const nonce = Date.now();
    setActiveTab(tab);
    if (tab === 'schedule-1') {
      const itemId = hint?.includes('Line 16')
        ? 'p2-line-16'
        : hint?.includes('Line 13')
        ? 'p2-line-13'
        : hint?.includes('Line 15')
        ? 'p2-line-15'
        : hint?.includes('Line 17')
        ? 'p2-line-17'
        : hint?.includes('Line 20')
        ? 'p2-line-20'
        : hint?.includes('Line 23')
        ? 'p2-line-23'
        : hint?.includes('Line 26')
        ? 'p2-line-26'
        : hint?.includes('Line 8c')
        ? 'line-8c'
        : hint?.includes('Line 8a')
        ? 'line-8a'
        : undefined;
      setSch1Intent({
        part: hint?.includes('Part I') && !hint?.includes('Part II') ? 'part1' : 'part2',
        itemId,
        nonce,
      });
    } else if (tab === 'schedules-hub') {
      const is1099 = hint?.includes('1099');
      setHubIntent({ section: is1099 ? 'form-1099s' : 'schedules', nonce });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isForm1040Active =
    activeTab === 'sessions-01-03' ||
    activeTab === 'session-04' ||
    activeTab === 'session-05' ||
    activeTab === 'income-flow' ||
    activeTab === 'foreign-income';

  const isSchedulesActive = activeTab === 'schedule-1' || activeTab === 'schedules-hub';

  const activeForm1040Item = FORM_1040_ITEMS.find((i) => i.tab === activeTab);
  const activeScheduleItem = SCHEDULES_1099_ITEMS.find((i) =>
    i.tab === 'schedule-1'
      ? activeTab === 'schedule-1'
      : activeTab === 'schedules-hub' && i.hubSection === hubIntent.section
  );

  const selectSubOption = (opt: SubNavOption) => {
    setActiveTab(opt.tab);
    if (opt.hubSection) {
      setHubIntent((prev) => ({ section: opt.hubSection!, nonce: prev.nonce + 1 }));
    }
    setOpenDropdown(null);
  };

  const handleMobileGroupClick = (group: DropdownKey) => {
    if (group === 'form-1040') {
      if (!isForm1040Active) setActiveTab('sessions-01-03');
    } else {
      if (!isSchedulesActive) setActiveTab('schedule-1');
    }
  };

  const mobileSubItems = isForm1040Active
    ? FORM_1040_ITEMS
    : isSchedulesActive
    ? SCHEDULES_1099_ITEMS
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: Clean 5-Item Navigation (Practice Q&A, Form 1040, Schedules & 1099s, Payroll 2026, Cheat Sheets) */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-40">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-3.5">
          <a
            href="#practice-qa"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('practice-qa');
              setOpenDropdown(null);
            }}
            className="font-display text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 sm:text-lg"
          >
            Form 1040 · Tax Year 2026
          </a>

          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {/* 1. Practice Q&A */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('practice-qa');
                setOpenDropdown(null);
              }}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                activeTab === 'practice-qa'
                  ? 'text-sky-700 underline decoration-2 underline-offset-8'
                  : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
              }`}
            >
              Practice Q&amp;A
            </button>

            {/* 2. Form 1040 Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'form-1040'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'form-1040' ? null : 'form-1040'))
                }
                className={`inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isForm1040Active
                    ? 'text-sky-700 underline decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
                }`}
              >
                <span>Form 1040</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === 'form-1040' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'form-1040' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2.5 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-900/5 z-50"
                >
                  {FORM_1040_ITEMS.map((item) => {
                    const selected = activeTab === item.tab;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => selectSubOption(item)}
                        className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          selected
                            ? 'bg-sky-50 text-sky-900'
                            : 'text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{item.label}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {showBengali ? item.subtitleBn : item.subtitleEn}
                          </p>
                        </div>
                        {selected && (
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. Schedules & 1099s Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openDropdown === 'schedules-1099s'}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === 'schedules-1099s' ? null : 'schedules-1099s'
                  )
                }
                className={`inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                  isSchedulesActive
                    ? 'text-sky-700 underline decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
                }`}
              >
                <span>Schedules &amp; 1099s</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    openDropdown === 'schedules-1099s' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'schedules-1099s' && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2.5 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-slate-900/5 z-50"
                >
                  {SCHEDULES_1099_ITEMS.map((item) => {
                    const selected =
                      item.tab === 'schedule-1'
                        ? activeTab === 'schedule-1'
                        : activeTab === 'schedules-hub' && item.hubSection === hubIntent.section;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => selectSubOption(item)}
                        className={`flex w-full items-start justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          selected
                            ? 'bg-sky-50 text-sky-900'
                            : 'text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{item.label}</p>
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            {showBengali ? item.subtitleBn : item.subtitleEn}
                          </p>
                        </div>
                        {selected && (
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 4. Payroll 2026 */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('payroll');
                setOpenDropdown(null);
              }}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                activeTab === 'payroll'
                  ? 'text-sky-700 underline decoration-2 underline-offset-8'
                  : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
              }`}
            >
              Payroll 2026
            </button>

            {/* 5. Cheat Sheets */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('tricks-tables');
                setOpenDropdown(null);
              }}
              className={`py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                activeTab === 'tricks-tables'
                  ? 'text-sky-700 underline decoration-2 underline-offset-8'
                  : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8'
              }`}
            >
              Cheat Sheets
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setIsSearchOpen(true);
              }}
              aria-label="Open Advanced Search (Ctrl+K)"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 sm:px-3"
            >
              <Search className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline-block rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                Ctrl K
              </kbd>
            </button>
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

        {/* Desktop Subtle Active Group Bar (instant 1-click switch inside Form 1040 or Schedules & 1099s) */}
        {(activeForm1040Item || activeScheduleItem) && (
          <div className="hidden lg:block border-t border-slate-100 bg-slate-50/80">
            <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-500">
                  {isForm1040Active ? 'Form 1040:' : 'Schedules & 1099s:'}
                </span>
                {(isForm1040Active ? FORM_1040_ITEMS : SCHEDULES_1099_ITEMS).map((opt) => {
                  const selected =
                    opt.tab === 'schedule-1'
                      ? activeTab === 'schedule-1'
                      : opt.hubSection
                      ? activeTab === 'schedules-hub' && opt.hubSection === hubIntent.section
                      : activeTab === opt.tab;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectSubOption(opt)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-slate-500">
                {(activeForm1040Item || activeScheduleItem)?.[showBengali ? 'subtitleBn' : 'subtitleEn']}
              </span>
            </div>
          </div>
        )}

        {/* Mobile & Tablet Nav Bar (Row 1: 5 Main Menus, Row 2: Active Group Sub-tabs) */}
        <div className="lg:hidden border-t border-slate-100">
          <div className="flex items-center gap-2 overflow-x-auto px-4 py-2">
            {[
              { id: 'practice-qa', label: 'Practice Q&A', active: activeTab === 'practice-qa', onClick: () => setActiveTab('practice-qa') },
              { id: 'form-1040', label: 'Form 1040', active: isForm1040Active, onClick: () => handleMobileGroupClick('form-1040') },
              { id: 'schedules-1099s', label: 'Schedules & 1099s', active: isSchedulesActive, onClick: () => handleMobileGroupClick('schedules-1099s') },
              { id: 'payroll', label: 'Payroll 2026', active: activeTab === 'payroll', onClick: () => setActiveTab('payroll') },
              { id: 'tricks-tables', label: 'Cheat Sheets', active: activeTab === 'tricks-tables', onClick: () => setActiveTab('tricks-tables') },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={m.onClick}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  m.active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mobileSubItems && (
            <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-slate-50 px-4 py-1.5">
              {mobileSubItems.map((opt) => {
                const selected =
                  opt.tab === 'schedule-1'
                    ? activeTab === 'schedule-1'
                    : opt.hubSection
                    ? activeTab === 'schedules-hub' && opt.hubSection === hubIntent.section
                    : activeTab === opt.tab;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectSubOption(opt)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-sky-600 text-white'
                        : 'border border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'practice-qa' && (
          <PracticeQAView showBengali={showBengali} drillIntent={drillIntent} />
        )}
        {activeTab === 'sessions-01-03' && (
          <Sessions010203View showBengali={showBengali} itemIntent={itemIntent} />
        )}
        {activeTab === 'session-05' && (
          <Session05View showBengali={showBengali} itemIntent={itemIntent} />
        )}
        {activeTab === 'schedule-1' && (
          <Schedule1Part1View showBengali={showBengali} deepLinkIntent={sch1Intent} />
        )}
        {activeTab === 'schedules-hub' && (
          <AllSchedulesView showBengali={showBengali} sectionIntent={hubIntent} />
        )}
        {activeTab === 'session-04' && (
          <Session04View showBengali={showBengali} itemIntent={itemIntent} />
        )}
        {activeTab === 'payroll' && (
          <PayrollView showBengali={showBengali} itemIntent={itemIntent} />
        )}
        {activeTab === 'income-flow' && <IncomeFlowView showBengali={showBengali} />}
        {activeTab === 'foreign-income' && (
          <ForeignIncomeView showBengali={showBengali} itemIntent={itemIntent} />
        )}
        {activeTab === 'tricks-tables' && (
          <TricksAndTablesView
            showBengali={showBengali}
            subTabIntent={cheatSheetIntent}
            onNavigate={handleNavigateFromAcronyms}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>U.S. Individual Taxation, Business Tax, EA Part 3 &amp; Payroll (2026)</span>
          <span>Prepared from Tax Basics &amp; Entities, Status/Income, All 14 Schedules &amp; Form 1099s, Payroll 2026 &amp; Cheat Sheets</span>
        </div>
      </footer>

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        showBengali={showBengali}
        onNavigateToDoc={handleNavigateFromSearch}
        onPracticeKeyword={handlePracticeFromSearch}
      />

      <OfflineIndicator />
    </div>
  );
}
