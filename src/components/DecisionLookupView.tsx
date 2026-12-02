import { useMemo, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Search } from 'lucide-react';

interface DecisionLookupViewProps {
  showBengali: boolean;
}

type ScenarioCategory =
  | 'All'
  | '1040 & Line 8'
  | 'Filing & Dependents'
  | 'Adjustments, Ded & Credits'
  | 'Business & Payroll'
  | 'Amendments, FBAR & EA Part 3';

interface ClientScenario {
  id: string;
  category: Exclude<ScenarioCategory, 'All'>;
  clientSituationEn: string;
  clientSituationBn: string;
  destination: string;
  actionEn: string;
  actionBn: string;
  trapWarningEn: string;
  trapWarningBn: string;
}

const CLIENT_SCENARIOS: ClientScenario[] = [
  {
    id: 'sc-1099k-personal',
    category: '1040 & Line 8',
    clientSituationEn: 'Client received Form 1099-K for $3,500 after selling a used personal sofa bought for $5,000 (sold at a loss).',
    clientSituationBn: 'ক্লায়েন্ট $5,000-এ কেনা ব্যক্তিগত সোফা $3,500-এ লোকসানে বিক্রি করে Form 1099-K পেয়েছেন।',
    destination: 'Schedule 1 Top ("Before Line 1")',
    actionEn: 'Report $3,500 in the Schedule 1 top adjustment area (before Line 1) so the personal-loss amount cancels out to $0 taxable.',
    actionBn: 'Schedule 1-এর ওপরে ("Before Line 1") $3,500 বসিয়ে জিরো করুন; ব্যক্তিগত জিনিসে লোকসান কাটা যায় না।',
    trapWarningEn: 'Never put personal-item 1099-K on Schedule C or deduct a personal loss on Schedule D.',
    trapWarningBn: 'ব্যক্তিগত 1099-K কখনোই Schedule C-তে দেবেন না এবং ব্যক্তিগত লোকসান বাদ দেবেন না।',
  },
  {
    id: 'sc-1099g-std',
    category: '1040 & Line 8',
    clientSituationEn: 'Client brings Form 1099-G showing $850 state tax refund, and took the Standard Deduction last year.',
    clientSituationBn: 'ক্লায়েন্ট $850 স্টেট ট্যাক্স রিফান্ডের Form 1099-G এনেছেন, কিন্তু গত বছর Standard Deduction নিয়েছিলেন।',
    destination: '$0 Taxable (Tax Benefit Rule · IRC §111)',
    actionEn: 'Verify prior-year return: since Standard Deduction was claimed (no Schedule A tax benefit), $0 goes onto Schedule 1 Line 1.',
    actionBn: 'গত বছর Schedule A না নিয়ে থাকলে এই $850 সম্পূর্ণ করমুক্ত ($0)—Schedule 1 Line 1-এ যোগ করবেন না।',
    trapWarningEn: 'Blindly typing Box 2 of 1099-G into Schedule 1 Line 1 overtaxes 80–90% of standard-deduction clients.',
    trapWarningBn: 'Standard Deduction নেওয়া ক্লায়েন্টের 1099-G Box 2 অন্ধভাবে আয়ে বসালে বাড়তি ট্যাক্স আসে।',
  },
  {
    id: 'sc-1099nec-small',
    category: '1040 & Line 8',
    clientSituationEn: 'Freelancer earned $1,400 via Zelle/cash in 2026 and did NOT receive a Form 1099-NEC (under $2,000 threshold).',
    clientSituationBn: 'ফ্রিল্যান্সার Zelle/ক্যাশে $1,400 আয় করেছেন, $2,000-এর নিচে হওয়ায় কোনো 1099-NEC পাননি।',
    destination: 'Schedule C → Sch 1 Line 3 → 1040 Line 8 (+ Sch SE)',
    actionEn: 'Report all $1,400 gross income on Schedule C; if net profit >= $400, compute self-employment tax on Schedule SE.',
    actionBn: '1099-NEC না পেলেও প্রথম ডলার থেকেই ট্যাক্সেবল—Schedule C ও নিট >=$400 হলে Schedule SE করতে হবে।',
    trapWarningEn: 'The $2,000 1099-NEC rule is the payer’s reporting threshold, NOT a tax-free exemption for the worker.',
    trapWarningBn: '$2,000 হলো কোম্পানির ফর্ম দেওয়ার সীমা—কর্মীর জন্য আয় করমুক্ত হওয়ার সীমা নয়।',
  },
  {
    id: 'sc-gambling-2026',
    category: '1040 & Line 8',
    clientSituationEn: 'Casual gambler has $10,000 on Form W-2G and $12,000 documented losses in 2026 (itemizing on Schedule A).',
    clientSituationBn: 'একজন সাধারণ জুয়াড়ি ২০২৬-এ W-2G তে $10,000 জিতেছেন এবং $12,000 হারার প্রমাণ আছে (Schedule A নেন)।',
    destination: 'Sch 1 Line 8b ($10,000) · Sch A (90% Cap)',
    actionEn: 'Report full $10,000 gross winnings on Schedule 1 Line 8b; under 2026 law, gambling loss deduction is capped at 90% ($9,000 max up to winnings).',
    actionBn: 'পুরো $10,000 Line 8b-তে দেখাতে হবে; ২০২৬ নিয়মে Schedule A-তে লস সর্বোচ্চ ৯০% পর্যন্ত কাটা যায়।',
    trapWarningEn: 'Never net wins and losses onto Line 8b, and Standard Deduction filers get $0 gambling loss deduction.',
    trapWarningBn: 'জয় ও হার বিয়োগ করে নেট অঙ্ক Line 8b-তে বসাবেন না; Standard Deduction নিলে লস বাদ যায় না।',
  },
  {
    id: 'sc-crypto-swap',
    category: '1040 & Line 8',
    clientSituationEn: 'Client swapped Bitcoin for Ethereum (Form 1099-DA) and also received $600 in staking rewards without cashing out to USD.',
    clientSituationBn: 'ক্লায়েন্ট ব্যাংকে ডলার না তুলেই Bitcoin থেকে Ethereum-এ swap করেছেন ও $600 staking reward পেয়েছেন।',
    destination: 'Swap → Form 8949 / 1040 Line 7a · Staking → Sch 1 Line 8v',
    actionEn: 'Report the swap on Form 8949 / Schedule D (Line 7a) and report the $600 FMV staking reward on Schedule 1 Line 8v; answer "Yes" on 1040 Digital Assets.',
    actionBn: 'Swap যাবে Form 8949 / Line 7a-তে, আর $600 Staking যাবে Schedule 1 Line 8v-তে; Digital Assets প্রশ্নে "Yes" দেবেন।',
    trapWarningEn: 'Crypto-to-crypto swaps are taxable events even when $0 touches a bank account.',
    trapWarningBn: 'ব্যাংকে ক্যাশ না তুললেও এক ক্রিপ্টো থেকে আরেক ক্রিপ্টোতে swap করলেই Capital Gain/Loss হয়।',
  },
  {
    id: 'sc-nanny-now2',
    category: '1040 & Line 8',
    clientSituationEn: 'Nanny/housekeeper earned $1,900 working inside a family’s home and was not issued a Form W-2.',
    clientSituationBn: 'একজন আয়া/গৃহকর্মী অন্যের বাসায় কাজ করে $1,900 পেয়েছেন কিন্তু মালিক W-2 দেননি।',
    destination: 'Form 1040 Line 1b (→ Line 1z)',
    actionEn: 'Enter $1,900 on Form 1040 Line 1b (household employee wages not on W-2), NOT on Schedule C.',
    actionBn: 'এটি Schedule C নয়—সরাসরি Form 1040 Line 1b-তে বসবে (যা Line 1z-এ যোগ হয়)।',
    trapWarningEn: 'Do not push household employee wages onto Schedule C and trigger unnecessary SE tax.',
    trapWarningBn: 'গৃহকর্মীর আয় ভুল করে Schedule C-তে দিয়ে অযথা ১৫.৩% SE ট্যাক্স ধরাবেন না।',
  },
  {
    id: 'sc-combat-pay',
    category: '1040 & Line 8',
    clientSituationEn: 'Military taxpayer elects to include $18,000 nontaxable combat pay to boost EITC/ACTC.',
    clientSituationBn: 'সামরিক সদস্য EITC/ACTC বাড়াতে $18,000 করমুক্ত কমব্যাট পে ইলেকশন নিলেন।',
    destination: 'Form 1040 Line 1i (Excluded from Line 1z)',
    actionEn: 'Show $18,000 on Line 1i only; verify it is NOT summed into Line 1z (which adds only 1a–1h).',
    actionBn: 'Line 1i-তে $18,000 দেখালেও তা Line 1z (শুধু 1a–1h)-এর যোগফলে যোগ হবে না।',
    trapWarningEn: 'Line 1i is informational/credit election only—adding it into Line 1z creates phantom taxable wages.',
    trapWarningBn: 'Line 1i শুধু ক্রেডিটের হিসাবের জন্য—এটি Line 1z-এ যোগ করলে ভুল করে ট্যাক্স এসে যাবে।',
  },
  {
    id: 'sc-excess-ss',
    category: '1040 & Line 8',
    clientSituationEn: 'Employee worked two separate W-2 jobs totaling $215,000 in 2026; both employers withheld 6.2% Social Security.',
    clientSituationBn: 'ক্লায়েন্ট দুটি আলাদা কোম্পানিতে মোট $215,000 বেতন পেয়েছেন; দুজায়গা থেকেই ৬.২% SS ট্যাক্স কাটা হয়েছে।',
    destination: 'Schedule 3, Line 11 (Excess SS Tax Credit)',
    actionEn: 'Compare total Box 4 withheld against the 2026 max ($11,439 on $184,500) and claim the excess on Schedule 3, Line 11.',
    actionBn: '২০২৬-এর সর্বোচ্চ সীমা ($184,500-এ $11,439)-এর চেয়ে বেশি কাটা SS ট্যাক্স Schedule 3, Line 11-এ ফেরত নিন।',
    trapWarningEn: 'Only two+ separate employers create refundable excess on Schedule 3; a single employer over-withholding must be fixed via W-2c.',
    trapWarningBn: 'একাধিক কোম্পানি হলেই Schedule 3-এ ফেরত আসে; এক কোম্পানি বেশি কাটলে ওই কোম্পানি থেকে ফেরত/W-2c নিতে হয়।',
  },
  {
    id: 'sc-8332-split',
    category: 'Filing & Dependents',
    clientSituationEn: 'Separated mother (lived apart last 6 months, paid 70% home costs) signed Form 8332 releasing child to father.',
    clientSituationBn: 'শেষ ৬ মাস আলাদা থাকা মা (>৫০% বাসা খরচ দেন) Form 8332 সই করে সন্তান ক্লেম বাবাকে দিয়েছেন।',
    destination: 'Mother: HOH + EITC · Father: MFS/Single + CTC',
    actionEn: 'Mother keeps Considered Unmarried HOH ($24,150), EITC & Form 2441; father gets only dependency + $2,200 CTC/ODC via Form 8332.',
    actionBn: 'মা HOH, EITC ও Child Care Credit পাবেন; বাবা শুধু ডিপেন্ডেন্ট ও $2,200 CTC পাবেন (HOH বা EITC পাবেন না)।',
    trapWarningEn: 'Form 8332 NEVER transfers HOH status, EITC, or Form 2441 Child Care Credit to the noncustodial parent.',
    trapWarningBn: 'Form 8332 দিলে HOH, EITC বা Child Care Credit কখনোই নন-কাস্টডিয়াল প্যারেন্টের কাছে যায় না।',
  },
  {
    id: 'sc-mfs-8mo',
    category: 'Filing & Dependents',
    clientSituationEn: 'MFS couple lived together Jan–Mar, then separated in April (apart 9 months). Taxpayer has $18k rental loss & $15k Social Security.',
    clientSituationBn: 'দম্পতি জানু–মার্চ একসাথে ছিলেন, এপ্রিল থেকে ৯ মাস আলাদা (MFS)। ক্লায়েন্টের $18k রেন্টাল লস ও $15k SS আছে।',
    destination: 'Rental Loss = $0 (Form 8582) · SS Base = $0',
    actionEn: 'Deny the $25,000 rental passive loss allowance and apply the $0 Social Security base because they lived together at ANY time in the year.',
    actionBn: 'বছরের ১ দিনও একসাথে থাকায় রেন্টাল লস $0 (Form 8582-এ আটকাবে) এবং SS বেস $0 (৮৫% পর্যন্ত ট্যাক্সেবল)।',
    trapWarningEn: '6 months apart suffices for HOH/EITC, but Rental $25k, Social Security, and IRA MFS penalties require ALL 12 months apart.',
    trapWarningBn: 'HOH/EITC-তে ৬ মাস আলাদা যথেষ্ট, কিন্তু Rental, SS ও IRA ছাড়ে পুরো ১২ মাস (১ দিনও একসাথে নয়) আলাদা থাকতে হয়।',
  },
  {
    id: 'sc-nra-spouse-hoh',
    category: 'Filing & Dependents',
    clientSituationEn: 'U.S. citizen lives together with Nonresident Alien spouse (no SSN) and their 5-year-old U.S. citizen child.',
    clientSituationBn: 'U.S. Citizen স্বামী তাঁর Nonresident Alien স্ত্রীর সাথে একসাথে থাকেন এবং ৫ বছরের U.S. Citizen সন্তান আছে।',
    destination: 'HOH Allowed (§2(b)(2)(C)) + CTC · EITC = $0 (§32(d))',
    actionEn: 'File HOH ($24,150) and claim $2,200 CTC for the child, but mark EITC ineligible because living with spouse fails §32(d).',
    actionBn: '§2(b)(2)(C) অনুযায়ী HOH ও $2,200 CTC পাবেন, কিন্তু একসাথে থাকায় §32(d) অনুযায়ী EITC = $0 হবে।',
    trapWarningEn: 'Top preparers mistakenly assume qualifying for HOH automatically unlocks EITC here—living together still blocks EITC.',
    trapWarningBn: 'এখানে HOH পেলেও স্ত্রীর সাথে একসাথে থাকায় EITC পাবেন না—এটাই সবচেয়ে বড় ফাঁদ।',
  },
  {
    id: 'sc-college-savings',
    category: 'Filing & Dependents',
    clientSituationEn: '21-year-old full-time student lives with parents, earned $18,000, saved $15,000 in bank, spent $3,000, got $22,000 scholarship.',
    clientSituationBn: '২১ বছরের ফুল-টাইম ছাত্র $18,000 আয় করে $15,000 ব্যাংকে জমিয়েছে (খরচ $3k) ও $22k স্কলারশিপ পেয়েছে।',
    destination: 'Qualifying Child ($500 ODC + Parents get AOTC)',
    actionEn: 'Claim student as Qualifying Child: no gross income limit on QC, scholarships are ignored in support, and unspent bank savings do not count as self-support.',
    actionBn: 'বাবা-মা Qualifying Child ক্লেম করে $500 ODC ও Form 8863-তে $2,500 AOTC পাবেন।',
    trapWarningEn: 'Do not fail a full-time college QC for earning >$5,300 (that cap is QR only) or count scholarships/savings as self-support.',
    trapWarningBn: 'QC-র আয়ের $5,300 সীমা নেই; স্কলারশিপ ও ব্যাংকে জমানো টাকা নিজের সাপোর্ট হিসেবে গণ্য হয় না।',
  },
  {
    id: 'sc-livein-friend',
    category: 'Filing & Dependents',
    clientSituationEn: 'Unmarried taxpayer paid 100% support for live-in girlfriend/friend all 12 months (friend earned $2,500).',
    clientSituationBn: 'অবিবাহিত করদাতা পুরো ১২ মাস বাসায় থাকা বন্ধু/পার্টনারের (আয় $2,500) ১০০% খরচ বহন করেছেন।',
    destination: 'Single Status + Qualifying Relative ($500 ODC)',
    actionEn: 'Claim friend as Qualifying Relative ($500 ODC) under the all-year household test, but keep Filing Status as Single.',
    actionBn: 'বন্ধু/পার্টনার সারা বছর বাসায় থাকায় QR ($500 ODC) হবেন, কিন্তু Filing Status অবশ্যই Single থাকবে।',
    trapWarningEn: 'An unrelated household member NEVER qualifies a taxpayer for Head of Household (HOH).',
    trapWarningBn: 'অ-আত্মীয় ডিপেন্ডেন্ট (বন্ধু/পার্টনার) কখনোই HOH স্ট্যাটাস দেয় না।',
  },
  {
    id: 'sc-hsa-double',
    category: 'Adjustments, Ded & Credits',
    clientSituationEn: 'Employee W-2 Box 12 shows Code W ($3,200 HSA contribution) and employee also made $1,000 direct out-of-pocket HSA deposit.',
    clientSituationBn: 'কর্মীর W-2 Box 12-তে Code W ($3,200 HSA) আছে এবং তিনি ব্যক্তিগতভাবে আরও $1,000 HSA-তে জমা দিয়েছেন।',
    destination: 'Form 8889 → Sch 1 Line 13 ($1,000 only) → 1040 Line 10',
    actionEn: 'Enter Code W on Form 8889 to test annual limit, but deduct ONLY the $1,000 out-of-pocket amount on Schedule 1 Line 13.',
    actionBn: 'Form 8889-এ Code W ($3,200) সীমা চেকের জন্য বসান, কিন্তু Line 13-এ শুধু নিজের দেওয়া $1,000 বাদ দিন।',
    trapWarningEn: 'Code W is already excluded from W-2 Box 1 wages—deducting it again on Line 10 is an illegal double deduction.',
    trapWarningBn: 'Code W-এর টাকা আগেই W-2 Box 1 থেকে বাদ দেওয়া থাকে—দ্বিতীয়বার Line 10-এ কাটলে IRS নোটিশ আসবে।',
  },
  {
    id: 'sc-backdoor-roth',
    category: 'Adjustments, Ded & Credits',
    clientSituationEn: 'High-income Single taxpayer puts $7,000 nondeductible into Traditional IRA & converts to Roth, while holding $93,000 in a SEP IRA on Dec 31.',
    clientSituationBn: 'উচ্চ আয়ের Single করদাতা $7,000 Backdoor Roth করেছেন, তবে ৩১ ডিসেম্বরে তাঁর পুরনো SEP IRA-তে $93,000 ছিল।',
    destination: 'Form 8606 (Pro-Rata Rule: 93% = $6,510 Taxable)',
    actionEn: 'Aggregate all Dec 31 Traditional/SEP/SIMPLE IRA balances ($100,000 total → 93% pre-tax) on Form 8606 to compute taxable conversion.',
    actionBn: 'Form 8606 Pro-Rata নিয়মে ৩১ ডিসেম্বরের সব Trad/SEP/SIMPLE IRA যোগ হবে; ফলে $7k-এর ৯৩% ($6,510) ট্যাক্সেবল হবে।',
    trapWarningEn: 'Never treat Backdoor Roth as $0 taxable without checking Dec 31 balances across ALL Traditional, SEP, and SIMPLE IRAs.',
    trapWarningBn: '৩১ ডিসেম্বরে SEP/SIMPLE/Trad IRA-তে ব্যালেন্স থাকলে Backdoor Roth সম্পূর্ণ ট্যাক্স-ফ্রি হয় না।',
  },
  {
    id: 'sc-kiddie-mfs',
    category: 'Adjustments, Ded & Credits',
    clientSituationEn: '12-year-old dependent child has $4,500 in dividends/capital gains; parents file Married Filing Separately (MFS).',
    clientSituationBn: '১২ বছর বয়সী ডিপেন্ডেন্ট সন্তানের $4,500 ডিভিডেন্ড/বিনিয়োগ আয় আছে এবং বাবা-মা MFS ফাইল করেন।',
    destination: 'Form 8615 (Kiddie Tax · Higher-Earning Parent Rate)',
    actionEn: 'File Form 8615 for unearned income > $2,700 and apply the tax rate of whichever MFS parent has the HIGHER taxable income.',
    actionBn: 'বিনিয়োগ আয় >$2,700 হওয়ায় Form 8615 লাগবে এবং MFS বাবা-মায়ের মধ্যে যাঁর আয় বেশি তাঁর রেট ব্যবহৃত হবে।',
    trapWarningEn: 'With MFS parents, you cannot attach the child’s Form 8615 to the lower-earning parent’s tax bracket.',
    trapWarningBn: 'বাবা-মা MFS করলে কম আয়ের স্পাউসের ট্যাক্স রেট ব্যবহার করা যায় না।',
  },
  {
    id: 'sc-scorp-late',
    category: 'Business & Payroll',
    clientSituationEn: 'LLC owner wants to be taxed as an S-Corp (Form 1120-S) for calendar year 2026 and also takes $0 W-2 salary despite $140,000 profit.',
    clientSituationBn: 'একজন LLC মালিক ২০২৬-এর জন্য S-Corp (1120-S) হতে চান এবং $140,000 লাভ করেও নিজেকে $0 W-2 বেতন দিয়েছেন।',
    destination: 'Form 2553 (Due Mar 15) + Reasonable Comp W-2',
    actionEn: 'File Form 2553 by March 15 of the tax year (or Rev. Proc. 2013-30 late relief) and run payroll for Reasonable Compensation on Form W-2 before owner distributions.',
    actionBn: 'বছরের ১৫ মার্চের মধ্যে Form 2553 দিতে হয় (মিস হলে Rev. Proc. 2013-30); আর মালিককে অবশ্যই W-2-তে যুক্তিসঙ্গত বেতন নিতে হবে।',
    trapWarningEn: 'Form 8832 elects C-Corp (1120), whereas Form 2553 elects S-Corp (1120-S); $0 W-2 triggers IRS reclassification & payroll penalties.',
    trapWarningBn: 'S-Corp-এর জন্য Form 8832 নয়—Form 2553 লাগে; আর W-2 বেতন $0 দেখালে IRS জরিমানা করবে।',
  },
  {
    id: 'sc-hobby-183',
    category: 'Business & Payroll',
    clientSituationEn: 'Photographer shows losses for 5 straight years, keeps no separate business bank account, and lacks profit motive.',
    clientSituationBn: 'একজন ফটোগ্রাফার টানা ৫ বছর লস দেখাচ্ছেন, আলাদা ব্যাংক অ্যাকাউন্ট বা খাতাপত্র নেই, লাভের চেষ্টাও নেই।',
    destination: 'Hobby Income → Sch 1 Line 8j ($0 Expenses)',
    actionEn: 'Report gross hobby receipts on Schedule 1 Line 8j; hobby expenses are nondeductible (unlike a genuine 3-in-5 profit business on Sch C).',
    actionBn: 'ব্যবসা না হয়ে Hobby হলে পুরো Gross Income যাবে Schedule 1 Line 8j-তে, আর খরচ $0 বাদ যাবে।',
    trapWarningEn: 'Hobby status taxes 100% of gross receipts with zero expense write-offs.',
    trapWarningBn: 'Hobby ঘোষিত হলে পুরো গ্রস আয়ের ওপর ট্যাক্স দিতে হয়, কোনো খরচ বাদ যায় না।',
  },
  {
    id: 'sc-w2-code-tt',
    category: 'Business & Payroll',
    clientSituationEn: 'Hourly worker earns $20/hr regular and $30/hr overtime (total $600 OT for 20 hours) under 2026 OBBBA rules.',
    clientSituationBn: '২০২৬ OBBBA নিয়মে একজন কর্মীর নিয়মিত বেতন $20/ঘণ্টা এবং ২০ ঘণ্টা ওভারটাইমে $30/ঘণ্টা ($600) পেয়েছেন।',
    destination: 'Form W-2 Box 12 Code TT ($200 Only)',
    actionEn: 'Report ONLY the extra 0.5× FLSA overtime premium ($10 × 20 hrs = $200) in W-2 Box 12 Code TT — not the entire $600 OT pay.',
    actionBn: 'W-2 Box 12 Code TT-তে পুরো $600 নয়, শুধু অতিরিক্ত ০.৫× অংশ ($10 × 20 = $200) বসবে।',
    trapWarningEn: 'Putting the full 1.5× overtime check into Code TT overstates qualified overtime by 3×.',
    trapWarningBn: 'পুরো ১.৫× ওভারটাইম Code TT-তে বসালে ৩ গুণ ভুল অঙ্ক রিপোর্ট হয়ে যাবে।',
  },
  {
    id: 'sc-sec125-401k',
    category: 'Business & Payroll',
    clientSituationEn: 'Payroll setup asks whether employee Traditional 401(k) deferrals and Section 125 health premiums lower FIT, Social Security, and Medicare.',
    clientSituationBn: 'পেরোল সেটআপে কর্মীর Traditional 401(k) ও Section 125 হেলথ প্রিমিয়াম কোন কোন ট্যাক্স কমায় তা জানতে চাওয়া হয়েছে।',
    destination: '401(k): FIT only · Sec 125: FIT + FICA (SS/Med)',
    actionEn: 'Subtract 401(k) from FIT taxable wages only (keeps full FICA); subtract Section 125 cafeteria plan premiums from BOTH FIT and FICA wages.',
    actionBn: 'Traditional 401(k) শুধু FIT কমায় (FICA নয়); কিন্তু Section 125 হেলথ প্রিমিয়াম FIT ও FICA উভয়ই কমায়।',
    trapWarningEn: 'Reducing Social Security/Medicare wages for 401(k) deferrals causes Form 941 & W-2 mismatches.',
    trapWarningBn: '401(k)-এর কারণে FICA ট্যাক্স কমিয়ে দিলে Form 941 ও W-2-তে বড় অসঙ্গতি তৈরি হয়।',
  },
  {
    id: 'sc-amend-switch',
    category: 'Amendments, FBAR & EA Part 3',
    clientSituationEn: 'Couple filed MFJ on April 10, then comes back in August wanting to amend to Married Filing Separately (MFS).',
    clientSituationBn: 'দম্পতি ১০ এপ্রিল MFJ ফাইল করেছেন, এখন আগস্টে এসে Form 1040-X দিয়ে MFS করতে চান।',
    destination: 'LOCKED (Cannot Amend MFJ → MFS After Due Date)',
    actionEn: 'Explain that MFJ → MFS is prohibited after April 15 (only MFS → MFJ can be amended within 3 years on Form 1040-X).',
    actionBn: '১৫ এপ্রিল পার হয়ে গেলে MFJ থেকে আর MFS-এ ফেরত যাওয়া যায় না; কেবল MFS থেকে MFJ-তে যাওয়া যায় ৩ বছরে।',
    trapWarningEn: 'Only a Superseding Return filed BEFORE the April 15 due date can switch MFJ to MFS.',
    trapWarningBn: 'কেবল ১৫ এপ্রিলের আগেই Superseding Return দিয়ে MFJ থেকে MFS করা যেত—পরে ১০৪০-X দিয়ে নয়।',
  },
  {
    id: 'sc-fbar-agg',
    category: 'Amendments, FBAR & EA Part 3',
    clientSituationEn: 'Client holds 3 bank accounts abroad (e.g., Bangladesh) with peak balances of $4,000, $4,000, and $3,000 on the same day.',
    clientSituationBn: 'ক্লায়েন্টের বাংলাদেশের ৩টি ব্যাংক অ্যাকাউন্টে যথাক্রমে $4,000, $4,000 ও $3,000 সর্বোচ্চ ব্যালেন্স ছিল।',
    destination: 'FinCEN Form 114 (FBAR) + Schedule B Part III "Yes"',
    actionEn: 'File FBAR electronically by April 15 (auto-extended to Oct 15) and check "Yes" on Schedule B Part III because aggregate max balance ($11,000) > $10,000.',
    actionBn: 'সব অ্যাকাউন্ট মিলে মোট $11,000 (>$10,000) হওয়ায় FinCEN Form 114 (FBAR) ও Schedule B Part III-তে "Yes" বাধ্যতামূলক।',
    trapWarningEn: 'The $10,000 FBAR trigger is AGGREGATE across all foreign accounts combined, not per single account.',
    trapWarningBn: 'প্রতি অ্যাকাউন্টে $10,000 নয়—সবগুলো বিদেশি অ্যাকাউন্টের যোগফল $10,000 ছাড়ালেই FBAR বাধ্যতামূলক।',
  },
  {
    id: 'sc-2210-mfs',
    category: 'Amendments, FBAR & EA Part 3',
    clientSituationEn: 'MFS client had $90,000 AGI last year and wants to rely on the 100% prior-year tax Safe Harbor on Form 2210.',
    clientSituationBn: 'গত বছর $90,000 AGI থাকা একজন MFS ক্লায়েন্ট আগের বছরের ১০০% ট্যাক্স জমা দিয়ে Safe Harbor পেতে চান।',
    destination: 'Form 2210 Requires 110% Safe Harbor (>$75k MFS)',
    actionEn: 'Require 110% of prior-year tax (or 90% of current-year tax) because MFS halves the $150,000 high-income trigger down to $75,000.',
    actionBn: 'MFS-এ $150,000 সীমা অর্ধেক হয়ে $75,000 হয়—তাই ১০০% নয়, ১১০% (বা চলতি বছরের ৯০%) জমা দিতে হবে।',
    trapWarningEn: 'Applying the $150,000 threshold to MFS triggers an unexpected underpayment penalty.',
    trapWarningBn: 'MFS-এ $150k ধরে ১০০% জমা দিলে ক্লায়েন্টের ওপর আন্ডারপেমেন্ট পেনাল্টি চলে আসবে।',
  },
  {
    id: 'sc-2848-vs-8821',
    category: 'Amendments, FBAR & EA Part 3',
    clientSituationEn: 'Paid preparer wants to speak to the IRS and negotiate a client’s audit or payment dispute vs. merely pulling IRS transcripts.',
    clientSituationBn: 'প্রিপেয়ারার ক্লায়েন্টের হয়ে IRS-এর সাথে কথা বলে অডিট/বিরোধ মেটাতে চান বনাম শুধু ট্রান্সক্রিপ্ট দেখতে চান।',
    destination: 'Advocate = Form 2848 (POA) · View Only = Form 8821',
    actionEn: 'Use Form 2848 (Power of Attorney — requires EA/CPA/Attorney or AFSP limited rights) to represent/advocate; use Form 8821 only to inspect/receive records.',
    actionBn: 'ক্লায়েন্টের হয়ে কথা বলতে ও বিরোধ মেটাতে Form 2848 (POA) লাগে; শুধু তথ্য/ট্রান্সক্রিপ্ট দেখতে Form 8821।',
    trapWarningEn: 'Unenrolled preparers with only a PTIN have NO representation rights; AFSP holders are limited to Returns They Prepared in Examination only.',
    trapWarningBn: 'শুধু PTIN থাকলে IRS-এর সামনে প্রতিনিধিত্ব করা যায় না; AFSP-ও কেবল নিজের তৈরি রিটার্নের অডিটেই সীমিত।',
  },
  {
    id: 'sc-cp2000',
    category: 'Amendments, FBAR & EA Part 3',
    clientSituationEn: 'Client receives an IRS CP2000 notice proposing $4,200 extra tax because a stock sale cost basis was omitted.',
    clientSituationBn: 'স্টক বিক্রির Cost Basis না দেখানোয় ক্লায়েন্টের কাছে $4,200 বাড়তি ট্যাক্সের IRS CP2000 নোটিশ এসেছে।',
    destination: 'Respond to CP2000 Within 30 Days (Include Form 8949)',
    actionEn: 'Do NOT rush to file Form 1040-X if you just need to rebut CP2000 — respond directly to the AUR unit within 30 days with the Response Form + Schedule D / 8949 showing basis.',
    actionBn: 'CP2000 পেলে প্রথমে ৩০ দিনের মধ্যে রেসপন্স ফর্ম + Form 8949/Cost Basis প্রমাণসহ উত্তর দিন (সাধারণত আলাদা 1040-X লাগে না)।',
    trapWarningEn: 'Paying CP2000 blindly or ignoring the 30-day window escalates to a 90-day Statutory Notice of Deficiency.',
    trapWarningBn: '৩০ দিনের সময়সীমা পেরিয়ে গেলে IRS ৯০ দিনের চূড়ান্ত Notice of Deficiency পাঠিয়ে দেবে।',
  },
];

const CATEGORIES: ScenarioCategory[] = [
  'All',
  '1040 & Line 8',
  'Filing & Dependents',
  'Adjustments, Ded & Credits',
  'Business & Payroll',
  'Amendments, FBAR & EA Part 3',
];

export default function DecisionLookupView({ showBengali }: DecisionLookupViewProps) {
  const [search, setSearch] = useState<string>('');
  const [category, setCategory] = useState<ScenarioCategory>('All');
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CLIENT_SCENARIOS.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.clientSituationEn.toLowerCase().includes(q) ||
        s.clientSituationBn.toLowerCase().includes(q) ||
        s.destination.toLowerCase().includes(q) ||
        s.actionEn.toLowerCase().includes(q) ||
        s.trapWarningEn.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium tracking-wide text-slate-500">
            Interactive Client Routing &amp; Active Recall · {CLIENT_SCENARIOS.length} High-Trap Scenarios
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl text-balance">
            Scenario &amp; Form Destination Finder
          </h1>
          {showBengali && (
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              যেকোনো জটিল ক্লায়েন্ট কেস লিখে সার্চ করুন—সাথে সাথে দেখুন কোন ফর্ম/লাইনে বসবে ও কী ট্র্যাপ এড়াতে হবে।
              নিজেকে পরীক্ষা করতে <strong>Self-Test Mode</strong> চালু করুন।
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setQuizMode((p) => !p);
            setRevealedIds({});
          }}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
            quizMode
              ? 'bg-amber-600 text-white hover:bg-amber-700'
              : 'border border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          {quizMode ? (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              Show All Answers
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              Self-Test Mode (Hide Answers)
            </>
          )}
        </button>
      </div>

      {/* Filter Toolbar */}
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
            placeholder="Search 1099-K, 8332, MFS, FBAR, TT..."
            aria-label="Search client scenarios"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600/20"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
          <p className="text-sm font-medium text-slate-900">
            No matching scenario for &ldquo;{search}&rdquo;.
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
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {filtered.map((item, idx) => {
            const isHidden = quizMode && !revealedIds[item.id];
            return (
              <div key={item.id} className="p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular font-semibold text-sky-700">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                  </div>

                  {quizMode && (
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                    >
                      {isHidden ? 'Reveal Answer' : 'Hide Answer'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
                  {/* Left: Client Fact */}
                  <div className="space-y-1 lg:col-span-5">
                    <p className="text-sm font-semibold leading-snug text-slate-900">
                      {item.clientSituationEn}
                    </p>
                    {showBengali && (
                      <p className="text-xs leading-relaxed text-slate-600">
                        {item.clientSituationBn}
                      </p>
                    )}
                  </div>

                  {/* Right: Destination, Action & Trap */}
                  {isHidden ? (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-500 lg:col-span-7">
                      Think through the exact Form, Line, and IRS trap first, then click{' '}
                      <strong>Reveal Answer</strong> above.
                    </div>
                  ) : (
                    <div className="space-y-2.5 lg:col-span-7">
                      <div className="rounded-lg bg-sky-50/70 px-3.5 py-2.5 space-y-1">
                        <p className="font-mono-tabular text-xs font-semibold text-sky-900">
                          Destination: {item.destination}
                        </p>
                        <p className="text-xs leading-relaxed text-slate-800">{item.actionEn}</p>
                        {showBengali && (
                          <p className="text-xs leading-relaxed text-slate-600">{item.actionBn}</p>
                        )}
                      </div>

                      <div className="rounded-lg bg-amber-50/60 px-3.5 py-2 space-y-0.5">
                        <p className="text-xs font-medium text-amber-950">
                          Trap to Avoid: {item.trapWarningEn}
                        </p>
                        {showBengali && (
                          <p className="text-xs text-amber-900/90">{item.trapWarningBn}</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
