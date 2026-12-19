export type CountrySlug =
  | 'india'
  | 'usa'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'france'
  | 'uae'
  | 'singapore'
  | 'japan';

export type SupportedCurrency =
  | 'INR'
  | 'USD'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'EUR'
  | 'AED'
  | 'SGD'
  | 'JPY';

export interface CountryProfile {
  slug: CountrySlug;
  name: string;
  shortName: string;
  flag: string;
  path: string;
  currency: SupportedCurrency;
  currencySymbol: string;
  locale: string;
  dateFormatLabel: string;
  defaultWeekends: number[]; // 0 = Sun, 5 = Fri, 6 = Sat
  workWeekLabel: string;
  defaultAnnualHours: number;
  terminology: {
    grossPay: string;
    netPay: string;
    leaveTerm: string;
    payrollTerm: string;
    statutoryNote: string;
  };
  seoTitle: string;
  seoDescription: string;
  summary: string;
  manualRateGuidance: string;
  officialAuthorityLabel: string;
  officialAuthorityUrl: string;
}

export const COUNTRIES: CountryProfile[] = [
  {
    slug: 'india',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    path: '/country/india/',
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Mon–Fri (or Mon–Sat depending on employer policy)',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Salary / CTC',
      netPay: 'In-Hand / Take-Home Salary',
      leaveTerm: 'Earned, Casual & Sick Leave',
      payrollTerm: 'Monthly Payroll & Statutory Deductions',
      statutoryNote: 'Enter applicable income tax, EPF, ESI, or professional tax rates manually from your current salary structure.',
    },
    seoTitle: 'HR, Payroll & Employee Management Tools for India | RajHRBox',
    seoDescription: 'Free online HR, salary, attendance, leave, and recruitment calculators configured for INR (₹) and Indian workplace terminology. Enter rates manually—no fabricated tax data.',
    summary: 'Plan monthly CTC breakdowns, attendance, leave balances, overtime, and recruitment metrics using INR (₹) formatting and flexible manual deduction inputs.',
    manualRateGuidance: 'RajHRBox does not hardcode income tax slabs, EPF, ESI, or state professional tax rates. Verify current rates with the official authority below and enter your applicable percentages manually.',
    officialAuthorityLabel: 'Ministry of Labour & Employment, India',
    officialAuthorityUrl: 'https://labour.gov.in/',
  },
  {
    slug: 'usa',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    path: '/country/usa/',
    currency: 'USD',
    currencySymbol: '$',
    locale: 'en-US',
    dateFormatLabel: 'MM/DD/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday (40 hrs standard reference)',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Pay',
      netPay: 'Net / Take-Home Pay',
      leaveTerm: 'Paid Time Off (PTO) & Sick Leave',
      payrollTerm: 'Bi-Weekly / Semi-Monthly / Monthly Payroll',
      statutoryNote: 'Federal, state, local, and FICA withholding rates vary by filing status and state. Enter applicable rates manually.',
    },
    seoTitle: 'HR, Payroll & Workforce Calculators for USA | RajHRBox',
    seoDescription: 'Free online HR, salary, gross-to-net, hourly, overtime, PTO accrual, and hiring calculators formatted in USD ($) with manual rate inputs for US teams.',
    summary: 'Run salary conversions, hourly-to-annual estimates, overtime pay scenarios, PTO accrual, and recruiting analytics in USD ($).',
    manualRateGuidance: 'Because US payroll taxes differ across federal, state, and local jurisdictions, all tax and deduction percentages remain user-editable.',
    officialAuthorityLabel: 'U.S. Department of Labor',
    officialAuthorityUrl: 'https://www.dol.gov/',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    path: '/country/uk/',
    currency: 'GBP',
    currencySymbol: '£',
    locale: 'en-GB',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday',
    defaultAnnualHours: 1950,
    terminology: {
      grossPay: 'Gross Salary',
      netPay: 'Net Take-Home Pay',
      leaveTerm: 'Annual Holiday & Sick Leave',
      payrollTerm: 'PAYE Payroll Summary',
      statutoryNote: 'Enter your applicable Income Tax, National Insurance, and pension contribution percentages manually.',
    },
    seoTitle: 'HR, Payroll & Employee Calculators for UK | RajHRBox',
    seoDescription: 'Free online HR, salary, holiday accrual, attendance, overtime, and recruitment calculators formatted in GBP (£) with UK workplace terminology.',
    summary: 'Estimate gross-to-net pay, annual-to-monthly salary conversions, holiday accruals, shift rosters, and hiring costs in GBP (£).',
    manualRateGuidance: 'Tax codes, National Insurance bands, and workplace pension rates change by tax year. Enter your exact applicable rates manually.',
    officialAuthorityLabel: 'GOV.UK – Employing People',
    officialAuthorityUrl: 'https://www.gov.uk/browse/employing-people',
  },
  {
    slug: 'canada',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    path: '/country/canada/',
    currency: 'CAD',
    currencySymbol: 'CA$',
    locale: 'en-CA',
    dateFormatLabel: 'YYYY-MM-DD',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Earnings',
      netPay: 'Net Pay',
      leaveTerm: 'Vacation & Personal Leave',
      payrollTerm: 'Provincial & Federal Payroll Estimates',
      statutoryNote: 'Tax and payroll deductions vary by province and territory. Enter your applicable rates manually.',
    },
    seoTitle: 'HR, Payroll & Workforce Tools for Canada | RajHRBox',
    seoDescription: 'Free online HR, salary, overtime, leave accrual, and recruitment calculators formatted in CAD (CA$) with manual provincial deduction inputs.',
    summary: 'Calculate gross-to-net scenarios, hourly equivalents, vacation accrual, working days, and hiring budgets in CAD (CA$).',
    manualRateGuidance: 'Employment standards and deductions vary by Canadian province/territory. Confirm official rates with federal or provincial authorities.',
    officialAuthorityLabel: 'Government of Canada – Employment & Payroll',
    officialAuthorityUrl: 'https://www.canada.ca/en/services/jobs/workplace.html',
  },
  {
    slug: 'australia',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    path: '/country/australia/',
    currency: 'AUD',
    currencySymbol: 'A$',
    locale: 'en-AU',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday (38 hrs standard reference)',
    defaultAnnualHours: 1976,
    terminology: {
      grossPay: 'Gross Remuneration',
      netPay: 'Net / Take-Home Pay',
      leaveTerm: 'Annual & Personal/Carer’s Leave',
      payrollTerm: 'Payroll & Superannuation Estimates',
      statutoryNote: 'Enter PAYG withholding, superannuation, and overtime penalty rates manually as per your award or agreement.',
    },
    seoTitle: 'HR, Payroll & Workforce Tools for Australia | RajHRBox',
    seoDescription: 'Free online HR, salary, leave accrual, overtime, and recruitment calculators formatted in AUD (A$) with flexible manual rate inputs.',
    summary: 'Model pay periods, leave accruals, shift planning, turnover, and total compensation packages in AUD (A$).',
    manualRateGuidance: 'Penalty rates, superannuation contributions, and Modern Award conditions differ by industry. Always verify against Fair Work guidelines.',
    officialAuthorityLabel: 'Fair Work Ombudsman, Australia',
    officialAuthorityUrl: 'https://www.fairwork.gov.au/',
  },
  {
    slug: 'germany',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    path: '/country/germany/',
    currency: 'EUR',
    currencySymbol: '€',
    locale: 'de-DE',
    dateFormatLabel: 'DD.MM.YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Bruttogehalt (Gross Salary)',
      netPay: 'Nettogehalt (Net Salary)',
      leaveTerm: 'Urlaub (Annual Leave)',
      payrollTerm: 'Monthly Payroll Overview',
      statutoryNote: 'Social insurance and income tax depend on tax class and health fund. Enter applicable rates manually.',
    },
    seoTitle: 'HR, Payroll & Employee Calculators for Germany | RajHRBox',
    seoDescription: 'Free online HR, gross-to-net salary, leave accrual, working days, and recruitment calculators formatted in EUR (€) with manual deduction inputs.',
    summary: 'Calculate salary conversions, employer payroll budgets, working hours, leave balances, and hiring metrics in EUR (€).',
    manualRateGuidance: 'German tax classes (Steuerklassen) and social insurance shares are not hardcoded here—enter your verified rates manually.',
    officialAuthorityLabel: 'Federal Ministry of Labour and Social Affairs (BMAS)',
    officialAuthorityUrl: 'https://www.bmas.de/EN/',
  },
  {
    slug: 'france',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    path: '/country/france/',
    currency: 'EUR',
    currencySymbol: '€',
    locale: 'fr-FR',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday (35 hrs reference)',
    defaultAnnualHours: 1820,
    terminology: {
      grossPay: 'Salaire Brut (Gross Salary)',
      netPay: 'Salaire Net (Net Salary)',
      leaveTerm: 'Congés Payés (Paid Leave)',
      payrollTerm: 'Payroll & Employer Contributions',
      statutoryNote: 'Social charges and withholding rates depend on employee status and collective agreement. Enter rates manually.',
    },
    seoTitle: 'HR, Payroll & Employee Calculators for France | RajHRBox',
    seoDescription: 'Free online HR, salary, working hours, leave accrual, and recruitment calculators formatted in EUR (€) with manual rate controls.',
    summary: 'Estimate monthly/annual salaries, working hours, leave accrual, employee utilization, and hiring costs in EUR (€).',
    manualRateGuidance: 'French payroll contributions vary by status (cadre/non-cadre) and convention collective. Enter verified rates manually.',
    officialAuthorityLabel: 'Ministère du Travail, France',
    officialAuthorityUrl: 'https://travail-emploi.gouv.fr/',
  },
  {
    slug: 'uae',
    name: 'UAE',
    shortName: 'UAE',
    flag: '🇦🇪',
    path: '/country/uae/',
    currency: 'AED',
    currencySymbol: 'AED',
    locale: 'en-AE',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Mon–Fri (or Fri–Sat / Sat–Sun per emirate/entity)',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Monthly Package',
      netPay: 'Net Monthly Payout',
      leaveTerm: 'Annual & Sick Leave',
      payrollTerm: 'Payroll & Allowances Breakdown',
      statutoryNote: 'Tax and pension obligations depend on residency/nationality and free-zone vs. mainland jurisdiction. Enter rates manually.',
    },
    seoTitle: 'HR, Payroll & Workforce Tools for UAE | RajHRBox',
    seoDescription: 'Free online HR, salary, allowance, leave accrual, working days, and recruitment calculators formatted in AED for UAE organizations.',
    summary: 'Manage monthly compensation breakdowns, shift schedules, working days, leave accruals, and recruitment budgets in AED.',
    manualRateGuidance: 'UAE employment policies differ across mainland, DIFC, ADGM, and free zones. Confirm rules with the relevant official authority.',
    officialAuthorityLabel: 'Ministry of Human Resources & Emiratisation (MoHRE)',
    officialAuthorityUrl: 'https://www.mohre.gov.ae/en/home.aspx',
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    path: '/country/singapore/',
    currency: 'SGD',
    currencySymbol: 'S$',
    locale: 'en-SG',
    dateFormatLabel: 'DD/MM/YYYY',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Monthly Salary',
      netPay: 'Net Take-Home Salary',
      leaveTerm: 'Annual & Medical Leave',
      payrollTerm: 'Monthly Payroll & Contributions',
      statutoryNote: 'Enter any applicable employee or employer contribution rates manually based on residency status and age tier.',
    },
    seoTitle: 'HR, Payroll & Employee Calculators for Singapore | RajHRBox',
    seoDescription: 'Free online HR, salary, bonus, leave balance, overtime, and recruitment calculators formatted in SGD (S$) for Singapore teams.',
    summary: 'Compute monthly/annual compensation, bonuses, working days, leave accruals, and headcount costs in SGD (S$).',
    manualRateGuidance: 'Contribution and tax obligations in Singapore depend on residency and official MOM/CPF rules. Enter applicable percentages manually.',
    officialAuthorityLabel: 'Ministry of Manpower (MOM), Singapore',
    officialAuthorityUrl: 'https://www.mom.gov.sg/',
  },
  {
    slug: 'japan',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    path: '/country/japan/',
    currency: 'JPY',
    currencySymbol: '¥',
    locale: 'ja-JP',
    dateFormatLabel: 'YYYY/MM/DD',
    defaultWeekends: [0, 6],
    workWeekLabel: 'Monday–Friday (40 hrs standard reference)',
    defaultAnnualHours: 2080,
    terminology: {
      grossPay: 'Gross Compensation (総支給額)',
      netPay: 'Net Take-Home Pay (手取り)',
      leaveTerm: 'Paid Annual Leave (有給休暇)',
      payrollTerm: 'Monthly Payroll Summary',
      statutoryNote: 'Income tax, resident tax, and social insurance premiums vary by prefecture and income band. Enter rates manually.',
    },
    seoTitle: 'HR, Payroll & Workforce Calculators for Japan | RajHRBox',
    seoDescription: 'Free online HR, salary, overtime, working hours, leave accrual, and hiring calculators formatted in JPY (¥) with manual deduction inputs.',
    summary: 'Calculate monthly/annual pay conversions, overtime scenarios, working hours, leave balances, and hiring costs in JPY (¥).',
    manualRateGuidance: 'Social insurance and tax withholdings vary across prefectures and insurers in Japan. Enter verified rates manually.',
    officialAuthorityLabel: 'Ministry of Health, Labour and Welfare (MHLW), Japan',
    officialAuthorityUrl: 'https://www.mhlw.go.jp/english/',
  },
];

export const ALL_CURRENCIES: { code: SupportedCurrency; label: string }[] = [
  { code: 'USD', label: 'USD ($)' },
  { code: 'INR', label: 'INR (₹)' },
  { code: 'GBP', label: 'GBP (£)' },
  { code: 'CAD', label: 'CAD (CA$)' },
  { code: 'AUD', label: 'AUD (A$)' },
  { code: 'EUR', label: 'EUR (€)' },
  { code: 'AED', label: 'AED' },
  { code: 'SGD', label: 'SGD (S$)' },
  { code: 'JPY', label: 'JPY (¥)' },
];

export function getCountryBySlug(slug: string): CountryProfile | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function formatMoney(amount: number, currency: SupportedCurrency): string {
  const localeMap: Record<SupportedCurrency, string> = {
    INR: 'en-IN',
    USD: 'en-US',
    GBP: 'en-GB',
    CAD: 'en-CA',
    AUD: 'en-AU',
    EUR: 'de-DE',
    AED: 'en-AE',
    SGD: 'en-SG',
    JPY: 'ja-JP',
  };
  const maxDigits = currency === 'JPY' ? 0 : 2;
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  try {
    return new Intl.NumberFormat(localeMap[currency], {
      style: 'currency',
      currency,
      maximumFractionDigits: maxDigits,
    }).format(safeAmount);
  } catch {
    return `${currency} ${safeAmount.toFixed(maxDigits)}`;
  }
}

export function formatNumber(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: decimals,
  }).format(value);
}
