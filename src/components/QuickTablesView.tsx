import { useMemo, useState } from 'react';
import { RotateCcw, Search } from 'lucide-react';
import { MASTER_MATRIX_ROWS } from '../data/taxatlas/auditAndCases';

interface QuickTablesViewProps {
  showBengali: boolean;
}

type TableCategory =
  | 'All'
  | '1040 & Filing Matrix'
  | 'Income & Schedule 1'
  | 'Business & Payroll'
  | 'EA Part 3 & Forms'
  | 'Acronyms';

const CATEGORIES: TableCategory[] = [
  'All',
  '1040 & Filing Matrix',
  'Income & Schedule 1',
  'Business & Payroll',
  'EA Part 3 & Forms',
  'Acronyms',
];

const STD_DEDUCTION_ROWS = [
  { status: 'Single', ded2026: '$16,100', addon65: '+$2,050 (Age 65+ or Blind)', notes: 'Each condition adds $2,050 (so 65+ & Blind = +$4,100)' },
  { status: 'Married Filing Jointly (MFJ)', ded2026: '$32,200', addon65: '+$1,650 per spouse/condition', notes: 'Both 65+ = +$3,300 ($35,500 total)' },
  { status: 'Married Filing Separately (MFS)', ded2026: '$16,100', addon65: '+$1,650 per condition', notes: 'LOCKED to $0 if spouse itemizes on Schedule A' },
  { status: 'Head of Household (HOH)', ded2026: '$24,150', addon65: '+$2,050 (Age 65+ or Blind)', notes: 'Requires qualifying relative/child (>50% home cost); no friends' },
  { status: 'Qualifying Surviving Spouse (QSS)', ded2026: '$32,200', addon65: '+$1,650 per condition', notes: 'Child all 12 mos (no Form 8332 release); SS base stays $25k/$34k' },
  { status: 'Dependent on Another’s Return', ded2026: 'Greater of $1,350 or Earned + $450', addon65: '+$2,050 / +$1,650 if 65+/Blind', notes: 'Capped at regular Standard Deduction for filing status' },
];

const DEADLINES_ROWS = [
  { item: 'Partnerships (Form 1065) & S-Corps (Form 1120-S)', due: 'March 15 (Ext: Sept 15)', note: 'Pass-through returns; K-1s feed owner Form 1040 Schedule E' },
  { item: 'Form 2553 S-Corp Election (Current Year)', due: 'March 15 of tax year', note: '2 mo 15 days after tax year start (late relief via Rev. Proc. 2013-30)' },
  { item: 'Individual (1040/1040-SR) & C-Corp (1120) + FinCEN 114', due: 'April 15 (Ext: Oct 15)', note: 'Form 4868 extends time to FILE only—NOT time to pay; FBAR auto-extends to Oct 15' },
  { item: 'Eligible Taxpayers Living Abroad (Automatic Ext)', due: 'Generally June 15', note: 'Interest still runs on unpaid tax from April 15' },
  { item: 'Forms W-2 / W-3 & Form 940 (Annual FUTA)', due: 'Jan 31 / Feb 1, 2027', note: 'Furnish W-2 to employees & file with SSA; Form 940 FUTA annual return' },
  { item: 'Form 941 Quarterly Payroll Return', due: 'Apr 30, Jul 31, Oct 31, Jan 31', note: 'Month following quarter end (+10 days if all taxes deposited timely)' },
  { item: 'Form 1040-X Amended Return Refund Claim', due: '3 Years from original due date', note: 'Or 2 years from tax paid (whichever is later); MFS→MFJ OK, MFJ→MFS locked' },
];

const TIN_ROWS = [
  { code: 'SSN', issuer: 'Social Security Admin (SSA)', purpose: 'Required for Form 1040 wages, valid CTC ($2,200) & ALL persons on EITC' },
  { code: 'ITIN', issuer: 'IRS (Form W-7)', purpose: 'Tax-only ID for SSN-ineligible persons (expires if unused 3 consecutive yrs; ODC $500 eligible, NO EITC/CTC)' },
  { code: 'ATIN', issuer: 'IRS (Form W-7A)', purpose: 'Temporary ID (2-yr life) for child in pending domestic adoption' },
  { code: 'PTIN', issuer: 'IRS (Annual Renewal)', purpose: 'Mandatory ID for all paid federal tax return preparers' },
  { code: 'EIN', issuer: 'IRS (Form SS-4)', purpose: 'Employer Identification Number for businesses, payroll (941/940), 1065/1120/1120-S & estates (1041)' },
  { code: 'CAF', issuer: 'IRS (Form 2848 / 8821)', purpose: 'Centralized Authorization File 9-digit number assigned to authorized representatives' },
];

const QC_VS_QR_ROWS = [
  { req: 'Age Limit', qc: 'Under 19 (or <24 if full-time student; any age if permanently disabled)', qr: 'None (any age, e.g., parent or household member)' },
  { req: 'Residency', qc: 'More than half the year (>6 months) with taxpayer', qr: 'Not required for close relatives; ALL 12 months if unrelated household member' },
  { req: 'Gross Income Limit', qc: 'NONE (can earn $18k+ and still be QC!)', qr: 'Yes — Taxable gross income < $5,300 in 2026 (tax-exempt SS excluded)' },
  { req: 'Support Test', qc: 'Child does NOT provide >50% of own support (savings & scholarships excluded)', qr: 'Taxpayer provides >50% of person’s support (or Form 2120 multiple support >10%)' },
  { req: 'Credit & HOH Impact', qc: 'CTC $2,200 (<17 w/ SSN) or ODC $500 (17+); Unlocks HOH & EITC', qr: 'ODC up to $500; Relatives unlock HOH (parent even if living apart >50%!), Unrelated NEVER unlocks HOH' },
];

const DOC_MAP_ROWS = [
  { form: 'Form W-2 / Form 4852', line: '1040 Line 1a', purpose: 'Box 1 wages; contact employer first or use Form 4852 if W-2 missing' },
  { form: 'No W-2 (Nanny / Cash Tips / Medicaid)', line: 'Lines 1b / 1c / 1d', purpose: '1b household wages, 1c unreported tips, 1d Medicaid waiver (back out nontaxable on 8s)' },
  { form: 'Forms 2441 / 8839 / 8919 / Combat Pay', line: 'Lines 1e / 1f / 1g / 1i', purpose: '1e dep care, 1f adoption, 1g misclassified contractor wages, 1i combat pay (NOT added to 1z)' },
  { form: '1099-INT / Brokerage / Foreign Bank', line: 'Lines 2a / 2b (+ Sch B)', purpose: '2a tax-exempt muni bond, 2b taxable & foreign interest; >$1,500 triggers Schedule B' },
  { form: '1099-DIV / Form 8814', line: 'Lines 3a / 3b / 3C (+ Sch B)', purpose: '3a qualified (inside 3b), 3b ordinary; 3C child 8814 checkbox; >$1,500 triggers Schedule B' },
  { form: 'Form 1099-R (IRA vs Job Plan)', line: 'Lines 4a–4c / 5a–5c', purpose: '4 = Personal IRA (Rollover/QCD $111k @ 70½+); 5 = 401k/403b/Pension (Rollover/PSO)' },
  { form: 'Form SSA-1099', line: 'Lines 6a–6d', purpose: '0%, up to 50%, or up to 85% taxable; 6c lump-sum election, 6d MFS lived apart all yr' },
  { form: 'Form 8949 / Schedule D / 1099-B / 1099-DA', line: 'Lines 7a / 7b', purpose: 'Stocks, ETFs, crypto swaps, 2nd home sales; max -$3,000 net loss/yr (-$1,500 MFS)' },
  { form: 'Schedule 1 Part I (Line 10 total)', line: '1040 Line 8', purpose: '1099-K top adj, 1099-G, Sch C/E/F, K-1, gambling 8b, 1099-C 8c, hobby 8j, crypto rewards 8v' },
];

const SCH1_THRESHOLDS_ROWS = [
  { area: 'Before Line 1 (1099-K)', threshold: '>$20,000 AND >200 txns', note: 'Top entry removes errors & personal-loss sales (not a business deduction); personal gain → 8949' },
  { area: 'Line 1 & Line 7 (1099-G)', threshold: 'Tax Benefit Rule (§111)', note: 'Line 1 = State refund ($0 taxable if prior-yr Std Ded); Line 7 = Unemployment (always taxable)' },
  { area: 'Line 3 (1099-NEC / Sch C)', threshold: '$2,000 threshold (up from $600)', note: 'Report ALL business/Zelle/cash income even <$2,000; Airbnb → Sch E unless substantial services' },
  { area: 'Line 8a (Post-2017 NOL)', threshold: '80% taxable-income limit (-)', note: 'Always entered NEGATIVE (-); unused NOL carries forward indefinitely' },
  { area: 'Line 8b (Gambling W-2G)', threshold: '2026 Sch A Loss Cap = 90%', note: 'Gross winnings on 8b (never net); casual losses deductible only on Sch A up to 90% & winnings' },
  { area: 'Line 8c (Canceled Debt 1099-C)', threshold: 'Post-2025 QPRI & Student Loan expired', note: 'IDR student loan forgiveness taxable in 2026; check bankruptcy/insolvency on Form 982' },
  { area: 'Line 8d (Form 2555 FEIE)', threshold: 'Up to $132,900 (-)', note: 'Excluded negatively on 8d; does NOT eliminate U.S. Self-Employment tax' },
  { area: 'Line 8p (Form 461 EBL)', threshold: '$512,000 MFJ / $256,000 Other (+)', note: 'Apply basis, at-risk, passive rules first; excess loss added back POSITIVELY on 8p → NOL' },
  { area: 'Line 8q (ABLE Form 1099-QA)', threshold: 'Disability onset < Age 46', note: 'Expanded from age 26 to age 46 in 2026; only nonqualified earnings taxable' },
  { area: 'Line 8v (Digital Assets)', threshold: 'Form 1099-DA (2026)', note: 'Staking/mining/airdrop rewards at FMV → 8v; crypto sales/swaps → Form 8949 / Schedule D' },
];

const ENTITY_ROWS = [
  { entity: 'Sole Proprietorship / SMLLC', form: 'Form 1040 (Sch C + SE)', due: 'April 15 (Ext Oct 15)', keyRule: 'Default 1-owner LLC (disregarded); 15.3% SE tax on 92.35% net profit; eligible for 20% QBI (8995)' },
  { entity: 'Partnership / Multi-Member LLC', form: 'Form 1065 + Schedule K-1', due: 'March 15 (Ext Sept 15)', keyRule: 'Default 2+ owner LLC; pass-through K-1 flows to Sch E; active partners pay SE tax' },
  { entity: 'S-Corporation (Form 2553)', form: 'Form 1120-S + W-2 + K-1', due: 'March 15 (Ext Sept 15)', keyRule: 'Elect via Form 2553; owners MUST pay Reasonable W-2 Salary; K-1 profit avoids 15.3% SE tax' },
  { entity: 'C-Corporation (Default / Form 8832)', form: 'Form 1120', due: 'April 15 (Ext Oct 15)', keyRule: 'Flat 21% entity tax; Double Taxation when profits paid as 1099-DIV dividends; no K-1 pass-through' },
  { entity: 'Hobby Activity (IRC §183)', form: 'Sch 1 Line 8j (No Sch C)', due: 'April 15 (with 1040)', keyRule: 'Fails profit motive / 3-in-5 profitable years presumption; 100% gross income taxable, $0 expenses' },
];

const PAYROLL_ROWS = [
  { item: 'Social Security (FICA)', figure: '6.2% each · $184,500 cap ($11,439 max)', detail: 'Employee + employer match; Traditional 401(k) does NOT reduce FICA; 2 jobs >$184.5k → Sch 3 Line 11' },
  { item: 'Medicare & Additional Medicare', figure: '1.45% each (no cap) · +0.9% >$200k', detail: '0.9% Additional Medicare is Employee ONLY (no employer match; Form 8959 threshold $250k MFJ / $125k MFS)' },
  { item: 'FUTA & SUTA', figure: 'FUTA 0.6% on $7,000 ($42 max) · TX SUTA $9,000', detail: 'Employer only; Form 940 annually due Feb 1, 2027' },
  { item: '2026 W-2 OBBBA Codes', figure: 'TT (0.5× OT) · TP (Tips) · 14b (Occ) · TA ($2,500)', detail: 'Code TT = extra 0.5× FLSA OT half only; Section 125 lowers FIT+FICA, 401(k) lowers FIT only' },
  { item: 'EFTPS Deposit & Penalties', figure: '≤$50k Monthly (15th) · >$50k Semiweekly · $100k+ Next-day', detail: 'Lookback Jul 1, 2024–Jun 30, 2025; Late penalties: 2% (1–5d), 5% (6–15d), 10% (16+d)' },
  { item: 'New-Hire & Records', figure: 'I-9 (3 days) · State Report (20 days) · Keep 4+ yrs', detail: 'Missing W-4 = Single (no adjustments); 1099-NEC = $2,000+ in 2026' },
];

const EA_FORMS_ROWS = [
  { form: 'Form 2848 (POA)', scope: 'IRS Representation / Advocacy', detail: 'Unlimited rights for EA, CPA, Attorney; AFSP limited to own prepared returns in Examination only; uses CAF#' },
  { form: 'Form 8821 (Tax Info Auth)', scope: 'Inspect / Receive Records Only', detail: 'Allows viewing transcripts & notices; CANNOT speak/advocate or extend statutes for taxpayer' },
  { form: 'Form 9465 / Form 656 / CNC', scope: 'IRS Collection Alternatives', detail: '9465 = Installment Agreement; 656 = Offer in Compromise (OIC settle for less); CNC = Currently Not Collectible' },
  { form: 'Form 843 / Form 911 / CP2000', scope: 'Relief, Taxpayer Advocate & AUR', detail: '843 = Penalty abatement/refund; 911 = TAS hardship aid; CP2000 = respond within 30 days with basis/8949' },
  { form: 'Form 8867 (Due Diligence)', scope: 'HOH, EITC, CTC/ACTC/ODC, AOTC', detail: '$635+ penalty per failed item STACKED per return; verify residency, support & interview notes (keep 3 yrs)' },
  { form: 'Form 8606 / Form 8615 / Form 8332', scope: 'High-Trap 1040 Schedules', detail: '8606 = Nondeductible IRA & Backdoor Roth Pro-Rata; 8615 = Kiddie Tax >$2.7k; 8332 = Release CTC (NOT HOH/EITC)' },
  { form: 'Form 2210 / FinCEN 114 (FBAR)', scope: 'Safe Harbor & Foreign Accounts', detail: '2210 = 110% prior tax if AGI >$150k (>$75k MFS); FBAR = Aggregate non-U.S. accounts >$10,000 any day + Sch B' },
];

const ACRONYMS_ROWS = [
  { short: 'FUTA / SUTA', full: 'Federal / State Unemployment Tax Act', usage: 'Employer-only payroll taxes (FUTA 0.6% on $7k via Form 940; TX SUTA $9k)' },
  { short: 'FICA / FIT', full: 'Federal Insurance Contributions Act / Federal Income Tax', usage: 'FICA = SS (6.2% up to $184.5k) + Medicare (1.45%); FIT via W-4 & Pub 15-T' },
  { short: 'EFTPS / OBBBA', full: 'Electronic Federal Tax Payment System / One Big Beautiful Bill Act', usage: 'Payroll deposit schedule (Monthly/Semiweekly/Next-day); OBBBA added W-2 codes TT/TP/14b/TA' },
  { short: 'QBI / QBAI / NCTI', full: 'Qualified Business Income / Qualified Business Asset Inv. / Net CFC Tested Income', usage: 'QBI 20% ded (Form 8995); QBAI removed in 2026 NCTI (replaced GILTI on Sch 1 Line 8o)' },
  { short: 'NOL / EBL', full: 'Net Operating Loss / Excess Business Loss', usage: 'NOL = Sch 1 Line 8a (- 80% cap); EBL = Form 461 / Line 8p (+ $512k MFJ / $256k Other)' },
  { short: 'QCD / RMD / PSO', full: 'Qualified Charitable Dist. / Required Min. Dist. / Public Safety Officer', usage: 'QCD up to $111k @ 70½+ (Line 4c); PSO health exclusion on Line 5c Box 2' },
  { short: 'CTC / ACTC / ODC', full: 'Child Tax Credit / Additional CTC / Credit for Other Dependents', usage: 'CTC $2,200 (<=16, valid SSN); ODC $500 (17+ or ITIN dependent)' },
  { short: 'EITC / AOTC / LLC', full: 'Earned Income Tax Credit / American Opportunity / Lifetime Learning', usage: 'EITC requires valid SSN for all; AOTC/LLC (Form 8863) banned on MFS' },
  { short: 'NIIT / MAGI / AGI', full: 'Net Investment Income Tax / Modified AGI / Adjusted Gross Income', usage: 'Form 8960 3.8% NIIT above $200k Single / $250k MFJ / $125k MFS; AGI = Total Inc − Line 10' },
  { short: 'FBAR / FinCEN 114', full: 'Report of Foreign Bank and Financial Accounts', usage: 'Mandatory when aggregate foreign balances exceed $10,000 any day + Schedule B Part III' },
  { short: 'POA / CAF / AFSP', full: 'Power of Attorney / Centralized Authorization File / Annual Filing Season Program', usage: 'Form 2848 grants POA using CAF#; AFSP gives limited Examination-only rights' },
  { short: 'OIC / CNC / TAS / AUR', full: 'Offer in Compromise / Currently Not Collectible / Taxpayer Advocate Service / Automated Underreporter', usage: 'Form 656 (OIC), CNC hardship, Form 911 (TAS), CP2000 notice from AUR (30-day reply)' },
  { short: 'ITIN / ATIN / PTIN / EIN', full: 'Individual / Adoption / Preparer / Employer Taxpayer ID', usage: 'W-7 (3-yr expiry), W-7A (2-yr), Paid Preparer PTIN, Business EIN (SS-4)' },
  { short: 'ECI / NEC / SALT / PFD', full: 'Effectively Connected / Nonemployee Comp / State & Local Tax / Permanent Fund Dividend', usage: '1040-NR ECI vs 30% NEC; 1099-NEC ($2k); SALT refund (Sch 1 Line 1); Alaska PFD (8g)' },
];

export default function QuickTablesView({ showBengali }: QuickTablesViewProps) {
  const [category, setCategory] = useState<TableCategory>('All');
  const [search, setSearch] = useState<string>('');

  const q = search.trim().toLowerCase();

  const matches = (...fields: (string | undefined)[]) => {
    if (!q) return true;
    return fields.some((f) => f && f.toLowerCase().includes(q));
  };

  const stdRows = useMemo(
    () => STD_DEDUCTION_ROWS.filter((r) => matches(r.status, r.ded2026, r.addon65, r.notes)),
    [q]
  );
  const matrixRows = useMemo(
    () =>
      MASTER_MATRIX_ROWS.filter((r) =>
        matches(r.domain, r.dimension, r.dimensionBn, r.single, r.mfj, r.mfs, r.hoh, r.qss, r.preparerNoteBn)
      ),
    [q]
  );
  const deadlineRows = useMemo(
    () => DEADLINES_ROWS.filter((r) => matches(r.item, r.due, r.note)),
    [q]
  );
  const tinRows = useMemo(
    () => TIN_ROWS.filter((r) => matches(r.code, r.issuer, r.purpose)),
    [q]
  );
  const qcQrRows = useMemo(
    () => QC_VS_QR_ROWS.filter((r) => matches(r.req, r.qc, r.qr)),
    [q]
  );
  const docRows = useMemo(
    () => DOC_MAP_ROWS.filter((r) => matches(r.form, r.line, r.purpose)),
    [q]
  );
  const sch1Rows = useMemo(
    () => SCH1_THRESHOLDS_ROWS.filter((r) => matches(r.area, r.threshold, r.note)),
    [q]
  );
  const entityRows = useMemo(
    () => ENTITY_ROWS.filter((r) => matches(r.entity, r.form, r.due, r.keyRule)),
    [q]
  );
  const payrollRows = useMemo(
    () => PAYROLL_ROWS.filter((r) => matches(r.item, r.figure, r.detail)),
    [q]
  );
  const eaRows = useMemo(
    () => EA_FORMS_ROWS.filter((r) => matches(r.form, r.scope, r.detail)),
    [q]
  );
  const acronymRows = useMemo(
    () => ACRONYMS_ROWS.filter((r) => matches(r.short, r.full, r.usage)),
    [q]
  );

  const showSection = (cat: Exclude<TableCategory, 'All'>) =>
    category === 'All' || category === cat;

  const totalVisibleRows =
    (showSection('1040 & Filing Matrix')
      ? stdRows.length + matrixRows.length + qcQrRows.length
      : 0) +
    (showSection('Income & Schedule 1') ? docRows.length + sch1Rows.length : 0) +
    (showSection('Business & Payroll') ? entityRows.length + payrollRows.length : 0) +
    (showSection('EA Part 3 & Forms')
      ? deadlineRows.length + tinRows.length + eaRows.length
      : 0) +
    (showSection('Acronyms') ? acronymRows.length : 0);

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 border-b border-slate-200 pb-6">
        <p className="text-xs font-medium tracking-wide text-slate-500">
          Sessions 01–05, Schedule 1 Part I, Payroll 2026 &amp; Form 1040 IRS Rules · Master Reference Vault
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
          Quick Reference Tables, Decision Matrix &amp; Forms (Tax Year 2026)
        </h1>
        {showBengali && (
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            ১৮-রো ৫-স্ট্যাটাস ডিসিশন ম্যাট্রিক্স, ২০২৬ স্ট্যান্ডার্ড ডিডাকশন, বিজনেস এনটিটি (1065/1120/1120-S), EA Part 3 ফর্ম,
            Schedule 1 সীমা, পেরোল ও সম্পূর্ণ পূর্ণরূপ—সব একসাথে সার্চযোগ্য।
          </p>
        )}
      </div>

      {/* Category Filter + Live Table Search Toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search any limit, form, rule, acronym..."
            aria-label="Search quick reference tables"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {totalVisibleRows === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-900">
            No table rows match &ldquo;{search}&rdquo; in {category}.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('All');
            }}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-medium text-white hover:bg-sky-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* MASTER MATRIX: 5-Status 18-Row Decision Matrix */}
          {showSection('1040 & Filing Matrix') && matrixRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Master 5-Status Decision Matrix (Single · MFJ · MFS · HOH · QSS)
                </h2>
                {showBengali && (
                  <p className="text-xs text-slate-500">
                    ফাইলিং স্ট্যাটাস বদলালে কীভাবে ডিপেন্ডেন্ট, EITC, 8332, Rental, SS, IRA, NIIT ও Safe Harbor বদলে যায়—সব ১৮টি নিয়ম এক টেবিলে।
                  </p>
                )}
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                    <tr>
                      <th className="px-3 py-2.5">Rule / Dimension</th>
                      <th className="px-3 py-2.5">Single</th>
                      <th className="px-3 py-2.5">MFJ</th>
                      <th className="px-3 py-2.5">MFS (Watch Traps!)</th>
                      <th className="px-3 py-2.5">HOH</th>
                      <th className="px-3 py-2.5">QSS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {matrixRows.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50/70 align-top">
                        <td className="px-3 py-2.5 font-medium text-slate-900 min-w-[190px]">
                          <span>{row.dimension}</span>
                          {showBengali && (
                            <span className="block pt-0.5 text-[11px] font-normal text-slate-500">
                              {row.preparerNoteBn}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 font-mono-tabular text-slate-700">{row.single}</td>
                        <td className="px-3 py-2.5 font-mono-tabular text-slate-700">{row.mfj}</td>
                        <td className="px-3 py-2.5 font-mono-tabular font-medium text-amber-900 bg-amber-50/40">
                          {row.mfs}
                        </td>
                        <td className="px-3 py-2.5 font-mono-tabular text-slate-700">{row.hoh}</td>
                        <td className="px-3 py-2.5 font-mono-tabular text-slate-700">{row.qss}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 1: 2026 Standard Deduction + 65+/Blind + Dependent Rule */}
          {showSection('1040 & Filing Matrix') && stdRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                2026 Standard Deduction, Age 65+/Blind Add-Ons &amp; Dependent Cap
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Filing Status</th>
                      <th className="px-3.5 py-2.5">2026 Base Amount</th>
                      <th className="px-3.5 py-2.5">65+ / Blind Extra</th>
                      <th className="px-3.5 py-2.5">Key Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {stdRows.map((r) => (
                      <tr key={r.status} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-medium text-slate-900">{r.status}</td>
                        <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-sky-800">
                          {r.ded2026}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700">
                          {r.addon65}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-600 text-xs">{r.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 4: Qualifying Child vs Qualifying Relative */}
          {showSection('1040 & Filing Matrix') && qcQrRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                Qualifying Child (QC) vs. Qualifying Relative (QR) — 2026 Rules
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Requirement</th>
                      <th className="px-3.5 py-2.5">Qualifying Child (QC)</th>
                      <th className="px-3.5 py-2.5">Qualifying Relative (QR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {qcQrRows.map((r) => (
                      <tr key={r.req} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-medium text-slate-900 whitespace-nowrap">
                          {r.req}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.qc}</td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.qr}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 5: Session 05 Income Documents & Related Forms Directory */}
          {showSection('Income & Schedule 1') && docRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                Form 1040 Income Documents &amp; Line Destination Directory (Lines 1a–8)
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Form / Document</th>
                      <th className="px-3.5 py-2.5">1040 Line</th>
                      <th className="px-3.5 py-2.5">Purpose &amp; Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {docRows.map((r) => (
                      <tr key={r.form} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                          {r.form}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-sky-800 whitespace-nowrap">
                          {r.line}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table 6: Schedule 1 Part I 2026 Key Thresholds & Rules */}
          {showSection('Income & Schedule 1') && sch1Rows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                Schedule 1 Part I (→ 1040 Line 8) — 2026 Thresholds &amp; Sign Rules
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Schedule 1 Area</th>
                      <th className="px-3.5 py-2.5">2026 Rule / Threshold</th>
                      <th className="px-3.5 py-2.5">Key Preparer Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {sch1Rows.map((r) => (
                      <tr key={r.area} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-mono-tabular font-medium text-slate-900">
                          {r.area}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono-tabular text-sky-800">
                          {r.threshold}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* NEW Table: Business Entities Comparison & Elections (Session 02) */}
          {showSection('Business & Payroll') && entityRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                Business Entities, Elections (Form 8832 vs. 2553) &amp; Deadlines (Session 02)
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Entity Structure</th>
                      <th className="px-3.5 py-2.5">Tax Return</th>
                      <th className="px-3.5 py-2.5">Due Date</th>
                      <th className="px-3.5 py-2.5">SE Tax &amp; Key Election Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {entityRows.map((r) => (
                      <tr key={r.entity} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-medium text-slate-900">{r.entity}</td>
                        <td className="px-3.5 py-2.5 font-mono-tabular text-sky-800 whitespace-nowrap">
                          {r.form}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono-tabular text-slate-700 whitespace-nowrap">
                          {r.due}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.keyRule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table: Payroll & Payroll Tax 2026 Summary */}
          {showSection('Business & Payroll') && payrollRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                Payroll &amp; Payroll Tax — 2026 Rates, W-2 Codes (OBBBA) &amp; EFTPS Rules
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Payroll Rule / Item</th>
                      <th className="px-3.5 py-2.5">2026 Figure / Threshold</th>
                      <th className="px-3.5 py-2.5">Key Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {payrollRows.map((r) => (
                      <tr key={r.item} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-medium text-slate-900">{r.item}</td>
                        <td className="px-3.5 py-2.5 font-mono-tabular text-sky-800">
                          {r.figure}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table: Consolidated Deadlines */}
          {showSection('EA Part 3 & Forms') && deadlineRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-semibold text-slate-900">
                All Filing, Extension &amp; Payroll Deadlines
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                    <tr>
                      <th className="px-3 py-2">Return / Election</th>
                      <th className="px-3 py-2">Deadline</th>
                      <th className="px-3 py-2">Rule Note</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {deadlineRows.map((r) => (
                      <tr key={r.item} className="hover:bg-slate-50/60">
                        <td className="px-3 py-2 font-medium text-slate-900">{r.item}</td>
                        <td className="px-3 py-2 font-mono-tabular text-sky-800 whitespace-nowrap">
                          {r.due}
                        </td>
                        <td className="px-3 py-2 text-slate-600">{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table: TINs & Authorization Numbers */}
          {showSection('EA Part 3 & Forms') && tinRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-semibold text-slate-900">
                Taxpayer &amp; Preparer IDs (SSN, ITIN, ATIN, PTIN, EIN, CAF)
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600">
                    <tr>
                      <th className="px-3 py-2">ID</th>
                      <th className="px-3 py-2">Issued By</th>
                      <th className="px-3 py-2">Rules &amp; Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {tinRows.map((r) => (
                      <tr key={r.code} className="hover:bg-slate-50/60">
                        <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-800 whitespace-nowrap">
                          {r.code}
                        </td>
                        <td className="px-3 py-2 text-slate-700 whitespace-nowrap">{r.issuer}</td>
                        <td className="px-3 py-2 text-slate-600">{r.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* NEW Table: IRS Representation & High-Trap Forms Directory */}
          {showSection('EA Part 3 & Forms') && eaRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <h2 className="text-base font-semibold text-slate-900">
                IRS Representation (EA Part 3) &amp; High-Trap Compliance Forms Directory
              </h2>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">IRS Form / Notice</th>
                      <th className="px-3.5 py-2.5">Domain / Purpose</th>
                      <th className="px-3.5 py-2.5">Critical Rule / Exam Trap</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {eaRows.map((r) => (
                      <tr key={r.form} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2.5 font-mono-tabular font-semibold text-sky-800 whitespace-nowrap">
                          {r.form}
                        </td>
                        <td className="px-3.5 py-2.5 font-medium text-slate-900">{r.scope}</td>
                        <td className="px-3.5 py-2.5 text-slate-700">{r.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Table: Complete Acronyms & Full Forms Glossary */}
          {showSection('Acronyms') && acronymRows.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3 lg:col-span-2">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  Tax, Business, EA &amp; Payroll Acronyms Glossary (All Sessions)
                </h2>
                {showBengali && (
                  <p className="text-xs text-slate-600">
                    FUTA, SUTA, FICA, QBI, QBAI, NCTI, NOL, EBL, QCD, NIIT, FBAR, OIC, CNC, CAF সহ সব সংক্ষিপ্ত শব্দের পূর্ণরূপ।
                  </p>
                )}
              </div>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5">Short Word</th>
                      <th className="px-3.5 py-2.5">Full Form</th>
                      <th className="px-3.5 py-2.5">Meaning &amp; Where Used</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {acronymRows.map((r) => (
                      <tr key={r.short} className="hover:bg-slate-50/60">
                        <td className="px-3.5 py-2 font-mono-tabular font-semibold text-sky-800 whitespace-nowrap">
                          {r.short}
                        </td>
                        <td className="px-3.5 py-2 font-medium text-slate-900">{r.full}</td>
                        <td className="px-3.5 py-2 text-slate-700">{r.usage}</td>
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
  );
}
