import { ALL_14_SCHEDULES } from '../data/allSchedulesData';
import { ALL_FORM_1099S } from '../data/form1099Data';
import { PAYROLL_2026_W2_UPDATES, PAYROLL_TOPICS } from '../data/payroll2026Data';
import { PRACTICE_QA_LIST } from '../data/practiceQuestionsData';
import { SCHEDULE_1_LINES } from '../data/schedule1Part1Data';
import { SCHEDULE_1_PART_2_LINES } from '../data/schedule1Part2Data';
import { SESSION_04_TOPICS } from '../data/session04Data';
import { SESSION_05_SECTIONS } from '../data/session05Data';
import { SESSIONS_01_02_03_TOPICS } from '../data/sessions010203Data';
import { NavTargetTab, TAX_ACRONYMS_DATA } from '../data/taxAcronymsData';
import { CATEGORY_META, TAX_NODES } from '../data/taxatlas/taxKnowledgeGraph';
import {
  FOREIGN_10_MISTAKES,
  FOREIGN_2026_AMOUNTS,
  FOREIGN_2026_DEADLINES,
  FOREIGN_CASE_STUDIES,
  FTC_INCOME_CATEGORIES,
  OTHER_INTERNATIONAL_FORMS,
} from '../data/foreignIncomeData';

export type SearchScopeFilter =
  | 'all'
  | 'acronyms'
  | 'schedule-1'
  | 'schedules-1099s'
  | 'form-1040'
  | 'payroll'
  | 'qa-rules';

export interface SearchDocument {
  id: string;
  scope: Exclude<SearchScopeFilter, 'all'>;
  categoryLabel: string;
  badgeText: string;
  title: string;
  fullForm?: string;
  subtitleBn?: string;
  summaryEn: string;
  summaryBn?: string;
  keyFacts: string[];
  whereItGoes?: string;
  phaseOutSummary?: string;
  proSeriesShortcut?: string;
  exampleEn?: string;
  exampleBn?: string;
  aliases: string[];
  searchBlob: string;
  targetTab: NavTargetTab;
  hubSection?: 'schedules' | 'form-1099s';
  cheatSheetTab?: 'tricks' | 'tables' | 'lookup' | 'acronyms';
  sch1Part?: 'part1' | 'part2';
  itemId?: string;
  drillQuery?: string;
}

export interface SearchMatch {
  doc: SearchDocument;
  score: number;
  matchedFields: string[];
}

const SYNONYM_MAP: Record<string, string[]> = {
  // Tax & Banglish synonyms
  sep: ['simplified employee pension', 'line 16', 'keogh', 'retirement'],
  simple: ['savings incentive match plan', 'line 16', 'retirement'],
  keogh: ['solo 401k', 'sep', 'line 16', 'hr 10'],
  roth: ['backdoor roth', '8606', 'line 20', 'pro-rata'],
  ira: ['individual retirement arrangement', 'line 20', '5498', '8606'],
  hsa: ['health savings account', '8889', 'line 13', 'hdhp', '5498-sa'],
  hdhp: ['high deductible health plan', 'hsa', '8889'],
  qbi: ['qualified business income', '199a', '8995', 'sstb', '20%'],
  teacher: ['educator', 'line 11', 'pre-k', 'k-12', '350', 'seed act'],
  sikkhok: ['educator', 'teacher', 'line 11'],
  prek: ['pre-k', 'pre-kindergarten', 'line 11', 'educator'],
  student: ['student loan', '1098-e', 'line 21', '1098-t', '8863', '529'],
  crypto: ['1099-da', 'digital asset', 'bitcoin', 'schedule d', '8949'],
  bitcoin: ['crypto', '1099-da', 'digital asset'],
  alimony: ['line 2a', 'line 19a', 'divorce', 'pre-2019'],
  divorce: ['alimony', 'line 19a', 'line 2a', 'qdro'],
  gambling: ['w-2g', 'line 8b', 'schedule a', '90%'],
  jua: ['gambling', 'w-2g'],
  crypto_bangla: ['1099-da'],
  chakri: ['w-2', 'fit', 'payroll', 'line 1a'],
  babsha: ['schedule c', 'llc', 's-corp', '1065', 'qbi'],
  business: ['schedule c', 'llc', '1065', '1120-s', 'qbi'],
  bhara: ['schedule e', 'rental', '25000'],
  rental: ['schedule e', 'line 5', 'passive'],
  bideshi: ['foreign', '2555', 'fbar', '8938', '1116', 'feie', 'ftc', 'bangladesh'],
  foreign: ['fbar', 'fatca', '8938', '2555', 'feie', '1116', 'ftc', 'housing'],
  feie: ['2555', '132900', 'physical presence', 'bona fide', 'housing', 'tax-stacking'],
  ftc: ['1116', 'foreign tax credit', 'passive', 'general', 'carryback', 'carryforward'],
  '2555': ['feie', 'housing', '132900', '39870', '21264', '2350'],
  '1116': ['ftc', 'foreign tax credit', '300', '600', 'passive', 'carryover'],
  bangladesh: ['foreign', 'feie', 'ftc', 'fbar', '30000', '1500'],
  dubai: ['uae', 'feie', '0% tax', '120000'],
  shishu: ['child tax credit', 'ctc', '8812', 'dependent', 'eic'],
  child: ['ctc', 'actc', '8812', 'eic', '2441', 'qc'],
  dependent: ['qc', 'qr', 'ctc', 'odc', '5300'],
  jury: ['jury duty', 'line 8h', 'line 24a'],
  military: ['armed forces', 'line 14', '3903', 'reservist', '2106', 'combat'],
  health: ['hsa', '1095-a', '8962', '7206', 'line 17', 'medicare'],
  insurance: ['7206', 'line 17', '1095-a', '8962', 'ltc'],
  debt: ['1099-c', 'line 8c', 'insolvency', '982', 'cod'],
  rin: ['student loan', '1098-e', '1099-c', 'debt'],
  bekar: ['unemployment', '1099-g', 'line 7', 'futa', 'suta'],
  unemployment: ['1099-g', 'line 7', 'futa', 'suta'],
  overtime: ['schedule 1-a', 'obbba', 'w-2', 'payroll', 'flsa'],
  tips: ['line 1c', 'schedule 1-a', 'w-2', 'obbba', '8027'],
  payroll: ['fica', 'futa', 'suta', 'eftps', '941', '940', 'w-4', 'w-2'],
  beton: ['payroll', 'w-2', 'fit', 'fica'],
  penalties: ['tfrp', 'failure to file', 'failure to pay', '2210', '843'],
  jorimana: ['penalty', '2210', 'tfrp', 'line 18', 'cd penalty', '5329'],
  scorp: ['s-corp', '1120-s', '2553', 'reasonable compensation', 'k-1'],
  llc: ['smllc', 'mmllc', '8832', '2553', 'disregarded'],
  audit: ['sol', 'circular 230', '2848', '8821', 'ea'],
};

function norm(str: string): string {
  return str
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/[()[\],:;!?'"`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

let cachedIndex: SearchDocument[] | null = null;

export function getSearchIndex(): SearchDocument[] {
  if (cachedIndex) return cachedIndex;
  const docs: SearchDocument[] = [];

  // 1. Acronyms & Full Forms (highest clarity for SEP, SIMPLE, HSA, etc.)
  for (const a of TAX_ACRONYMS_DATA) {
    const blob = [
      a.acronym,
      a.fullForm,
      ...(a.aliases || []),
      a.category,
      a.whereReported,
      a.key2026RuleEn,
      a.meaningEn,
      a.meaningBn,
      a.exampleEn,
      a.exampleBn,
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: a.id,
      scope: 'acronyms',
      categoryLabel: `Full Form · ${a.category}`,
      badgeText: 'Acronym & Full Form',
      title: a.acronym,
      fullForm: a.fullForm,
      subtitleBn: a.meaningBn,
      summaryEn: a.meaningEn,
      summaryBn: a.meaningBn,
      keyFacts: [a.key2026RuleEn],
      whereItGoes: a.whereReported,
      exampleEn: a.exampleEn,
      exampleBn: a.exampleBn,
      aliases: [a.acronym, a.fullForm, ...(a.aliases || [])],
      searchBlob: norm(blob),
      targetTab: a.targetTab,
      cheatSheetTab: a.targetTab === 'tricks-tables' ? 'acronyms' : undefined,
      drillQuery: a.acronym.split(' ')[0].replace(/[()/]/g, ''),
    });
  }

  // 2. Schedule 1 Part II (Adjustments to Income Lines 11–26)
  for (const item of SCHEDULE_1_PART_2_LINES) {
    const termFacts = (item.termNotes || []).map(
      (t) => `${t.term}: ${t.meaningEn} (${t.meaningBn})`
    );
    const phaseOut =
      item.phaseOutSingleEn || item.phaseOutJointEn
        ? `Single: ${item.phaseOutSingleEn || 'N/A'} | MFJ: ${item.phaseOutJointEn || 'N/A'}`
        : undefined;
    const blob = [
      'Schedule 1 Part II Adjustments to Income AGI Above the line',
      item.lineNumber,
      item.titleEn,
      item.titleBn,
      item.shortHookEn,
      item.shortHookBn,
      ...item.whoQualifiesEn,
      item.whoQualifiesBn,
      ...item.commonDocsEn,
      ...item.keyRulesEn,
      item.keyRulesBn,
      item.exampleEn,
      item.exampleBn,
      item.proSeriesCommandEn,
      phaseOut,
      ...termFacts,
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-${item.id}`,
      scope: 'schedule-1',
      categoryLabel: `Schedule 1 Part II · ${item.lineNumber}`,
      badgeText: `Schedule 1 · ${item.lineNumber}`,
      title: `${item.lineNumber} — ${item.titleEn}`,
      subtitleBn: item.titleBn,
      summaryEn: item.shortHookEn,
      summaryBn: item.shortHookBn,
      keyFacts: [...item.keyRulesEn.slice(0, 4)],
      whereItGoes: `Schedule 1 Part II ${item.lineNumber} -> Line 26 -> Form 1040 Line 10 (reduces AGI)`,
      phaseOutSummary: phaseOut,
      proSeriesShortcut: item.proSeriesCommandEn || item.proSeriesTipEn,
      exampleEn: item.exampleEn,
      exampleBn: item.exampleBn,
      aliases: [item.lineNumber, item.titleEn, ...item.commonDocsEn],
      searchBlob: norm(blob),
      targetTab: 'schedule-1',
      sch1Part: 'part2',
      itemId: item.id,
      drillQuery: item.lineNumber,
    });
  }

  // 3. Schedule 1 Part I (Additional Income Lines 1–10)
  for (const item of SCHEDULE_1_LINES) {
    const termFacts = (item.termNotes || []).map(
      (t) => `${t.term}: ${t.meaningEn} (${t.meaningBn})`
    );
    const blob = [
      'Schedule 1 Part I Additional Income Line 8',
      item.lineNumber,
      item.titleEn,
      item.titleBn,
      item.shortHookEn,
      item.shortHookBn,
      ...item.whatThisMeansEn,
      item.whatThisMeansBn,
      ...(item.updates2026En || []),
      ...(item.commonSources || []),
      item.exampleEn,
      item.exampleBn,
      item.proSeriesTipEn,
      ...termFacts,
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-p1-${item.id}`,
      scope: 'schedule-1',
      categoryLabel: `Schedule 1 Part I · ${item.lineNumber}`,
      badgeText: `Schedule 1 · ${item.lineNumber}`,
      title: `${item.lineNumber} — ${item.titleEn}`,
      subtitleBn: item.titleBn,
      summaryEn: item.shortHookEn,
      summaryBn: item.shortHookBn,
      keyFacts: [...item.whatThisMeansEn, ...(item.updates2026En || [])].slice(0, 4),
      whereItGoes: `Schedule 1 Part I ${item.lineNumber} -> Line 10 -> Form 1040 Line 8`,
      proSeriesShortcut: item.proSeriesTipEn,
      exampleEn: item.exampleEn,
      exampleBn: item.exampleBn,
      aliases: [item.lineNumber, item.titleEn, ...(item.commonSources || [])],
      searchBlob: norm(blob),
      targetTab: 'schedule-1',
      sch1Part: 'part1',
      itemId: item.id,
      drillQuery: item.lineNumber,
    });
  }

  // 4. All 14 IRS Schedules
  for (const sch of ALL_14_SCHEDULES) {
    const blob = [
      sch.code,
      sch.officialTitleEn,
      sch.titleBn,
      sch.shortRoleEn,
      sch.ircAuthority,
      sch.primary1040Target,
      sch.purposeEn,
      sch.purposeBn,
      ...sch.whenRequiredEn,
      ...sch.commonTrapsEn,
      sch.workedCase.scenarioEn,
      ...sch.termNotes.map((t) => `${t.term} ${t.meaningEn} ${t.meaningBn}`),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-${sch.id}`,
      scope: 'schedules-1099s',
      categoryLabel: `14 IRS Schedules · ${sch.groupLabelEn}`,
      badgeText: sch.code,
      title: `${sch.code} — ${sch.officialTitleEn}`,
      subtitleBn: sch.titleBn,
      summaryEn: sch.purposeEn,
      summaryBn: sch.purposeBn,
      keyFacts: sch.whenRequiredEn.slice(0, 3),
      whereItGoes: `${sch.code} (${sch.shortRoleEn}) · ${sch.ircAuthority}`,
      exampleEn: sch.workedCase.scenarioEn,
      exampleBn: sch.workedCase.scenarioBn,
      aliases: [sch.code, sch.officialTitleEn, sch.primary1040Target],
      searchBlob: norm(blob),
      targetTab: 'schedules-hub',
      hubSection: 'schedules',
      itemId: sch.id,
      drillQuery: sch.code,
    });
  }

  // 5. All 24 Form 1099s
  for (const f of ALL_FORM_1099S) {
    const boxFacts = f.keyBoxes.map((b) => `Box ${b.box} (${b.boxNameEn}) -> ${b.destinationLine}`);
    const blob = [
      f.code,
      f.officialTitleEn,
      f.titleBn,
      f.threshold2026En,
      f.primaryDestLabel,
      ...f.supportingForms,
      f.purposeEn,
      f.purposeBn,
      f.whenReceivedEn,
      ...boxFacts,
      ...f.trapsEn,
      f.workedCase.scenarioEn,
      ...f.termNotes.map((t) => `${t.term} ${t.meaningEn} ${t.meaningBn}`),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-${f.id}`,
      scope: 'schedules-1099s',
      categoryLabel: `Form 1099 Suite · ${f.categoryLabelEn}`,
      badgeText: f.code,
      title: `${f.code} — ${f.officialTitleEn}`,
      subtitleBn: f.titleBn,
      summaryEn: f.purposeEn,
      summaryBn: f.purposeBn,
      keyFacts: [f.threshold2026En, ...boxFacts.slice(0, 3)],
      whereItGoes: f.primaryDestLabel,
      exampleEn: f.workedCase.scenarioEn,
      exampleBn: f.workedCase.scenarioBn,
      aliases: [f.code, f.officialTitleEn, ...f.supportingForms],
      searchBlob: norm(blob),
      targetTab: 'schedules-hub',
      hubSection: 'form-1099s',
      itemId: f.id,
      drillQuery: f.code,
    });
  }

  // 6. Form 1040 Session 05 (Income Lines 1–9)
  for (const sec of SESSION_05_SECTIONS) {
    const subFacts = sec.subLines.map(
      (s) => `Line ${s.line}: ${s.whatToReport} -> ${s.flowsInto}`
    );
    const blob = [
      'Form 1040 Income Line',
      sec.lineNumber,
      sec.titleEn,
      sec.titleBn,
      sec.introEn,
      sec.introBn,
      ...subFacts,
      ...(sec.subLines.map((s) => `${s.explanationEn} ${s.explanationBn} ${s.exampleEn}`)),
      sec.chefsInsight?.en,
      ...(sec.termNotes?.map((t) => `${t.term} ${t.meaningEn}`) || []),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-s05-${sec.id}`,
      scope: 'form-1040',
      categoryLabel: `Form 1040 Income · ${sec.lineNumber}`,
      badgeText: `1040 ${sec.lineNumber}`,
      title: sec.titleEn,
      subtitleBn: sec.titleBn,
      summaryEn: sec.introEn || sec.subLines[0]?.explanationEn || '',
      summaryBn: sec.introBn,
      keyFacts: subFacts.slice(0, 4),
      whereItGoes: `Form 1040 ${sec.lineNumber} -> Line 9 Total Income`,
      proSeriesShortcut: sec.chefsInsight?.en,
      exampleEn: sec.subLines[0]?.exampleEn,
      exampleBn: sec.subLines[0]?.exampleBn,
      aliases: [sec.lineNumber, sec.titleEn, ...sec.subLines.map((s) => s.line)],
      searchBlob: norm(blob),
      targetTab: 'session-05',
      itemId: sec.id,
      drillQuery: sec.lineNumber,
    });
  }

  // 7. Form 1040 Session 04 (Residency, Status, Dependents, Std Deduction)
  for (const t of SESSION_04_TOPICS) {
    const bullets = t.blocks.flatMap((b) => b.bulletsEn);
    const blob = [
      'Session 04 Filing Status Dependents Form 1040',
      t.topicNumber,
      t.titleEn,
      t.titleBn,
      t.summaryEn,
      t.summaryBn,
      ...bullets,
      ...t.blocks.flatMap((b) => b.bulletsBn),
      t.exampleEn,
      t.exampleBn,
      ...t.legalRefs,
      ...(t.termNotes?.map((n) => `${n.term} ${n.meaningEn} ${n.meaningBn}`) || []),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-s04-${t.id}`,
      scope: 'form-1040',
      categoryLabel: `Status & Dependents · ${t.topicNumber}`,
      badgeText: `Session 04 · ${t.topicNumber}`,
      title: t.titleEn,
      subtitleBn: t.titleBn,
      summaryEn: t.summaryEn,
      summaryBn: t.summaryBn,
      keyFacts: bullets.slice(0, 4),
      whereItGoes: t.legalRefs.join(' · '),
      exampleEn: t.exampleEn,
      exampleBn: t.exampleBn,
      aliases: [t.topicNumber, t.titleEn, ...t.legalRefs],
      searchBlob: norm(blob),
      targetTab: 'session-04',
      itemId: t.id,
      drillQuery: t.titleEn.split(' ')[0],
    });
  }

  // 8. Sessions 01-03 (Personal Tax, Entities, EA Part 3)
  for (const t of SESSIONS_01_02_03_TOPICS) {
    const bullets = t.blocks.flatMap((b) => b.bulletsEn);
    const blob = [
      t.sessionNumber,
      t.topicNumber,
      t.titleEn,
      t.titleBn,
      t.summaryEn,
      t.summaryBn,
      ...bullets,
      ...t.blocks.flatMap((b) => b.bulletsBn),
      t.keyTakeawayEn,
      t.exampleEn,
      t.exampleBn,
      ...t.refs,
      ...(t.termNotes?.map((n) => `${n.term} ${n.meaningEn} ${n.meaningBn}`) || []),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-s123-${t.id}`,
      scope: 'form-1040',
      categoryLabel: `Basics & Entities · ${t.topicNumber}`,
      badgeText: t.sessionNumber,
      title: t.titleEn,
      subtitleBn: t.titleBn,
      summaryEn: t.summaryEn,
      summaryBn: t.summaryBn,
      keyFacts: [t.keyTakeawayEn, ...bullets.slice(0, 3)],
      whereItGoes: t.refs.join(' · '),
      exampleEn: t.exampleEn,
      exampleBn: t.exampleBn,
      aliases: [t.sessionNumber, t.topicNumber, ...t.refs],
      searchBlob: norm(blob),
      targetTab: 'sessions-01-03',
      itemId: t.id,
      drillQuery: t.sessionNumber,
    });
  }

  // 9. Payroll 2026
  for (const p of PAYROLL_TOPICS) {
    const blob = [
      'Payroll 2026 FICA FUTA SUTA EFTPS W-2 W-4 941 940',
      p.sectionNumber,
      p.titleEn,
      p.titleBn,
      p.shortHookEn,
      p.summaryEn,
      p.summaryBn,
      ...p.keyPointsEn,
      ...p.keyPointsBn,
      ...(p.exampleEn || []),
      p.softwareTipEn,
      ...(p.termNotes?.map((t) => `${t.term} ${t.meaningEn} ${t.meaningBn}`) || []),
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-pay-${p.id}`,
      scope: 'payroll',
      categoryLabel: `Payroll 2026 · ${p.sectionNumber}`,
      badgeText: `Payroll · ${p.sectionNumber}`,
      title: p.titleEn,
      subtitleBn: p.titleBn,
      summaryEn: p.summaryEn,
      summaryBn: p.summaryBn,
      keyFacts: p.keyPointsEn.slice(0, 4),
      whereItGoes: p.shortHookEn,
      proSeriesShortcut: p.softwareTipEn,
      exampleEn: p.exampleEn?.join(' '),
      exampleBn: p.exampleBn?.join(' '),
      aliases: [p.sectionNumber, p.titleEn, p.shortHookEn],
      searchBlob: norm(blob),
      targetTab: 'payroll',
      itemId: p.id,
      drillQuery: 'Payroll',
    });
  }

  for (const u of PAYROLL_2026_W2_UPDATES) {
    const blob = `Payroll 2026 OBBBA W-2 ${u.code} ${u.titleEn} ${u.ruleEn} ${u.ruleBn}`;
    docs.push({
      id: `search-w2upd-${u.code.replace(/\W+/g, '-')}`,
      scope: 'payroll',
      categoryLabel: '2026 Payroll & W-2 Update',
      badgeText: `2026 W-2 · ${u.code}`,
      title: `${u.code} — ${u.titleEn}`,
      subtitleBn: u.ruleBn,
      summaryEn: u.ruleEn,
      summaryBn: u.ruleBn,
      keyFacts: [u.ruleEn],
      whereItGoes: `Form W-2 ${u.code}`,
      aliases: [u.code, u.titleEn, 'OBBBA', '2026'],
      searchBlob: norm(blob),
      targetTab: 'payroll',
      drillQuery: 'OBBBA',
    });
  }

  // 10. Tax Knowledge Graph Nodes (Cross-cutting Rules like Kiddie Tax, Safe Harbor, Wash Sale, Due Diligence)
  for (const node of Object.values(TAX_NODES)) {
    const catMeta = CATEGORY_META[node.category];
    const blob = [
      catMeta.label,
      node.titleEn,
      node.titleBn,
      node.shortMetric,
      node.irsRef,
      node.summaryBn,
      ...node.keyRules,
      node.practicalExample,
      node.preparerTrap,
      ...node.documentsRequired,
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-node-${node.id}`,
      scope: 'qa-rules',
      categoryLabel: `Decision Rule · ${catMeta.label}`,
      badgeText: node.shortMetric || node.irsRef,
      title: node.titleEn,
      subtitleBn: node.titleBn,
      summaryEn: node.preparerTrap,
      summaryBn: node.summaryBn,
      keyFacts: node.keyRules.slice(0, 4),
      whereItGoes: node.irsRef,
      exampleEn: node.practicalExample,
      aliases: [node.titleEn, node.irsRef, node.shortMetric],
      searchBlob: norm(blob),
      targetTab: 'tricks-tables',
      cheatSheetTab: 'lookup',
      drillQuery: node.titleEn.split('(')[0].trim(),
    });
  }

  // 11. Practice Q&As (High-Signal Questions)
  for (const qa of PRACTICE_QA_LIST) {
    const blob = [
      qa.session,
      qa.topicTag,
      qa.questionEn,
      qa.questionBn,
      qa.answerEn,
      qa.answerBn,
      qa.proSeriesTipEn,
    ]
      .filter(Boolean)
      .join(' ');
    docs.push({
      id: `search-qa-${qa.id}`,
      scope: 'qa-rules',
      categoryLabel: `Practice Q&A · ${qa.session}`,
      badgeText: qa.topicTag,
      title: qa.questionEn,
      subtitleBn: qa.questionBn,
      summaryEn: qa.answerEn,
      summaryBn: qa.answerBn,
      keyFacts: [qa.proSeriesTipEn],
      whereItGoes: `${qa.session} · ${qa.topicTag}`,
      proSeriesShortcut: qa.proSeriesTipEn,
      aliases: [qa.topicTag, qa.session],
      searchBlob: norm(blob),
      targetTab: 'practice-qa',
      drillQuery: qa.topicTag.split('·')[0].trim(),
    });
  }

  // 12. Foreign Income Exclusion (Form 2555) & Foreign Tax Credit (Form 1116)
  for (const amt of FOREIGN_2026_AMOUNTS) {
    const blob = `Foreign Income FEIE 2555 Housing ${amt.particularEn} ${amt.particularBn} ${amt.amount2026} ${amt.noteEn} ${amt.noteBn}`;
    docs.push({
      id: `search-${amt.id}`,
      scope: 'form-1040',
      categoryLabel: 'Foreign Income · Form 2555 Limits (2026)',
      badgeText: `FEIE · ${amt.amount2026}`,
      title: `${amt.particularEn} — ${amt.amount2026}`,
      subtitleBn: amt.particularBn,
      summaryEn: amt.noteEn,
      summaryBn: amt.noteBn,
      keyFacts: [`2026 IRS Amount: ${amt.amount2026}`, amt.noteEn],
      whereItGoes: 'Form 2555 → Schedule 1 Line 8d (or Line 24j Housing Deduction for SE)',
      aliases: ['FEIE', 'Form 2555', 'Foreign Housing', amt.amount2026],
      searchBlob: norm(blob),
      targetTab: 'foreign-income',
      itemId: 'feie',
      drillQuery: 'FEIE',
    });
  }

  for (const cat of FTC_INCOME_CATEGORIES) {
    const blob = `FTC Form 1116 Foreign Tax Credit Basket Category ${cat.categoryEn} ${cat.categoryBn} ${cat.examplesEn} ${cat.noteEn} ${cat.noteBn}`;
    docs.push({
      id: `search-${cat.id}`,
      scope: 'form-1040',
      categoryLabel: 'Foreign Tax Credit · Form 1116 Basket',
      badgeText: 'FTC · Form 1116',
      title: `${cat.categoryEn} (Form 1116)`,
      subtitleBn: cat.categoryBn,
      summaryEn: `${cat.examplesEn}. ${cat.noteEn}`,
      summaryBn: `${cat.examplesBn} — ${cat.noteBn}`,
      keyFacts: [cat.examplesEn, cat.noteEn],
      whereItGoes: 'Form 1116 → Schedule 3 Line 1',
      aliases: ['FTC', 'Form 1116', cat.categoryEn],
      searchBlob: norm(blob),
      targetTab: 'foreign-income',
      itemId: 'ftc-1116',
      drillQuery: 'FTC',
    });
  }

  for (const cs of FOREIGN_CASE_STUDIES) {
    const blob = `Foreign Income Case Study FEIE FTC ${cs.titleEn} ${cs.titleBn} ${cs.countryTag} ${cs.recommendedMethod} ${cs.analysisEn.join(' ')} ${cs.keyTakeawayEn}`;
    docs.push({
      id: `search-${cs.id}`,
      scope: 'form-1040',
      categoryLabel: `Foreign Income · ${cs.number}`,
      badgeText: cs.recommendedMethod,
      title: cs.titleEn,
      subtitleBn: cs.titleBn,
      summaryEn: cs.keyTakeawayEn,
      summaryBn: cs.keyTakeawayBn,
      keyFacts: [...cs.assumptionsEn, ...cs.analysisEn],
      whereItGoes: `Recommended Method: ${cs.recommendedMethod}`,
      exampleEn: cs.tableRows.map((r) => `${r.labelEn}: ${r.amount}`).join(' · '),
      aliases: [cs.number, cs.countryTag, cs.recommendedMethod, 'FEIE', 'FTC'],
      searchBlob: norm(blob),
      targetTab: 'foreign-income',
      itemId: cs.id,
      drillQuery: 'FEIE FTC',
    });
  }

  for (const f of OTHER_INTERNATIONAL_FORMS) {
    const blob = `International Foreign Form Reporting ${f.formCode} ${f.purposeEn} ${f.purposeBn} ${f.thresholdOrTriggerEn} ${f.thresholdOrTriggerBn}`;
    docs.push({
      id: `search-${f.id}`,
      scope: 'form-1040',
      categoryLabel: 'Foreign Income · International Forms',
      badgeText: f.formCode.split(' ')[0],
      title: `${f.formCode} — ${f.purposeEn}`,
      subtitleBn: f.purposeBn,
      summaryEn: f.thresholdOrTriggerEn,
      summaryBn: f.thresholdOrTriggerBn,
      keyFacts: [f.purposeEn, f.thresholdOrTriggerEn],
      whereItGoes: 'Separate International Reporting (Form 1040 / FEIE does NOT exempt FBAR/8938!)',
      aliases: [f.formCode, 'FBAR', '8938', '5471', '3520', 'PFIC'],
      searchBlob: norm(blob),
      targetTab: 'foreign-income',
      itemId: f.id,
      drillQuery: 'FBAR',
    });
  }

  docs.push({
    id: 'search-foreign-deadlines',
    scope: 'form-1040',
    categoryLabel: 'Foreign Income · 2026 Deadlines & 10 Traps',
    badgeText: 'Jun 15 · Form 2350',
    title: '2026 Expat Deadlines (Apr 15, Jun 15, Oct 15, Form 2350) & 10 Common Mistakes',
    subtitleBn: 'বিদেশে থাকা করদাতাদের ২০২৬ ডেডলাইন (১৫ জুন / Form 2350) ও ১০টি সাধারণ ভুল',
    summaryEn: FOREIGN_2026_DEADLINES.map((d) => `${d.particularsEn}: ${d.deadline2026}`).join(' | '),
    summaryBn: FOREIGN_2026_DEADLINES.map((d) => `${d.particularsBn}: ${d.deadline2026}`).join(' | '),
    keyFacts: FOREIGN_10_MISTAKES.slice(0, 5).map((m) => `#${m.no} Avoid: ${m.mistakeEn} -> ${m.correctEn}`),
    whereItGoes: 'Form 4868 (Oct 15) · Living Abroad Automatic Extension (June 15) · Form 2350',
    aliases: ['June 15', 'Form 2350', 'Expat Deadline', 'FEIE Mistakes', 'Tax Stacking'],
    searchBlob: norm(
      [
        'Foreign Income Deadlines June 15 October 15 Form 2350 Revocation 5 years Tax Stacking',
        ...FOREIGN_2026_DEADLINES.map((d) => `${d.particularsEn} ${d.deadline2026} ${d.detailEn}`),
        ...FOREIGN_10_MISTAKES.map((m) => `${m.mistakeEn} ${m.correctEn} ${m.mistakeBn}`),
      ].join(' ')
    ),
    targetTab: 'foreign-income',
    itemId: 'forms-traps',
    drillQuery: 'FEIE',
  });

  cachedIndex = docs;
  return docs;
}

function expandTokens(rawQuery: string): string[] {
  const cleaned = norm(rawQuery);
  if (!cleaned) return [];
  const baseTokens = cleaned.split(' ').filter(Boolean);
  const expanded = new Set<string>(baseTokens);

  for (const tok of baseTokens) {
    const syn = SYNONYM_MAP[tok];
    if (syn) {
      syn.forEach((s) => expanded.add(norm(s)));
    }
  }
  return Array.from(expanded);
}

export function runAdvancedSearch(
  query: string,
  scope: SearchScopeFilter = 'all',
  limit = 40
): SearchMatch[] {
  const docs = getSearchIndex();
  const qNorm = norm(query);
  if (!qNorm) {
    // Return curated popular / high-yield concepts when empty
    const curatedIds = [
      'acr-sep',
      'acr-simple',
      'acr-solo401k',
      'search-p2-line-15',
      'search-p2-line-16',
      'search-p2-line-17',
      'search-p2-line-20',
      'acr-hsa',
      'acr-qbi',
      'acr-obbba-seed',
      'search-f1099-da',
      'acr-fica',
    ];
    const curated = docs.filter(
      (d) => (scope === 'all' || d.scope === scope) && curatedIds.includes(d.id)
    );
    const list =
      curated.length > 0
        ? curated
        : docs.filter((d) => scope === 'all' || d.scope === scope).slice(0, 12);
    return list.slice(0, 12).map((doc) => ({ doc, score: 100, matchedFields: ['Featured'] }));
  }

  const baseTokens = qNorm.split(' ').filter(Boolean);
  const expandedTokens = expandTokens(query);

  const results: SearchMatch[] = [];

  for (const doc of docs) {
    if (scope !== 'all' && doc.scope !== scope) continue;

    let score = 0;
    const matchedFields: string[] = [];
    const titleNorm = norm(doc.title);
    const fullFormNorm = doc.fullForm ? norm(doc.fullForm) : '';
    const aliasNorms = doc.aliases.map(norm);

    // Exact title / acronym match
    if (
      titleNorm === qNorm ||
      aliasNorms.some((a) => a === qNorm) ||
      fullFormNorm === qNorm
    ) {
      score += 180;
      matchedFields.push('Exact Match');
    } else if (
      aliasNorms.some((a) => a.startsWith(qNorm)) ||
      titleNorm.startsWith(qNorm)
    ) {
      score += 110;
      matchedFields.push('Starts With');
    } else if (titleNorm.includes(qNorm) || fullFormNorm.includes(qNorm)) {
      score += 75;
      matchedFields.push('Title / Full Form');
    }

    // Prioritize Acronym / Official Schedule / Official 1040 entries slightly when tied
    if (doc.scope === 'acronyms') score += 18;
    if (doc.scope === 'schedule-1') score += 10;

    // Multi-word token matching (all base tokens present gets massive boost)
    let matchedBaseCount = 0;
    for (const tok of baseTokens) {
      if (doc.searchBlob.includes(tok)) {
        matchedBaseCount += 1;
        if (titleNorm.includes(tok) || fullFormNorm.includes(tok)) {
          score += 24;
        } else if (aliasNorms.some((a) => a.includes(tok))) {
          score += 18;
        } else {
          score += 10;
        }
      }
    }

    if (baseTokens.length > 1 && matchedBaseCount === baseTokens.length) {
      score += 45;
      matchedFields.push('All Keywords');
    }

    // Synonym / Banglish phonetic boost
    for (const syn of expandedTokens) {
      if (!baseTokens.includes(syn) && doc.searchBlob.includes(syn)) {
        score += 14;
        if (!matchedFields.includes('Related Concept')) matchedFields.push('Related Concept');
      }
    }

    // Require either ALL base tokens (when <= 2 words) or meaningful match
    const passes =
      matchedBaseCount === baseTokens.length ||
      score >= 28 ||
      (baseTokens.length >= 3 && matchedBaseCount >= Math.ceil(baseTokens.length * 0.65));

    if (passes && score > 0) {
      results.push({ doc, score, matchedFields });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

export const SEARCH_QUICK_CHIPS: { label: string; query: string }[] = [
  { label: 'SEP', query: 'SEP' },
  { label: 'SIMPLE', query: 'SIMPLE' },
  { label: 'Solo 401(k)', query: 'Solo 401k' },
  { label: 'Backdoor Roth', query: 'Backdoor Roth' },
  { label: 'HSA 2026', query: 'HSA' },
  { label: 'SE Trio (L15-17)', query: 'Line 15' },
  { label: 'QBI 20%', query: 'QBI' },
  { label: 'Pre-K Educator', query: 'Pre-K' },
  { label: '1099-DA Crypto', query: '1099-DA' },
  { label: '1099-K $20k', query: '1099-K' },
  { label: 'FEIE & FTC (2555/1116)', query: 'FEIE FTC' },
  { label: 'FBAR / 8938', query: 'FBAR' },
  { label: 'FICA / FUTA', query: 'FICA FUTA' },
];
