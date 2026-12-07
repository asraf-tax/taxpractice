import { useEffect, useState } from 'react';
import { BookOpen, Briefcase, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SESSIONS_01_02_03_TOPICS } from '../data/sessions010203Data';

interface Sessions010203ViewProps {
  showBengali: boolean;
  itemIntent?: { itemId?: string; nonce: number };
}

type SessionTab = 'All' | 'Session 01' | 'Session 02' | 'Session 03';

export default function Sessions010203View({ showBengali, itemIntent }: Sessions010203ViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<SessionTab>('All');
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    itemIntent?.itemId ?? SESSIONS_01_02_03_TOPICS[0].id
  );

  useEffect(() => {
    if (itemIntent?.itemId) {
      setActiveSubTab('All');
      setSelectedTopicId(itemIntent.itemId);
    }
  }, [itemIntent]);

  const visibleTopics =
    activeSubTab === 'All'
      ? SESSIONS_01_02_03_TOPICS
      : SESSIONS_01_02_03_TOPICS.filter((t) => t.sessionNumber === activeSubTab);

  const activeTopic =
    visibleTopics.find((t) => t.id === selectedTopicId) || visibleTopics[0] || SESSIONS_01_02_03_TOPICS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Sessions 01, 02 &amp; 03 · Core Curriculum
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Personal Tax, Business Entities &amp; IRS Representation
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              সেশন ০১ (পার্সোনাল ট্যাক্স ও ফর্ম ১০৪০ ফ্লো), সেশন ০২ (বিজনেস এনটিটি, ৮৮৩২/২৫৫৩, Hobby vs Business,
              ডেডলাইন ও ক্লায়েন্ট ইনটেক) এবং সেশন ০৩ (EA Part 3, Circular 230, Form 2848/8821/9465/656/843/911)।
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(['All', 'Session 01', 'Session 02', 'Session 03'] as SessionTab[]).map((tab) => {
            const isSelected = activeSubTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveSubTab(tab);
                  const nextList =
                    tab === 'All'
                      ? SESSIONS_01_02_03_TOPICS
                      : SESSIONS_01_02_03_TOPICS.filter((t) => t.sessionNumber === tab);
                  if (nextList.length > 0 && !nextList.some((t) => t.id === selectedTopicId)) {
                    setSelectedTopicId(nextList[0].id);
                  }
                }}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab === 'Session 01'
                  ? '01 · Personal'
                  : tab === 'Session 02'
                  ? '02 · Business'
                  : tab === 'Session 03'
                  ? '03 · IRS Rep (EA P3)'
                  : 'All (01–03)'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Sidebar */}
        <nav
          aria-label="Sessions 01 to 03 Topics"
          className="rounded-xl border border-slate-200 bg-white p-2 lg:col-span-4"
        >
          <div className="space-y-1">
            {visibleTopics.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTopicId(topic.id)}
                  className={`flex w-full min-h-[44px] flex-col items-start rounded-lg px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    isActive
                      ? 'bg-sky-50 text-sky-900'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="font-mono-tabular text-[11px] font-semibold text-sky-700">
                    {topic.topicNumber}
                  </span>
                  <span className="text-sm font-medium leading-snug">{topic.titleEn}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Main Content */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="space-y-1.5 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2 font-mono-tabular text-xs font-semibold text-sky-700">
                {activeTopic.sessionNumber === 'Session 01' ? (
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                ) : activeTopic.sessionNumber === 'Session 02' ? (
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {activeTopic.sessionNumber} · {activeTopic.topicNumber}
                </span>
              </div>
              <h2 className="text-xl font-semibold text-slate-900">{activeTopic.titleEn}</h2>
              {showBengali && (
                <p className="text-sm font-medium text-slate-700">{activeTopic.titleBn}</p>
              )}
              <p className="pt-1 text-sm leading-relaxed text-slate-700">
                {activeTopic.summaryEn}
              </p>
              {showBengali && (
                <p className="text-sm leading-relaxed text-slate-600">{activeTopic.summaryBn}</p>
              )}
            </div>

            <div className="space-y-5">
              {activeTopic.blocks.map((block, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{block.headingEn}</h3>
                    {showBengali && (
                      <p className="text-xs font-medium text-sky-700">{block.headingBn}</p>
                    )}
                  </div>
                  <ul className="space-y-2">
                    {block.bulletsEn.map((enItem, bIdx) => (
                      <li key={bIdx} className="space-y-0.5 text-sm">
                        <p className="leading-relaxed text-slate-900">• {enItem}</p>
                        {showBengali && block.bulletsBn[bIdx] && (
                          <p className="pl-3 leading-relaxed text-slate-600">
                            {block.bulletsBn[bIdx]}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {activeTopic.table && (
              <div className="space-y-2.5">
                <h3 className="text-sm font-semibold text-slate-900">
                  {activeTopic.table.titleEn}
                </h3>
                <div className="overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        {activeTopic.table.headers.map((h, i) => (
                          <th key={i} className="px-4 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {activeTopic.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/60">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 text-xs sm:text-sm ${
                                cIdx === 0 ? 'font-medium text-slate-900' : ''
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

            {activeTopic.termNotes && activeTopic.termNotes.length > 0 && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-950">
                  <BookOpen className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                  <span>
                    Key Terms &amp; Concepts Clarified
                    {showBengali ? ' (এই সেকশনের জটিল শব্দ ও ধারণার সহজ ব্যাখ্যা)' : ''}
                  </span>
                </div>
                <div className="space-y-2">
                  {activeTopic.termNotes.map((note) => (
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

            {activeTopic.exampleEn && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-900">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Practical Example</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-900">{activeTopic.exampleEn}</p>
                {showBengali && activeTopic.exampleBn && (
                  <p className="text-sm leading-relaxed text-slate-700">{activeTopic.exampleBn}</p>
                )}
              </div>
            )}

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Key Preparer Takeaway</span>
              </div>
              <p className="text-sm font-medium text-slate-900">{activeTopic.keyTakeawayEn}</p>
              {showBengali && (
                <p className="text-sm text-slate-700">{activeTopic.keyTakeawayBn}</p>
              )}
              <p className="pt-1 font-mono-tabular text-[11px] text-slate-500">
                Source: {activeTopic.refs.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
