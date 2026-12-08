import { PracticeQA } from '../data/practiceQuestionsData';
import {
  PAYROLL_2026_W2_UPDATES,
  PAYROLL_TOPICS,
} from '../data/payroll2026Data';
import {
  CHEFS_MISTAKES,
  SCHEDULE_1_LINES,
} from '../data/schedule1Part1Data';
import {
  PART2_DOCUMENT_TABLE,
  PART2_INTERVIEW_CHECKLIST,
  PART2_PHASEOUT_PROSERIES_MATRIX,
  PART2_PROSERIES_CHEF_TIP,
  SCHEDULE_1_PART_2_LINES,
} from '../data/schedule1Part2Data';
import { SESSION_04_TOPICS } from '../data/session04Data';
import { SESSION_05_SECTIONS } from '../data/session05Data';
import { SESSIONS_01_02_03_TOPICS } from '../data/sessions010203Data';
import { ALL_14_SCHEDULES } from '../data/allSchedulesData';
import { ALL_FORM_1099S } from '../data/form1099Data';
import {
  AUDIT_CORRECTIONS,
  CRITICAL_CASES,
  MASTER_MATRIX_ROWS,
} from '../data/taxatlas/auditAndCases';
import {
  AUDIT_CORRECTIONS_EN,
  CRITICAL_CASES_EN,
  MATRIX_NOTES_EN,
} from '../data/taxatlas/auditAndCasesEn';
import { TAX_NODES } from '../data/taxatlas/taxKnowledgeGraph';
import {
  FOREIGN_10_MISTAKES,
  FOREIGN_2026_DEADLINES,
  FOREIGN_2026_OVERVIEW,
  FOREIGN_CASE_STUDIES,
  FTC_INCOME_CATEGORIES,
  OTHER_INTERNATIONAL_FORMS,
  PART_A_FEIE_DETAILS,
  PART_B_FTC_RULES,
} from '../data/foreignIncomeData';
import {
  GeneratorFn,
  SessionScope,
  getAllGeneratorPools,
} from './scenarioGenerator';

type ConcreteSession = Exclude<SessionScope, 'All'>;

export interface KnowledgeCard {
  id: string;
  session: ConcreteSession;
  refLabel: string; // e.g., "Before Line 1", "Line 1a", "Section 8", "Topic 7"
  titleEn: string;
  titleBn: string;
  ruleEn: string;
  ruleBn: string;
  extraFactsEn: string[];
  extraFactsBn: string[];
  exampleEn?: string;
  exampleBn?: string;
  reviewEn?: string;
  reviewBn?: string;
  softwareTipEn?: string;
  softwareTipBn?: string;
  searchBlob: string;
}

export interface CustomKeywordReport {
  query: string;
  matchedSessions: ConcreteSession[];
  cardCount: number;
  parameterizedSingleCount: number;
  parameterizedMultiCount: number;
  totalPatternCount: number;
}

export const QUICK_MICRO_TOPICS: { label: string; query: string }[] = [
  { label: 'Line 8 (Sch 1 Other Inc)', query: 'Line 8' },
  { label: 'Before Line 1 (1099-K)', query: 'Before Line 1' },
  { label: 'Adjustments (Line 10)', query: 'Adjustments' },
  { label: 'Deductions (Std/Sch A/QBI)', query: 'Deductions' },
  { label: 'Credits (CTC/EITC/2441)', query: 'Credits' },
  { label: 'Amendments (1040-X / 4868)', query: 'Amendments' },
  { label: 'Safe Harbor (Form 2210)', query: '2210' },
  { label: 'Due Diligence (8867)', query: '8867' },
  { label: 'Kiddie & Roth (8615/8606)', query: '8606' },
  { label: 'W-2 (All Sheets)', query: 'W-2' },
  { label: 'FUTA (Form 940)', query: 'FUTA' },
  { label: '1099-G', query: '1099-G' },
  { label: '1099-C (Debt)', query: '1099-C' },
  { label: 'Gambling (W-2G)', query: 'Gambling' },
  { label: 'Crypto (1099-DA)', query: 'Crypto' },
  { label: 'Overtime / Code TT', query: 'Overtime' },
  { label: 'EFTPS', query: 'EFTPS' },
  { label: 'Form 8332 / HOH', query: '8332' },
  { label: 'MFS Traps', query: 'MFS' },
  { label: 'Foreign Income (FEIE / FTC)', query: 'Foreign Income' },
  { label: 'FBAR / 8938', query: 'FBAR' },
  { label: 'Form 2848 / EA Part 3', query: '2848' },
  { label: 'Business Entities (1065/1120S)', query: '1120-S' },
];

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildKnowledgeCards(): KnowledgeCard[] {
  const cards: KnowledgeCard[] = [];

  // 1. Session 05 Sub-lines & Sections
  for (const sec of SESSION_05_SECTIONS) {
    const secTermsEn = (sec.termNotes ?? []).map((t) => `${t.term}: ${t.meaningEn}`);
    const secTermsBn = (sec.termNotes ?? []).map((t) => `${t.term}: ${t.meaningBn}`);
    sec.subLines.forEach((sub, subIdx) => {
      const factsEn = [
        sub.explanationEn,
        `${sec.lineNumber} sub-line ${sub.line}: ${sub.whatToReport} (flows to: ${sub.flowsInto}).`,
        ...(sec.additionalInfoPoints?.slice(0, 2).map((p) => p.en) ?? []),
        ...(subIdx === 0 ? secTermsEn : []),
      ];
      const factsBn = [
        sub.explanationBn,
        `${sec.lineNumber} সাব-লাইন ${sub.line} (${sub.flowsInto}): ${sub.whatToReport}`,
        ...(sec.additionalInfoPoints?.slice(0, 2).map((p) => p.bn) ?? []),
        ...(subIdx === 0 ? secTermsBn : []),
      ];
      cards.push({
        id: `s05-${sec.id}-${sub.id}`,
        session: 'Session 05',
        refLabel: `Form 1040 Line ${sub.line} (${sub.flowsInto})`,
        titleEn: `${sub.line} — ${sub.whatToReport}`,
        titleBn: `লাইন ${sub.line} — ${sub.whatToReport}`,
        ruleEn: sub.explanationEn,
        ruleBn: sub.explanationBn,
        extraFactsEn: factsEn,
        extraFactsBn: factsBn,
        exampleEn: sub.exampleEn,
        exampleBn: sub.exampleBn,
        reviewEn: sec.chefsInsight?.en,
        reviewBn: sec.chefsInsight?.bn,
        softwareTipEn: `In ProSeries Form 1040 ${sec.lineNumber}, verify sub-line ${sub.line} (${sub.flowsInto}) so amounts aren't double-counted or dropped from Line 9.`,
        softwareTipBn: `ProSeries Form 1040 ${sec.lineNumber}-এ সাব-লাইন ${sub.line} (${sub.flowsInto}) ঠিকমতো চেক করুন।`,
        searchBlob: [
          sec.lineNumber,
          sec.titleEn,
          sec.introEn ?? '',
          sub.line,
          sub.whatToReport,
          sub.explanationEn,
          sub.exampleEn,
          sec.chefsInsight?.en ?? '',
          sub.flowsInto,
          ...secTermsEn,
        ]
          .join(' | ')
          .toLowerCase(),
      });
    });
  }

  // 2. Session 04 Topics
  for (const topic of SESSION_04_TOPICS) {
    const termsEn = (topic.termNotes ?? []).map((t) => `${t.term}: ${t.meaningEn}`);
    const termsBn = (topic.termNotes ?? []).map((t) => `${t.term}: ${t.meaningBn}`);
    const allBulletsEn = [...topic.blocks.flatMap((b) => b.bulletsEn), ...termsEn];
    const allBulletsBn = [...topic.blocks.flatMap((b) => b.bulletsBn), ...termsBn];
    const firstBlock = topic.blocks[0];
    cards.push({
      id: `s04-${topic.id}`,
      session: 'Session 04',
      refLabel: `${topic.topicNumber} · ${topic.legalRefs[0] ?? 'Form 1040 Rules'}`,
      titleEn: topic.titleEn,
      titleBn: topic.titleBn,
      ruleEn: firstBlock?.bulletsEn[0] ?? topic.summaryEn,
      ruleBn: firstBlock?.bulletsBn[0] ?? topic.summaryBn,
      extraFactsEn: allBulletsEn,
      extraFactsBn: allBulletsBn,
      exampleEn: topic.exampleEn,
      exampleBn: topic.exampleBn,
      reviewEn: topic.legalRefs.join(' · '),
      reviewBn: `${topic.titleBn} (${topic.legalRefs.join(', ')})`,
      softwareTipEn: `Verify ${topic.titleEn} in ProSeries client info & filing status worksheet (${topic.legalRefs[0] ?? 'IRS Form 1040'}).`,
      softwareTipBn: `ProSeries ক্লায়েন্ট ইনফো ও ফাইলিং স্ট্যাটাসে "${topic.titleBn}" যাচাই করুন।`,
      searchBlob: [
        topic.topicNumber,
        topic.titleEn,
        topic.summaryEn,
        ...allBulletsEn,
        topic.exampleEn ?? '',
        ...topic.legalRefs,
        topic.table ? topic.table.rows.flat().join(' ') : '',
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 3. Schedule 1 Part I Lines & Mistakes
  for (const item of SCHEDULE_1_LINES) {
    const termsEn = (item.termNotes ?? []).map((t) => `${t.term}: ${t.meaningEn}`);
    const termsBn = (item.termNotes ?? []).map((t) => `${t.term}: ${t.meaningBn}`);
    const factsEn = [...item.whatThisMeansEn, ...(item.updates2026En ?? []), ...termsEn];
    const factsBn = [item.whatThisMeansBn, ...(item.updates2026Bn ? [item.updates2026Bn] : []), ...termsBn];
    cards.push({
      id: `sch1-${item.id}`,
      session: 'Schedule 1',
      refLabel: `Schedule 1 ${item.lineNumber}`,
      titleEn: `${item.lineNumber} — ${item.titleEn}`,
      titleBn: `${item.lineNumber} — ${item.titleBn}`,
      ruleEn: item.whatThisMeansEn[0] ?? item.shortHookEn,
      ruleBn: item.whatThisMeansBn,
      extraFactsEn: factsEn,
      extraFactsBn: factsBn,
      exampleEn: item.exampleEn,
      exampleBn: item.exampleBn,
      reviewEn: item.preparerReviewEn.join(' '),
      reviewBn: item.preparerReviewBn,
      softwareTipEn: item.proSeriesTipEn,
      softwareTipBn: item.proSeriesTipBn,
      searchBlob: [
        item.lineNumber,
        item.titleEn,
        item.shortHookEn,
        ...factsEn,
        ...(item.commonSources ?? []),
        item.exampleEn ?? '',
        ...item.preparerReviewEn,
        item.proSeriesTipEn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const m of CHEFS_MISTAKES) {
    cards.push({
      id: `sch1-mistake-${m.number}`,
      session: 'Schedule 1',
      refLabel: `Schedule 1 ${m.number} (Avoid Trap)`,
      titleEn: `${m.number}: ${m.titleEn}`,
      titleBn: `${m.number}: ${m.titleBn}`,
      ruleEn: m.ruleEn,
      ruleBn: m.ruleBn,
      extraFactsEn: [m.ruleEn, m.proSeriesFixEn],
      extraFactsBn: [m.ruleBn, m.proSeriesFixBn],
      exampleEn: m.exampleEn,
      reviewEn: m.ruleEn,
      reviewBn: m.ruleBn,
      softwareTipEn: m.proSeriesFixEn,
      softwareTipBn: m.proSeriesFixBn,
      searchBlob: [m.number, m.titleEn, m.ruleEn, m.exampleEn ?? '', m.proSeriesFixEn]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 3b. Schedule 1 Part II (Adjustments to Income: Lines 11–26, 24a–24z, Docs & Interview)
  for (const p2 of SCHEDULE_1_PART_2_LINES) {
    const subEn = (p2.subItems ?? []).map((s) => `${s.subLine}: ${s.descriptionEn}`);
    const subBn = (p2.subItems ?? []).map((s) => `${s.subLine}: ${s.descriptionBn}`);
    const termsEn = (p2.termNotes ?? []).map((t) => `${t.term}: ${t.meaningEn}`);
    const termsBn = (p2.termNotes ?? []).map((t) => `${t.term}: ${t.meaningBn}`);
    const tableRowsEn = p2.specialTable ? p2.specialTable.rows.map((r) => r.join(' — ')) : [];
    const factsEn = [p2.shortHookEn, ...p2.whoQualifiesEn, ...p2.keyRulesEn, ...tableRowsEn, ...subEn, ...termsEn];
    const factsBn = [p2.shortHookBn, p2.whoQualifiesBn, p2.keyRulesBn, ...subBn, ...termsBn];
    cards.push({
      id: `sch1-p2-${p2.id}`,
      session: 'Schedule 1',
      refLabel: `Schedule 1 Part II · ${p2.lineNumber}`,
      titleEn: `${p2.lineNumber} — ${p2.titleEn}`,
      titleBn: `${p2.lineNumber} — ${p2.titleBn}`,
      ruleEn: p2.shortHookEn,
      ruleBn: p2.shortHookBn,
      extraFactsEn: factsEn,
      extraFactsBn: factsBn,
      exampleEn: p2.exampleEn,
      exampleBn: p2.exampleBn,
      reviewEn: `Documents: ${p2.commonDocsEn.join(', ')}.`,
      reviewBn: `প্রয়োজনীয় ডকুমেন্ট: ${p2.commonDocsEn.join(', ')}।`,
      softwareTipEn: p2.proSeriesTipEn,
      softwareTipBn: p2.proSeriesTipBn,
      searchBlob: [
        'schedule 1 part ii adjustments to income above-the-line form 1040 line 10 line 11 agi',
        p2.highPriorityTag ?? '',
        p2.phaseOutSingleEn ?? '',
        p2.phaseOutJointEn ?? '',
        p2.proSeriesCommandEn ?? '',
        p2.lineNumber,
        p2.titleEn,
        p2.category,
        p2.shortHookEn,
        ...p2.whoQualifiesEn,
        ...p2.commonDocsEn,
        ...p2.keyRulesEn,
        ...tableRowsEn,
        ...subEn,
        ...termsEn,
        p2.exampleEn ?? '',
        p2.proSeriesTipEn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  cards.push({
    id: 'sch1-p2-docs-interview',
    session: 'Schedule 1',
    refLabel: 'Schedule 1 Part II · 2026 Phase-Outs, F6 Input & Docs',
    titleEn: 'Adjustments to Income: 2026 Phase-Outs, ProSeries F6 Commands & 9 Questions',
    titleBn: 'Adjustments to Income: ২০২৬ Phase-out, ProSeries F6 শর্টকাট ও ৯টি প্রশ্ন',
    ruleEn: PART2_PROSERIES_CHEF_TIP.bodyEn,
    ruleBn: PART2_PROSERIES_CHEF_TIP.bodyBn,
    extraFactsEn: [
      ...PART2_PHASEOUT_PROSERIES_MATRIX.map(
        (r) =>
          `${r.line} ${r.itemEn}: Single Phase-out = ${r.phaseOutSingleEn}, Joint Phase-out = ${r.phaseOutJointEn} | ${r.hardConditionsEn} | ${r.proSeriesCommandEn}`
      ),
      ...PART2_DOCUMENT_TABLE.map((r) => `${r.line} ${r.adjustmentEn}: ${r.commonDocument}`),
      ...PART2_INTERVIEW_CHECKLIST.map((q) => `Ask (${q.lineRef}): ${q.questionEn} -> ${q.whatToCollectEn}`),
    ],
    extraFactsBn: [
      ...PART2_PHASEOUT_PROSERIES_MATRIX.map(
        (r) => `${r.line} ${r.itemBn}: ${r.hardConditionsBn} (${r.proSeriesCommandEn})`
      ),
      ...PART2_DOCUMENT_TABLE.map((r) => `${r.line} ${r.adjustmentBn}: ${r.commonDocument}`),
      ...PART2_INTERVIEW_CHECKLIST.map((q) => `জিজ্ঞাসা করুন (${q.lineRef}): ${q.questionBn}`),
    ],
    softwareTipEn: PART2_PROSERIES_CHEF_TIP.bodyEn,
    softwareTipBn: PART2_PROSERIES_CHEF_TIP.bodyBn,
    searchBlob: [
      'schedule 1 part ii phase-out proseries f6 8889 keogh 7206 ira 1098-e 85000 175000 4400 8750 case a case b case c chef insight',
      PART2_PROSERIES_CHEF_TIP.titleEn,
      PART2_PROSERIES_CHEF_TIP.bodyEn,
      ...PART2_PHASEOUT_PROSERIES_MATRIX.map(
        (r) => `${r.line} ${r.itemEn} ${r.phaseOutSingleEn} ${r.phaseOutJointEn} ${r.hardConditionsEn} ${r.proSeriesCommandEn}`
      ),
      ...PART2_DOCUMENT_TABLE.map((r) => `${r.line} ${r.adjustmentEn} ${r.commonDocument}`),
      ...PART2_INTERVIEW_CHECKLIST.map((q) => `${q.lineRef} ${q.questionEn} ${q.whatToCollectEn}`),
    ]
      .join(' | ')
      .toLowerCase(),
  });

  // 3c. Foreign Income Exclusion (Form 2555) & Foreign Tax Credit (Form 1116)
  cards.push({
    id: 'foreign-feie-2555',
    session: 'Form 1040 & IRS',
    refLabel: 'Form 2555 (FEIE & Housing) → Schedule 1 Line 8d / Line 24j',
    titleEn: 'Foreign Earned Income Exclusion (FEIE $132,900) & Housing ($39,870 / $21,264)',
    titleBn: 'বিদেশি আয়ের ছাড় (FEIE $132,900) ও হাউজিং ($39,870 / $21,264)',
    ruleEn: FOREIGN_2026_OVERVIEW.worldwideRuleEn,
    ruleBn: FOREIGN_2026_OVERVIEW.worldwideRuleBn,
    extraFactsEn: [
      '2026 FEIE cap = $132,900 ($265,800 MFJ if both work abroad & qualify); prorated for partial qualifying years.',
      '2026 Housing: $39,870 standard max minus $21,264 annual base = $18,606 max standard benefit (Exclusion on Line 8d for employees; Deduction on Line 24j for self-employed).',
      PART_A_FEIE_DETAILS.testAPhysicalEn,
      PART_A_FEIE_DETAILS.remoteWorkTrapEn,
      PART_A_FEIE_DETAILS.taxStackingRuleEn,
      ...PART_A_FEIE_DETAILS.trapsSection8.map((t) => t.ruleEn),
    ],
    extraFactsBn: [
      '২০২৬ FEIE সীমা $132,900 ($265,800 দম্পতি); হাউজিং $39,870 সীমা ও $21,264 বেস ফ্লোর।',
      PART_A_FEIE_DETAILS.testAPhysicalBn,
      PART_A_FEIE_DETAILS.remoteWorkTrapBn,
      ...PART_A_FEIE_DETAILS.trapsSection8.map((t) => t.ruleBn),
    ],
    exampleEn: FOREIGN_CASE_STUDIES[0].keyTakeawayEn,
    exampleBn: FOREIGN_CASE_STUDIES[0].keyTakeawayBn,
    reviewEn: FOREIGN_2026_OVERVIEW.noDoubleBenefitRuleEn,
    reviewBn: FOREIGN_2026_OVERVIEW.noDoubleBenefitRuleBn,
    softwareTipEn: 'Report foreign wages/Sch C profit FIRST, then run Form 2555 for negative offset on Line 8d and check the Foreign Earned Income Tax Worksheet.',
    softwareTipBn: 'আগে মূল আয়ের জায়গায় বিদেশি আয় বসান, তারপর Form 2555 ও Tax-Stacking ওয়ার্কশিট চেক করুন।',
    searchBlob: [
      'foreign income feie form 2555 132900 265800 39870 21264 physical presence 330 days bona fide residence texas remote housing exclusion deduction line 8d line 24j tax-stacking 5 years revocation se tax eitc actc',
      PART_A_FEIE_DETAILS.remoteWorkTrapEn,
      PART_A_FEIE_DETAILS.taxStackingRuleEn,
    ]
      .join(' | ')
      .toLowerCase(),
  });

  cards.push({
    id: 'foreign-ftc-1116',
    session: 'Form 1040 & IRS',
    refLabel: 'Form 1116 (FTC) → Schedule 3 Line 1',
    titleEn: 'Foreign Tax Credit (Form 1116), 5 Baskets, $300/$600 Direct Election & 1/10 Carryover',
    titleBn: 'ফরেন ট্যাক্স ক্রেডিট (Form 1116), ৫টি বাস্কেট, $300/$600 নিয়ম ও ১/১০ ক্যারীওভার',
    ruleEn: `${PART_B_FTC_RULES.formula} | ${PART_B_FTC_RULES.allowedRuleEn}`,
    ruleBn: `${PART_B_FTC_RULES.formulaBn} | ${PART_B_FTC_RULES.allowedRuleBn}`,
    extraFactsEn: [
      'A taxpayer does NOT need to live abroad to claim FTC (e.g., Texas resident earning $10k Bangladesh bank interest with $1,500 tax withheld).',
      ...FTC_INCOME_CATEGORIES.map((c) => `${c.categoryEn}: ${c.examplesEn}`),
      ...PART_B_FTC_RULES.directElectionConditionsEn,
      PART_B_FTC_RULES.carryoverRuleEn,
      PART_B_FTC_RULES.paidVsAccruedEn,
    ],
    extraFactsBn: [
      'আমেরিকায় বসবাস করলেও (যেমন টেক্সাস) বিদেশি ব্যাংকের সুদে কাটা ট্যাক্সে FTC নেওয়া যায়।',
      ...FTC_INCOME_CATEGORIES.map((c) => `${c.categoryBn}: ${c.examplesBn}`),
      PART_B_FTC_RULES.carryoverRuleBn,
    ],
    exampleEn: FOREIGN_CASE_STUDIES[2].keyTakeawayEn,
    exampleBn: FOREIGN_CASE_STUDIES[2].keyTakeawayBn,
    reviewEn: 'Do not claim FTC for foreign property tax, VAT/sales tax, customs duties, foreign Social Security, or taxes on FEIE-excluded wages.',
    reviewBn: 'বিদেশি VAT, প্রোপার্টি ট্যাক্স বা Form 2555-এ বাদ দেওয়া বেতনের ওপর FTC নেওয়া যাবে না।',
    softwareTipEn: 'Separate Form 1116 per income basket (Passive vs General vs Foreign Branch) and track 1-yr carryback / 10-yr carryforward schedules.',
    softwareTipBn: 'Passive, General ও Foreign Branch-এর জন্য আলাদা আলাদা Form 1116 তৈরি করুন।',
    searchBlob: [
      'foreign income ftc form 1116 passive general foreign branch treaty 951a carryback 1 year carryforward 10 years 300 600 direct election paid accrued bangladesh canada dubai texas bank interest',
      ...FTC_INCOME_CATEGORIES.map((c) => `${c.categoryEn} ${c.examplesEn}`),
      ...FOREIGN_CASE_STUDIES.map((cs) => `${cs.titleEn} ${cs.keyTakeawayEn}`),
    ]
      .join(' | ')
      .toLowerCase(),
  });

  cards.push({
    id: 'foreign-intl-forms-traps',
    session: 'Form 1040 & IRS',
    refLabel: 'International Forms (FBAR / 8938 / 5471 / 3520) & Deadlines',
    titleEn: 'Other International Forms (FBAR, 8938, 5471, 3520, 8621), June 15 / Form 2350 & 10 Traps',
    titleBn: 'অন্যান্য আন্তর্জাতিক ফর্ম (FBAR/8938/5471/3520), ১৫ জুন ডেডলাইন ও ১০ ভুল',
    ruleEn: 'FBAR (FinCEN 114) > $10,000 aggregate foreign accounts anytime; Form 1040 or FEIE does NOT exempt FBAR or Form 8938!',
    ruleBn: 'মোট বিদেশি অ্যাকাউন্ট >$10,000 হলেই FBAR বাধ্যতামূলক; 1040 বা FEIE ফাইল করলে FBAR/8938 মাফ হয় না!',
    extraFactsEn: [
      ...OTHER_INTERNATIONAL_FORMS.map((f) => `${f.formCode}: ${f.thresholdOrTriggerEn}`),
      ...FOREIGN_2026_DEADLINES.map((d) => `${d.particularsEn}: ${d.deadline2026}`),
      ...FOREIGN_10_MISTAKES.map((m) => `Mistake #${m.no}: ${m.mistakeEn} -> ${m.correctEn}`),
    ],
    extraFactsBn: [
      ...OTHER_INTERNATIONAL_FORMS.map((f) => `${f.formCode}: ${f.thresholdOrTriggerBn}`),
      ...FOREIGN_2026_DEADLINES.map((d) => `${d.particularsBn}: ${d.deadline2026}`),
      ...FOREIGN_10_MISTAKES.slice(0, 5).map((m) => `ভুল #${m.no}: ${m.mistakeBn} -> ${m.correctBn}`),
    ],
    softwareTipEn: 'Living abroad extends filing to June 15 automatically, NOT payment (interest runs from April 15); use Form 2350 if extra time is needed to meet 330 days.',
    softwareTipBn: 'বিদেশে থাকলে অটোমেটিক ১৫ জুন পর্যন্ত ফাইলিং সময় পান (তবে সুদ ১৫ এপ্রিল থেকেই শুরু); ৩৩০ দিন পূর্ণ করতে Form 2350 লাগে।',
    searchBlob: [
      'foreign income fbar fincen 114 form 8938 5471 8865 8858 3520 3520-a 8621 pfic 8833 8992 8993 june 15 april 15 october 15 form 2350 30000 bangladesh bank mistakes',
      ...OTHER_INTERNATIONAL_FORMS.map((f) => `${f.formCode} ${f.purposeEn}`),
      ...FOREIGN_10_MISTAKES.map((m) => m.mistakeEn),
    ]
      .join(' | ')
      .toLowerCase(),
  });

  // 4. Payroll 2026 Sections & W-2 Updates
  for (const p of PAYROLL_TOPICS) {
    const termsEn = (p.termNotes ?? []).map((t) => `${t.term}: ${t.meaningEn}`);
    const termsBn = (p.termNotes ?? []).map((t) => `${t.term}: ${t.meaningBn}`);
    cards.push({
      id: `pay-${p.id}`,
      session: 'Payroll',
      refLabel: `Payroll 2026 · ${p.sectionNumber}`,
      titleEn: `${p.sectionNumber} — ${p.titleEn}`,
      titleBn: `${p.sectionNumber} — ${p.titleBn}`,
      ruleEn: p.keyPointsEn[0] ?? p.summaryEn,
      ruleBn: p.keyPointsBn[0] ?? p.summaryBn,
      extraFactsEn: [p.summaryEn, ...p.keyPointsEn, ...termsEn],
      extraFactsBn: [p.summaryBn, ...p.keyPointsBn, ...termsBn],
      exampleEn: p.exampleEn?.join(' '),
      exampleBn: p.exampleBn?.join(' '),
      reviewEn: p.keyPointsEn[p.keyPointsEn.length - 1] ?? p.summaryEn,
      reviewBn: p.keyPointsBn[p.keyPointsBn.length - 1] ?? p.summaryBn,
      softwareTipEn: p.softwareTipEn,
      softwareTipBn: p.softwareTipBn,
      searchBlob: [
        p.sectionNumber,
        p.titleEn,
        p.shortHookEn,
        p.summaryEn,
        ...p.keyPointsEn,
        ...termsEn,
        ...(p.exampleEn ?? []),
        p.softwareTipEn,
        p.table ? p.table.rows.flat().join(' ') : '',
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const w of PAYROLL_2026_W2_UPDATES) {
    cards.push({
      id: `pay-w2-${w.code}`,
      session: 'Payroll',
      refLabel: `2026 W-2 · ${w.code}`,
      titleEn: `2026 Form W-2 ${w.code} — ${w.titleEn}`,
      titleBn: `২০২৬ Form W-2 ${w.code} — ${w.titleEn}`,
      ruleEn: w.ruleEn,
      ruleBn: w.ruleBn,
      extraFactsEn: [w.ruleEn],
      extraFactsBn: [w.ruleBn],
      softwareTipEn: `Track ${w.code} (${w.titleEn}) separately in 2026 payroll setup for year-end W-2 reporting.`,
      softwareTipBn: `২০২৬ পেরোল সেটআপে ${w.code} আলাদাভাবে ট্র্যাক করুন।`,
      searchBlob: `w-2 w2 2026 ${w.code} ${w.titleEn} ${w.ruleEn}`.toLowerCase(),
    });
  }

  // 5. Form 1040 & IRS Mastery: Knowledge Nodes, IRS Audits, Critical Cases & Decision Matrix Rows
  for (const node of Object.values(TAX_NODES)) {
    const rawFactsBn = [node.summaryBn, ...node.keyRules].filter((f) => f && f.length >= 12);
    const docsStr = node.documentsRequired.join(', ');
    const factsEn = [
      `Key benchmark for ${node.titleEn} (${node.irsRef}): ${node.shortMetric}.`,
      `Required documents for ${node.titleEn}: ${docsStr}.`,
      ...(node.crossLinks.length > 0
        ? [`Linked rules for ${node.titleEn}: ${node.crossLinks.map((cl) => cl.label).join('; ')}.`]
        : []),
    ];
    cards.push({
      id: `atlas-node-${node.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `IRS Reference · ${node.irsRef} (${node.shortMetric})`,
      titleEn: `${node.titleEn} (${node.shortMetric})`,
      titleBn: node.titleBn,
      ruleEn: factsEn[0],
      ruleBn: `${node.titleBn}: ${node.summaryBn}`,
      extraFactsEn: factsEn,
      extraFactsBn: rawFactsBn.map((f) => `${node.titleBn}: ${f}`),
      exampleBn: node.practicalExample,
      reviewEn: `Verify ${docsStr} for ${node.titleEn} (${node.shortMetric}) under ${node.irsRef}.`,
      reviewBn: node.preparerTrap,
      softwareTipEn: `In tax prep, verify ${node.titleEn} (${node.shortMetric}) under ${node.irsRef} and collect ${docsStr}.`,
      softwareTipBn: `সতর্কতা: ${node.preparerTrap}`,
      searchBlob: [
        node.id,
        node.titleEn,
        node.titleBn,
        node.shortMetric,
        node.irsRef,
        node.summaryBn,
        ...node.keyRules,
        node.practicalExample,
        node.preparerTrap,
        ...node.documentsRequired,
        ...node.crossLinks.map((cl) => `${cl.label} ${cl.reasonBn}`),
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const audit of AUDIT_CORRECTIONS) {
    const en = AUDIT_CORRECTIONS_EN[audit.id];
    const cleanTopicBn = audit.topicBn.replace(/^[০-৯]+\.\s*/, '');
    cards.push({
      id: `atlas-audit-${audit.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `IRS Rule Audit · ${audit.irsRef}`,
      titleEn: en?.topicEn ?? audit.irsRef,
      titleBn: cleanTopicBn,
      ruleEn: en ? `${audit.irsRef}: ${en.correctOptionEn}` : audit.irsRef,
      ruleBn: en?.correctOptionBn ?? audit.irsCorrectionBn,
      extraFactsEn: en ? [en.correctOptionEn, en.explanationEn] : [],
      extraFactsBn: [en?.correctOptionBn ?? audit.irsCorrectionBn, audit.whyItMattersBn],
      exampleEn: en?.questionEn,
      exampleBn: en?.questionBnClean ?? audit.userNoteQuote,
      reviewEn: en?.explanationEn ?? audit.irsRef,
      reviewBn: audit.whyItMattersBn,
      softwareTipEn: en ? `${en.tipEn} (${audit.irsRef})` : audit.irsRef,
      softwareTipBn: `${audit.whyItMattersBn} (${audit.irsRef})`,
      searchBlob: [
        audit.id,
        en?.topicEn ?? '',
        en?.questionEn ?? '',
        en?.correctOptionEn ?? '',
        en?.explanationEn ?? '',
        en?.tipEn ?? '',
        audit.topicBn,
        audit.severity,
        audit.userNoteQuote,
        audit.irsCorrectionBn,
        audit.whyItMattersBn,
        audit.irsRef,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const c of CRITICAL_CASES) {
    const en = CRITICAL_CASES_EN[c.id];
    if (!en) continue;
    const cleanTitleEn = c.titleEn.replace(/^Case \d+(?:\s*\([^)]+\))?:\s*/i, '');
    const cleanTitleBn = c.titleBn.replace(/^কেস [০-৯]+(?:\s*\([^)]+\))?:\s*/, '');
    const formsStr = c.formsRequired.join(', ');
    const correctOptEn = en.optionsEn[c.correctIndex] ?? '';
    const correctOptBn = c.options[c.correctIndex] ?? '';
    cards.push({
      id: `atlas-case-${c.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `IRS Case · ${c.formsRequired[0] ?? 'Form 1040'}`,
      titleEn: cleanTitleEn,
      titleBn: cleanTitleBn,
      ruleEn: correctOptEn,
      ruleBn: correctOptBn,
      extraFactsEn: [correctOptEn, en.deepExplanationEn],
      extraFactsBn: [correctOptBn, c.deepExplanationBn],
      exampleEn: `${en.factsEn.join(' ')} ${en.questionEn}`,
      exampleBn: `${c.clientFactsBn.join(' ')} ${c.questionBn}`,
      reviewEn: en.deepExplanationEn,
      reviewBn: c.deepExplanationBn,
      softwareTipEn: `Verify ${formsStr}: ${en.deepExplanationEn}`,
      softwareTipBn: `ফর্ম যাচাই (${formsStr}): ${c.deepExplanationBn}`,
      searchBlob: [
        c.id,
        cleanTitleEn,
        en.factsEn.join(' '),
        en.questionEn,
        correctOptEn,
        en.deepExplanationEn,
        formsStr,
        ...c.connectedDomains,
        c.linkedNodeId,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  for (const row of MASTER_MATRIX_ROWS) {
    const matrixLine = `Single: ${row.single} | MFJ: ${row.mfj} | MFS: ${row.mfs} | HOH: ${row.hoh} | QSS: ${row.qss}`;
    const noteEn = MATRIX_NOTES_EN[row.id] ?? matrixLine;
    cards.push({
      id: `atlas-matrix-${row.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `Filing Status Matrix · ${row.domain}`,
      titleEn: `${row.dimension} (Filing Status Matrix)`,
      titleBn: row.dimensionBn,
      ruleEn: `${row.dimension} — ${matrixLine}`,
      ruleBn: `${row.dimensionBn} — ${row.preparerNoteBn}`,
      extraFactsEn: noteEn !== matrixLine ? [matrixLine, noteEn] : [matrixLine],
      extraFactsBn: [row.preparerNoteBn, matrixLine],
      reviewEn: noteEn,
      reviewBn: row.preparerNoteBn,
      softwareTipEn: noteEn,
      softwareTipBn: row.preparerNoteBn,
      searchBlob: [
        row.id,
        row.dimension,
        row.dimensionBn,
        row.domain,
        row.single,
        row.mfj,
        row.mfs,
        row.hoh,
        row.qss,
        noteEn,
        row.preparerNoteBn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 6. Sessions 01–03 (Personal Tax, Business Entities 8832/2553, EA Part 3 Representation)
  for (const t of SESSIONS_01_02_03_TOPICS) {
    const termsEn = (t.termNotes ?? []).map((n) => `${n.term}: ${n.meaningEn}`);
    const termsBn = (t.termNotes ?? []).map((n) => `${n.term}: ${n.meaningBn}`);
    const allBulletsEn = [...t.blocks.flatMap((b) => b.bulletsEn), ...termsEn];
    const allBulletsBn = [...t.blocks.flatMap((b) => b.bulletsBn), ...termsBn];
    cards.push({
      id: `s0103-${t.id}`,
      session: 'Sessions 01–03',
      refLabel: `${t.sessionNumber} · ${t.topicNumber}`,
      titleEn: t.titleEn,
      titleBn: t.titleBn,
      ruleEn: allBulletsEn[0] ?? t.summaryEn,
      ruleBn: allBulletsBn[0] ?? t.summaryBn,
      extraFactsEn: allBulletsEn,
      extraFactsBn: allBulletsBn,
      exampleEn: t.table ? t.table.rows.map((r) => r.join(' — ')).slice(0, 2).join(' | ') : undefined,
      exampleBn: t.table ? t.table.rows.map((r) => r.join(' — ')).slice(0, 2).join(' | ') : undefined,
      reviewEn: t.keyTakeawayEn,
      reviewBn: t.keyTakeawayBn,
      softwareTipEn: t.keyTakeawayEn,
      softwareTipBn: t.keyTakeawayBn,
      searchBlob: [
        t.sessionNumber,
        t.topicNumber,
        t.titleEn,
        t.summaryEn,
        ...allBulletsEn,
        t.keyTakeawayEn,
        ...t.refs,
        t.table ? `${t.table.titleEn} ${t.table.rows.flat().join(' ')}` : '',
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 7. All 14 IRS Schedules Master Reference
  for (const s of ALL_14_SCHEDULES) {
    const partFactsEn = s.keyPartsAndLines.map(
      (row) => `${row.partOrLine} (${row.titleEn}): ${row.roleEn}`
    );
    const partFactsBn = s.keyPartsAndLines.map(
      (row) => `${row.partOrLine} (${row.titleEn}): ${row.roleBn}`
    );
    const termFactsEn = s.termNotes.map((t) => `${t.term}: ${t.meaningEn}`);
    const termFactsBn = s.termNotes.map((t) => `${t.term}: ${t.meaningBn}`);

    cards.push({
      id: `all-sch-${s.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `IRS ${s.code} (${s.primary1040Target})`,
      titleEn: `${s.code} — ${s.officialTitleEn}`,
      titleBn: `${s.code} — ${s.titleBn}`,
      ruleEn: s.purposeEn,
      ruleBn: s.purposeBn,
      extraFactsEn: [...s.whenRequiredEn, ...partFactsEn, ...termFactsEn],
      extraFactsBn: [...s.whenRequiredBn, ...partFactsBn, ...termFactsBn],
      exampleEn: `${s.workedCase.scenarioEn} ${s.workedCase.mathStepsEn.join(' ')} (${s.workedCase.finalPlacementEn})`,
      exampleBn: `${s.workedCase.scenarioBn} ${s.workedCase.mathStepsBn.join(' ')} (${s.workedCase.finalPlacementBn})`,
      reviewEn: s.commonTrapsEn.join(' | '),
      reviewBn: s.commonTrapsBn.join(' | '),
      softwareTipEn: `Flow check for ${s.code}: ${s.shortRoleEn}. Verify source docs: ${s.sourceDocuments.map((d) => d.doc).join(', ')}.`,
      softwareTipBn: `${s.code} ফ্লো যাচাই: ${s.shortRoleEn}। মূল ডকুমেন্ট: ${s.sourceDocuments.map((d) => d.doc).join(', ')}।`,
      searchBlob: [
        s.code,
        s.groupLabelEn,
        s.officialTitleEn,
        s.shortRoleEn,
        s.ircAuthority,
        s.primary1040Target,
        s.purposeEn,
        ...s.whenRequiredEn,
        ...partFactsEn,
        ...s.flowsFrom.map((f) => `${f.label} ${f.exactLine} ${f.detailEn}`),
        ...s.flowsInto.map((f) => `${f.label} ${f.exactLine} ${f.detailEn}`),
        ...s.sourceDocuments.map((d) => `${d.doc} ${d.useEn}`),
        s.workedCase.titleEn,
        s.workedCase.scenarioEn,
        ...s.commonTrapsEn,
        ...termFactsEn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  // 8. All 22 Official Form 1099s + SSA-1099 & RRB-1099
  for (const f of ALL_FORM_1099S) {
    const boxFactsEn = f.keyBoxes.map(
      (b) => `${b.box} (${b.boxNameEn}) → ${b.destinationLine}: ${b.ruleEn}`
    );
    const boxFactsBn = f.keyBoxes.map(
      (b) => `${b.box} (${b.boxNameEn}) → ${b.destinationLine}: ${b.ruleBn}`
    );
    const connFactsEn = f.connections.map(
      (c) => `${c.targetFormLabel} [${c.exactLine}]: ${c.whyEn}`
    );
    const connFactsBn = f.connections.map(
      (c) => `${c.targetFormLabel} [${c.exactLine}]: ${c.whyBn}`
    );
    const termFactsEn = f.termNotes.map((t) => `${t.term}: ${t.meaningEn}`);
    const termFactsBn = f.termNotes.map((t) => `${t.term}: ${t.meaningBn}`);

    cards.push({
      id: `f1099-card-${f.id}`,
      session: 'Form 1040 & IRS',
      refLabel: `${f.code} → ${f.primaryDestLabel}`,
      titleEn: `${f.code} — ${f.officialTitleEn}`,
      titleBn: `${f.code} — ${f.titleBn}`,
      ruleEn: `${f.code} (${f.threshold2026En}) → ${f.primaryDestLabel}`,
      ruleBn: `${f.code} (${f.threshold2026Bn}) → ${f.primaryDestLabel}`,
      extraFactsEn: [f.purposeEn, f.whenReceivedEn, ...boxFactsEn, ...connFactsEn, ...termFactsEn],
      extraFactsBn: [f.purposeBn, f.whenReceivedBn, ...boxFactsBn, ...connFactsBn, ...termFactsBn],
      exampleEn: `${f.workedCase.scenarioEn} ${f.workedCase.mathStepsEn.join(' ')} (${f.workedCase.finalResultEn})`,
      exampleBn: `${f.workedCase.scenarioBn} ${f.workedCase.mathStepsBn.join(' ')} (${f.workedCase.finalResultBn})`,
      reviewEn: f.trapsEn.join(' | '),
      reviewBn: f.trapsBn.join(' | '),
      softwareTipEn: `Routing for ${f.code}: ${f.primaryDestLabel}. Supporting: ${f.supportingForms.join(', ')}.`,
      softwareTipBn: `${f.code} রাউটিং: ${f.primaryDestLabel}। সহায়ক ফর্ম: ${f.supportingForms.join(', ')}।`,
      searchBlob: [
        f.code,
        f.categoryLabelEn,
        f.officialTitleEn,
        f.threshold2026En,
        f.primaryDestLabel,
        f.ircAuthority,
        f.purposeEn,
        f.whenReceivedEn,
        ...f.supportingForms,
        ...boxFactsEn,
        ...connFactsEn,
        f.workedCase.titleEn,
        f.workedCase.scenarioEn,
        ...f.trapsEn,
        ...termFactsEn,
      ]
        .join(' | ')
        .toLowerCase(),
    });
  }

  return cards;
}

const KNOWLEDGE_CARDS = buildKnowledgeCards();

interface ProbedGenerator {
  session: ConcreteSession;
  isMulti: boolean;
  gen: GeneratorFn;
  searchBlob: string;
}

let cachedProbedGenerators: ProbedGenerator[] | null = null;

function getProbedGenerators(): ProbedGenerator[] {
  if (cachedProbedGenerators) return cachedProbedGenerators;
  const { singles, multis } = getAllGeneratorPools();
  const probed: ProbedGenerator[] = [];

  const probe = (
    list: { session: SessionScope; gen: GeneratorFn }[],
    isMulti: boolean
  ) => {
    for (const item of list) {
      // Sample 4 times so multi-branch generators expose their sub-branches in searchBlob
      const samples: PracticeQA[] = [];
      for (let i = 0; i < 4; i++) {
        samples.push(item.gen(`probe-${i}`));
      }
      const resolvedSession: ConcreteSession =
        item.session === 'All'
          ? (samples[0].session as ConcreteSession)
          : item.session;

      const blob = samples
        .map((s) =>
          [
            s.session,
            s.topicTag,
            s.questionEn,
            s.answerEn,
            s.proSeriesTipEn,
            ...s.options.map((o) => o.textEn),
          ].join(' ')
        )
        .join(' | ')
        .toLowerCase();

      probed.push({
        session: resolvedSession,
        isMulti,
        gen: item.gen,
        searchBlob: blob,
      });
    }
  };

  probe(singles, false);
  probe(multis, true);
  cachedProbedGenerators = probed;
  return probed;
}

function normalizeFormQuery(raw: string): string {
  const q = raw.trim().toLowerCase();
  const map: Record<string, string> = {
    '1099g': '1099-g',
    '1099k': '1099-k',
    '1099c': '1099-c',
    '1099r': '1099-r',
    '1099da': '1099-da',
    '1099nec': '1099-nec',
    '1099misc': '1099-misc',
    '1099int': '1099-int',
    '1099div': '1099-div',
    '1099b': '1099-b',
    '1099s': '1099-s',
    '1099q': '1099-q',
    '1099sa': '1099-sa',
    '5498sa': '5498-sa',
    '1098e': '1098-e',
    '1098t': '1098-t',
    '1095a': '1095-a',
    '1095b': '1095-b',
    '1095c': '1095-c',
    '1040x': '1040-x',
    '1040nr': '1040-nr',
    '1040es': '1040-es',
    w2: 'w-2',
    w2g: 'w-2g',
    w3: 'w-3',
    w4: 'w-4',
    w7: 'w-7',
    w9: 'w-9',
    w10: 'w-10',
    k1: 'k-1',
    k12: 'k-12',
    prek: 'pre-k',
    prekindergarten: 'pre-k',
  };
  return map[q.replace(/[-–—\s]+/g, '')] ?? q.replace(/[–—]/g, '-');
}

function matchesQuery(blob: string, rawQuery: string): boolean {
  const q = normalizeFormQuery(rawQuery);
  if (!q) return false;
  const cleanBlob = blob.replace(/[–—]/g, '-');

  // Special smart expansion for cross-sheet queries (Notes + TaxAtlas 1040)
  if (q === 'w-2' || q === 'form w-2' || q === 'w2 / w-2') {
    return /\bw-?2\b|\bw-?3\b|4852|8919|code tt|code tp|code ta|box 14b|stock option/.test(blob);
  }
  if (q === 'before line 1' || q === 'before line1') {
    return /before line 1|1099-k|form 1099-k/.test(blob);
  }
  if (q === 'futa') {
    return /\bfuta\b|form 940|federal unemployment tax act/.test(blob);
  }
  if (q === 'suta') {
    return /\bsuta\b|state unemployment tax act|\btexas\b/.test(blob);
  }
  if (q === '8332' || q === 'form 8332') {
    return /8332|noncustodial|considered unmarried/.test(blob);
  }
  if (q === 'mfs' || q === 'married filing separately') {
    return /\bmfs\b|married filing separately|8958|community property/.test(blob);
  }
  if (q === 'hoh' || q === 'head of household') {
    return /\bhoh\b|head of household|7703\(b\)/.test(blob);
  }
  if (q === 'fbar' || q === '8938') {
    return /\bfbar\b|8938|fincen 114|foreign bank/.test(blob);
  }
  if (q === 'clergy' || q === 'minister' || q === 'parsonage') {
    return /clergy|minister|parsonage|household employee/.test(blob);
  }
  if (q === '2848' || q === 'form 2848' || q === 'ea part 3' || q === 'representation') {
    return /2848|8821|9465|656|843|911|circular 230|cp2000|representation|tax pro account|caf number/.test(blob);
  }
  if (q === '1120-s' || q === '1120s' || q === 's-corp' || q === 'scorp' || q === '1065' || q === '8832' || q === '2553') {
    return /1120-s|1120|1065|8832|2553|s-corp|c-corp|smllc|mmllc|hobby|reasonable compensation/.test(blob);
  }
  if (q === 'line 8' || q === 'line8' || q === 'sch 1 line 8') {
    return /\bline\s*8[a-z]?\b|\b8[a-z]\b|schedule 1 part i|schedule 1.*line 10|other income|before line 1/.test(blob);
  }
  if (
    q === 'adjustments' ||
    q === 'adjustment' ||
    q === 'sch 1 part ii' ||
    q === 'schedule 1 part ii' ||
    q === 'part ii' ||
    q === 'above-the-line' ||
    q === 'above the line'
  ) {
    return /adjustments to income|above-the-line|schedule 1 part ii|schedule 1.*line 26|form 1040 line 10|educator|2106|\bhsa\b|5498-sa|8889|3903|self-employment tax|sep.*simple|early withdrawal|1099-int.*box 2|alimony paid|19a|19b|19c|5498|student loan|1098-e|archer msa|8853|24a|24h|24i|24j|24k/.test(
      blob
    );
  }
  if (q === 'deductions' || q === 'deduction') {
    return /standard deduction|itemized|schedule a|\bqbi\b|199a|\bsalt\b|16,100|32,200|24,150|2,050|1,650|1,350|7\.5%/.test(blob);
  }
  if (q === 'credits' || q === 'credit') {
    return /\bctc\b|\bactc\b|\bodc\b|\beitc\b|2441|8863|aotc|\bllc\b|8812|schedule 3|excess social security|foreign tax credit|2,200/.test(blob);
  }
  if (q === 'amendments' || q === 'amendment' || q === 'amend' || q === '1040-x') {
    return /1040-?x|amend|superseding|mfj.*mfs|mfs.*mfj|4868/.test(blob);
  }
  if (q === '2210' || q === 'safe harbor' || q === 'estimated tax') {
    return /2210|1040-es|safe harbor|110%|estimated tax/.test(blob);
  }
  if (q === '8867' || q === 'due diligence') {
    return /8867|due diligence|6695|635/.test(blob);
  }
  if (q === '8606' || q === '8615' || q === 'kiddie' || q === 'backdoor roth') {
    return /8606|8615|kiddie|backdoor roth|pro-rata|wash sale/.test(blob);
  }

  if (q === 'k-12' || q === 'pre-k' || q === '529') {
    return /\bk-?\s*12\b|pre-?k|pre-?kindergarten|early childhood|educator|kindergarten|\b529\b|1099-q/.test(
      cleanBlob
    );
  }

  // Handle "Line X" queries accurately without false-matching bare numbers like "Step 8"
  const lineMatch = q.match(/^(?:sch(?:edule)?\s*1\s*)?line\s*([0-9]+[a-z]?)$/i);
  if (lineMatch) {
    const code = lineMatch[1].toLowerCase();
    const esc = escapeRegex(code);
    const re =
      /^[0-9]+$/.test(code)
        ? new RegExp(`\\bline\\s*${esc}[a-z]?\\b`, 'i')
        : new RegExp(`\\bline\\s*${esc}\\b|\\b${esc}\\b`, 'i');
    return re.test(cleanBlob);
  }

  // Exact phrase match first
  if (cleanBlob.includes(q)) return true;

  // Multi-word AND match (all meaningful words >= 2 chars appear)
  const words = q
    .split(/[\s,/]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2);
  if (words.length > 1) {
    return words.every((w) => cleanBlob.includes(w));
  }
  return false;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hasBengaliScript(text: string): boolean {
  return /[\u0980-\u09FF]/.test(text);
}

function pickDistinctDistractors(
  matchedIds: Set<string>,
  allCards: KnowledgeCard[],
  extractor: (c: KnowledgeCard) => { en?: string; bn?: string },
  excludeTexts: string[],
  count: number
): { en: string; bn: string }[] {
  const out: { en: string; bn: string }[] = [];
  const used = new Set(excludeTexts.map((t) => t.toLowerCase()));
  const targetHasBengali = excludeTexts.some(hasBengaliScript);
  const nonMatched = shuffle(allCards.filter((c) => !matchedIds.has(c.id)));
  const matchedFallback = shuffle(allCards.filter((c) => matchedIds.has(c.id)));

  // Never allow Bengali script into English options when target is English
  for (const pool of [nonMatched, matchedFallback]) {
    for (const c of pool) {
      const picked = extractor(c);
      const en = picked.en;
      if (!en || en.length < 6 || en.length > 220) continue;
      if (!targetHasBengali && hasBengaliScript(en)) continue;
      if (used.has(en.toLowerCase())) continue;
      used.add(en.toLowerCase());
      out.push({ en, bn: picked.bn || en });
      if (out.length >= count) return out;
    }
  }
  return out;
}

function synthesizeCardGenerators(matchedCards: KnowledgeCard[]): {
  singles: GeneratorFn[];
  multis: GeneratorFn[];
} {
  const singles: GeneratorFn[] = [];
  const multis: GeneratorFn[] = [];
  const labels = ['A', 'B', 'C', 'D'];
  const matchedIds = new Set(matchedCards.map((c) => c.id));

  for (const card of matchedCards) {
    // Pattern A: Line / Form / Section Placement
    singles.push((uid) => {
      const wrongs = pickDistinctDistractors(
        matchedIds,
        KNOWLEDGE_CARDS,
        (c) => ({ en: c.refLabel, bn: c.refLabel }),
        [card.refLabel],
        3
      );
      const opts = shuffle([
        { textEn: card.refLabel, textBn: card.refLabel, correct: true },
        ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
      ]);
      return {
        id: uid,
        session: card.session,
        topicTag: `${card.refLabel} · Routing`,
        questionEn: `Where in the Tax Year 2026 rules/forms does "${card.titleEn}" belong?`,
        questionBn: `২০২৬ ট্যাক্স/পেরোল নিয়ম অনুযায়ী "${card.titleBn}" কোন অংশে বা ফর্মে পড়ে?`,
        options: opts.map((o, idx) => ({
          label: labels[idx],
          textEn: o.textEn,
          textBn: o.textBn,
        })),
        correctIndex: opts.findIndex((o) => o.correct),
        isMultiSelect: false,
        answerEn: `Answer: ${card.refLabel}. ${card.ruleEn}`,
        answerBn: `উত্তর: ${card.refLabel}। ${card.ruleBn}`,
        proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
        proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
      };
    });

    // Pattern B: Core Rule / Key Principle (test multiple facts if card has them)
    const ruleVariants = card.extraFactsEn.slice(0, 3);
    ruleVariants.forEach((factEn, vIdx) => {
      const factBn = card.extraFactsBn[vIdx] ?? card.ruleBn;
      if (!factEn || factEn.length < 15) return;
      singles.push((uid) => {
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({ en: c.ruleEn, bn: c.ruleBn }),
          [factEn],
          3
        );
        const opts = shuffle([
          { textEn: factEn, textBn: factBn, correct: true },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Core Rule ${vIdx + 1}`,
          questionEn: `Which 2026 rule is ACCURATE regarding "${card.titleEn}"?`,
          questionBn: `"${card.titleBn}" সম্পর্কে ২০২৬ সালের কোন নিয়মটি সঠিক?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${factEn}`,
          answerBn: `উত্তর: ${factBn}`,
          proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
          proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
        };
      });
    });

    // Pattern C: Example / Practical Case
    if (card.exampleEn && card.exampleEn.length > 20 && !hasBengaliScript(card.exampleEn)) {
      singles.push((uid) => {
        const correctTextEn = `${card.refLabel}: ${card.ruleEn}`;
        const correctTextBn = `${card.refLabel}: ${card.ruleBn}`;
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({
            en: `${c.refLabel}: ${c.ruleEn}`,
            bn: `${c.refLabel}: ${c.ruleBn}`,
          }),
          [correctTextEn],
          3
        );
        const opts = shuffle([
          {
            textEn: correctTextEn,
            textBn: correctTextBn,
            correct: true,
          },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Case Application`,
          questionEn: `Case (${card.titleEn}): ${card.exampleEn} — Which rule and form placement applies?`,
          questionBn: `উদাহরণ (${card.titleBn}): ${card.exampleBn ?? card.exampleEn} — এখানে কোন নিয়ম ও ফর্ম প্রযোজ্য?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${card.refLabel}. ${card.exampleEn}`,
          answerBn: `উত্তর: ${card.refLabel}। ${card.exampleBn ?? card.ruleBn}`,
          proSeriesTipEn: card.softwareTipEn ?? card.ruleEn,
          proSeriesTipBn: card.softwareTipBn ?? card.ruleBn,
        };
      });
    }

    // Pattern D: Preparer Review / ProSeries Trap
    const tipOrReviewEn = card.softwareTipEn || card.reviewEn;
    const tipOrReviewBn = card.softwareTipBn || card.reviewBn || card.ruleBn;
    if (tipOrReviewEn && tipOrReviewEn.length > 15) {
      singles.push((uid) => {
        const wrongs = pickDistinctDistractors(
          matchedIds,
          KNOWLEDGE_CARDS,
          (c) => ({
            en: c.softwareTipEn || c.reviewEn,
            bn: c.softwareTipBn || c.reviewBn || c.ruleBn,
          }),
          [tipOrReviewEn],
          3
        );
        const opts = shuffle([
          { textEn: tipOrReviewEn, textBn: tipOrReviewBn, correct: true },
          ...wrongs.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        return {
          id: uid,
          session: card.session,
          topicTag: `${card.refLabel} · Preparer & Software`,
          questionEn: `When preparing or reviewing "${card.titleEn}" in tax/payroll software, what should you do?`,
          questionBn: `সফটওয়্যারে "${card.titleBn}" এন্ট্রি বা রিভিউ করার সময় প্রিপেয়ারারের কী করা উচিত?`,
          options: opts.map((o, idx) => ({
            label: labels[idx],
            textEn: o.textEn,
            textBn: o.textBn,
          })),
          correctIndex: opts.findIndex((o) => o.correct),
          isMultiSelect: false,
          answerEn: `Answer: ${tipOrReviewEn}`,
          answerBn: `উত্তর: ${tipOrReviewBn}`,
          proSeriesTipEn: tipOrReviewEn,
          proSeriesTipBn: tipOrReviewBn,
        };
      });
    }
  }

  // Pattern F: Dynamic Multi-Select Questions synthesized from matched cards
  const allTrueFacts: { session: ConcreteSession; en: string; bn: string }[] = [];
  for (const c of matchedCards) {
    c.extraFactsEn.forEach((en, idx) => {
      if (en && en.length >= 16 && en.length <= 220) {
        allTrueFacts.push({
          session: c.session,
          en,
          bn: c.extraFactsBn[idx] ?? c.ruleBn,
        });
      }
    });
  }

  const englishFacts = allTrueFacts.filter((f) => !hasBengaliScript(f.en));
  const activeFactPool = englishFacts.length >= 2 ? englishFacts : allTrueFacts;
  const expectBengaliScript = activeFactPool === allTrueFacts && allTrueFacts.every((f) => hasBengaliScript(f.en));

  if (activeFactPool.length >= 2) {
    const matchedIds = new Set(matchedCards.map((c) => c.id));
    const unrelatedCards = KNOWLEDGE_CARDS.filter((c) => !matchedIds.has(c.id));

    for (let mVariant = 0; mVariant < 3; mVariant++) {
      multis.push((uid) => {
        const numCorrect = Math.min(activeFactPool.length, Math.random() > 0.5 ? 3 : 2);
        const pickedTrue = shuffle(activeFactPool).slice(0, numCorrect);
        const pickedWrong: { en: string; bn: string }[] = [];
        const used = new Set(pickedTrue.map((t) => t.en.toLowerCase()));
        for (const pool of [unrelatedCards, KNOWLEDGE_CARDS]) {
          for (const uc of shuffle(pool)) {
            if (used.has(uc.ruleEn.toLowerCase())) continue;
            if (uc.ruleEn.length < 16 || uc.ruleEn.length > 220) continue;
            if (!expectBengaliScript && hasBengaliScript(uc.ruleEn)) continue;
            if (expectBengaliScript && !hasBengaliScript(uc.ruleEn)) continue;
            used.add(uc.ruleEn.toLowerCase());
            pickedWrong.push({ en: uc.ruleEn, bn: uc.ruleBn });
            if (pickedWrong.length >= 4 - numCorrect) break;
          }
          if (pickedWrong.length >= 4 - numCorrect) break;
        }
        const combined = shuffle([
          ...pickedTrue.map((t) => ({ textEn: t.en, textBn: t.bn, correct: true })),
          ...pickedWrong.map((w) => ({ textEn: w.en, textBn: w.bn, correct: false })),
        ]);
        const correctIndices: number[] = [];
        combined.forEach((c, idx) => {
          if (c.correct) correctIndices.push(idx);
        });
        return {
          id: uid,
          session: pickedTrue[0]?.session ?? matchedCards[0].session,
          topicTag: `Multi-Select · Cross-Check ${mVariant + 1}`,
          questionEn: `Reviewing the matched Tax Year 2026 rules for your topic filter, which statements apply CORRECTLY? Select all that apply.`,
          questionBn: `আপনার সিলেক্ট করা টপিকের ২০২৬ সালের নিচের কোন নিয়মগুলো সঠিকভাবে প্রযোজ্য? সঠিক সবগুলো সিলেক্ট করুন।`,
          options: combined.map((c, idx) => ({
            label: labels[idx],
            textEn: c.textEn,
            textBn: c.textBn,
          })),
          correctIndex: correctIndices[0] ?? 0,
          correctIndices,
          isMultiSelect: true,
          answerEn: `Answer: ${pickedTrue.map((t) => t.en).join(' | ')}`,
          answerBn: `উত্তর: ${pickedTrue.map((t) => t.bn).join(' | ')}`,
          proSeriesTipEn: matchedCards[0].softwareTipEn ?? matchedCards[0].ruleEn,
          proSeriesTipBn: matchedCards[0].softwareTipBn ?? matchedCards[0].ruleBn,
        };
      });
    }
  }

  return { singles, multis };
}

export function inspectCustomKeyword(query: string): CustomKeywordReport {
  const q = query.trim();
  if (!q) {
    return {
      query: '',
      matchedSessions: [],
      cardCount: 0,
      parameterizedSingleCount: 0,
      parameterizedMultiCount: 0,
      totalPatternCount: 0,
    };
  }
  const matchedCards = KNOWLEDGE_CARDS.filter((c) => matchesQuery(c.searchBlob, q));
  const probed = getProbedGenerators().filter((g) => matchesQuery(g.searchBlob, q));
  const paramSingles = probed.filter((g) => !g.isMulti);
  const paramMultis = probed.filter((g) => g.isMulti);
  const synth = synthesizeCardGenerators(matchedCards);

  const sessionSet = new Set<ConcreteSession>([
    ...matchedCards.map((c) => c.session),
    ...probed.map((p) => p.session),
  ]);

  return {
    query: q,
    matchedSessions: Array.from(sessionSet),
    cardCount: matchedCards.length,
    parameterizedSingleCount: paramSingles.length,
    parameterizedMultiCount: paramMultis.length,
    totalPatternCount:
      paramSingles.length + paramMultis.length + synth.singles.length + synth.multis.length,
  };
}

export function generateCustomKeywordTest(
  query: string,
  count: 15 | 20,
  seenSignatures: Set<string>
): { questions: PracticeQA[]; report: CustomKeywordReport } {
  const q = query.trim();
  const matchedCards = KNOWLEDGE_CARDS.filter((c) => matchesQuery(c.searchBlob, q));
  const probed = getProbedGenerators().filter((g) => matchesQuery(g.searchBlob, q));
  const paramSingles = probed.filter((g) => !g.isMulti).map((g) => g.gen);
  const paramMultis = probed.filter((g) => g.isMulti).map((g) => g.gen);
  const synth = synthesizeCardGenerators(matchedCards);

  const report = inspectCustomKeyword(q);

  const allSinglePool = [...paramSingles, ...synth.singles];
  const allMultiPool = [...paramMultis, ...synth.multis];

  if (allSinglePool.length === 0 && allMultiPool.length === 0) {
    return { questions: [], report };
  }

  const results: PracticeQA[] = [];
  const usedTags = new Map<string, number>();

  const targetMultiCount =
    allMultiPool.length === 0
      ? 0
      : count === 20
      ? Math.random() < 0.35
        ? 5
        : 4
      : Math.random() < 0.35
      ? 4
      : 3;

  // Phase 1: Multi-select questions (prefer parameterized multis first, then synthesized multis)
  const orderedMultis = [...shuffle(paramMultis), ...shuffle(synth.multis)];
  let multiAdded = 0;
  let multiAttempts = 0;
  while (multiAdded < targetMultiCount && multiAttempts < 140 && orderedMultis.length > 0) {
    const gen = orderedMultis[multiAttempts % orderedMultis.length];
    multiAttempts++;
    const candidate = gen(
      `kw-m-${Date.now()}-${multiAttempts}-${Math.random().toString(36).slice(2, 7)}`
    );
    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && multiAttempts < 95) {
      continue;
    }
    seenSignatures.add(sig);
    usedTags.set(candidate.topicTag, (usedTags.get(candidate.topicTag) || 0) + 1);
    results.push(candidate);
    multiAdded++;
  }

  // Phase 2: Single-choice questions (prioritize randomized parameterized generators first, then synthesized patterns)
  const combinedSingles = [...shuffle(paramSingles), ...shuffle(synth.singles)];
  const remainingTarget = count - results.length;
  let singleAttempts = 0;
  let cursor = 0;
  while (results.length < count && singleAttempts < 500 && combinedSingles.length > 0) {
    const gen = combinedSingles[cursor % combinedSingles.length];
    cursor++;
    singleAttempts++;
    const candidate = gen(
      `kw-s-${Date.now()}-${singleAttempts}-${Math.random().toString(36).slice(2, 7)}`
    );
    const tagCount = usedTags.get(candidate.topicTag) || 0;
    const maxPerTag =
      combinedSingles.length < remainingTarget
        ? Math.ceil(remainingTarget / combinedSingles.length) + 1
        : 1;
    if (tagCount >= maxPerTag && singleAttempts < 300) {
      continue;
    }
    const sig = candidate.questionEn + '|' + candidate.options.map((o) => o.textEn).join(',');
    if (seenSignatures.has(sig) && singleAttempts < 380) {
      continue;
    }
    seenSignatures.add(sig);
    usedTags.set(candidate.topicTag, tagCount + 1);
    results.push(candidate);
  }

  // Phase 3: Shuffle final order
  return { questions: shuffle(results), report };
}
