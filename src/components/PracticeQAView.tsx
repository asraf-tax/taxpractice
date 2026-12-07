import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  EyeOff,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { PracticeQA } from '../data/practiceQuestionsData';
import {
  generatePracticeTest,
  TOPIC_FOCUS_OPTIONS,
  TopicFocus,
} from '../utils/scenarioGenerator';
import {
  generateCustomKeywordTest,
  inspectCustomKeyword,
  QUICK_MICRO_TOPICS,
} from '../utils/customKeywordExam';

interface PracticeQAViewProps {
  showBengali: boolean;
  drillIntent?: { keyword: string; nonce: number };
}

type SessionFilter = 'All' | 'Sessions 01–03' | 'Session 04' | 'Session 05' | 'Schedule 1' | 'Payroll';
type ViewMode = 'exam' | 'drill' | 'all-qa';
type ReviewFilter = 'all' | 'wrong' | 'correct';
type TestLength = 15 | 20;

function getCorrectIndices(q: PracticeQA): number[] {
  if (q.isMultiSelect && q.correctIndices && q.correctIndices.length > 0) {
    return [...q.correctIndices].sort((a, b) => a - b);
  }
  return [q.correctIndex];
}

function isQuestionCorrect(q: PracticeQA, selected: number[] | undefined): boolean {
  if (!selected || selected.length === 0) return false;
  const expected = getCorrectIndices(q);
  const actual = [...selected].sort((a, b) => a - b);
  return actual.length === expected.length && actual.every((val, i) => val === expected[i]);
}

export default function PracticeQAView({ showBengali, drillIntent }: PracticeQAViewProps) {
  const seenSignaturesRef = useRef<Set<string>>(new Set());

  const [sessionFilter, setSessionFilter] = useState<SessionFilter>('All');
  const [topicFocus, setTopicFocus] = useState<TopicFocus>('all');
  const [customKeywordInput, setCustomKeywordInput] = useState<string>('');
  const [activeCustomQuery, setActiveCustomQuery] = useState<string>('');
  const [customError, setCustomError] = useState<string>('');
  const [testLength, setTestLength] = useState<TestLength>(15);
  const [testNumber, setTestNumber] = useState<number>(1);
  const [testQuestions, setTestQuestions] = useState<PracticeQA[]>(() =>
    generatePracticeTest(15, 'All', seenSignaturesRef.current, 'all')
  );

  const [viewMode, setViewMode] = useState<ViewMode>('exam');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Answers selected per question ID (array supports both single-select & multi-select)
  const [answers, setAnswers] = useState<Record<string, number[]>>({});

  // Exam Mode submit & review state
  const [examSubmitted, setExamSubmitted] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  // Instant Drill / Q&A Sheet reveal state
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandAllAnswers, setExpandAllAnswers] = useState<boolean>(true);

  const activeTopicMeta = TOPIC_FOCUS_OPTIONS.find((t) => t.id === topicFocus);

  const liveKeywordReport = useMemo(
    () => inspectCustomKeyword(customKeywordInput),
    [customKeywordInput]
  );

  const startCustomKeywordExam = (query: string, nextLength: TestLength = testLength) => {
    const clean = query.trim();
    if (!clean) return;
    if (seenSignaturesRef.current.size > 5000) {
      seenSignaturesRef.current.clear();
    }
    const { questions } = generateCustomKeywordTest(
      clean,
      nextLength,
      seenSignaturesRef.current
    );
    if (questions.length === 0) {
      setCustomError(
        `No matching tax/payroll rules found for "${clean}". Try W-2, FUTA, Before Line 1, 1099-G, 1099-C, Gambling, HSA, or ITIN.`
      );
      return;
    }
    setCustomError('');
    setCustomKeywordInput(clean);
    setActiveCustomQuery(clean);
    setTestQuestions(questions);
    setTestLength(nextLength);
    setTestNumber((n) => n + 1);
    setAnswers({});
    setExamSubmitted(false);
    setReviewFilter('all');
    setRevealedIds({});
    setCurrentIndex(0);
    setSearchQuery('');
  };

  useEffect(() => {
    if (drillIntent?.keyword) {
      startCustomKeywordExam(drillIntent.keyword, 15);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drillIntent]);

  const startNewTest = (
    nextLength: TestLength,
    nextScope: SessionFilter,
    nextTopic: TopicFocus = topicFocus
  ) => {
    if (seenSignaturesRef.current.size > 5000) {
      seenSignaturesRef.current.clear();
    }
    const fresh = generatePracticeTest(nextLength, nextScope, seenSignaturesRef.current, nextTopic);
    setActiveCustomQuery('');
    setCustomError('');
    setTestQuestions(fresh);
    setTestLength(nextLength);
    setSessionFilter(nextScope);
    setTopicFocus(nextTopic);
    setTestNumber((n) => n + 1);
    setAnswers({});
    setExamSubmitted(false);
    setReviewFilter('all');
    setRevealedIds({});
    setCurrentIndex(0);
    setSearchQuery('');
  };

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return testQuestions;
    return testQuestions.filter(
      (item) =>
        item.topicTag.toLowerCase().includes(q) ||
        item.questionEn.toLowerCase().includes(q) ||
        item.questionBn.toLowerCase().includes(q) ||
        item.answerEn.toLowerCase().includes(q) ||
        item.answerBn.toLowerCase().includes(q)
    );
  }, [testQuestions, searchQuery]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQ: PracticeQA | undefined = filteredQuestions[safeIndex];

  const answeredCount = testQuestions.reduce((acc, q) => {
    return (answers[q.id]?.length ?? 0) > 0 ? acc + 1 : acc;
  }, 0);

  const correctCount = testQuestions.reduce((acc, q) => {
    return isQuestionCorrect(q, answers[q.id]) ? acc + 1 : acc;
  }, 0);

  const wrongCount = testQuestions.length - correctCount;
  const scorePercent =
    testQuestions.length > 0 ? Math.round((correctCount / testQuestions.length) * 100) : 0;

  const allAnsweredInExam =
    testQuestions.length > 0 && answeredCount === testQuestions.length;

  const handleSelectExamOption = (q: PracticeQA, optionIdx: number) => {
    if (examSubmitted) return;
    setAnswers((prev) => {
      if (q.isMultiSelect) {
        const current = prev[q.id] ?? [];
        const exists = current.includes(optionIdx);
        const next = exists
          ? current.filter((i) => i !== optionIdx)
          : [...current, optionIdx].sort((a, b) => a - b);
        return { ...prev, [q.id]: next };
      }
      return { ...prev, [q.id]: [optionIdx] };
    });
  };

  const handleSelectDrillOption = (q: PracticeQA, optionIdx: number) => {
    if (q.isMultiSelect) {
      setAnswers((prev) => {
        const current = prev[q.id] ?? [];
        const exists = current.includes(optionIdx);
        const next = exists
          ? current.filter((i) => i !== optionIdx)
          : [...current, optionIdx].sort((a, b) => a - b);
        return { ...prev, [q.id]: next };
      });
      return;
    }
    setAnswers((prev) => ({ ...prev, [q.id]: [optionIdx] }));
    setRevealedIds((prev) => ({ ...prev, [q.id]: true }));
  };

  const toggleReveal = (questionId: string) => {
    setRevealedIds((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleSubmitExam = () => {
    if (!allAnsweredInExam) return;
    setExamSubmitted(true);
    setReviewFilter('all');
  };

  const jumpToFirstUnanswered = () => {
    const idx = testQuestions.findIndex((q) => (answers[q.id]?.length ?? 0) === 0);
    if (idx !== -1) {
      setSearchQuery('');
      setCurrentIndex(idx);
    }
  };

  const examReviewList = useMemo(() => {
    return testQuestions
      .map((item, idx) => ({ item, number: idx + 1 }))
      .filter(({ item }) => {
        const ok = isQuestionCorrect(item, answers[item.id]);
        if (reviewFilter === 'wrong') return !ok;
        if (reviewFilter === 'correct') return ok;
        return true;
      });
  }, [testQuestions, answers, reviewFilter]);

  const multiSelectCount = testQuestions.filter((q) => q.isMultiSelect).length;

  return (
    <div className="space-y-6">
      {/* Header & Score / New Test Trigger */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Test #{testNumber} · {testLength} Randomized Scenarios ({multiSelectCount} Multi-Select) ·{' '}
            {activeCustomQuery
              ? `Custom Keyword Focus: "${activeCustomQuery}" (Across Matched Sheets)`
              : topicFocus !== 'all' && activeTopicMeta
              ? `Topic Focus: ${activeTopicMeta.labelEn}`
              : 'Sessions 01–05, Schedule 1, Payroll & Form 1040 IRS Knowledge'}
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Practice Test Exam &amp; Q&amp;A
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              সবগুলো ({testLength}টি) প্রশ্নের উত্তর সিলেক্ট করে শেষে একসাথে <strong>Submit Exam</strong>{' '}
              দিন — অথবা নিচে <strong>Topic Focus</strong> বা <strong>Custom Micro-Topic Search</strong> দিয়ে{' '}
              <code>Before Line 1</code>, <code>FUTA</code>, বা <code>W-2</code> (সবগুলো সেশন ও শিট মিলিয়ে) যেকোনো নির্দিষ্ট
              বিষয়ের ওপর ১৫/২০ প্রশ্নের আলাদা পরীক্ষা দিন।
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 font-mono-tabular text-xs text-slate-700">
            {viewMode === 'exam' && !examSubmitted ? (
              <>
                Selected: <strong className="text-sky-700">{answeredCount}</strong>/
                {testQuestions.length}
              </>
            ) : (
              <>
                Score: <strong className="text-emerald-700">{correctCount}</strong>/
                {testQuestions.length} ({scorePercent}%)
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              activeCustomQuery
                ? startCustomKeywordExam(activeCustomQuery, testLength)
                : startNewTest(testLength, sessionFilter, topicFocus)
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            New Test ({testLength} Qs)
          </button>
        </div>
      </div>

      {/* Controls Bar: Mode, Question Count (15 / 20), Scope, Topic Focus, Search */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setViewMode('exam')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'exam'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Exam Mode (Submit at End)
              </button>
              <button
                type="button"
                onClick={() => setViewMode('drill')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'drill'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Instant Drill
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all-qa')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'all-qa'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Q&amp;A Sheet ({filteredQuestions.length})
              </button>
            </div>

            {/* 15 or 20 Questions Selector */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              {([15, 20] as TestLength[]).map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() =>
                    activeCustomQuery
                      ? startCustomKeywordExam(activeCustomQuery, len)
                      : startNewTest(len, sessionFilter, topicFocus)
                  }
                  className={`min-h-[36px] rounded-md px-3 py-1.5 font-mono-tabular text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    testLength === len
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {len} Qs
                </button>
              ))}
            </div>

            {/* Session Scope */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(['All', 'Sessions 01–03', 'Session 04', 'Session 05', 'Schedule 1', 'Payroll'] as SessionFilter[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => startNewTest(testLength, tab, 'all')}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    !activeCustomQuery && topicFocus === 'all' && sessionFilter === tab
                      ? 'bg-sky-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

        <div className="flex flex-wrap items-center gap-2">
          {viewMode === 'all-qa' && (
            <button
              type="button"
              onClick={() => setExpandAllAnswers((p) => !p)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              {expandAllAnswers ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Hide Answers
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Show All Answers
                </>
              )}
            </button>
          )}

          {!(viewMode === 'exam' && examSubmitted) && (
            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentIndex(0);
                }}
                placeholder="Filter current test..."
                aria-label="Filter current test questions"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
            </div>
          )}
        </div>
        </div>

        {/* Topic Focus Bar: Dedicated 15Q / 20Q Exam on Any Specific Topic or Form */}
        <div className="flex flex-col gap-2 border-t border-slate-100 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="topic-focus-select"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap"
            >
              <Target className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              Topic Focus (Single-Topic Exam):
            </label>
            <select
              id="topic-focus-select"
              value={topicFocus}
              onChange={(e) => {
                const nextTopic = e.target.value as TopicFocus;
                const matched = TOPIC_FOCUS_OPTIONS.find((t) => t.id === nextTopic);
                const nextScope: SessionFilter =
                  nextTopic === 'all' ||
                  !matched ||
                  matched.session === 'All' ||
                  matched.session === 'Form 1040 & IRS'
                    ? 'All'
                    : matched.session;
                startNewTest(testLength, nextScope, nextTopic);
              }}
              className="min-h-[38px] max-w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            >
              {TOPIC_FOCUS_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {showBengali ? `${opt.labelEn} — ${opt.labelBn}` : opt.labelEn}
                </option>
              ))}
            </select>
          </div>

          {!activeCustomQuery && topicFocus !== 'all' && activeTopicMeta && (
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-sky-700">
                100% focused ({testLength} Qs · varied patterns)
              </span>
              <button
                type="button"
                onClick={() => startNewTest(testLength, 'All', 'all')}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                Reset to Mixed
              </button>
            </div>
          )}
        </div>

        {/* Cross-Sheet Custom Micro-Topic / Keyword Exam Builder */}
        <div className="space-y-2.5 border-t border-slate-100 pt-2.5">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                startCustomKeywordExam(customKeywordInput, testLength);
              }}
              className="flex flex-1 flex-wrap items-center gap-2"
            >
              <label
                htmlFor="custom-keyword-exam-input"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Custom Micro-Topic / Cross-Sheet Exam:
              </label>
              <input
                id="custom-keyword-exam-input"
                type="text"
                value={customKeywordInput}
                onChange={(e) => {
                  setCustomKeywordInput(e.target.value);
                  setCustomError('');
                }}
                placeholder="Type any exact line, form, or topic (e.g. Before Line 1, FUTA, W-2, 1099-C, Gambling)..."
                className="min-w-[230px] flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
              />
              <button
                type="submit"
                disabled={!customKeywordInput.trim() || liveKeywordReport.totalPatternCount === 0}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap shrink-0"
              >
                Start {testLength}Q Custom Exam
              </button>
              {activeCustomQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setCustomKeywordInput('');
                    startNewTest(testLength, 'All', 'all');
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                >
                  Clear Custom Exam
                </button>
              )}
            </form>

            {customKeywordInput.trim() && (
              <div className="text-xs">
                {liveKeywordReport.totalPatternCount > 0 ? (
                  <span className="font-medium text-emerald-700">
                    Matched across: {liveKeywordReport.matchedSessions.join(' · ')} ({liveKeywordReport.totalPatternCount} patterns)
                  </span>
                ) : (
                  <span className="font-medium text-rose-600">
                    No match found — try W-2, FUTA, Before Line 1, 1099-G, Gambling, Crypto, HSA
                  </span>
                )}
              </div>
            )}
          </div>

          {customError && (
            <p className="text-xs font-medium text-rose-600">{customError}</p>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 mr-1">
              Quick Micro-Topics:
            </span>
            {QUICK_MICRO_TOPICS.map((chip) => {
              const isSelected = activeCustomQuery.toLowerCase() === chip.query.toLowerCase();
              return (
                <button
                  key={chip.query}
                  type="button"
                  onClick={() => startCustomKeywordExam(chip.query, testLength)}
                  className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'border-amber-400 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ===================================================================
          MODE 1: EXAM MODE (BEFORE SUBMIT -> SELECT ALL -> SUBMIT -> RESULTS)
         =================================================================== */}
      {viewMode === 'exam' && !examSubmitted && currentQ && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Exam Navigator & Submit Box */}
          <aside className="rounded-xl border border-slate-200 bg-white p-4 space-y-4 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-slate-700">
                Exam Progress ({answeredCount}/{testQuestions.length})
              </h2>
              <span className="font-mono-tabular text-xs text-slate-500">
                Q{safeIndex + 1} of {filteredQuestions.length}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {filteredQuestions.map((q, idx) => {
                const isCurrent = idx === safeIndex;
                const isSelected = (answers[q.id]?.length ?? 0) > 0;

                let style = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                if (isSelected) {
                  style = 'border-sky-400 bg-sky-50 text-sky-900 font-medium';
                }
                if (isCurrent) {
                  style = `${style} ring-2 ring-sky-600 font-semibold`;
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`min-h-[38px] rounded-md border font-mono-tabular text-xs transition-colors ${style}`}
                    aria-label={`Question ${idx + 1}: ${isSelected ? 'Answered' : 'Unanswered'}${
                      q.isMultiSelect ? ' (Multi-select)' : ''
                    }`}
                  >
                    {idx + 1}
                    {q.isMultiSelect ? '*' : ''}
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-slate-500">
              * Marks questions where you can select multiple answers.
            </p>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-700">
                <span>Answered:</span>
                <span className="font-mono-tabular font-semibold">
                  {answeredCount} / {testQuestions.length}
                </span>
              </div>
              {!allAnsweredInExam ? (
                <>
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    {showBengali
                      ? `সবগুলো উত্তর সিলেক্ট করুন (${testQuestions.length - answeredCount}টি বাকি আছে)।`
                      : `Select answers for all ${testQuestions.length} questions (${testQuestions.length - answeredCount} left) to submit.`}
                  </p>
                  <button
                    type="button"
                    onClick={jumpToFirstUnanswered}
                    className="w-full min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-100"
                  >
                    Go to Next Unanswered
                  </button>
                </>
              ) : (
                <p className="text-[11px] font-medium text-emerald-800">
                  {showBengali
                    ? 'সবগুলো প্রশ্নের উত্তর দেওয়া হয়েছে! এখন Submit Exam দিন।'
                    : 'All questions answered! Submit your exam to see your score & explanations.'}
                </p>
              )}

              <button
                type="button"
                disabled={!allAnsweredInExam}
                onClick={handleSubmitExam}
                className="inline-flex w-full min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                Submit Exam ({answeredCount}/{testQuestions.length})
              </button>
            </div>
          </aside>

          {/* Right: Active Exam Question (Single OR Multiple Select, No Spoiler) */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs text-slate-500">
                <span className="font-mono-tabular font-semibold text-sky-700">
                  Question {safeIndex + 1} of {filteredQuestions.length}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{currentQ.session}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-slate-700">{currentQ.topicTag}</span>
              </div>

              <span className="font-mono-tabular text-xs font-medium text-slate-500">
                {(answers[currentQ.id]?.length ?? 0) > 0
                  ? `${answers[currentQ.id].length} selected`
                  : 'Not answered yet'}
              </span>
            </div>

            {/* Clear Multi-Select Instruction Banner When Applicable */}
            {currentQ.isMultiSelect ? (
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2 text-xs font-semibold text-sky-900">
                Select Multiple (Checkboxes): Choose ALL correct options that apply.
                {showBengali && (
                  <span className="block pt-0.5 font-normal text-sky-800">
                    একাধিক উত্তর প্রযোজ্য—সঠিক সবগুলো অপশনে টিক দিন।
                  </span>
                )}
              </div>
            ) : (
              <p className="text-xs font-medium text-slate-500">
                Single Choice · Select 1 correct option
              </p>
            )}

            <div className="space-y-2.5">
              <p className="text-[15px] font-semibold leading-relaxed text-slate-900">
                Q: {currentQ.questionEn}
              </p>
              {showBengali && (
                <p className="border-l-2 border-sky-200 pl-3 text-sm leading-relaxed text-slate-700">
                  প্রশ্ন: {currentQ.questionBn}
                </p>
              )}
            </div>

            {/* Option Cards (Checkboxes for Multi-Select, Radio Letter Boxes for Single-Select) */}
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const selectedList = answers[currentQ.id] ?? [];
                const isSelected = selectedList.includes(idx);

                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelectExamOption(currentQ, idx)}
                    className={`flex w-full min-h-[44px] items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/80 text-sky-950 ring-1 ring-sky-600'
                        : 'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-slate-50'
                    }`}
                  >
                    {currentQ.isMultiSelect ? (
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          isSelected
                            ? 'border-sky-600 bg-sky-600 text-white'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono-tabular text-xs font-semibold ${
                          isSelected
                            ? 'border-sky-600 bg-sky-600 text-white'
                            : 'border-slate-300 bg-white text-slate-600'
                        }`}
                      >
                        {opt.label}
                      </span>
                    )}

                    <div className="flex-1 space-y-0.5 text-sm">
                      <p className="font-medium leading-snug">
                        {currentQ.isMultiSelect ? `${opt.label}. ` : ''}
                        {opt.textEn}
                      </p>
                      {showBengali && opt.textBn !== opt.textEn && (
                        <p className="text-xs leading-snug opacity-85">{opt.textBn}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Next / Previous / Submit Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              <div className="flex items-center gap-2">
                {safeIndex < filteredQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700"
                  >
                    Next Question
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!allAnsweredInExam}
                    onClick={handleSubmitExam}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Submit Exam
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          MODE 1B: EXAM SUBMITTED -> SCORE CARD + FULL ANSWER EXPLANATIONS
         =================================================================== */}
      {viewMode === 'exam' && examSubmitted && (
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Exam #{testNumber} Graded Results</span>
                </div>
                <h2 className="font-mono-tabular text-2xl font-bold text-slate-900 sm:text-3xl">
                  {correctCount} / {testQuestions.length} Correct ({scorePercent}%)
                </h2>
                {showBengali && (
                  <p className="text-sm text-slate-600">
                    আপনার {testQuestions.length}টি প্রশ্নের মধ্যে <strong>{correctCount}টি</strong>{' '}
                    সঠিক এবং <strong>{wrongCount}টি</strong> ভুল হয়েছে। নিচে প্রতিটি প্রশ্নের সঠিক
                    উত্তর ও বিস্তারিত ব্যাখ্যা দেওয়া হলো।
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  activeCustomQuery
                    ? startCustomKeywordExam(activeCustomQuery, testLength)
                    : startNewTest(testLength, sessionFilter, topicFocus)
                }
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-sky-600 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Start New Exam ({testLength} Qs)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setReviewFilter('all')}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                  reviewFilter === 'all'
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                All Questions ({testQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('wrong')}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                  reviewFilter === 'wrong'
                    ? 'bg-rose-700 text-white'
                    : 'border border-rose-200 bg-rose-50/70 text-rose-900 hover:bg-rose-100'
                }`}
              >
                Wrong Answers ({wrongCount})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter('correct')}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 font-mono-tabular text-xs font-medium transition-colors ${
                  reviewFilter === 'correct'
                    ? 'bg-emerald-700 text-white'
                    : 'border border-emerald-200 bg-emerald-50/70 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                Correct Answers ({correctCount})
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {examReviewList.map(({ item, number }) => {
              const userChoiceList = answers[item.id] ?? [];
              const ok = isQuestionCorrect(item, userChoiceList);
              const expectedList = getCorrectIndices(item);
              const userLabels = userChoiceList.map((i) => item.options[i]?.label).join(', ') || '-';
              const correctLabels = expectedList.map((i) => item.options[i]?.label).join(', ');

              return (
                <div
                  key={item.id}
                  className={`rounded-xl border bg-white p-5 space-y-3.5 ${
                    ok ? 'border-emerald-200' : 'border-rose-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="text-xs text-slate-500">
                      <span className="font-mono-tabular font-semibold text-sky-700">
                        Q{number}
                      </span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.session}</span>
                      <span className="mx-2" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-slate-700">{item.topicTag}</span>
                      {item.isMultiSelect && (
                        <>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-semibold text-sky-700">Multi-Select</span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        ok ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {ok ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          Correct
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          Incorrect
                        </>
                      )}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-semibold leading-relaxed text-slate-900">
                      Q: {item.questionEn}
                    </p>
                    {showBengali && (
                      <p className="text-sm leading-relaxed text-slate-700">
                        প্রশ্ন: {item.questionBn}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs">
                    <div
                      className={`rounded-lg border p-3 space-y-1 ${
                        ok
                          ? 'border-emerald-200 bg-emerald-50/50 text-emerald-950'
                          : 'border-rose-200 bg-rose-50/70 text-rose-950'
                      }`}
                    >
                      <p className="font-semibold">Your Selection ({userLabels}):</p>
                      <ul className="space-y-1 list-disc pl-4">
                        {userChoiceList.map((idx) => {
                          const opt = item.options[idx];
                          if (!opt) return null;
                          return (
                            <li key={idx}>
                              <span>
                                {opt.label}. {opt.textEn}
                              </span>
                              {showBengali && opt.textBn !== opt.textEn && (
                                <span className="block opacity-85">{opt.textBn}</span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 space-y-1 text-emerald-950">
                      <p className="font-semibold">Correct Answer ({correctLabels}):</p>
                      <ul className="space-y-1 list-disc pl-4">
                        {expectedList.map((idx) => {
                          const opt = item.options[idx];
                          if (!opt) return null;
                          return (
                            <li key={idx}>
                              <span>
                                {opt.label}. {opt.textEn}
                              </span>
                              {showBengali && opt.textBn !== opt.textEn && (
                                <span className="block opacity-85">{opt.textBn}</span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-1.5">
                    <p className="text-xs font-semibold text-slate-900">
                      Explanation: {item.answerEn}
                    </p>
                    {showBengali && (
                      <p className="text-xs leading-relaxed text-slate-700">
                        ব্যাখ্যা: {item.answerBn}
                      </p>
                    )}
                    <p className="border-t border-slate-200 pt-1.5 text-xs text-sky-900">
                      <strong>ProSeries Workflow:</strong> {item.proSeriesTipEn}
                      {showBengali ? ` — ${item.proSeriesTipBn}` : ''}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty Filter State */}
      {!(viewMode === 'exam' && examSubmitted) && filteredQuestions.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-900">
            No matching questions in Test #{testNumber}.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="min-h-[38px] rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700"
          >
            Clear Filter
          </button>
        </div>
      )}

      {/* ===================================================================
          MODE 2: INSTANT Q&A DRILL (Supports both Single & Multi-Select)
         =================================================================== */}
      {viewMode === 'drill' && currentQ && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <aside className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 lg:col-span-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-slate-700">
                Test #{testNumber} Questions ({filteredQuestions.length})
              </h2>
              <span className="font-mono-tabular text-xs text-slate-500">
                #{safeIndex + 1} of {filteredQuestions.length}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {filteredQuestions.map((q, idx) => {
                const isCurrent = idx === safeIndex;
                const isRev = Boolean(revealedIds[q.id]);
                const ok = isQuestionCorrect(q, answers[q.id]);

                let style = 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                if (isRev && ok) {
                  style = 'border-emerald-300 bg-emerald-50 text-emerald-900';
                } else if (isRev && !ok) {
                  style = 'border-rose-300 bg-rose-50 text-rose-900';
                } else if ((answers[q.id]?.length ?? 0) > 0) {
                  style = 'border-sky-300 bg-sky-50 text-sky-900';
                }
                if (isCurrent) {
                  style = `${style} ring-2 ring-sky-600 font-semibold`;
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`min-h-[38px] rounded-md border font-mono-tabular text-xs transition-colors ${style}`}
                    aria-label={`Question ${idx + 1}: ${q.topicTag}`}
                  >
                    {idx + 1}
                    {q.isMultiSelect ? '*' : ''}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 space-y-1">
              <p className="font-medium text-slate-700">Current Question Topic:</p>
              <p>
                {currentQ.session} · {currentQ.topicTag}
              </p>
            </div>
          </aside>

          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="text-xs text-slate-500">
                <span className="font-mono-tabular font-semibold text-sky-700">
                  Question {safeIndex + 1}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{currentQ.session}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-slate-700">{currentQ.topicTag}</span>
              </div>

              <button
                type="button"
                onClick={() => toggleReveal(currentQ.id)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {revealedIds[currentQ.id] ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Hide Answer
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Check / Show Answer
                  </>
                )}
              </button>
            </div>

            {currentQ.isMultiSelect && (
              <div className="rounded-lg border border-sky-200 bg-sky-50/70 px-3.5 py-2 text-xs font-semibold text-sky-900">
                Select Multiple (Checkboxes): Pick all correct options, then click Check Answer.
                {showBengali && (
                  <span className="block pt-0.5 font-normal text-sky-800">
                    সঠিক সবগুলো অপশনে টিক দিয়ে Check Answer বাটনে ক্লিক করুন।
                  </span>
                )}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-base font-semibold leading-relaxed text-slate-900">
                Q: {currentQ.questionEn}
              </p>
              {showBengali && (
                <p className="text-sm leading-relaxed text-slate-700">
                  প্রশ্ন: {currentQ.questionBn}
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const chosenList = answers[currentQ.id] ?? [];
                const expectedList = getCorrectIndices(currentQ);
                const isRevealed = Boolean(revealedIds[currentQ.id]);
                const isSelected = chosenList.includes(idx);
                const isCorrect = expectedList.includes(idx);

                let btnStyle =
                  'border-slate-200 bg-white text-slate-900 hover:border-sky-400 hover:bg-sky-50/40';
                if (!isRevealed && isSelected) {
                  btnStyle = 'border-sky-600 bg-sky-50/80 text-sky-950 ring-1 ring-sky-600';
                } else if (isRevealed) {
                  if (isCorrect) {
                    btnStyle = 'border-emerald-400 bg-emerald-50/70 text-emerald-950';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'border-rose-300 bg-rose-50/70 text-rose-950';
                  } else {
                    btnStyle = 'border-slate-200 bg-slate-50/50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelectDrillOption(currentQ, idx)}
                    className={`flex w-full min-h-[44px] items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${btnStyle}`}
                  >
                    {currentQ.isMultiSelect ? (
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          isSelected
                            ? 'border-sky-600 bg-sky-600 text-white'
                            : 'border-slate-300 bg-white text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    ) : (
                      <span className="mt-0.5 font-mono-tabular text-xs font-semibold text-slate-600">
                        {opt.label}.
                      </span>
                    )}
                    <div className="flex-1 space-y-0.5 text-sm">
                      <p className="font-medium leading-snug">
                        {currentQ.isMultiSelect ? `${opt.label}. ` : ''}
                        {opt.textEn}
                      </p>
                      {showBengali && opt.textBn !== opt.textEn && (
                        <p className="text-xs leading-snug opacity-85">{opt.textBn}</p>
                      )}
                    </div>
                    {isRevealed && isCorrect && (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-label="Correct answer"
                      />
                    )}
                    {isRevealed && isSelected && !isCorrect && (
                      <XCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-700"
                        aria-label="Incorrect selection"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {currentQ.isMultiSelect && !revealedIds[currentQ.id] && (
              <button
                type="button"
                disabled={(answers[currentQ.id]?.length ?? 0) === 0}
                onClick={() => toggleReveal(currentQ.id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Check Answer ({answers[currentQ.id]?.length ?? 0} selected)
              </button>
            )}

            {revealedIds[currentQ.id] && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
                <p className="text-sm font-semibold leading-relaxed text-emerald-950">
                  {currentQ.answerEn}
                </p>
                {showBengali && (
                  <p className="text-sm leading-relaxed text-slate-800">{currentQ.answerBn}</p>
                )}
                <div className="border-t border-emerald-200/80 pt-2 text-xs text-slate-700 space-y-0.5">
                  <p>
                    <strong>ProSeries Workflow:</strong> {currentQ.proSeriesTipEn}
                  </p>
                  {showBengali && <p>{currentQ.proSeriesTipBn}</p>}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-100 pt-4">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              {safeIndex >= filteredQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    activeCustomQuery
                      ? startCustomKeywordExam(activeCustomQuery, testLength)
                      : startNewTest(testLength, sessionFilter, topicFocus)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Start New Test ({testLength} Qs)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700"
                >
                  Next Question
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================
          MODE 3: CURRENT TEST ALWAYS Q&A SHEET
         =================================================================== */}
      {viewMode === 'all-qa' && filteredQuestions.length > 0 && (
        <div className="space-y-4">
          {filteredQuestions.map((item, idx) => {
            const isAnswerVisible = expandAllAnswers || Boolean(revealedIds[item.id]);
            const expectedList = getCorrectIndices(item);
            return (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <div className="text-xs text-slate-500">
                    <span className="font-mono-tabular font-semibold text-sky-700">
                      Q{idx + 1}
                    </span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.session}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-slate-700">{item.topicTag}</span>
                    {item.isMultiSelect && (
                      <>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-semibold text-sky-700">
                          Multi-Select ({expectedList.length} answers)
                        </span>
                      </>
                    )}
                  </div>

                  {!expandAllAnswers && (
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="min-h-[34px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {isAnswerVisible ? 'Hide Answer' : 'Show Answer'}
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-semibold leading-relaxed text-slate-900">
                    Q: {item.questionEn}
                  </p>
                  {showBengali && (
                    <p className="text-sm leading-relaxed text-slate-700">
                      প্রশ্ন: {item.questionBn}
                    </p>
                  )}
                </div>

                {isAnswerVisible && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                    <ul className="space-y-1 text-xs font-medium text-emerald-950 list-disc pl-4">
                      {expectedList.map((ci) => {
                        const opt = item.options[ci];
                        if (!opt) return null;
                        return (
                          <li key={ci}>
                            {opt.label}. {opt.textEn}
                            {showBengali && opt.textBn !== opt.textEn ? ` (${opt.textBn})` : ''}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="text-sm font-semibold leading-relaxed text-emerald-950">
                      {item.answerEn}
                    </p>
                    {showBengali && (
                      <p className="text-sm leading-relaxed text-slate-800">{item.answerBn}</p>
                    )}
                    <p className="pt-1 text-xs text-slate-600">
                      <strong>ProSeries:</strong> {item.proSeriesTipEn}
                      {showBengali ? ` — ${item.proSeriesTipBn}` : ''}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
