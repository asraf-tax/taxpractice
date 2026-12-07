import { useEffect, useState } from 'react';
import { BookOpen, Scale } from 'lucide-react';
import { SESSION_04_TOPICS } from '../data/session04Data';

interface Session04ViewProps {
  showBengali: boolean;
  itemIntent?: { itemId?: string; nonce: number };
}

export default function Session04View({ showBengali, itemIntent }: Session04ViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    itemIntent?.itemId ?? SESSION_04_TOPICS[0].id
  );

  useEffect(() => {
    if (itemIntent?.itemId) {
      setSelectedTopicId(itemIntent.itemId);
    }
  }, [itemIntent]);

  const activeTopic =
    SESSION_04_TOPICS.find((t) => t.id === selectedTopicId) || SESSION_04_TOPICS[0];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Session 04 · Tax Year 2026
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          U.S. Individual Taxation — Foundations (Topics 1–9)
        </h1>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            সেশন-০৪ এর শিট অনুযায়ী রিটার্ন তৈরির আগের মৌলিক নিয়ম: কে কোন ফর্ম ফাইল করবে, IRS ও Treasury,
            ট্যাক্স ইয়ার ও ডেডলাইন, Combat Zone, SSN/ITIN/ATIN/PTIN, Filing Status ও Dependents।
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Topic Sidebar */}
        <nav
          aria-label="Session 04 Topics"
          className="rounded-xl border border-slate-200 bg-white p-2 lg:col-span-4"
        >
          <div className="space-y-1">
            {SESSION_04_TOPICS.map((topic) => {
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

        {/* Topic Content Stage */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="space-y-1.5 border-b border-slate-100 pb-4">
              <p className="font-mono-tabular text-xs font-semibold text-sky-700">
                {activeTopic.topicNumber} · Tax Year 2026
              </p>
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

            {/* Content Blocks */}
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

            {/* Comparison / Deadlines Table if present */}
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
                          <th key={i} className="px-3.5 py-2.5">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {activeTopic.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0
                                  ? 'font-medium text-slate-900'
                                  : 'font-mono-tabular text-slate-700'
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

            {/* Key Terms & Concepts Clarified */}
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

            {/* Example */}
            {activeTopic.exampleEn && (
              <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-900">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Practical Example</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-900">{activeTopic.exampleEn}</p>
                {showBengali && activeTopic.exampleBn && (
                  <p className="text-sm leading-relaxed text-slate-700">
                    {activeTopic.exampleBn}
                  </p>
                )}
              </div>
            )}

            {/* Legal References */}
            {activeTopic.legalRefs.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Scale className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Important Legal References</span>
                </div>
                <ul className="space-y-1 text-xs leading-relaxed text-slate-700">
                  {activeTopic.legalRefs.map((ref, idx) => (
                    <li key={idx} className="font-mono-tabular">
                      • {ref}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
