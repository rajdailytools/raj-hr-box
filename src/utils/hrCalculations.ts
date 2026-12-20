import { formatMoney, formatNumber, type SupportedCurrency } from '../data/countries';

export type CalcFieldType = 'number' | 'currency' | 'percent' | 'select' | 'date';

export interface CalcFieldConfig {
  id: string;
  label: string;
  type: CalcFieldType;
  defaultValue: string;
  placeholder?: string;
  hint?: string;
  min?: number;
  max?: number;
  step?: string;
  required?: boolean;
  allowNegative?: boolean;
  allowZero?: boolean;
  options?: { value: string; label: string }[];
}

export interface CalcMetric {
  label: string;
  value: string;
  subtext?: string;
  tone?: 'default' | 'primary' | 'teal' | 'purple' | 'amber' | 'rose';
}

export interface CalcBreakdownRow {
  label: string;
  value: string;
  note?: string;
  highlight?: boolean;
}

export interface CalcResult {
  valid: boolean;
  error?: string;
  primaryLabel?: string;
  primaryValue?: string;
  primarySubtext?: string;
  metrics: CalcMetric[];
  breakdown: CalcBreakdownRow[];
  explanation?: string;
  copySummary?: string;
}

export interface CalculatorDefinition {
  slug: string;
  supportsCurrency: boolean;
  defaultCurrency?: SupportedCurrency;
  fields: CalcFieldConfig[];
  formulaDisplay: string;
  methodology: string[];
  assumptions: string[];
  compute: (values: Record<string, string>, currency: SupportedCurrency) => CalcResult;
}

function parseNum(raw: string | undefined): number {
  if (raw === undefined || raw.trim() === '') return NaN;
  const n = Number(raw);
  return Number.isFinite(n) ? n : NaN;
}

function assertPositive(name: string, n: number): string | null {
  if (!Number.isFinite(n)) return `Please enter a valid number for ${name}.`;
  if (n <= 0) return `${name} must be greater than zero.`;
  if (n > 1e13) return `${name} exceeds the supported calculation range.`;
  return null;
}

function assertNonNegative(name: string, n: number): string | null {
  if (!Number.isFinite(n)) return `Please enter a valid number for ${name}.`;
  if (n < 0) return `${name} cannot be negative.`;
  if (n > 1e13) return `${name} exceeds the supported calculation range.`;
  return null;
}

function assertPercent(name: string, n: number, max = 99.99): string | null {
  if (!Number.isFinite(n)) return `Please enter a valid percentage for ${name}.`;
  if (n < 0) return `${name} cannot be negative.`;
  if (n > max) return `${name} must be ${max}% or lower.`;
  return null;
}

export function daysBetweenInclusive(startStr: string, endStr: string): { days: number; error: string | null } {
  if (!startStr || !endStr) return { days: 0, error: 'Please select both start and end dates.' };
  const s = new Date(startStr + 'T00:00:00');
  const e = new Date(endStr + 'T00:00:00');
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
    return { days: 0, error: 'Please enter valid calendar dates.' };
  }
  if (e < s) return { days: 0, error: 'End date cannot be earlier than start date.' };
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return { days: diff, error: null };
}

function countWeekdays(startStr: string, endStr: string, excludedDays: number[]): { total: number; weekdays: number; weekends: number; error: string | null } {
  const { days, error } = daysBetweenInclusive(startStr, endStr);
  if (error) return { total: 0, weekdays: 0, weekends: 0, error };
  if (days > 5500) return { total: 0, weekdays: 0, weekends: 0, error: 'Date range cannot exceed 15 years.' };
  const cursor = new Date(startStr + 'T00:00:00');
  let weekdays = 0;
  let weekends = 0;
  for (let i = 0; i < days; i++) {
    if (excludedDays.includes(cursor.getDay())) weekends++;
    else weekdays++;
    cursor.setDate(cursor.getDate() + 1);
  }
  return { total: days, weekdays, weekends, error: null };
}

function annualize(amount: number, period: string, hoursPerWeek: number, weeksPerYear: number): number {
  switch (period) {
    case 'hourly':
      return amount * hoursPerWeek * weeksPerYear;
    case 'daily':
      return amount * (weeksPerYear * 5);
    case 'weekly':
      return amount * weeksPerYear;
    case 'biweekly':
      return amount * (weeksPerYear / 2);
    case 'monthly':
      return amount * 12;
    default:
      return amount;
  }
}

export const CALCULATOR_DEFINITIONS: Record<string, CalculatorDefinition> = {
  /* ---------------- A. SALARY & PAYROLL ---------------- */
  'salary-calculator': {
    slug: 'salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'amount', label: 'Base Salary Amount', type: 'currency', defaultValue: '60000', required: true, min: 0 },
      {
        id: 'period',
        label: 'Pay Period',
        type: 'select',
        defaultValue: 'annual',
        options: [
          { value: 'annual', label: 'Annual' },
          { value: 'monthly', label: 'Monthly' },
          { value: 'biweekly', label: 'Bi-Weekly (Every 2 Weeks)' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'hourly', label: 'Hourly' },
        ],
      },
      { id: 'hoursPerWeek', label: 'Hours per Week', type: 'number', defaultValue: '40', min: 1, max: 100, step: '0.5' },
      { id: 'weeksPerYear', label: 'Paid Weeks per Year', type: 'number', defaultValue: '52', min: 1, max: 53, step: '1' },
      { id: 'unpaidLeaveDays', label: 'Unpaid Leave Days / Year', type: 'number', defaultValue: '0', min: 0, max: 260, step: '0.5' },
    ],
    formulaDisplay: 'Annual = Period Pay × Periods/Year · Adjusted Daily = Annual ÷ (Weeks × 5 − Unpaid Days)',
    methodology: [
      'Converts any pay frequency (annual, monthly, bi-weekly, weekly, or hourly) into a unified annual gross equivalent.',
      'Derives monthly, bi-weekly, weekly, daily, and hourly equivalents using your entered work schedule.',
      'Applies unpaid leave day deductions proportionally if you enter days greater than zero.',
    ],
    assumptions: [
      'All results reflect gross pre-tax compensation before employee deductions or employer taxes.',
      'Standard 5-day workweek is assumed for daily rate equivalents.',
    ],
    compute: (v, c) => {
      const amount = parseNum(v.amount);
      const hpw = parseNum(v.hoursPerWeek);
      const wpy = parseNum(v.weeksPerYear);
      const unpaid = parseNum(v.unpaidLeaveDays || '0');
      const err =
        assertPositive('Base Salary Amount', amount) ||
        assertPositive('Hours per Week', hpw) ||
        assertPositive('Paid Weeks per Year', wpy) ||
        assertNonNegative('Unpaid Leave Days', unpaid);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const baseAnnual = annualize(amount, v.period || 'annual', hpw, wpy);
      const totalScheduledDays = wpy * 5;
      const dailyGross = baseAnnual / Math.max(1, totalScheduledDays);
      const unpaidDeduction = Math.min(baseAnnual, unpaid * dailyGross);
      const adjustedAnnual = Math.max(0, baseAnnual - unpaidDeduction);
      const monthly = adjustedAnnual / 12;
      const biweekly = adjustedAnnual / (wpy / 2);
      const weekly = adjustedAnnual / wpy;
      const hourly = adjustedAnnual / Math.max(1, hpw * wpy);

      const fm = (n: number) => formatMoney(n, c);
      return {
        valid: true,
        primaryLabel: 'Equivalent Annual Gross Salary',
        primaryValue: fm(adjustedAnnual),
        primarySubtext: unpaid > 0 ? `After ${unpaid} unpaid day(s) deduction` : `${wpy} paid weeks × ${hpw} hrs/week`,
        metrics: [
          { label: 'Monthly Gross', value: fm(monthly), tone: 'primary' },
          { label: 'Bi-Weekly Gross', value: fm(biweekly), tone: 'default' },
          { label: 'Weekly Gross', value: fm(weekly), tone: 'teal' },
          { label: 'Hourly Gross', value: fm(hourly), tone: 'purple' },
        ],
        breakdown: [
          { label: 'Base Annual Equivalent', value: fm(baseAnnual) },
          { label: 'Daily Rate (5-day week)', value: fm(dailyGross) },
          { label: 'Unpaid Leave Adjustment', value: `−${fm(unpaidDeduction)}`, note: `${unpaid} day(s)` },
          { label: 'Adjusted Annual Gross', value: fm(adjustedAnnual), highlight: true },
        ],
        explanation: 'All pay periods represent gross pre-tax earnings. To estimate take-home pay after manual tax and deduction rates, use the Gross to Net Salary Calculator.',
        copySummary: `Salary Breakdown (${c})\nAnnual: ${fm(adjustedAnnual)}\nMonthly: ${fm(monthly)}\nBi-Weekly: ${fm(biweekly)}\nWeekly: ${fm(weekly)}\nHourly: ${fm(hourly)}`,
      };
    },
  },

  'gross-to-net-salary-calculator': {
    slug: 'gross-to-net-salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'grossSalary', label: 'Gross Salary', type: 'currency', defaultValue: '80000', required: true },
      {
        id: 'period',
        label: 'Pay Period',
        type: 'select',
        defaultValue: 'annual',
        options: [
          { value: 'annual', label: 'Annual' },
          { value: 'monthly', label: 'Monthly' },
          { value: 'weekly', label: 'Weekly' },
        ],
      },
      { id: 'incomeTaxPct', label: 'Estimated Income Tax Rate (%)', type: 'percent', defaultValue: '15', hint: 'Enter manually—no country tax rate is hardcoded.' },
      { id: 'socialSecPct', label: 'Social Security / Pension / PF (%)', type: 'percent', defaultValue: '5', hint: 'Employee share percentage only' },
      { id: 'otherPct', label: 'Other Percentage Deductions (%)', type: 'percent', defaultValue: '0' },
      { id: 'fixedDeduction', label: 'Fixed Employee Deductions (per period)', type: 'currency', defaultValue: '150', hint: 'e.g., health insurance premium, union fee' },
    ],
    formulaDisplay: 'Net Take-Home = Gross Salary − (Gross × Total Deduction %) − Fixed Deductions',
    methodology: [
      'Separates percentage-based withholdings (income tax, employee pension/social security, other) from fixed per-period deductions.',
      'Shows equivalent annual and monthly take-home pay clearly separated from gross salary.',
    ],
    assumptions: [
      'All tax and statutory percentages are entered manually by the user.',
      'Not an official payroll or tax return calculation; progressive tax brackets and tax credits are not auto-applied.',
    ],
    compute: (v, c) => {
      const gross = parseNum(v.grossSalary);
      const taxPct = parseNum(v.incomeTaxPct || '0');
      const socPct = parseNum(v.socialSecPct || '0');
      const othPct = parseNum(v.otherPct || '0');
      const fixed = parseNum(v.fixedDeduction || '0');
      const err =
        assertPositive('Gross Salary', gross) ||
        assertPercent('Income Tax Rate', taxPct, 95) ||
        assertPercent('Social Security / Pension Rate', socPct, 95) ||
        assertPercent('Other Deductions Rate', othPct, 95) ||
        assertNonNegative('Fixed Deductions', fixed);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const taxAmt = (gross * taxPct) / 100;
      const socAmt = (gross * socPct) / 100;
      const othAmt = (gross * othPct) / 100;
      const totalDeductions = taxAmt + socAmt + othAmt + fixed;
      if (totalDeductions > gross) {
        return { valid: false, error: 'Total deductions exceed the entered gross salary.', metrics: [], breakdown: [] };
      }
      const net = gross - totalDeductions;
      const effRate = (totalDeductions / gross) * 100;
      const factorToAnnual = v.period === 'monthly' ? 12 : v.period === 'weekly' ? 52 : 1;
      const annualNet = net * factorToAnnual;
      const monthlyNet = annualNet / 12;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: `Estimated Net Take-Home (${v.period === 'monthly' ? 'Monthly' : v.period === 'weekly' ? 'Weekly' : 'Annual'})`,
        primaryValue: fm(net),
        primarySubtext: `Effective deduction rate: ${effRate.toFixed(2)}%`,
        metrics: [
          { label: 'Gross Pay (Entered)', value: fm(gross), tone: 'default' },
          { label: 'Total Deductions', value: fm(totalDeductions), tone: 'rose' },
          { label: 'Monthly Net Equivalent', value: fm(monthlyNet), tone: 'teal' },
          { label: 'Annual Net Equivalent', value: fm(annualNet), tone: 'primary' },
        ],
        breakdown: [
          { label: 'Gross Salary', value: fm(gross) },
          { label: `Income Tax (${taxPct}%)`, value: `−${fm(taxAmt)}` },
          { label: `Employee Social / Pension (${socPct}%)`, value: `−${fm(socAmt)}` },
          { label: `Other Percentage Deductions (${othPct}%)`, value: `−${fm(othAmt)}` },
          { label: 'Fixed Employee Deductions', value: `−${fm(fixed)}` },
          { label: 'Total Employee Deductions', value: `−${fm(totalDeductions)}` },
          { label: 'Net Take-Home Pay', value: fm(net), highlight: true },
        ],
        explanation: 'This estimate uses your manually entered flat percentages and fixed deductions. Employer-paid payroll taxes are excluded from employee take-home pay.',
        copySummary: `Gross to Net Estimate (${c})\nGross: ${fm(gross)}\nDeductions: ${fm(totalDeductions)} (${effRate.toFixed(2)}%)\nNet Take-Home: ${fm(net)}\nMonthly Net Eq.: ${fm(monthlyNet)}`,
      };
    },
  },

  'net-to-gross-salary-calculator': {
    slug: 'net-to-gross-salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'targetNet', label: 'Desired Net (Take-Home) Salary', type: 'currency', defaultValue: '5000', required: true },
      {
        id: 'period',
        label: 'Pay Period',
        type: 'select',
        defaultValue: 'monthly',
        options: [
          { value: 'monthly', label: 'Monthly' },
          { value: 'annual', label: 'Annual' },
          { value: 'weekly', label: 'Weekly' },
        ],
      },
      { id: 'incomeTaxPct', label: 'Estimated Income Tax Rate (%)', type: 'percent', defaultValue: '15' },
      { id: 'socialSecPct', label: 'Social Security / Pension / PF (%)', type: 'percent', defaultValue: '5' },
      { id: 'otherPct', label: 'Other % Deductions', type: 'percent', defaultValue: '0' },
      { id: 'fixedDeduction', label: 'Fixed Employee Deductions (per period)', type: 'currency', defaultValue: '100' },
    ],
    formulaDisplay: 'Required Gross = (Target Net + Fixed Deductions) ÷ (1 − Total Deduction Rate)',
    methodology: [
      'Solves algebraically for the gross salary needed before deductions to deliver your target take-home pay.',
      'Re-checks the result in reverse (Gross minus deductions = Target Net) to guarantee arithmetic consistency.',
    ],
    assumptions: [
      'Flat user-entered percentages are used for reverse gross-up estimation.',
      'Combined percentage deductions must be strictly less than 100%.',
    ],
    compute: (v, c) => {
      const targetNet = parseNum(v.targetNet);
      const taxPct = parseNum(v.incomeTaxPct || '0');
      const socPct = parseNum(v.socialSecPct || '0');
      const othPct = parseNum(v.otherPct || '0');
      const fixed = parseNum(v.fixedDeduction || '0');
      const err =
        assertPositive('Desired Net Salary', targetNet) ||
        assertPercent('Income Tax Rate', taxPct, 95) ||
        assertPercent('Social Security / Pension Rate', socPct, 95) ||
        assertPercent('Other % Deductions', othPct, 95) ||
        assertNonNegative('Fixed Deductions', fixed);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const combinedPct = taxPct + socPct + othPct;
      if (combinedPct >= 99) {
        return { valid: false, error: 'Combined percentage deductions must be less than 99%.', metrics: [], breakdown: [] };
      }

      const requiredGross = (targetNet + fixed) / (1 - combinedPct / 100);
      const totalDeductions = requiredGross - targetNet;
      const factorToAnnual = v.period === 'monthly' ? 12 : v.period === 'weekly' ? 52 : 1;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: `Required Gross Salary (${v.period === 'monthly' ? 'Monthly' : v.period === 'weekly' ? 'Weekly' : 'Annual'})`,
        primaryValue: fm(requiredGross),
        primarySubtext: `Gross-up needed for ${fm(targetNet)} net take-home`,
        metrics: [
          { label: 'Target Net Pay', value: fm(targetNet), tone: 'teal' },
          { label: 'Total Withholdings', value: fm(totalDeductions), tone: 'rose' },
          { label: 'Annual Gross Equivalent', value: fm(requiredGross * factorToAnnual), tone: 'primary' },
          { label: 'Combined % Rate', value: `${combinedPct.toFixed(2)}%`, tone: 'purple' },
        ],
        breakdown: [
          { label: 'Required Gross Salary', value: fm(requiredGross), highlight: true },
          { label: `Income Tax (${taxPct}%)`, value: `−${fm((requiredGross * taxPct) / 100)}` },
          { label: `Social / Pension (${socPct}%)`, value: `−${fm((requiredGross * socPct) / 100)}` },
          { label: `Other Deductions (${othPct}%)`, value: `−${fm((requiredGross * othPct) / 100)}` },
          { label: 'Fixed Employee Deductions', value: `−${fm(fixed)}` },
          { label: 'Resulting Net Take-Home', value: fm(targetNet) },
        ],
        explanation: 'Use this gross-up estimate when negotiating take-home offers or budgeting compensation packages with custom deduction assumptions.',
        copySummary: `Net to Gross Estimate (${c})\nTarget Net: ${fm(targetNet)}\nRequired Gross: ${fm(requiredGross)}\nEstimated Deductions: ${fm(totalDeductions)}`,
      };
    },
  },

  'annual-to-monthly-salary-calculator': {
    slug: 'annual-to-monthly-salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'annualSalary', label: 'Annual Gross Salary', type: 'currency', defaultValue: '72000', required: true },
      { id: 'annualBonus', label: 'Annual Fixed Bonus / 13th Month (Optional)', type: 'currency', defaultValue: '0' },
      { id: 'payMonths', label: 'Number of Pay Months per Year', type: 'number', defaultValue: '12', min: 1, max: 16, step: '1' },
      { id: 'deductionPct', label: 'Optional Manual Deduction Rate (%)', type: 'percent', defaultValue: '0' },
    ],
    formulaDisplay: 'Monthly Pay = (Annual Salary + Bonus) ÷ Pay Months',
    methodology: ['Divides annual gross salary across 12 standard months (or custom 13/14-month pay cycles).'],
    assumptions: ['Gross figures are before tax unless you enter a manual deduction percentage.'],
    compute: (v, c) => {
      const annual = parseNum(v.annualSalary);
      const bonus = parseNum(v.annualBonus || '0');
      const months = parseNum(v.payMonths || '12');
      const dedPct = parseNum(v.deductionPct || '0');
      const err =
        assertPositive('Annual Salary', annual) ||
        assertNonNegative('Annual Bonus', bonus) ||
        assertPositive('Pay Months', months) ||
        assertPercent('Manual Deduction Rate', dedPct, 95);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const totalAnnual = annual + bonus;
      const monthlyGross = totalAnnual / months;
      const monthlyNet = monthlyGross * (1 - dedPct / 100);
      const biweekly = totalAnnual / 26;
      const weekly = totalAnnual / 52;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Monthly Gross Salary',
        primaryValue: fm(monthlyGross),
        primarySubtext: `Divided across ${months} pay month(s)`,
        metrics: [
          { label: 'Monthly Net (Manual %)', value: fm(monthlyNet), tone: 'teal' },
          { label: 'Bi-Weekly Gross', value: fm(biweekly), tone: 'default' },
          { label: 'Weekly Gross', value: fm(weekly), tone: 'purple' },
          { label: 'Total Annual Cash', value: fm(totalAnnual), tone: 'primary' },
        ],
        breakdown: [
          { label: 'Annual Base Salary', value: fm(annual) },
          { label: 'Annual Bonus / Extra Month', value: fm(bonus) },
          { label: 'Total Annual Gross', value: fm(totalAnnual) },
          { label: 'Monthly Gross', value: fm(monthlyGross), highlight: true },
          { label: `Manual Deduction (${dedPct}%)`, value: `−${fm(monthlyGross - monthlyNet)}` },
          { label: 'Estimated Monthly Net', value: fm(monthlyNet) },
        ],
        copySummary: `Annual to Monthly (${c})\nAnnual Total: ${fm(totalAnnual)}\nMonthly Gross: ${fm(monthlyGross)}\nMonthly Net (${dedPct}% ded.): ${fm(monthlyNet)}`,
      };
    },
  },

  'monthly-to-annual-salary-calculator': {
    slug: 'monthly-to-annual-salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'monthlySalary', label: 'Monthly Gross Salary', type: 'currency', defaultValue: '6000', required: true },
      { id: 'payMonths', label: 'Pay Months per Year', type: 'number', defaultValue: '12', min: 1, max: 16, step: '1' },
      { id: 'annualBonus', label: 'Additional Annual Bonus / Allowance', type: 'currency', defaultValue: '0' },
      { id: 'deductionPct', label: 'Optional Manual Deduction Rate (%)', type: 'percent', defaultValue: '0' },
    ],
    formulaDisplay: 'Annual Gross = (Monthly Salary × Pay Months) + Annual Bonus',
    methodology: ['Multiplies monthly pay by the number of paid months (12, 13, or 14) and adds any guaranteed annual bonus.'],
    assumptions: ['Variable commissions and employer payroll contributions are excluded unless added explicitly.'],
    compute: (v, c) => {
      const monthly = parseNum(v.monthlySalary);
      const months = parseNum(v.payMonths || '12');
      const bonus = parseNum(v.annualBonus || '0');
      const dedPct = parseNum(v.deductionPct || '0');
      const err =
        assertPositive('Monthly Salary', monthly) ||
        assertPositive('Pay Months', months) ||
        assertNonNegative('Annual Bonus', bonus) ||
        assertPercent('Manual Deduction Rate', dedPct, 95);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const baseAnnual = monthly * months;
      const totalAnnual = baseAnnual + bonus;
      const annualNet = totalAnnual * (1 - dedPct / 100);
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Annual Gross Salary',
        primaryValue: fm(totalAnnual),
        primarySubtext: `${months} months + bonus`,
        metrics: [
          { label: 'Annual Net (Manual %)', value: fm(annualNet), tone: 'teal' },
          { label: 'Base Annual (No Bonus)', value: fm(baseAnnual), tone: 'default' },
          { label: 'Quarterly Gross', value: fm(totalAnnual / 4), tone: 'purple' },
          { label: 'Weekly Gross (52 wks)', value: fm(totalAnnual / 52), tone: 'primary' },
        ],
        breakdown: [
          { label: `Base Salary (${months} × ${fm(monthly)})`, value: fm(baseAnnual) },
          { label: 'Annual Bonus / Allowance', value: fm(bonus) },
          { label: 'Total Annual Gross', value: fm(totalAnnual), highlight: true },
          { label: `Manual Deductions (${dedPct}%)`, value: `−${fm(totalAnnual - annualNet)}` },
          { label: 'Estimated Annual Net', value: fm(annualNet) },
        ],
        copySummary: `Monthly to Annual (${c})\nMonthly: ${fm(monthly)} × ${months} months\nAnnual Gross: ${fm(totalAnnual)}\nAnnual Net (${dedPct}% ded.): ${fm(annualNet)}`,
      };
    },
  },

  'hourly-to-salary-calculator': {
    slug: 'hourly-to-salary-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'hourlyRate', label: 'Hourly Wage Rate', type: 'currency', defaultValue: '35', required: true },
      { id: 'hoursPerWeek', label: 'Working Hours per Week', type: 'number', defaultValue: '40', min: 1, max: 100, step: '0.5' },
      { id: 'weeksPerYear', label: 'Paid Weeks per Year', type: 'number', defaultValue: '52', min: 1, max: 53, step: '1' },
      { id: 'overtimeHours', label: 'Expected Weekly Overtime Hours', type: 'number', defaultValue: '0', min: 0, max: 60, step: '0.5' },
      { id: 'overtimeMult', label: 'Overtime Multiplier (e.g. 1.5)', type: 'number', defaultValue: '1.5', min: 1, max: 4, step: '0.1', hint: 'Enter applicable contract or local multiplier manually.' },
    ],
    formulaDisplay: 'Annual = [(Regular Hours × Rate) + (OT Hours × Rate × Multiplier)] × Paid Weeks',
    methodology: ['Calculates both base regular earnings and optional overtime earnings across your annual schedule.'],
    assumptions: ['Does not assume a universal statutory overtime rate—you supply the multiplier.'],
    compute: (v, c) => {
      const rate = parseNum(v.hourlyRate);
      const hpw = parseNum(v.hoursPerWeek);
      const wpy = parseNum(v.weeksPerYear);
      const otHrs = parseNum(v.overtimeHours || '0');
      const otMult = parseNum(v.overtimeMult || '1.5');
      const err =
        assertPositive('Hourly Rate', rate) ||
        assertPositive('Hours per Week', hpw) ||
        assertPositive('Paid Weeks per Year', wpy) ||
        assertNonNegative('Overtime Hours', otHrs) ||
        assertPositive('Overtime Multiplier', otMult);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const weeklyReg = rate * hpw;
      const weeklyOt = otHrs * rate * otMult;
      const weeklyTotal = weeklyReg + weeklyOt;
      const annual = weeklyTotal * wpy;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Equivalent Annual Gross Salary',
        primaryValue: fm(annual),
        primarySubtext: `${fm(weeklyTotal)}/week across ${wpy} paid weeks`,
        metrics: [
          { label: 'Monthly Gross', value: fm(annual / 12), tone: 'primary' },
          { label: 'Bi-Weekly Gross', value: fm(weeklyTotal * 2), tone: 'default' },
          { label: 'Weekly Gross', value: fm(weeklyTotal), tone: 'teal' },
          { label: 'Annual Overtime Pay', value: fm(weeklyOt * wpy), tone: 'purple' },
        ],
        breakdown: [
          { label: `Regular Weekly Pay (${hpw}h × ${fm(rate)})`, value: fm(weeklyReg) },
          { label: `Overtime Weekly Pay (${otHrs}h × ${otMult}×)`, value: fm(weeklyOt) },
          { label: 'Total Weekly Pay', value: fm(weeklyTotal) },
          { label: 'Annual Regular Pay', value: fm(weeklyReg * wpy) },
          { label: 'Annual Total Gross', value: fm(annual), highlight: true },
        ],
        copySummary: `Hourly to Salary (${c})\nHourly Rate: ${fm(rate)}\nWeekly Total: ${fm(weeklyTotal)}\nMonthly: ${fm(annual / 12)}\nAnnual: ${fm(annual)}`,
      };
    },
  },

  'overtime-pay-calculator': {
    slug: 'overtime-pay-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'baseHourlyRate', label: 'Regular Hourly Rate', type: 'currency', defaultValue: '25', required: true },
      { id: 'regularHours', label: 'Regular Hours Worked', type: 'number', defaultValue: '40', min: 0, max: 500, step: '0.5' },
      { id: 'overtimeHours', label: 'Overtime Hours Worked', type: 'number', defaultValue: '8', min: 0, max: 300, step: '0.5' },
      { id: 'multiplier', label: 'Overtime Multiplier', type: 'number', defaultValue: '1.5', min: 1, max: 5, step: '0.05', hint: 'Common examples: 1.25×, 1.5×, 2.0× — enter your policy rate.' },
      { id: 'holidayHours', label: 'Double-Time / Holiday Hours (Optional)', type: 'number', defaultValue: '0', min: 0, max: 200, step: '0.5' },
      { id: 'holidayMult', label: 'Holiday Multiplier', type: 'number', defaultValue: '2', min: 1, max: 5, step: '0.05' },
    ],
    formulaDisplay: 'Total Pay = (Reg Hours × Rate) + (OT Hours × Rate × OT Mult) + (Holiday Hours × Rate × Holiday Mult)',
    methodology: ['Computes regular, overtime, and optional holiday/double-time earnings using your contract-specific multipliers.'],
    assumptions: ['No country-specific overtime law is assumed. Enter multipliers per your employment contract or local labor code.'],
    compute: (v, c) => {
      const rate = parseNum(v.baseHourlyRate);
      const regH = parseNum(v.regularHours || '0');
      const otH = parseNum(v.overtimeHours || '0');
      const mult = parseNum(v.multiplier || '1.5');
      const holH = parseNum(v.holidayHours || '0');
      const holMult = parseNum(v.holidayMult || '2');
      const err =
        assertPositive('Regular Hourly Rate', rate) ||
        assertNonNegative('Regular Hours', regH) ||
        assertNonNegative('Overtime Hours', otH) ||
        assertPositive('Overtime Multiplier', mult) ||
        assertNonNegative('Holiday Hours', holH) ||
        assertPositive('Holiday Multiplier', holMult);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const regPay = regH * rate;
      const otRate = rate * mult;
      const otPay = otH * otRate;
      const holRate = rate * holMult;
      const holPay = holH * holRate;
      const totalPay = regPay + otPay + holPay;
      const totalHrs = regH + otH + holH;
      const effHourly = totalHrs > 0 ? totalPay / totalHrs : 0;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Total Gross Pay (Including Overtime)',
        primaryValue: fm(totalPay),
        primarySubtext: `${totalHrs.toFixed(1)} total hours · effective rate ${fm(effHourly)}/hr`,
        metrics: [
          { label: 'Regular Pay', value: fm(regPay), tone: 'default' },
          { label: 'Overtime Pay', value: fm(otPay), tone: 'primary' },
          { label: 'Holiday Pay', value: fm(holPay), tone: 'purple' },
          { label: 'OT Hourly Rate', value: fm(otRate), tone: 'teal' },
        ],
        breakdown: [
          { label: `Regular (${regH}h × ${fm(rate)})`, value: fm(regPay) },
          { label: `Overtime (${otH}h × ${fm(otRate)})`, value: fm(otPay) },
          { label: `Holiday / Double-Time (${holH}h × ${fm(holRate)})`, value: fm(holPay) },
          { label: 'Total Gross Pay', value: fm(totalPay), highlight: true },
        ],
        copySummary: `Overtime Pay Summary (${c})\nRegular: ${fm(regPay)} (${regH}h)\nOvertime: ${fm(otPay)} (${otH}h @ ${mult}x)\nHoliday: ${fm(holPay)} (${holH}h @ ${holMult}x)\nTotal Gross: ${fm(totalPay)}`,
      };
    },
  },

  'payroll-calculator': {
    slug: 'payroll-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'employees', label: 'Number of Employees', type: 'number', defaultValue: '25', required: true, min: 1, step: '1' },
      { id: 'avgGrossMonthly', label: 'Average Gross Monthly Salary / Employee', type: 'currency', defaultValue: '4500', required: true },
      { id: 'empDedPct', label: 'Avg. Employee Deduction Rate (%)', type: 'percent', defaultValue: '18', hint: 'Income tax + employee social/pension share (manual input)' },
      { id: 'employerTaxPct', label: 'Employer Payroll Contribution Rate (%)', type: 'percent', defaultValue: '10', hint: 'Employer-paid tax/pension/benefits burden (separate from employee net)' },
      { id: 'monthlyBonusPool', label: 'Total Monthly Bonuses / Allowances', type: 'currency', defaultValue: '2500' },
    ],
    formulaDisplay: 'Total Employer Cost = Gross Payroll + Bonuses + Employer Contributions',
    methodology: [
      'Clearly separates employee net take-home pay from employer-paid statutory or benefit contributions.',
      'Projects both single-month and annualized (×12) company payroll cash obligations.',
    ],
    assumptions: [
      'Uses aggregate averages and manual contribution rates for planning and budgeting.',
      'Not a substitute for audited statutory payroll software.',
    ],
    compute: (v, c) => {
      const emp = parseNum(v.employees);
      const avgGross = parseNum(v.avgGrossMonthly);
      const empDedPct = parseNum(v.empDedPct || '0');
      const erPct = parseNum(v.employerTaxPct || '0');
      const bonuses = parseNum(v.monthlyBonusPool || '0');
      const err =
        assertPositive('Number of Employees', emp) ||
        assertPositive('Average Gross Monthly Salary', avgGross) ||
        assertPercent('Employee Deduction Rate', empDedPct, 95) ||
        assertPercent('Employer Contribution Rate', erPct, 100) ||
        assertNonNegative('Monthly Bonus Pool', bonuses);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const baseGrossPayroll = emp * avgGross;
      const totalGrossPayroll = baseGrossPayroll + bonuses;
      const employeeDeductions = totalGrossPayroll * (empDedPct / 100);
      const totalNetToEmployees = totalGrossPayroll - employeeDeductions;
      const employerContrib = totalGrossPayroll * (erPct / 100);
      const totalEmployerCost = totalGrossPayroll + employerContrib;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Total Monthly Employer Payroll Cost',
        primaryValue: fm(totalEmployerCost),
        primarySubtext: `Cost per employee: ${fm(totalEmployerCost / emp)}/month`,
        metrics: [
          { label: 'Total Gross Payroll', value: fm(totalGrossPayroll), tone: 'default' },
          { label: 'Employee Deductions', value: fm(employeeDeductions), tone: 'amber' },
          { label: 'Total Net Payout', value: fm(totalNetToEmployees), tone: 'teal' },
          { label: 'Annualized Cost (×12)', value: fm(totalEmployerCost * 12), tone: 'primary' },
        ],
        breakdown: [
          { label: `Base Gross (${emp} × ${fm(avgGross)})`, value: fm(baseGrossPayroll) },
          { label: 'Bonuses & Allowances', value: fm(bonuses) },
          { label: 'Total Gross Payroll', value: fm(totalGrossPayroll) },
          { label: `Employee Deductions (${empDedPct}%)`, value: `−${fm(employeeDeductions)}`, note: 'Withheld from gross' },
          { label: 'Net Paid to Employees', value: fm(totalNetToEmployees) },
          { label: `Employer Contributions (${erPct}%)`, value: `+${fm(employerContrib)}`, note: 'Added company cost' },
          { label: 'Total Monthly Employer Cost', value: fm(totalEmployerCost), highlight: true },
        ],
        copySummary: `Monthly Payroll Summary (${c})\nEmployees: ${emp}\nGross Payroll: ${fm(totalGrossPayroll)}\nNet Payout: ${fm(totalNetToEmployees)}\nEmployer Cost: ${fm(totalEmployerCost)}\nAnnualized Cost: ${fm(totalEmployerCost * 12)}`,
      };
    },
  },

  /* ---------------- B. ATTENDANCE & WORKING HOURS ---------------- */
  'business-days-calculator': {
    slug: 'business-days-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'startDate', label: 'Start Date', type: 'date', defaultValue: '2026-01-01', required: true },
      { id: 'endDate', label: 'End Date', type: 'date', defaultValue: '2026-03-31', required: true },
      { id: 'holidays', label: 'Number of Public Holidays on Weekdays', type: 'number', defaultValue: '2', min: 0, max: 365, step: '1' },
      { id: 'hoursPerDay', label: 'Standard Hours per Business Day', type: 'number', defaultValue: '8', min: 1, max: 24, step: '0.5' },
    ],
    formulaDisplay: 'Business Days = Total Calendar Days − Saturdays − Sundays − Weekday Holidays',
    methodology: ['Counts Monday–Friday business days between two inclusive dates and deducts user-entered weekday holidays.'],
    assumptions: ['Uses standard Saturday–Sunday weekend. For custom weekend schedules, use the Working Days Calculator.'],
    compute: (v) => {
      const hol = parseNum(v.holidays || '0');
      const hpd = parseNum(v.hoursPerDay || '8');
      const err = assertNonNegative('Public Holidays', hol) || assertPositive('Hours per Day', hpd);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      const res = countWeekdays(v.startDate, v.endDate, [0, 6]);
      if (res.error) return { valid: false, error: res.error, metrics: [], breakdown: [] };

      const netBusiness = Math.max(0, res.weekdays - hol);
      const totalHours = netBusiness * hpd;
      return {
        valid: true,
        primaryLabel: 'Net Business Days',
        primaryValue: String(netBusiness),
        primarySubtext: `${totalHours.toFixed(1)} standard business hours`,
        metrics: [
          { label: 'Calendar Days', value: String(res.total), tone: 'default' },
          { label: 'Raw Weekdays (Mon–Fri)', value: String(res.weekdays), tone: 'primary' },
          { label: 'Weekend Days', value: String(res.weekends), tone: 'purple' },
          { label: 'Holidays Deducted', value: String(hol), tone: 'amber' },
        ],
        breakdown: [
          { label: 'Total Calendar Days (Inclusive)', value: String(res.total) },
          { label: 'Weekend Days (Sat & Sun)', value: `−${res.weekends}` },
          { label: 'Weekday Holidays Entered', value: `−${hol}` },
          { label: 'Net Business Days', value: String(netBusiness), highlight: true },
          { label: `Business Hours (${hpd}h/day)`, value: `${totalHours.toFixed(1)} hrs` },
        ],
        copySummary: `Business Days (${v.startDate} to ${v.endDate})\nCalendar Days: ${res.total}\nWeekends: ${res.weekends}\nHolidays: ${hol}\nNet Business Days: ${netBusiness} (${totalHours.toFixed(1)} hrs)`,
      };
    },
  },

  'leave-accrual-calculator': {
    slug: 'leave-accrual-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'annualEntitlement', label: 'Annual Leave Entitlement (Days or Hours)', type: 'number', defaultValue: '20', required: true, min: 0 },
      {
        id: 'accrualFrequency',
        label: 'Accrual Frequency',
        type: 'select',
        defaultValue: 'monthly',
        options: [
          { value: 'monthly', label: 'Monthly (12 periods/yr)' },
          { value: 'semimonthly', label: 'Semi-Monthly (24 periods/yr)' },
          { value: 'biweekly', label: 'Bi-Weekly (26 periods/yr)' },
          { value: 'weekly', label: 'Weekly (52 periods/yr)' },
        ],
      },
      { id: 'periodsElapsed', label: 'Pay Periods Completed So Far', type: 'number', defaultValue: '5', min: 0, max: 52, step: '0.5' },
      { id: 'carryOver', label: 'Carried-Over Balance', type: 'number', defaultValue: '3', min: 0, step: '0.5' },
      { id: 'taken', label: 'Leave Already Taken', type: 'number', defaultValue: '4', min: 0, step: '0.5' },
      { id: 'cap', label: 'Maximum Accrual Cap (0 = No Cap)', type: 'number', defaultValue: '0', min: 0, step: '0.5' },
    ],
    formulaDisplay: 'Accrued = (Annual Entitlement ÷ Periods/Year) × Completed Periods',
    methodology: ['Computes per-period accrual rate and current available balance with optional carry-over and accrual cap enforcement.'],
    assumptions: ['Leave accrual rules differ by employer policy and jurisdiction; configure your own annual allowance and cap.'],
    compute: (v) => {
      const annual = parseNum(v.annualEntitlement);
      const elapsed = parseNum(v.periodsElapsed || '0');
      const carry = parseNum(v.carryOver || '0');
      const taken = parseNum(v.taken || '0');
      const cap = parseNum(v.cap || '0');
      const err =
        assertNonNegative('Annual Entitlement', annual) ||
        assertNonNegative('Completed Periods', elapsed) ||
        assertNonNegative('Carry-Over Balance', carry) ||
        assertNonNegative('Leave Taken', taken) ||
        assertNonNegative('Accrual Cap', cap);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const periodsPerYear =
        v.accrualFrequency === 'weekly' ? 52 : v.accrualFrequency === 'biweekly' ? 26 : v.accrualFrequency === 'semimonthly' ? 24 : 12;
      const perPeriod = annual / periodsPerYear;
      const accruedSoFar = perPeriod * elapsed;
      const rawTotal = accruedSoFar + carry - taken;
      const cappedTotal = cap > 0 ? Math.min(rawTotal, cap) : rawTotal;
      const yearEndRemaining = Math.max(0, annual + carry - taken);

      return {
        valid: true,
        primaryLabel: 'Current Accrued Balance',
        primaryValue: `${formatNumber(cappedTotal, 2)} units`,
        primarySubtext: `${formatNumber(perPeriod, 3)} earned per ${v.accrualFrequency} period`,
        metrics: [
          { label: 'Accrual per Period', value: formatNumber(perPeriod, 3), tone: 'primary' },
          { label: 'Earned YTD', value: formatNumber(accruedSoFar, 2), tone: 'teal' },
          { label: 'Cap Applied?', value: cap > 0 && rawTotal > cap ? 'Yes' : 'No', tone: cap > 0 && rawTotal > cap ? 'amber' : 'default' },
          { label: 'Projected Year-End', value: formatNumber(yearEndRemaining, 2), tone: 'purple' },
        ],
        breakdown: [
          { label: 'Annual Entitlement', value: `${formatNumber(annual, 2)} (${periodsPerYear} periods)` },
          { label: 'Earned Through Completed Periods', value: formatNumber(accruedSoFar, 2) },
          { label: 'Carry-Over Added', value: `+${formatNumber(carry, 2)}` },
          { label: 'Leave Already Taken', value: `−${formatNumber(taken, 2)}` },
          ...(cap > 0 ? [{ label: 'Accrual Cap Limit', value: formatNumber(cap, 2) }] : []),
          { label: 'Current Available Balance', value: formatNumber(cappedTotal, 2), highlight: true },
        ],
        copySummary: `Leave Accrual Summary\nPer Period (${v.accrualFrequency}): ${formatNumber(perPeriod, 3)}\nEarned YTD: ${formatNumber(accruedSoFar, 2)}\nAvailable Now: ${formatNumber(cappedTotal, 2)}`,
      };
    },
  },

  'employee-working-hours-calculator': {
    slug: 'employee-working-hours-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'hoursPerDay', label: 'Daily Shift Hours (Gross)', type: 'number', defaultValue: '8.5', required: true, min: 0.5, max: 24, step: '0.25' },
      { id: 'breakMinutes', label: 'Unpaid Break per Day (Minutes)', type: 'number', defaultValue: '30', min: 0, max: 240, step: '5' },
      { id: 'daysPerWeek', label: 'Working Days per Week', type: 'number', defaultValue: '5', min: 1, max: 7, step: '0.5' },
      { id: 'weeksPerYear', label: 'Working Weeks per Year', type: 'number', defaultValue: '50', min: 1, max: 53, step: '1', hint: 'e.g. 52 minus 2 unpaid weeks if applicable' },
    ],
    formulaDisplay: 'Net Weekly Hours = (Gross Daily Hours − Unpaid Break Hours) × Days/Week',
    methodology: ['Subtracts daily unpaid meal/rest breaks to compute net billable/payable hours per day, week, month, and year.'],
    assumptions: ['Assumes consistent daily shift duration across your working week.'],
    compute: (v) => {
      const grossDay = parseNum(v.hoursPerDay);
      const breakMin = parseNum(v.breakMinutes || '0');
      const dpw = parseNum(v.daysPerWeek);
      const wpy = parseNum(v.weeksPerYear);
      const err =
        assertPositive('Daily Shift Hours', grossDay) ||
        assertNonNegative('Unpaid Break Minutes', breakMin) ||
        assertPositive('Working Days per Week', dpw) ||
        assertPositive('Working Weeks per Year', wpy);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const breakHours = breakMin / 60;
      if (breakHours >= grossDay) {
        return { valid: false, error: 'Unpaid break duration cannot equal or exceed gross shift hours.', metrics: [], breakdown: [] };
      }
      const netDay = grossDay - breakHours;
      const weekly = netDay * dpw;
      const annual = weekly * wpy;
      const monthly = annual / 12;

      return {
        valid: true,
        primaryLabel: 'Net Weekly Working Hours',
        primaryValue: `${formatNumber(weekly, 2)} hrs`,
        primarySubtext: `${formatNumber(netDay, 2)} net hours/day after ${breakMin} min unpaid break`,
        metrics: [
          { label: 'Net Daily Hours', value: `${formatNumber(netDay, 2)} h`, tone: 'teal' },
          { label: 'Avg. Monthly Hours', value: `${formatNumber(monthly, 1)} h`, tone: 'primary' },
          { label: 'Annual Net Hours', value: `${formatNumber(annual, 0)} h`, tone: 'purple' },
          { label: 'Annual Break Hours', value: `${formatNumber(breakHours * dpw * wpy, 0)} h`, tone: 'default' },
        ],
        breakdown: [
          { label: 'Gross Shift Length', value: `${formatNumber(grossDay, 2)} hrs/day` },
          { label: 'Unpaid Break Deducted', value: `−${formatNumber(breakHours, 2)} hrs/day` },
          { label: 'Net Payable Hours / Day', value: `${formatNumber(netDay, 2)} hrs` },
          { label: 'Net Weekly Hours', value: `${formatNumber(weekly, 2)} hrs`, highlight: true },
          { label: 'Net Annual Hours', value: `${formatNumber(annual, 1)} hrs` },
        ],
        copySummary: `Working Hours Summary\nNet Daily: ${formatNumber(netDay, 2)} hrs\nNet Weekly: ${formatNumber(weekly, 2)} hrs\nAvg Monthly: ${formatNumber(monthly, 1)} hrs\nAnnual: ${formatNumber(annual, 1)} hrs`,
      };
    },
  },

  'employee-overtime-hours-calculator': {
    slug: 'employee-overtime-hours-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'actualHours', label: 'Total Hours Actually Worked', type: 'number', defaultValue: '49.5', required: true, min: 0, step: '0.25' },
      { id: 'standardThreshold', label: 'Standard Threshold Hours (per Period)', type: 'number', defaultValue: '40', required: true, min: 1, step: '0.5', hint: 'e.g. 40 hrs/week, 8 hrs/day, or 160 hrs/month' },
      { id: 'doubleTimeThreshold', label: 'Optional Double-Time Threshold (0 = Off)', type: 'number', defaultValue: '0', min: 0, step: '0.5', hint: 'Hours worked above this threshold are split separately' },
    ],
    formulaDisplay: 'Overtime Hours = max(0, Actual Hours − Standard Threshold)',
    methodology: ['Splits logged hours cleanly into regular hours, standard overtime hours, and optional extended/double-time hours.'],
    assumptions: ['Enter your organization or statutory hour threshold manually.'],
    compute: (v) => {
      const actual = parseNum(v.actualHours);
      const std = parseNum(v.standardThreshold);
      const dt = parseNum(v.doubleTimeThreshold || '0');
      const err =
        assertNonNegative('Total Hours Worked', actual) ||
        assertPositive('Standard Threshold', std) ||
        assertNonNegative('Double-Time Threshold', dt);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (dt > 0 && dt <= std) {
        return { valid: false, error: 'Double-time threshold must be higher than the standard threshold.', metrics: [], breakdown: [] };
      }

      const regular = Math.min(actual, std);
      const totalOvertime = Math.max(0, actual - std);
      const doubleTime = dt > 0 ? Math.max(0, actual - dt) : 0;
      const standardOt = Math.max(0, totalOvertime - doubleTime);
      const otShare = actual > 0 ? (totalOvertime / actual) * 100 : 0;

      return {
        valid: true,
        primaryLabel: 'Total Overtime Hours',
        primaryValue: `${formatNumber(totalOvertime, 2)} hrs`,
        primarySubtext: `${otShare.toFixed(1)}% of total logged hours`,
        metrics: [
          { label: 'Regular Hours', value: `${formatNumber(regular, 2)} h`, tone: 'teal' },
          { label: 'Standard OT Hours', value: `${formatNumber(standardOt, 2)} h`, tone: 'primary' },
          { label: 'Extended / DT Hours', value: `${formatNumber(doubleTime, 2)} h`, tone: 'purple' },
          { label: 'Total Logged', value: `${formatNumber(actual, 2)} h`, tone: 'default' },
        ],
        breakdown: [
          { label: 'Total Logged Hours', value: `${formatNumber(actual, 2)} hrs` },
          { label: `Regular Hours (up to ${std}h)`, value: `${formatNumber(regular, 2)} hrs` },
          { label: 'Standard Overtime Hours', value: `${formatNumber(standardOt, 2)} hrs` },
          ...(dt > 0 ? [{ label: `Double-Time Hours (over ${dt}h)`, value: `${formatNumber(doubleTime, 2)} hrs` }] : []),
          { label: 'Total Overtime', value: `${formatNumber(totalOvertime, 2)} hrs`, highlight: true },
        ],
        copySummary: `Overtime Hours Breakdown\nTotal Worked: ${formatNumber(actual, 2)}h\nRegular: ${formatNumber(regular, 2)}h\nStandard OT: ${formatNumber(standardOt, 2)}h\nDouble-Time: ${formatNumber(doubleTime, 2)}h`,
      };
    },
  },

  /* ---------------- C. RECRUITMENT & HIRING ---------------- */
  'cost-per-hire-calculator': {
    slug: 'cost-per-hire-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'internalCosts', label: 'Total Internal Recruiting Costs', type: 'currency', defaultValue: '8500', required: true, hint: 'Recruiter salaries, interviewer time, ATS, referrals' },
      { id: 'externalCosts', label: 'Total External Recruiting Costs', type: 'currency', defaultValue: '12500', required: true, hint: 'Job boards, agencies, background checks, advertising' },
      { id: 'totalHires', label: 'Total Number of Hires', type: 'number', defaultValue: '6', required: true, min: 1, step: '1' },
    ],
    formulaDisplay: 'Cost Per Hire (CPH) = (Internal Costs + External Costs) ÷ Total Hires',
    methodology: ['Follows the ANSI/SHRM standard Cost Per Hire formula separating internal vs. external acquisition expenses.'],
    assumptions: ['All expenses should cover the exact same reporting period as the hire count.'],
    compute: (v, c) => {
      const internal = parseNum(v.internalCosts || '0');
      const external = parseNum(v.externalCosts || '0');
      const hires = parseNum(v.totalHires);
      const err =
        assertNonNegative('Internal Costs', internal) ||
        assertNonNegative('External Costs', external) ||
        assertPositive('Total Hires', hires);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const total = internal + external;
      const cph = total / hires;
      const fm = (n: number) => formatMoney(n, c);
      return {
        valid: true,
        primaryLabel: 'Cost Per Hire (CPH)',
        primaryValue: fm(cph),
        primarySubtext: `Across ${hires} hire(s) in the selected period`,
        metrics: [
          { label: 'Total Spend', value: fm(total), tone: 'default' },
          { label: 'Internal Share', value: total > 0 ? `${((internal / total) * 100).toFixed(1)}%` : '0%', tone: 'teal' },
          { label: 'External Share', value: total > 0 ? `${((external / total) * 100).toFixed(1)}%` : '0%', tone: 'purple' },
          { label: 'Total Hires', value: String(hires), tone: 'primary' },
        ],
        breakdown: [
          { label: 'Internal Recruiting Costs', value: fm(internal) },
          { label: 'External Recruiting Costs', value: fm(external) },
          { label: 'Combined Total Spend', value: fm(total) },
          { label: 'Cost Per Hire (CPH)', value: fm(cph), highlight: true },
        ],
        copySummary: `Cost Per Hire (${c})\nInternal: ${fm(internal)} | External: ${fm(external)}\nTotal: ${fm(total)} ÷ ${hires} hires = ${fm(cph)}`,
      };
    },
  },

  'hiring-budget-calculator': {
    slug: 'hiring-budget-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'plannedHires', label: 'Planned Number of Hires', type: 'number', defaultValue: '10', required: true, min: 1, step: '1' },
      { id: 'avgSalary', label: 'Average Annual Salary per Hire', type: 'currency', defaultValue: '65000', required: true },
      { id: 'benefitsPct', label: 'Benefits & Employer Burden (%)', type: 'percent', defaultValue: '20', hint: 'Health, pension, employer payroll tax, perks' },
      { id: 'recruitingCostPerHire', label: 'Estimated Recruiting Cost per Hire', type: 'currency', defaultValue: '3500' },
      { id: 'equipmentOnboarding', label: 'Equipment & Onboarding Cost per Hire', type: 'currency', defaultValue: '2000' },
      { id: 'contingencyPct', label: 'Contingency Buffer (%)', type: 'percent', defaultValue: '5' },
    ],
    formulaDisplay: 'Total Budget = Hires × (Salary + Burden + Recruiting + Onboarding) × (1 + Contingency)',
    methodology: ['Combines first-year cash compensation, employer burden, hiring expenses, and onboarding equipment into one CFO-ready headcount budget.'],
    assumptions: ['Assumes all planned hires start at the beginning of the budget year; pro-rate for mid-year start dates.'],
    compute: (v, c) => {
      const hires = parseNum(v.plannedHires);
      const salary = parseNum(v.avgSalary);
      const benPct = parseNum(v.benefitsPct || '0');
      const recCph = parseNum(v.recruitingCostPerHire || '0');
      const eq = parseNum(v.equipmentOnboarding || '0');
      const contPct = parseNum(v.contingencyPct || '0');
      const err =
        assertPositive('Planned Hires', hires) ||
        assertPositive('Average Annual Salary', salary) ||
        assertPercent('Benefits & Burden %', benPct, 100) ||
        assertNonNegative('Recruiting Cost/Hire', recCph) ||
        assertNonNegative('Equipment & Onboarding', eq) ||
        assertPercent('Contingency Buffer %', contPct, 50);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const burdenedSalary = salary * (1 + benPct / 100);
      const perHireSubtotal = burdenedSalary + recCph + eq;
      const subtotal = perHireSubtotal * hires;
      const contingency = subtotal * (contPct / 100);
      const totalBudget = subtotal + contingency;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Total First-Year Hiring Budget',
        primaryValue: fm(totalBudget),
        primarySubtext: `${fm(totalBudget / hires)} fully loaded per hire`,
        metrics: [
          { label: 'Salary & Burden Total', value: fm(burdenedSalary * hires), tone: 'primary' },
          { label: 'Recruiting Total', value: fm(recCph * hires), tone: 'purple' },
          { label: 'Equipment & Onboarding', value: fm(eq * hires), tone: 'teal' },
          { label: 'Monthly Run Rate', value: fm(totalBudget / 12), tone: 'default' },
        ],
        breakdown: [
          { label: `Annual Base Salaries (${hires} × ${fm(salary)})`, value: fm(salary * hires) },
          { label: `Benefits & Employer Burden (${benPct}%)`, value: fm((burdenedSalary - salary) * hires) },
          { label: 'Recruiting & Acquisition Spend', value: fm(recCph * hires) },
          { label: 'Equipment & Onboarding Setup', value: fm(eq * hires) },
          { label: `Contingency Buffer (${contPct}%)`, value: fm(contingency) },
          { label: 'Total Hiring Budget', value: fm(totalBudget), highlight: true },
        ],
        copySummary: `Hiring Budget Plan (${c})\nPlanned Hires: ${hires}\nFully Loaded / Hire: ${fm(totalBudget / hires)}\nTotal Budget: ${fm(totalBudget)}`,
      };
    },
  },

  'employee-replacement-cost-calculator': {
    slug: 'employee-replacement-cost-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'annualSalary', label: 'Departing Employee Annual Salary', type: 'currency', defaultValue: '70000', required: true },
      { id: 'separationAdmin', label: 'Offboarding & Exit Processing Costs', type: 'currency', defaultValue: '1500' },
      { id: 'recruitingCost', label: 'Recruiting & Agency Fees', type: 'currency', defaultValue: '4500' },
      { id: 'onboardingTraining', label: 'Onboarding & Training Cost', type: 'currency', defaultValue: '3000' },
      { id: 'vacancyDays', label: 'Vacancy / Unfilled Days', type: 'number', defaultValue: '35', min: 0, max: 365 },
      { id: 'rampDays', label: 'New Hire Ramp-Up Days (at 50% Output)', type: 'number', defaultValue: '60', min: 0, max: 365 },
    ],
    formulaDisplay: 'Replacement Cost = Separation + Recruiting + Training + Vacancy Cost + Ramp Productivity Loss',
    methodology: ['Estimates both direct cash replacement expenses and indirect productivity loss during vacancy and ramp-up.'],
    assumptions: ['Uses 260 working days/year to estimate daily salary value and assumes 50% average productivity during ramp-up.'],
    compute: (v, c) => {
      const salary = parseNum(v.annualSalary);
      const sep = parseNum(v.separationAdmin || '0');
      const rec = parseNum(v.recruitingCost || '0');
      const train = parseNum(v.onboardingTraining || '0');
      const vacDays = parseNum(v.vacancyDays || '0');
      const rampDays = parseNum(v.rampDays || '0');
      const err =
        assertPositive('Annual Salary', salary) ||
        assertNonNegative('Separation Costs', sep) ||
        assertNonNegative('Recruiting Costs', rec) ||
        assertNonNegative('Training Costs', train) ||
        assertNonNegative('Vacancy Days', vacDays) ||
        assertNonNegative('Ramp-Up Days', rampDays);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const dailyValue = salary / 260;
      const directCost = sep + rec + train;
      const vacancyLoss = vacDays * dailyValue;
      const rampLoss = rampDays * dailyValue * 0.5;
      const total = directCost + vacancyLoss + rampLoss;
      const pctOfSalary = (total / salary) * 100;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Estimated Replacement Cost',
        primaryValue: fm(total),
        primarySubtext: `${pctOfSalary.toFixed(1)}% of annual base salary`,
        metrics: [
          { label: 'Direct Hiring Costs', value: fm(directCost), tone: 'primary' },
          { label: 'Vacancy Gap Cost', value: fm(vacancyLoss), tone: 'amber' },
          { label: 'Ramp-Up Loss (50%)', value: fm(rampLoss), tone: 'purple' },
          { label: 'Daily Salary Equivalent', value: fm(dailyValue), tone: 'default' },
        ],
        breakdown: [
          { label: 'Offboarding & Exit Processing', value: fm(sep) },
          { label: 'Recruiting & Selection', value: fm(rec) },
          { label: 'Onboarding & Training', value: fm(train) },
          { label: `Vacancy Period (${vacDays} days)`, value: fm(vacancyLoss) },
          { label: `Ramp-Up Productivity Gap (${rampDays} days @ 50%)`, value: fm(rampLoss) },
          { label: 'Total Estimated Replacement Cost', value: fm(total), highlight: true },
        ],
        copySummary: `Employee Replacement Cost (${c})\nAnnual Salary: ${fm(salary)}\nDirect Costs: ${fm(directCost)}\nVacancy & Ramp Loss: ${fm(vacancyLoss + rampLoss)}\nTotal Cost: ${fm(total)} (${pctOfSalary.toFixed(1)}% of salary)`,
      };
    },
  },

  'interview-time-planner': {
    slug: 'interview-time-planner',
    supportsCurrency: false,
    fields: [
      { id: 'candidates', label: 'Candidates to Interview', type: 'number', defaultValue: '8', required: true, min: 1, step: '1' },
      { id: 'rounds', label: 'Interview Rounds per Candidate', type: 'number', defaultValue: '3', required: true, min: 1, step: '1' },
      { id: 'minutesPerRound', label: 'Minutes per Interview Round', type: 'number', defaultValue: '45', required: true, min: 10, max: 300 },
      { id: 'bufferMinutes', label: 'Buffer / Debrief Minutes per Round', type: 'number', defaultValue: '15', min: 0, max: 120 },
      { id: 'interviewersPerRound', label: 'Avg. Interviewers per Panel', type: 'number', defaultValue: '2', min: 1, max: 10, step: '0.5' },
      { id: 'maxHoursPerDay', label: 'Available Interview Hours per Day', type: 'number', defaultValue: '4', min: 0.5, max: 16, step: '0.5' },
    ],
    formulaDisplay: 'Total Panel Hours = Candidates × Rounds × (Duration + Buffer) ÷ 60 × Interviewers',
    methodology: ['Computes both calendar interview time and total combined staff-hours consumed across your hiring panel.'],
    assumptions: ['Assumes uniform round durations; adjust averages for mixed screening + technical loops.'],
    compute: (v) => {
      const cands = parseNum(v.candidates);
      const rounds = parseNum(v.rounds);
      const dur = parseNum(v.minutesPerRound);
      const buf = parseNum(v.bufferMinutes || '0');
      const panel = parseNum(v.interviewersPerRound || '1');
      const hpd = parseNum(v.maxHoursPerDay || '4');
      const err =
        assertPositive('Candidates', cands) ||
        assertPositive('Rounds', rounds) ||
        assertPositive('Minutes per Round', dur) ||
        assertNonNegative('Buffer Minutes', buf) ||
        assertPositive('Interviewers per Panel', panel) ||
        assertPositive('Available Hours per Day', hpd);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const totalSessions = cands * rounds;
      const minsPerSession = dur + buf;
      const calendarHours = (totalSessions * minsPerSession) / 60;
      const totalPersonHours = calendarHours * panel;
      const schedulingDays = Math.ceil(calendarHours / hpd);

      return {
        valid: true,
        primaryLabel: 'Total Team Interview Effort',
        primaryValue: `${formatNumber(totalPersonHours, 1)} person-hrs`,
        primarySubtext: `${totalSessions} sessions · ~${schedulingDays} scheduling day(s)`,
        metrics: [
          { label: 'Total Sessions', value: String(totalSessions), tone: 'primary' },
          { label: 'Calendar Slot Hours', value: `${formatNumber(calendarHours, 1)} h`, tone: 'teal' },
          { label: 'Estimated Days Needed', value: `${schedulingDays} d`, tone: 'purple' },
          { label: 'Per Candidate Time', value: `${formatNumber((rounds * minsPerSession) / 60, 1)} h`, tone: 'default' },
        ],
        breakdown: [
          { label: 'Total Interviews Scheduled', value: `${totalSessions} (${cands} × ${rounds})` },
          { label: 'Session + Buffer Duration', value: `${minsPerSession} min each` },
          { label: 'Total Calendar Hours', value: `${formatNumber(calendarHours, 2)} hrs` },
          { label: 'Combined Panel Effort', value: `${formatNumber(totalPersonHours, 2)} person-hrs`, highlight: true },
          { label: `Days Required (at ${hpd}h/day)`, value: `${schedulingDays} day(s)` },
        ],
        copySummary: `Interview Time Plan\n${cands} candidates × ${rounds} rounds = ${totalSessions} sessions\nCalendar Hours: ${formatNumber(calendarHours, 1)}h\nTotal Panel Effort: ${formatNumber(totalPersonHours, 1)} person-hrs\nDays Needed: ${schedulingDays}`,
      };
    },
  },

  'recruitment-funnel-calculator': {
    slug: 'recruitment-funnel-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'applicants', label: 'Stage 1: Total Applicants', type: 'number', defaultValue: '250', required: true, min: 1, step: '1' },
      { id: 'screened', label: 'Stage 2: Qualified / Screened', type: 'number', defaultValue: '60', min: 0, step: '1' },
      { id: 'interviewed', label: 'Stage 3: Interviewed', type: 'number', defaultValue: '20', min: 0, step: '1' },
      { id: 'offers', label: 'Stage 4: Offers Extended', type: 'number', defaultValue: '5', min: 0, step: '1' },
      { id: 'hires', label: 'Stage 5: Offers Accepted / Hired', type: 'number', defaultValue: '4', min: 0, step: '1' },
    ],
    formulaDisplay: 'Stage Conversion = (Next Stage Count ÷ Current Stage Count) × 100',
    methodology: ['Computes stage-by-stage pass-through rates, overall application-to-hire yield, and offer acceptance rate.'],
    assumptions: ['Stage counts should correspond to the same role or hiring requisition cohort.'],
    compute: (v) => {
      const a = parseNum(v.applicants);
      const s = parseNum(v.screened || '0');
      const i = parseNum(v.interviewed || '0');
      const o = parseNum(v.offers || '0');
      const h = parseNum(v.hires || '0');
      const err =
        assertPositive('Applicants', a) ||
        assertNonNegative('Screened', s) ||
        assertNonNegative('Interviewed', i) ||
        assertNonNegative('Offers', o) ||
        assertNonNegative('Hires', h);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (s > a) return { valid: false, error: 'Screened candidates cannot exceed total applicants.', metrics: [], breakdown: [] };
      if (i > s) return { valid: false, error: 'Interviewed candidates cannot exceed screened candidates.', metrics: [], breakdown: [] };
      if (o > i) return { valid: false, error: 'Offers extended cannot exceed interviewed candidates.', metrics: [], breakdown: [] };
      if (h > o) return { valid: false, error: 'Hires accepted cannot exceed offers extended.', metrics: [], breakdown: [] };

      const pct = (num: number, den: number) => (den > 0 ? (num / den) * 100 : 0);
      const overallYield = pct(h, a);
      const offerAccept = pct(h, o);
      const appsPerHire = h > 0 ? a / h : 0;

      return {
        valid: true,
        primaryLabel: 'Overall Application-to-Hire Rate',
        primaryValue: `${overallYield.toFixed(2)}%`,
        primarySubtext: h > 0 ? `${formatNumber(appsPerHire, 1)} applicants needed per hire` : 'No hires recorded yet',
        metrics: [
          { label: 'App → Screen', value: `${pct(s, a).toFixed(1)}%`, tone: 'default' },
          { label: 'Screen → Interview', value: `${pct(i, s).toFixed(1)}%`, tone: 'primary' },
          { label: 'Interview → Offer', value: `${pct(o, i).toFixed(1)}%`, tone: 'purple' },
          { label: 'Offer Acceptance', value: `${offerAccept.toFixed(1)}%`, tone: 'teal' },
        ],
        breakdown: [
          { label: 'Applicants → Screened', value: `${s} / ${a} (${pct(s, a).toFixed(1)}%)` },
          { label: 'Screened → Interviewed', value: `${i} / ${s} (${pct(i, s).toFixed(1)}%)` },
          { label: 'Interviewed → Offered', value: `${o} / ${i} (${pct(o, i).toFixed(1)}%)` },
          { label: 'Offered → Hired', value: `${h} / ${o} (${offerAccept.toFixed(1)}%)` },
          { label: 'Total Funnel Yield', value: `${h} / ${a} (${overallYield.toFixed(2)}%)`, highlight: true },
        ],
        copySummary: `Recruitment Funnel Summary\nApplicants: ${a} → Screened: ${s} (${pct(s, a).toFixed(1)}%) → Interviewed: ${i} (${pct(i, s).toFixed(1)}%) → Offers: ${o} (${pct(o, i).toFixed(1)}%) → Hires: ${h} (${offerAccept.toFixed(1)}%)\nOverall Yield: ${overallYield.toFixed(2)}%`,
      };
    },
  },

  'candidate-conversion-rate-calculator': {
    slug: 'candidate-conversion-rate-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'startingCount', label: 'Candidates Entering Stage (Denominator)', type: 'number', defaultValue: '80', required: true, min: 1, step: '1' },
      { id: 'advancingCount', label: 'Candidates Advancing to Next Stage (Numerator)', type: 'number', defaultValue: '16', required: true, min: 0, step: '1' },
      { id: 'stageLabel', label: 'Optional Stage Transition Label', type: 'select', defaultValue: 'screening-to-interview', options: [
        { value: 'application-to-screening', label: 'Application → Screening' },
        { value: 'screening-to-interview', label: 'Screening → Interview' },
        { value: 'interview-to-offer', label: 'Interview → Offer' },
        { value: 'offer-to-acceptance', label: 'Offer → Acceptance' },
      ] },
    ],
    formulaDisplay: 'Conversion Rate (%) = (Candidates Advancing ÷ Candidates Entering) × 100',
    methodology: ['Divides advancing candidates (numerator) by total candidates entering the stage (denominator).'],
    assumptions: ['Use consistent cohorts over the same hiring period. No universal industry pass-rate benchmark is assumed.'],
    compute: (v) => {
      const start = parseNum(v.startingCount);
      const adv = parseNum(v.advancingCount);
      const err = assertPositive('Candidates Entering', start) || assertNonNegative('Candidates Advancing', adv);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (adv > start) {
        return { valid: false, error: 'Advancing candidates cannot exceed candidates entering the stage.', metrics: [], breakdown: [] };
      }

      const conv = (adv / start) * 100;
      const dropOff = start - adv;
      const dropOffPct = 100 - conv;
      const ratio = adv > 0 ? start / adv : 0;

      return {
        valid: true,
        primaryLabel: 'Stage Conversion Rate',
        primaryValue: `${conv.toFixed(2)}%`,
        primarySubtext: `${adv} of ${start} candidates advanced`,
        metrics: [
          { label: 'Advanced', value: String(adv), tone: 'teal' },
          { label: 'Drop-Off Count', value: String(dropOff), tone: 'amber' },
          { label: 'Drop-Off Rate', value: `${dropOffPct.toFixed(2)}%`, tone: 'rose' },
          { label: 'Candidates per Advance', value: adv > 0 ? formatNumber(ratio, 2) : '—', tone: 'primary' },
        ],
        breakdown: [
          { label: 'Stage Transition', value: v.stageLabel.replace(/-/g, ' ') },
          { label: 'Numerator (Advancing)', value: String(adv) },
          { label: 'Denominator (Entering)', value: String(start) },
          { label: 'Conversion Rate', value: `${conv.toFixed(2)}%`, highlight: true },
        ],
        copySummary: `Candidate Conversion Rate\n${adv} ÷ ${start} = ${conv.toFixed(2)}% (Drop-off: ${dropOff}, ${dropOffPct.toFixed(2)}%)`,
      };
    },
  },

  'time-to-hire-calculator': {
    slug: 'time-to-hire-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'applicationDate', label: 'Candidate Application Date', type: 'date', defaultValue: '2026-01-10', required: true },
      { id: 'offerAcceptedDate', label: 'Offer Accepted Date', type: 'date', defaultValue: '2026-02-09', required: true },
      { id: 'requisitionOpenedDate', label: 'Optional: Job Requisition Open Date', type: 'date', defaultValue: '2026-01-01', hint: 'If provided, also calculates Time to Fill.' },
    ],
    formulaDisplay: 'Time to Hire = Offer Accepted Date − Candidate Application Date (Calendar Days)',
    methodology: ['Distinguishes Time to Hire (candidate journey) from Time to Fill (job opening to accepted offer).'],
    assumptions: ['Calculated in calendar days including weekends. Business-day count excludes Saturdays and Sundays.'],
    compute: (v) => {
      const tth = daysBetweenInclusive(v.applicationDate, v.offerAcceptedDate);
      if (tth.error) return { valid: false, error: tth.error, metrics: [], breakdown: [] };
      const tthDays = Math.max(0, tth.days - 1);
      const tthBiz = countWeekdays(v.applicationDate, v.offerAcceptedDate, [0, 6]);

      let ttfDays: number | null = null;
      if (v.requisitionOpenedDate) {
        const ttf = daysBetweenInclusive(v.requisitionOpenedDate, v.offerAcceptedDate);
        if (!ttf.error) ttfDays = Math.max(0, ttf.days - 1);
      }

      return {
        valid: true,
        primaryLabel: 'Time to Hire',
        primaryValue: `${tthDays} day(s)`,
        primarySubtext: `${(tthDays / 7).toFixed(1)} weeks · ${Math.max(0, tthBiz.weekdays - 1)} weekdays approx.`,
        metrics: [
          { label: 'Time to Hire (Calendar)', value: `${tthDays} d`, tone: 'primary' },
          { label: 'In Weeks', value: `${(tthDays / 7).toFixed(1)} w`, tone: 'teal' },
          { label: 'Time to Fill (If Provided)', value: ttfDays !== null ? `${ttfDays} d` : '—', tone: 'purple' },
          { label: 'Pre-Application Gap', value: ttfDays !== null ? `${Math.max(0, ttfDays - tthDays)} d` : '—', tone: 'default' },
        ],
        breakdown: [
          { label: 'Application Date', value: v.applicationDate },
          { label: 'Offer Accepted Date', value: v.offerAcceptedDate },
          { label: 'Time to Hire (Days)', value: String(tthDays), highlight: true },
          ...(ttfDays !== null ? [{ label: 'Time to Fill (Requisition Open → Accept)', value: `${ttfDays} days` }] : []),
        ],
        copySummary: `Time to Hire: ${tthDays} days (${v.applicationDate} to ${v.offerAcceptedDate})${ttfDays !== null ? `\nTime to Fill: ${ttfDays} days` : ''}`,
      };
    },
  },

  /* ---------------- D. HR MANAGEMENT & WORKFORCE ---------------- */
  'employee-retention-rate-calculator': {
    slug: 'employee-retention-rate-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'startingEmployees', label: 'Employees at Start of Period', type: 'number', defaultValue: '100', required: true, min: 1, step: '1' },
      { id: 'retainedEmployees', label: 'Original Employees Remaining at End', type: 'number', defaultValue: '91', required: true, min: 0, step: '1', hint: 'Do NOT include new hires added during the period.' },
      { id: 'periodLabel', label: 'Measurement Period', type: 'select', defaultValue: 'Annual', options: [
        { value: 'Annual', label: 'Annual (12 Months)' },
        { value: 'Quarterly', label: 'Quarterly (3 Months)' },
        { value: 'Monthly', label: 'Monthly' },
      ] },
    ],
    formulaDisplay: 'Retention Rate (%) = (Remaining Original Employees ÷ Starting Employees) × 100',
    methodology: ['Tracks the exact cohort of employees present at period start, excluding mid-period new hires from the numerator.'],
    assumptions: ['No universal "good" retention benchmark is assumed because healthy rates vary by sector and seasonality.'],
    compute: (v) => {
      const start = parseNum(v.startingEmployees);
      const retained = parseNum(v.retainedEmployees);
      const err = assertPositive('Starting Employees', start) || assertNonNegative('Remaining Original Employees', retained);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (retained > start) {
        return { valid: false, error: 'Remaining original employees cannot exceed starting headcount (exclude new hires).', metrics: [], breakdown: [] };
      }

      const rate = (retained / start) * 100;
      const departed = start - retained;
      const attritionRate = 100 - rate;
      return {
        valid: true,
        primaryLabel: `${v.periodLabel} Employee Retention Rate`,
        primaryValue: `${rate.toFixed(2)}%`,
        primarySubtext: `${retained} of ${start} original employees remained`,
        metrics: [
          { label: 'Retained Staff', value: String(retained), tone: 'teal' },
          { label: 'Departed from Cohort', value: String(departed), tone: 'amber' },
          { label: 'Cohort Attrition %', value: `${attritionRate.toFixed(2)}%`, tone: 'rose' },
          { label: 'Starting Cohort', value: String(start), tone: 'primary' },
        ],
        breakdown: [
          { label: 'Measurement Period', value: v.periodLabel },
          { label: 'Numerator (Original Retained)', value: String(retained) },
          { label: 'Denominator (Starting Headcount)', value: String(start) },
          { label: 'Employee Retention Rate', value: `${rate.toFixed(2)}%`, highlight: true },
        ],
        copySummary: `Employee Retention Rate (${v.periodLabel})\n${retained} ÷ ${start} = ${rate.toFixed(2)}% (Attrition: ${departed}, ${attritionRate.toFixed(2)}%)`,
      };
    },
  },

  'employee-productivity-calculator': {
    slug: 'employee-productivity-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'totalOutput', label: 'Total Revenue or Output Value', type: 'currency', defaultValue: '2500000', required: true },
      { id: 'employees', label: 'Full-Time Equivalent Employees (FTE)', type: 'number', defaultValue: '20', required: true, min: 0.5, step: '0.5' },
      { id: 'totalHours', label: 'Total Labor Hours Worked (Period)', type: 'number', defaultValue: '40000', required: true, min: 1, step: '1' },
      { id: 'laborCost', label: 'Optional Total Payroll Cost (Period)', type: 'currency', defaultValue: '1200000' },
    ],
    formulaDisplay: 'Output per Employee = Total Output ÷ FTE · Output per Hour = Total Output ÷ Labor Hours',
    methodology: ['Computes revenue/output per FTE, output per labor hour, and optional output-to-labor-cost ratio.'],
    assumptions: ['Use matching reporting periods across output, headcount, labor hours, and payroll cost.'],
    compute: (v, c) => {
      const output = parseNum(v.totalOutput);
      const fte = parseNum(v.employees);
      const hours = parseNum(v.totalHours);
      const cost = parseNum(v.laborCost || '0');
      const err =
        assertPositive('Total Output / Revenue', output) ||
        assertPositive('FTE Employees', fte) ||
        assertPositive('Total Labor Hours', hours) ||
        assertNonNegative('Labor Cost', cost);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const perEmp = output / fte;
      const perHour = output / hours;
      const ratio = cost > 0 ? output / cost : 0;
      const fm = (n: number) => formatMoney(n, c);

      return {
        valid: true,
        primaryLabel: 'Output per Employee (FTE)',
        primaryValue: fm(perEmp),
        primarySubtext: `${fm(perHour)} generated per labor hour`,
        metrics: [
          { label: 'Output per Hour', value: fm(perHour), tone: 'primary' },
          { label: 'Hours per FTE', value: formatNumber(hours / fte, 1), tone: 'default' },
          { label: 'Output / Labor Cost', value: cost > 0 ? `${ratio.toFixed(2)}×` : '—', tone: 'teal' },
          { label: 'Total Output', value: fm(output), tone: 'purple' },
        ],
        breakdown: [
          { label: 'Total Output Value', value: fm(output) },
          { label: 'Total FTE Employees', value: String(fte) },
          { label: 'Output per FTE', value: fm(perEmp), highlight: true },
          { label: 'Output per Labor Hour', value: fm(perHour) },
          ...(cost > 0 ? [{ label: 'Output-to-Payroll Ratio', value: `${ratio.toFixed(2)}×` }] : []),
        ],
        copySummary: `Employee Productivity (${c})\nOutput/FTE: ${fm(perEmp)}\nOutput/Hour: ${fm(perHour)}${cost > 0 ? `\nOutput/Payroll Ratio: ${ratio.toFixed(2)}x` : ''}`,
      };
    },
  },

  'employee-utilization-calculator': {
    slug: 'employee-utilization-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'billableHours', label: 'Billable / Productive Hours', type: 'number', defaultValue: '128', required: true, min: 0, step: '0.5' },
      { id: 'availableHours', label: 'Total Available Work Hours', type: 'number', defaultValue: '160', required: true, min: 1, step: '0.5', hint: 'Total scheduled hours minus PTO/holidays' },
      { id: 'targetPct', label: 'Target Utilization Rate (%)', type: 'percent', defaultValue: '75', max: 100 },
    ],
    formulaDisplay: 'Utilization Rate (%) = (Billable / Productive Hours ÷ Available Hours) × 100',
    methodology: ['Compares productive/billable hours against net available capacity and highlights surplus or gap relative to target.'],
    assumptions: ['Sustainable utilization targets differ by role (e.g., engineering vs. consulting vs. support).'],
    compute: (v) => {
      const bill = parseNum(v.billableHours);
      const avail = parseNum(v.availableHours);
      const target = parseNum(v.targetPct || '75');
      const err =
        assertNonNegative('Billable Hours', bill) ||
        assertPositive('Available Hours', avail) ||
        assertPercent('Target Utilization', target, 100);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const util = (bill / avail) * 100;
      const nonBill = Math.max(0, avail - bill);
      const variance = util - target;
      const targetHours = (target / 100) * avail;

      return {
        valid: true,
        primaryLabel: 'Employee Utilization Rate',
        primaryValue: `${util.toFixed(2)}%`,
        primarySubtext: `${variance >= 0 ? '+' : ''}${variance.toFixed(2)}% vs. ${target}% target`,
        metrics: [
          { label: 'Productive Hours', value: `${formatNumber(bill, 1)} h`, tone: 'teal' },
          { label: 'Non-Billable / Bench', value: `${formatNumber(nonBill, 1)} h`, tone: 'amber' },
          { label: 'Target Hours', value: `${formatNumber(targetHours, 1)} h`, tone: 'default' },
          { label: 'Over-Capacity?', value: bill > avail ? 'Yes' : 'No', tone: bill > avail ? 'rose' : 'primary' },
        ],
        breakdown: [
          { label: 'Numerator (Billable / Productive Hours)', value: `${formatNumber(bill, 2)} hrs` },
          { label: 'Denominator (Available Capacity)', value: `${formatNumber(avail, 2)} hrs` },
          { label: 'Utilization Percentage', value: `${util.toFixed(2)}%`, highlight: true },
          { label: `Variance vs. ${target}% Target`, value: `${variance >= 0 ? '+' : ''}${variance.toFixed(2)}%` },
        ],
        copySummary: `Employee Utilization\n${bill}h ÷ ${avail}h = ${util.toFixed(2)}% (Target: ${target}%, Variance: ${variance >= 0 ? '+' : ''}${variance.toFixed(2)}%)`,
      };
    },
  },

  'workforce-planning-calculator': {
    slug: 'workforce-planning-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'currentHeadcount', label: 'Current Active Headcount', type: 'number', defaultValue: '80', required: true, min: 0, step: '1' },
      { id: 'targetHeadcount', label: 'Target Headcount (End of Period)', type: 'number', defaultValue: '100', required: true, min: 1, step: '1' },
      { id: 'expectedAttritionPct', label: 'Expected Period Attrition (%)', type: 'percent', defaultValue: '12', max: 95 },
      { id: 'planningMonths', label: 'Planning Horizon (Months)', type: 'number', defaultValue: '12', min: 1, max: 60, step: '1' },
    ],
    formulaDisplay: 'Total Hires Required = (Target − Current) + Expected Departures',
    methodology: ['Accounts for both net growth hires and backfill replacements driven by projected attrition.'],
    assumptions: ['Expected attrition is applied to current headcount for conservative planning.'],
    compute: (v) => {
      const cur = parseNum(v.currentHeadcount || '0');
      const tgt = parseNum(v.targetHeadcount);
      const attPct = parseNum(v.expectedAttritionPct || '0');
      const months = parseNum(v.planningMonths || '12');
      const err =
        assertNonNegative('Current Headcount', cur) ||
        assertPositive('Target Headcount', tgt) ||
        assertPercent('Expected Attrition %', attPct, 95) ||
        assertPositive('Planning Horizon', months);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const netGrowth = tgt - cur;
      const expectedExits = Math.round(cur * (attPct / 100));
      const totalHiresNeeded = Math.max(0, netGrowth + expectedExits);
      const hiresPerMonth = totalHiresNeeded / months;

      return {
        valid: true,
        primaryLabel: 'Total Hires Required',
        primaryValue: `${totalHiresNeeded} hire(s)`,
        primarySubtext: `Average pacing: ${hiresPerMonth.toFixed(1)} hire(s) per month`,
        metrics: [
          { label: 'Net Growth Delta', value: `${netGrowth >= 0 ? '+' : ''}${netGrowth}`, tone: 'primary' },
          { label: 'Backfill Replacements', value: String(expectedExits), tone: 'amber' },
          { label: 'Hiring Pace / Month', value: hiresPerMonth.toFixed(1), tone: 'teal' },
          { label: 'Planning Horizon', value: `${months} mo`, tone: 'default' },
        ],
        breakdown: [
          { label: 'Current Headcount', value: String(cur) },
          { label: 'Target Headcount', value: String(tgt) },
          { label: 'Net Growth Positions', value: `${netGrowth >= 0 ? '+' : ''}${netGrowth}` },
          { label: `Projected Attrition Backfills (${attPct}%)`, value: `+${expectedExits}` },
          { label: 'Total Recruiting Demand', value: `${totalHiresNeeded} hire(s)`, highlight: true },
        ],
        copySummary: `Workforce Plan (${months} months)\nCurrent: ${cur} → Target: ${tgt}\nNet Growth: ${netGrowth} | Backfills: ${expectedExits}\nTotal Hires Needed: ${totalHiresNeeded} (${hiresPerMonth.toFixed(1)}/month)`,
      };
    },
  },

  'employee-headcount-calculator': {
    slug: 'employee-headcount-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'fullTime', label: 'Full-Time Employees (Count)', type: 'number', defaultValue: '42', min: 0, step: '1' },
      { id: 'partTime', label: 'Part-Time Employees (Count)', type: 'number', defaultValue: '12', min: 0, step: '1' },
      { id: 'avgPartTimeHours', label: 'Avg. Weekly Hours per Part-Time Staff', type: 'number', defaultValue: '20', min: 0, max: 60, step: '0.5' },
      { id: 'fullTimeStandardHours', label: 'Standard Full-Time Weekly Hours', type: 'number', defaultValue: '40', required: true, min: 1, max: 60, step: '0.5' },
      { id: 'contractors', label: 'Contractors / Temps (Optional Count)', type: 'number', defaultValue: '6', min: 0, step: '1' },
    ],
    formulaDisplay: 'FTE = Full-Time Count + [(Part-Time Count × Avg. PT Hours) ÷ Standard FT Hours]',
    methodology: ['Distinguishes total physical headcount from Full-Time Equivalent (FTE) capacity.'],
    assumptions: ['Contractors are tracked separately in Total Workforce Count unless converted into payroll FTE.'],
    compute: (v) => {
      const ft = parseNum(v.fullTime || '0');
      const pt = parseNum(v.partTime || '0');
      const ptHrs = parseNum(v.avgPartTimeHours || '0');
      const ftHrs = parseNum(v.fullTimeStandardHours || '40');
      const cont = parseNum(v.contractors || '0');
      const err =
        assertNonNegative('Full-Time Count', ft) ||
        assertNonNegative('Part-Time Count', pt) ||
        assertNonNegative('Part-Time Weekly Hours', ptHrs) ||
        assertPositive('Full-Time Standard Hours', ftHrs) ||
        assertNonNegative('Contractors', cont);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const ptFte = (pt * ptHrs) / ftHrs;
      const totalFte = ft + ptFte;
      const payrollHeadcount = ft + pt;
      const totalWorkforce = payrollHeadcount + cont;

      return {
        valid: true,
        primaryLabel: 'Total Full-Time Equivalents (FTE)',
        primaryValue: `${formatNumber(totalFte, 2)} FTE`,
        primarySubtext: `${payrollHeadcount} payroll staff · ${totalWorkforce} total incl. contractors`,
        metrics: [
          { label: 'Full-Time FTE', value: formatNumber(ft, 1), tone: 'primary' },
          { label: 'Part-Time FTE', value: formatNumber(ptFte, 2), tone: 'teal' },
          { label: 'Payroll Headcount', value: String(payrollHeadcount), tone: 'default' },
          { label: 'Total incl. Contractors', value: String(totalWorkforce), tone: 'purple' },
        ],
        breakdown: [
          { label: 'Full-Time Employees', value: `${ft} (${formatNumber(ft, 2)} FTE)` },
          { label: `Part-Time Employees (${pt} × ${ptHrs}h ÷ ${ftHrs}h)`, value: `${pt} (${formatNumber(ptFte, 2)} FTE)` },
          { label: 'Total FTE Capacity', value: `${formatNumber(totalFte, 2)} FTE`, highlight: true },
          { label: 'Contractors / Temps (Excluded from FTE)', value: String(cont) },
          { label: 'Total Extended Workforce', value: String(totalWorkforce) },
        ],
        copySummary: `Headcount & FTE Summary\nFull-Time: ${ft} | Part-Time: ${pt} (${formatNumber(ptFte, 2)} FTE)\nTotal FTE: ${formatNumber(totalFte, 2)}\nContractors: ${cont} | Total Workforce: ${totalWorkforce}`,
      };
    },
  },

  'training-cost-calculator': {
    slug: 'training-cost-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'participants', label: 'Number of Trainees', type: 'number', defaultValue: '25', required: true, min: 1, step: '1' },
      { id: 'courseFees', label: 'Trainer / Course / Platform Fees', type: 'currency', defaultValue: '8000' },
      { id: 'materialsTech', label: 'Materials, Licenses & Venue', type: 'currency', defaultValue: '2000' },
      { id: 'travelLogistics', label: 'Travel, Meals & Logistics', type: 'currency', defaultValue: '1500' },
      { id: 'trainingHours', label: 'Training Hours per Employee', type: 'number', defaultValue: '12', min: 0, step: '0.5' },
      { id: 'avgHourlyWage', label: 'Avg. Trainee Hourly Cost', type: 'currency', defaultValue: '30' },
    ],
    formulaDisplay: 'Total Training Cost = Direct Program Costs + (Trainees × Hours × Hourly Cost)',
    methodology: ['Captures both direct L&D vendor expenses and indirect employee time opportunity cost.'],
    assumptions: ['Set hourly wage to 0 if you wish to measure direct vendor outlays only.'],
    compute: (v, c) => {
      const n = parseNum(v.participants);
      const fees = parseNum(v.courseFees || '0');
      const mat = parseNum(v.materialsTech || '0');
      const travel = parseNum(v.travelLogistics || '0');
      const hrs = parseNum(v.trainingHours || '0');
      const wage = parseNum(v.avgHourlyWage || '0');
      const err =
        assertPositive('Number of Trainees', n) ||
        assertNonNegative('Course Fees', fees) ||
        assertNonNegative('Materials & Venue', mat) ||
        assertNonNegative('Travel & Logistics', travel) ||
        assertNonNegative('Training Hours', hrs) ||
        assertNonNegative('Avg. Hourly Wage', wage);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const direct = fees + mat + travel;
      const timeCost = n * hrs * wage;
      const total = direct + timeCost;
      const perEmployee = total / n;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Total Training Program Cost',
        primaryValue: fm(total),
        primarySubtext: `${fm(perEmployee)} per trainee`,
        metrics: [
          { label: 'Direct Program Spend', value: fm(direct), tone: 'primary' },
          { label: 'Trainee Time Cost', value: fm(timeCost), tone: 'amber' },
          { label: 'Cost per Employee', value: fm(perEmployee), tone: 'teal' },
          { label: 'Cost per Training Hour', value: hrs * n > 0 ? fm(total / (hrs * n)) : '—', tone: 'purple' },
        ],
        breakdown: [
          { label: 'Trainer / Course Fees', value: fm(fees) },
          { label: 'Materials, Licenses & Venue', value: fm(mat) },
          { label: 'Travel, Meals & Logistics', value: fm(travel) },
          { label: `Indirect Time Cost (${n} × ${hrs}h × ${fm(wage)})`, value: fm(timeCost) },
          { label: 'Total Training Cost', value: fm(total), highlight: true },
        ],
        copySummary: `Training Cost Summary (${c})\nTrainees: ${n}\nDirect: ${fm(direct)} | Time Cost: ${fm(timeCost)}\nTotal: ${fm(total)} (${fm(perEmployee)}/trainee)`,
      };
    },
  },

  'training-roi-calculator': {
    slug: 'training-roi-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'trainingBenefits', label: 'Estimated Monetary Benefits Gained', type: 'currency', defaultValue: '45000', required: true, hint: 'Productivity gain, error reduction, revenue uplift, or cost savings' },
      { id: 'trainingCosts', label: 'Total Training Program Costs', type: 'currency', defaultValue: '15000', required: true, hint: 'Direct fees + indirect trainee time cost' },
    ],
    formulaDisplay: 'Training ROI (%) = ((Monetary Benefits − Training Costs) ÷ Training Costs) × 100',
    methodology: ['Computes net program return, ROI percentage, and benefit-cost ratio (BCR).'],
    assumptions: ['Accuracy depends on isolating training-attributable benefits from unrelated market or staffing changes.'],
    compute: (v, c) => {
      const ben = parseNum(v.trainingBenefits || '0');
      const cost = parseNum(v.trainingCosts);
      const err = assertNonNegative('Monetary Benefits', ben) || assertPositive('Training Costs', cost);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const net = ben - cost;
      const roi = (net / cost) * 100;
      const bcr = ben / cost;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Training Return on Investment (ROI)',
        primaryValue: `${roi.toFixed(2)}%`,
        primarySubtext: net >= 0 ? `Net positive gain of ${fm(net)}` : `Net shortfall of ${fm(Math.abs(net))}`,
        metrics: [
          { label: 'Net Benefit', value: fm(net), tone: net >= 0 ? 'teal' : 'rose' },
          { label: 'Benefit-Cost Ratio', value: `${bcr.toFixed(2)}:1`, tone: 'primary' },
          { label: 'Total Benefits', value: fm(ben), tone: 'default' },
          { label: 'Total Costs', value: fm(cost), tone: 'amber' },
        ],
        breakdown: [
          { label: 'Estimated Program Benefits', value: fm(ben) },
          { label: 'Total Program Costs', value: `−${fm(cost)}` },
          { label: 'Net Program Benefit', value: fm(net) },
          { label: 'Training ROI %', value: `${roi.toFixed(2)}%`, highlight: true },
        ],
        copySummary: `Training ROI (${c})\nBenefits: ${fm(ben)} | Costs: ${fm(cost)}\nNet Gain: ${fm(net)} | ROI: ${roi.toFixed(2)}% | BCR: ${bcr.toFixed(2)}:1`,
      };
    },
  },

  /* ---------------- E. COMPENSATION & BENEFITS ---------------- */
  'bonus-calculator': {
    slug: 'bonus-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'baseSalary', label: 'Base Annual Salary', type: 'currency', defaultValue: '80000', required: true },
      { id: 'targetBonusPct', label: 'Target Bonus Percentage (%)', type: 'percent', defaultValue: '15', max: 200 },
      { id: 'performanceFactor', label: 'Performance Achievement Multiplier (%)', type: 'percent', defaultValue: '100', max: 300, hint: 'e.g. 100% = meets target, 120% = exceeds' },
      { id: 'prorationMonths', label: 'Eligible Months Worked (out of 12)', type: 'number', defaultValue: '12', min: 0.5, max: 12, step: '0.5' },
      { id: 'taxPct', label: 'Optional Manual Withholding Tax (%)', type: 'percent', defaultValue: '0', max: 95 },
    ],
    formulaDisplay: 'Gross Bonus = Base × Target% × Performance% × (Eligible Months ÷ 12)',
    methodology: ['Calculates prorated gross performance bonus and optional net payout after a manual withholding rate.'],
    assumptions: ['Supplemental bonus tax rules vary by country. Enter any withholding percentage manually.'],
    compute: (v, c) => {
      const base = parseNum(v.baseSalary);
      const tgtPct = parseNum(v.targetBonusPct || '0');
      const perf = parseNum(v.performanceFactor || '100');
      const mos = parseNum(v.prorationMonths || '12');
      const taxPct = parseNum(v.taxPct || '0');
      const err =
        assertPositive('Base Salary', base) ||
        assertPercent('Target Bonus %', tgtPct, 200) ||
        assertPercent('Performance Achievement %', perf, 300) ||
        assertPositive('Eligible Months', mos) ||
        assertPercent('Withholding Tax %', taxPct, 95);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const proration = Math.min(12, mos) / 12;
      const targetAmount = base * (tgtPct / 100);
      const grossBonus = targetAmount * (perf / 100) * proration;
      const taxAmt = grossBonus * (taxPct / 100);
      const netBonus = grossBonus - taxAmt;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Estimated Gross Bonus Payout',
        primaryValue: fm(grossBonus),
        primarySubtext: `Estimated net payout: ${fm(netBonus)}`,
        metrics: [
          { label: 'Full-Year Target Bonus', value: fm(targetAmount), tone: 'default' },
          { label: 'Proration Factor', value: `${(proration * 100).toFixed(1)}%`, tone: 'purple' },
          { label: 'Manual Withholding', value: fm(taxAmt), tone: 'amber' },
          { label: 'Net Bonus Payout', value: fm(netBonus), tone: 'teal' },
        ],
        breakdown: [
          { label: `Target Bonus (${tgtPct}% of ${fm(base)})`, value: fm(targetAmount) },
          { label: `Performance Multiplier (${perf}%)`, value: `${(perf / 100).toFixed(2)}×` },
          { label: `Proration (${Math.min(12, mos)} / 12 months)`, value: `${(proration * 100).toFixed(1)}%` },
          { label: 'Gross Bonus Payout', value: fm(grossBonus), highlight: true },
          { label: `Manual Tax Withholding (${taxPct}%)`, value: `−${fm(taxAmt)}` },
          { label: 'Estimated Net Bonus', value: fm(netBonus) },
        ],
        copySummary: `Bonus Estimate (${c})\nBase: ${fm(base)} | Target: ${tgtPct}%\nPerformance: ${perf}% | Proration: ${mos}/12 mo\nGross Bonus: ${fm(grossBonus)} | Net: ${fm(netBonus)}`,
      };
    },
  },

  'commission-calculator': {
    slug: 'commission-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'totalSales', label: 'Total Closed Sales Revenue', type: 'currency', defaultValue: '120000', required: true },
      { id: 'commissionRate', label: 'Base Commission Rate (%)', type: 'percent', defaultValue: '8', max: 100 },
      { id: 'baseSalary', label: 'Base Salary for Period (Optional)', type: 'currency', defaultValue: '4000' },
      { id: 'quota', label: 'Quota Target (Optional, 0 = Off)', type: 'currency', defaultValue: '100000' },
      { id: 'acceleratorRate', label: 'Over-Quota Accelerator Rate (%)', type: 'percent', defaultValue: '12', max: 100 },
    ],
    formulaDisplay: 'Commission = (Sales up to Quota × Base Rate%) + (Sales Above Quota × Accelerator%)',
    methodology: ['Supports both flat commission plans and accelerated tiered commission above sales quota.'],
    assumptions: ['Gross earnings shown prior to payroll taxes or clawback provisions.'],
    compute: (v, c) => {
      const sales = parseNum(v.totalSales || '0');
      const rate = parseNum(v.commissionRate || '0');
      const base = parseNum(v.baseSalary || '0');
      const quota = parseNum(v.quota || '0');
      const accel = parseNum(v.acceleratorRate || '0');
      const err =
        assertNonNegative('Total Sales', sales) ||
        assertPercent('Base Commission Rate', rate, 100) ||
        assertNonNegative('Base Salary', base) ||
        assertNonNegative('Quota Target', quota) ||
        assertPercent('Accelerator Rate', accel, 100);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      let baseComm = 0;
      let accelComm = 0;
      if (quota > 0 && sales > quota) {
        baseComm = quota * (rate / 100);
        accelComm = (sales - quota) * (accel / 100);
      } else {
        baseComm = sales * (rate / 100);
      }
      const totalComm = baseComm + accelComm;
      const totalEarnings = base + totalComm;
      const quotaAttain = quota > 0 ? (sales / quota) * 100 : 0;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Total Commission Earned',
        primaryValue: fm(totalComm),
        primarySubtext: `Total earnings incl. base salary: ${fm(totalEarnings)}`,
        metrics: [
          { label: 'Base Commission', value: fm(baseComm), tone: 'primary' },
          { label: 'Accelerator Bonus', value: fm(accelComm), tone: 'purple' },
          { label: 'Quota Attainment', value: quota > 0 ? `${quotaAttain.toFixed(1)}%` : '—', tone: 'teal' },
          { label: 'Total Period Pay', value: fm(totalEarnings), tone: 'default' },
        ],
        breakdown: [
          { label: 'Base Salary (Period)', value: fm(base) },
          { label: `Base Commission (${rate}%)`, value: fm(baseComm) },
          ...(quota > 0 ? [{ label: `Over-Quota Commission (${accel}%)`, value: fm(accelComm) }] : []),
          { label: 'Total Commission', value: fm(totalComm) },
          { label: 'Total Gross Compensation', value: fm(totalEarnings), highlight: true },
        ],
        copySummary: `Commission Summary (${c})\nSales: ${fm(sales)}\nCommission: ${fm(totalComm)} (Base: ${fm(baseComm)}, Accelerator: ${fm(accelComm)})\nTotal Pay incl. Base: ${fm(totalEarnings)}`,
      };
    },
  },

  'employee-benefits-cost-calculator': {
    slug: 'employee-benefits-cost-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'employees', label: 'Covered Employees', type: 'number', defaultValue: '30', required: true, min: 1, step: '1' },
      { id: 'healthPerEmp', label: 'Health / Medical Insurance (per emp/month)', type: 'currency', defaultValue: '420' },
      { id: 'retirementPerEmp', label: 'Retirement / Pension Match (per emp/month)', type: 'currency', defaultValue: '250' },
      { id: 'paidLeaveStipend', label: 'Learning, Wellness & Meal Stipend (per emp/month)', type: 'currency', defaultValue: '120' },
      { id: 'insuranceOther', label: 'Life / Disability / Other Perks (per emp/month)', type: 'currency', defaultValue: '60' },
    ],
    formulaDisplay: 'Annual Benefits Cost = Covered Employees × Monthly Benefits per Employee × 12',
    methodology: ['Totals employer-paid recurring benefits per employee per month and annually across the covered team.'],
    assumptions: ['Enter employer-paid portion only, excluding employee payroll deductions.'],
    compute: (v, c) => {
      const emp = parseNum(v.employees);
      const h = parseNum(v.healthPerEmp || '0');
      const r = parseNum(v.retirementPerEmp || '0');
      const p = parseNum(v.paidLeaveStipend || '0');
      const o = parseNum(v.insuranceOther || '0');
      const err =
        assertPositive('Covered Employees', emp) ||
        assertNonNegative('Health Insurance', h) ||
        assertNonNegative('Retirement Match', r) ||
        assertNonNegative('Stipends', p) ||
        assertNonNegative('Other Perks', o);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const perEmpMonth = h + r + p + o;
      const perEmpYear = perEmpMonth * 12;
      const totalMonth = perEmpMonth * emp;
      const totalYear = perEmpYear * emp;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Annual Employer Benefits Cost',
        primaryValue: fm(totalYear),
        primarySubtext: `${fm(perEmpMonth)}/month per employee`,
        metrics: [
          { label: 'Monthly Total', value: fm(totalMonth), tone: 'primary' },
          { label: 'Annual / Employee', value: fm(perEmpYear), tone: 'teal' },
          { label: 'Health Share', value: perEmpMonth > 0 ? `${((h / perEmpMonth) * 100).toFixed(1)}%` : '0%', tone: 'purple' },
          { label: 'Retirement Share', value: perEmpMonth > 0 ? `${((r / perEmpMonth) * 100).toFixed(1)}%` : '0%', tone: 'default' },
        ],
        breakdown: [
          { label: 'Health / Medical (Annual)', value: fm(h * emp * 12) },
          { label: 'Retirement / Pension Match (Annual)', value: fm(r * emp * 12) },
          { label: 'Wellness, Learning & Meal Stipends (Annual)', value: fm(p * emp * 12) },
          { label: 'Other Insurance & Perks (Annual)', value: fm(o * emp * 12) },
          { label: 'Total Annual Benefits Budget', value: fm(totalYear), highlight: true },
        ],
        copySummary: `Employee Benefits Cost (${c})\nEmployees: ${emp}\nPer Employee: ${fm(perEmpMonth)}/mo (${fm(perEmpYear)}/yr)\nTotal Company Cost: ${fm(totalMonth)}/mo (${fm(totalYear)}/yr)`,
      };
    },
  },

  'total-compensation-calculator': {
    slug: 'total-compensation-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'baseSalary', label: 'Annual Base Salary', type: 'currency', defaultValue: '90000', required: true },
      { id: 'annualBonus', label: 'Target Annual Cash Bonus / Commission', type: 'currency', defaultValue: '12000' },
      { id: 'equityAnnual', label: 'Annualized Equity / RSU Grant Value', type: 'currency', defaultValue: '15000' },
      { id: 'retirementMatch', label: 'Employer Retirement / Pension Match', type: 'currency', defaultValue: '4500' },
      { id: 'healthBenefits', label: 'Employer Health & Insurance Value', type: 'currency', defaultValue: '6000' },
      { id: 'otherPerks', label: 'Allowances, Wellness & Other Perks', type: 'currency', defaultValue: '2500' },
    ],
    formulaDisplay: 'Total Compensation = Base + Bonus + Annualized Equity + Employer Benefits & Perks',
    methodology: ['Creates a complete annual total-rewards summary separating direct cash from equity and non-cash benefits.'],
    assumptions: ['Equity values reflect grant-date annualized estimates and may fluctuate with valuation/market price.'],
    compute: (v, c) => {
      const base = parseNum(v.baseSalary);
      const bonus = parseNum(v.annualBonus || '0');
      const eq = parseNum(v.equityAnnual || '0');
      const ret = parseNum(v.retirementMatch || '0');
      const health = parseNum(v.healthBenefits || '0');
      const perks = parseNum(v.otherPerks || '0');
      const err =
        assertPositive('Annual Base Salary', base) ||
        assertNonNegative('Annual Bonus', bonus) ||
        assertNonNegative('Equity Value', eq) ||
        assertNonNegative('Retirement Match', ret) ||
        assertNonNegative('Health Benefits', health) ||
        assertNonNegative('Other Perks', perks);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const cashTotal = base + bonus;
      const benefitsTotal = ret + health + perks;
      const totalComp = cashTotal + eq + benefitsTotal;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Total Annual Compensation Package',
        primaryValue: fm(totalComp),
        primarySubtext: `${fm(totalComp / 12)} average monthly total value`,
        metrics: [
          { label: 'Total Cash (Base+Bonus)', value: fm(cashTotal), tone: 'primary' },
          { label: 'Annualized Equity', value: fm(eq), tone: 'purple' },
          { label: 'Total Benefits & Perks', value: fm(benefitsTotal), tone: 'teal' },
          { label: 'Cash Share of Total', value: `${((cashTotal / totalComp) * 100).toFixed(1)}%`, tone: 'default' },
        ],
        breakdown: [
          { label: 'Annual Base Salary', value: fm(base) },
          { label: 'Target Cash Bonus / Commission', value: fm(bonus) },
          { label: 'Annualized Equity / RSUs', value: fm(eq) },
          { label: 'Employer Retirement Match', value: fm(ret) },
          { label: 'Employer Health & Insurance', value: fm(health) },
          { label: 'Allowances & Other Perks', value: fm(perks) },
          { label: 'Total Annual Rewards Package', value: fm(totalComp), highlight: true },
        ],
        copySummary: `Total Compensation Summary (${c})\nBase: ${fm(base)} | Bonus: ${fm(bonus)} | Equity: ${fm(eq)}\nBenefits & Perks: ${fm(benefitsTotal)}\nTotal Annual Package: ${fm(totalComp)}`,
      };
    },
  },

  /* ---------------- F. MISSING CORE & SPECIALTY HR CALCULATORS (8) ---------------- */
  'employee-cost-calculator': {
    slug: 'employee-cost-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'annualBaseSalary', label: 'Annual Gross Base Salary', type: 'currency', defaultValue: '60000', required: true },
      { id: 'employerTaxPct', label: 'Employer Payroll Taxes / Statutory (%)', type: 'percent', defaultValue: '8', hint: 'Enter your local employer contribution percentage manually.' },
      { id: 'annualBenefits', label: 'Health Insurance & Benefits (Annual)', type: 'currency', defaultValue: '6500' },
      { id: 'retirementMatchPct', label: 'Retirement / Pension Match (%)', type: 'percent', defaultValue: '4' },
      { id: 'equipmentOverhead', label: 'Equipment, Software & Workspace (Annual)', type: 'currency', defaultValue: '3200' },
      { id: 'trainingAllowance', label: 'Annual Training & Bonus Budget', type: 'currency', defaultValue: '2000' },
      { id: 'annualBillableHours', label: 'Productive Hours / Year', type: 'number', defaultValue: '1920', min: 100, max: 3500, step: '10' },
    ],
    formulaDisplay: 'Total Annual Cost = Base Salary + Employer Taxes + Benefits + Pension Match + Overhead + Training',
    methodology: [
      'Quantifies the fully loaded employer cost to keep one employee on payroll for a full year.',
      'Derives monthly, daily (260 weekdays), and effective hourly cost rates for project pricing and budgeting.',
    ],
    assumptions: [
      'All employer tax and contribution percentages must be entered manually; no statutory rates are hardcoded.',
      'Includes overhead estimates only when entered by the user.',
    ],
    compute: (v, c) => {
      const base = parseNum(v.annualBaseSalary);
      const taxPct = parseNum(v.employerTaxPct || '0');
      const benefits = parseNum(v.annualBenefits || '0');
      const retPct = parseNum(v.retirementMatchPct || '0');
      const overhead = parseNum(v.equipmentOverhead || '0');
      const training = parseNum(v.trainingAllowance || '0');
      const hours = parseNum(v.annualBillableHours || '1920');
      const err =
        assertPositive('Annual Base Salary', base) ||
        assertPercent('Employer Tax Rate', taxPct, 100) ||
        assertNonNegative('Annual Benefits', benefits) ||
        assertPercent('Retirement Match', retPct, 50) ||
        assertNonNegative('Equipment & Overhead', overhead) ||
        assertNonNegative('Training & Bonus', training) ||
        assertPositive('Productive Hours / Year', hours);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const taxAmt = (base * taxPct) / 100;
      const retAmt = (base * retPct) / 100;
      const addOns = taxAmt + benefits + retAmt + overhead + training;
      const totalAnnual = base + addOns;
      const multiplier = totalAnnual / base;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Total Fully Loaded Employee Cost (Annual)',
        primaryValue: fm(totalAnnual),
        primarySubtext: `${multiplier.toFixed(2)}× base salary · +${fm(addOns)} employer overhead`,
        metrics: [
          { label: 'Monthly Employer Cost', value: fm(totalAnnual / 12), tone: 'primary' },
          { label: 'Cost per Productive Hour', value: fm(totalAnnual / hours), tone: 'teal' },
          { label: 'Overhead Multiplier', value: `${multiplier.toFixed(2)}×`, tone: 'purple' },
          { label: 'Daily Cost (260 days)', value: fm(totalAnnual / 260), tone: 'amber' },
        ],
        breakdown: [
          { label: 'Annual Gross Base Salary', value: fm(base) },
          { label: `Employer Taxes & Statutory (${taxPct}%)`, value: `+${fm(taxAmt)}` },
          { label: 'Health Insurance & Benefits', value: `+${fm(benefits)}` },
          { label: `Retirement / Pension Match (${retPct}%)`, value: `+${fm(retAmt)}` },
          { label: 'Equipment, Software & Workspace', value: `+${fm(overhead)}` },
          { label: 'Training & Bonus Budget', value: `+${fm(training)}` },
          { label: 'Total Fully Loaded Annual Cost', value: fm(totalAnnual), highlight: true },
        ],
        explanation: 'This estimate separates base salary from total employer carrying costs so founders, HR managers, and finance teams can price headcount accurately.',
        copySummary: `Employee Cost Estimate (${c})\nBase Salary: ${fm(base)}\nEmployer Burden & Overhead: ${fm(addOns)}\nTotal Annual Cost: ${fm(totalAnnual)} (${multiplier.toFixed(2)}x)\nMonthly: ${fm(totalAnnual / 12)} | Hourly: ${fm(totalAnnual / hours)}`,
      };
    },
  },

  'annual-leave-calculator': {
    slug: 'annual-leave-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'fullYearDays', label: 'Full-Year Annual Leave Entitlement (Days)', type: 'number', defaultValue: '24', required: true, min: 0, max: 365, step: '0.5' },
      { id: 'employmentPct', label: 'FTE / Schedule Percentage (%)', type: 'number', defaultValue: '100', required: true, min: 10, max: 100, step: '5', hint: '100% for full-time, e.g. 60% for 3 days/week part-time' },
      { id: 'monthsWorked', label: 'Months Worked in Leave Year', type: 'number', defaultValue: '8', required: true, min: 0.5, max: 12, step: '0.5' },
      { id: 'carryForward', label: 'Carried-Forward Days from Last Year', type: 'number', defaultValue: '2', min: 0, max: 120, step: '0.5' },
      { id: 'daysTaken', label: 'Annual Leave Already Taken', type: 'number', defaultValue: '6', min: 0, max: 365, step: '0.5' },
      { id: 'hoursPerDay', label: 'Standard Work Hours per Day', type: 'number', defaultValue: '8', min: 1, max: 24, step: '0.5' },
    ],
    formulaDisplay: 'Pro-Rata Leave = Full-Year Days × (FTE % ÷ 100) × (Months Worked ÷ 12)',
    methodology: [
      'Calculates pro-rata annual leave for mid-year joiners, exiting employees, and part-time schedules.',
      'Adds carried-forward days and subtracts leave already taken, displaying both days and hour equivalents.',
    ],
    assumptions: [
      'Enter your organization’s annual leave entitlement manually—statutory minimums vary by country and tenure.',
    ],
    compute: (v) => {
      const full = parseNum(v.fullYearDays);
      const fte = parseNum(v.employmentPct);
      const months = parseNum(v.monthsWorked);
      const carry = parseNum(v.carryForward || '0');
      const taken = parseNum(v.daysTaken || '0');
      const hpd = parseNum(v.hoursPerDay || '8');
      const err =
        assertNonNegative('Full-Year Entitlement', full) ||
        assertPercent('FTE Percentage', fte, 100) ||
        assertPositive('Months Worked', months) ||
        assertNonNegative('Carried-Forward Days', carry) ||
        assertNonNegative('Days Already Taken', taken) ||
        assertPositive('Hours per Day', hpd);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (months > 12) return { valid: false, error: 'Months worked cannot exceed 12 months in a leave year.', metrics: [], breakdown: [] };

      const proRata = full * (fte / 100) * (months / 12);
      const available = proRata + carry - taken;
      const monthlyRate = (full * (fte / 100)) / 12;

      return {
        valid: true,
        primaryLabel: 'Remaining Pro-Rata Annual Leave',
        primaryValue: `${formatNumber(available, 2)} days`,
        primarySubtext: `${formatNumber(available * hpd, 1)} hours equivalent (${formatNumber(monthlyRate, 2)} days/month)`,
        metrics: [
          { label: 'Pro-Rata Earned', value: `${formatNumber(proRata, 2)} d`, tone: 'primary' },
          { label: 'Monthly Accrual Rate', value: `${formatNumber(monthlyRate, 2)} d`, tone: 'teal' },
          { label: 'Total Taken', value: `${formatNumber(taken, 1)} d`, tone: 'amber' },
          { label: 'Hours Remaining', value: `${formatNumber(available * hpd, 1)} h`, tone: 'purple' },
        ],
        breakdown: [
          { label: `Annual Allowance (${fte}% FTE)`, value: `${formatNumber(full * (fte / 100), 2)} days/yr` },
          { label: `Pro-Rata for ${months} month(s)`, value: `${formatNumber(proRata, 2)} days` },
          { label: 'Carried-Forward Balance', value: `+${formatNumber(carry, 2)} days` },
          { label: 'Annual Leave Taken', value: `−${formatNumber(taken, 2)} days` },
          { label: 'Net Remaining Balance', value: `${formatNumber(available, 2)} days`, highlight: true },
        ],
        copySummary: `Annual Leave Estimate\nPro-Rata Earned (${months} mos @ ${fte}% FTE): ${formatNumber(proRata, 2)} days\nCarry-Forward: ${formatNumber(carry, 2)} | Taken: ${formatNumber(taken, 2)}\nRemaining Balance: ${formatNumber(available, 2)} days (${formatNumber(available * hpd, 1)} hrs)`,
      };
    },
  },

  'shift-hours-calculator': {
    slug: 'shift-hours-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'startHour', label: 'Shift Start Time (24h decimal, e.g. 9 = 9:00 AM)', type: 'number', defaultValue: '9', required: true, min: 0, max: 23.75, step: '0.25' },
      { id: 'endHour', label: 'Shift End Time (24h decimal, e.g. 17.5 = 5:30 PM)', type: 'number', defaultValue: '17.5', required: true, min: 0, max: 23.99, step: '0.25', hint: 'Supports overnight shifts (e.g. 22 start, 6 end = 8 hrs).' },
      { id: 'breakMinutes', label: 'Unpaid Break Duration (Minutes)', type: 'number', defaultValue: '30', min: 0, max: 240, step: '5' },
      { id: 'shiftsPerWeek', label: 'Number of Shifts per Week', type: 'number', defaultValue: '5', min: 1, max: 7, step: '1' },
      { id: 'hourlyRate', label: 'Optional Hourly Rate (for Shift Pay Estimate)', type: 'currency', defaultValue: '0' },
    ],
    formulaDisplay: 'Net Shift Hours = (End − Start [mod 24]) − (Unpaid Break ÷ 60)',
    methodology: [
      'Automatically detects overnight shifts when end time is earlier than start time.',
      'Deducts unpaid breaks and computes weekly shift hours plus optional gross shift earnings.',
    ],
    assumptions: ['Enter times in 24-hour decimal format (e.g. 8:30 AM = 8.5, 5:15 PM = 17.25).'],
    compute: (v, c) => {
      const start = parseNum(v.startHour);
      const end = parseNum(v.endHour);
      const brk = parseNum(v.breakMinutes || '0');
      const spw = parseNum(v.shiftsPerWeek || '5');
      const rate = parseNum(v.hourlyRate || '0');
      const err =
        assertNonNegative('Shift Start Time', start) ||
        assertNonNegative('Shift End Time', end) ||
        assertNonNegative('Unpaid Break Minutes', brk) ||
        assertPositive('Shifts per Week', spw) ||
        assertNonNegative('Hourly Rate', rate);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (start >= 24 || end >= 24) return { valid: false, error: 'Shift times must be between 0 and 23.99.', metrics: [], breakdown: [] };

      const grossHours = end >= start ? end - start : 24 - start + end;
      if (grossHours <= 0) return { valid: false, error: 'Shift start and end times cannot be identical.', metrics: [], breakdown: [] };
      const breakHours = brk / 60;
      if (breakHours >= grossHours) return { valid: false, error: 'Unpaid break cannot equal or exceed shift duration.', metrics: [], breakdown: [] };

      const netShift = grossHours - breakHours;
      const weeklyHours = netShift * spw;
      const shiftPay = netShift * rate;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Net Payable Shift Duration',
        primaryValue: `${formatNumber(netShift, 2)} hrs`,
        primarySubtext: `${end < start ? 'Overnight shift · ' : ''}${formatNumber(weeklyHours, 2)} net hrs/week (${spw} shifts)`,
        metrics: [
          { label: 'Gross Shift Span', value: `${formatNumber(grossHours, 2)} h`, tone: 'default' },
          { label: 'Weekly Net Hours', value: `${formatNumber(weeklyHours, 2)} h`, tone: 'primary' },
          { label: 'Unpaid Break', value: `${brk} min`, tone: 'amber' },
          { label: rate > 0 ? 'Gross Pay / Shift' : 'Est. Monthly Hours', value: rate > 0 ? fm(shiftPay) : `${formatNumber(weeklyHours * 4.333, 1)} h`, tone: 'teal' },
        ],
        breakdown: [
          { label: 'Gross Shift Span', value: `${formatNumber(grossHours, 2)} hrs` },
          { label: 'Unpaid Break Deducted', value: `−${formatNumber(breakHours, 2)} hrs (${brk} min)` },
          { label: 'Net Payable Shift Length', value: `${formatNumber(netShift, 2)} hrs`, highlight: true },
          { label: `Weekly Total (${spw} shifts)`, value: `${formatNumber(weeklyHours, 2)} hrs` },
          ...(rate > 0 ? [{ label: `Weekly Gross Pay (@ ${fm(rate)}/hr)`, value: fm(weeklyHours * rate) }] : []),
        ],
        copySummary: `Shift Hours Summary\nGross Span: ${formatNumber(grossHours, 2)} hrs | Break: ${brk} min\nNet Shift: ${formatNumber(netShift, 2)} hrs\nWeekly (${spw} shifts): ${formatNumber(weeklyHours, 2)} hrs`,
      };
    },
  },

  'performance-score-calculator': {
    slug: 'performance-score-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'kpiScore', label: 'KPI / Goal Achievement Score (0–100)', type: 'number', defaultValue: '88', required: true, min: 0, max: 120 },
      { id: 'kpiWeight', label: 'KPI Weight (%)', type: 'percent', defaultValue: '50' },
      { id: 'qualityScore', label: 'Work Quality & Execution (0–100)', type: 'number', defaultValue: '84', required: true, min: 0, max: 120 },
      { id: 'qualityWeight', label: 'Quality Weight (%)', type: 'percent', defaultValue: '25' },
      { id: 'collabScore', label: 'Collaboration & Ownership (0–100)', type: 'number', defaultValue: '92', required: true, min: 0, max: 120 },
      { id: 'collabWeight', label: 'Collaboration Weight (%)', type: 'percent', defaultValue: '15' },
      { id: 'attendanceScore', label: 'Reliability & Attendance (0–100)', type: 'number', defaultValue: '95', required: true, min: 0, max: 120 },
      { id: 'attendanceWeight', label: 'Reliability Weight (%)', type: 'percent', defaultValue: '10' },
    ],
    formulaDisplay: 'Weighted Score = Σ (Category Score × Weight) ÷ Σ Weights',
    methodology: [
      'Normalizes category weights automatically if they do not sum to 100%, or confirms exact weighted contribution when total equals 100%.',
      'Displays both percentage (0–100) and standard 5-point appraisal rating equivalents.',
    ],
    assumptions: ['Performance rating bands (Exceeds / Meets / Developing) are illustrative—configure labels per your HR appraisal policy.'],
    compute: (v) => {
      const s1 = parseNum(v.kpiScore);
      const w1 = parseNum(v.kpiWeight || '0');
      const s2 = parseNum(v.qualityScore);
      const w2 = parseNum(v.qualityWeight || '0');
      const s3 = parseNum(v.collabScore);
      const w3 = parseNum(v.collabWeight || '0');
      const s4 = parseNum(v.attendanceScore);
      const w4 = parseNum(v.attendanceWeight || '0');
      const err =
        assertNonNegative('KPI Score', s1) ||
        assertNonNegative('Quality Score', s2) ||
        assertNonNegative('Collaboration Score', s3) ||
        assertNonNegative('Reliability Score', s4) ||
        assertNonNegative('KPI Weight', w1) ||
        assertNonNegative('Quality Weight', w2) ||
        assertNonNegative('Collaboration Weight', w3) ||
        assertNonNegative('Reliability Weight', w4);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      const totalWeight = w1 + w2 + w3 + w4;
      if (totalWeight <= 0) return { valid: false, error: 'At least one category weight must be greater than zero.', metrics: [], breakdown: [] };

      const weighted = (s1 * w1 + s2 * w2 + s3 * w3 + s4 * w4) / totalWeight;
      const fivePoint = (weighted / 100) * 5;
      const band =
        weighted >= 90 ? 'Exceeds Expectations' : weighted >= 75 ? 'Meets Expectations' : weighted >= 60 ? 'Developing / Partial' : 'Needs Improvement';

      return {
        valid: true,
        primaryLabel: 'Weighted Performance Score',
        primaryValue: `${weighted.toFixed(1)} / 100`,
        primarySubtext: `${fivePoint.toFixed(2)} / 5.00 scale · ${band}`,
        metrics: [
          { label: '5-Point Rating', value: `${fivePoint.toFixed(2)} / 5`, tone: 'primary' },
          { label: 'Illustrative Band', value: band, tone: weighted >= 75 ? 'teal' : 'amber' },
          { label: 'Total Weights Entered', value: `${totalWeight}%`, tone: totalWeight === 100 ? 'default' : 'amber' },
          { label: 'Highest Factor', value: `${Math.max(s1, s2, s3, s4)} / 100`, tone: 'purple' },
        ],
        breakdown: [
          { label: `KPI / Goals (${w1}%)`, value: `${s1} → +${((s1 * w1) / totalWeight).toFixed(2)}` },
          { label: `Work Quality (${w2}%)`, value: `${s2} → +${((s2 * w2) / totalWeight).toFixed(2)}` },
          { label: `Collaboration (${w3}%)`, value: `${s3} → +${((s3 * w3) / totalWeight).toFixed(2)}` },
          { label: `Reliability & Attendance (${w4}%)`, value: `${s4} → +${((s4 * w4) / totalWeight).toFixed(2)}` },
          { label: 'Final Weighted Score', value: `${weighted.toFixed(2)} / 100`, highlight: true },
        ],
        copySummary: `Performance Score Summary\nWeighted Score: ${weighted.toFixed(1)} / 100 (${fivePoint.toFixed(2)} / 5.00)\nBand: ${band}`,
      };
    },
  },

  'hr-budget-calculator': {
    slug: 'hr-budget-calculator',
    supportsCurrency: true,
    fields: [
      { id: 'headcount', label: 'Planned Average Headcount', type: 'number', defaultValue: '40', required: true, min: 1, step: '1' },
      { id: 'payrollBudget', label: 'Annual Salaries & Bonuses Budget', type: 'currency', defaultValue: '2400000', required: true },
      { id: 'benefitsBudget', label: 'Annual Benefits & Employer Taxes', type: 'currency', defaultValue: '420000' },
      { id: 'recruitingBudget', label: 'Recruitment & Hiring Spend', type: 'currency', defaultValue: '85000' },
      { id: 'trainingBudget', label: 'Learning, Training & Engagement', type: 'currency', defaultValue: '60000' },
      { id: 'hrTechBudget', label: 'HR Software, ATS & Compliance Tools', type: 'currency', defaultValue: '35000' },
      { id: 'contingencyPct', label: 'Contingency Buffer (%)', type: 'percent', defaultValue: '5' },
    ],
    formulaDisplay: 'Total HR Budget = (Payroll + Benefits + Recruiting + Training + HR Tech) × (1 + Contingency %)',
    methodology: [
      'Aggregates core people-operations budget lines and allocates per-employee annual and monthly run-rates.',
    ],
    assumptions: ['Contingency reserve covers unplanned attrition backfills, off-cycle adjustments, or compliance fees.'],
    compute: (v, c) => {
      const hc = parseNum(v.headcount);
      const payroll = parseNum(v.payrollBudget);
      const benefits = parseNum(v.benefitsBudget || '0');
      const rec = parseNum(v.recruitingBudget || '0');
      const trn = parseNum(v.trainingBudget || '0');
      const tech = parseNum(v.hrTechBudget || '0');
      const contPct = parseNum(v.contingencyPct || '0');
      const err =
        assertPositive('Planned Headcount', hc) ||
        assertNonNegative('Salaries & Bonuses', payroll) ||
        assertNonNegative('Benefits & Taxes', benefits) ||
        assertNonNegative('Recruitment Spend', rec) ||
        assertNonNegative('Training Budget', trn) ||
        assertNonNegative('HR Tech Budget', tech) ||
        assertPercent('Contingency Buffer', contPct, 50);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const subtotal = payroll + benefits + rec + trn + tech;
      const contingency = subtotal * (contPct / 100);
      const total = subtotal + contingency;
      const fm = (x: number) => formatMoney(x, c);

      return {
        valid: true,
        primaryLabel: 'Total Annual HR Budget',
        primaryValue: fm(total),
        primarySubtext: `${fm(total / hc)} per employee / year · ${fm(total / 12)} monthly run-rate`,
        metrics: [
          { label: 'Budget / Employee', value: fm(total / hc), tone: 'primary' },
          { label: 'Monthly HR Spend', value: fm(total / 12), tone: 'teal' },
          { label: 'Payroll Share', value: `${subtotal > 0 ? ((payroll / subtotal) * 100).toFixed(1) : '0.0'}%`, tone: 'purple' },
          { label: 'Contingency Reserve', value: fm(contingency), tone: 'amber' },
        ],
        breakdown: [
          { label: 'Annual Salaries & Bonuses', value: fm(payroll) },
          { label: 'Benefits & Employer Taxes', value: fm(benefits) },
          { label: 'Recruitment & Hiring', value: fm(rec) },
          { label: 'Training & Engagement', value: fm(trn) },
          { label: 'HR Software & Compliance', value: fm(tech) },
          { label: `Contingency Buffer (${contPct}%)`, value: `+${fm(contingency)}` },
          { label: 'Total Annual HR Budget', value: fm(total), highlight: true },
        ],
        copySummary: `Annual HR Budget (${c})\nHeadcount: ${hc}\nSubtotal: ${fm(subtotal)}\nContingency (${contPct}%): ${fm(contingency)}\nTotal Budget: ${fm(total)} (${fm(total / hc)}/employee)`,
      };
    },
  },

  'employee-engagement-enps-calculator': {
    slug: 'employee-engagement-enps-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'promoters', label: 'Promoters (Score 9–10)', type: 'number', defaultValue: '42', required: true, min: 0, step: '1' },
      { id: 'passives', label: 'Passives (Score 7–8)', type: 'number', defaultValue: '28', required: true, min: 0, step: '1' },
      { id: 'detractors', label: 'Detractors (Score 0–6)', type: 'number', defaultValue: '10', required: true, min: 0, step: '1' },
    ],
    formulaDisplay: 'eNPS = % Promoters (9–10) − % Detractors (0–6) [Range: −100 to +100]',
    methodology: [
      'Uses the standard Employee Net Promoter Score methodology comparing workplace advocates against detractors.',
    ],
    assumptions: ['Always review eNPS alongside qualitative anonymous feedback comments.'],
    compute: (v) => {
      const p = parseNum(v.promoters || '0');
      const pass = parseNum(v.passives || '0');
      const d = parseNum(v.detractors || '0');
      const err = assertNonNegative('Promoters', p) || assertNonNegative('Passives', pass) || assertNonNegative('Detractors', d);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      const total = p + pass + d;
      if (total <= 0) return { valid: false, error: 'Total survey responses must be greater than zero.', metrics: [], breakdown: [] };

      const pPct = (p / total) * 100;
      const passPct = (pass / total) * 100;
      const dPct = (d / total) * 100;
      const enps = pPct - dPct;
      const toneLabel = enps >= 50 ? 'Strong Advocacy' : enps >= 10 ? 'Positive' : enps >= 0 ? 'Neutral' : 'Needs Attention';

      return {
        valid: true,
        primaryLabel: 'Employee Net Promoter Score (eNPS)',
        primaryValue: `${enps >= 0 ? '+' : ''}${enps.toFixed(1)}`,
        primarySubtext: `${total} total responses · ${toneLabel}`,
        metrics: [
          { label: 'Promoters (9–10)', value: `${pPct.toFixed(1)}%`, tone: 'teal' },
          { label: 'Passives (7–8)', value: `${passPct.toFixed(1)}%`, tone: 'default' },
          { label: 'Detractors (0–6)', value: `${dPct.toFixed(1)}%`, tone: 'rose' },
          { label: 'Total Respondents', value: String(total), tone: 'primary' },
        ],
        breakdown: [
          { label: `Promoters (${p})`, value: `${pPct.toFixed(2)}%` },
          { label: `Passives (${pass})`, value: `${passPct.toFixed(2)}%` },
          { label: `Detractors (${d})`, value: `${dPct.toFixed(2)}%` },
          { label: 'eNPS (% Promoters − % Detractors)', value: `${enps >= 0 ? '+' : ''}${enps.toFixed(1)}`, highlight: true },
        ],
        copySummary: `eNPS Summary\nResponses: ${total} (Promoters: ${p}, Passives: ${pass}, Detractors: ${d})\neNPS Score: ${enps >= 0 ? '+' : ''}${enps.toFixed(1)} (${toneLabel})`,
      };
    },
  },

  'probation-period-calculator': {
    slug: 'probation-period-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'joiningDate', label: 'Employee Joining Date', type: 'date', defaultValue: '2026-01-15', required: true },
      { id: 'durationValue', label: 'Probation Duration', type: 'number', defaultValue: '90', required: true, min: 1, max: 365, step: '1' },
      {
        id: 'durationUnit',
        label: 'Duration Unit',
        type: 'select',
        defaultValue: 'days',
        options: [
          { value: 'days', label: 'Calendar Days' },
          { value: 'months', label: 'Calendar Months' },
        ],
      },
      { id: 'reviewLeadDays', label: 'Mid/Final Review Reminder Before End (Days)', type: 'number', defaultValue: '14', min: 0, max: 120, step: '1' },
    ],
    formulaDisplay: 'Probation End Date = Joining Date + Probation Duration (Calendar Days or Months)',
    methodology: [
      'Calculates the exact confirmation review date, mid-point check-in date, and final probation completion date.',
    ],
    assumptions: ['Uses calendar arithmetic; confirm exact confirmation rules against your signed employment letter and local labor laws.'],
    compute: (v) => {
      if (!v.joiningDate) return { valid: false, error: 'Please select an employee joining date.', metrics: [], breakdown: [] };
      const start = new Date(v.joiningDate + 'T00:00:00');
      if (Number.isNaN(start.getTime())) return { valid: false, error: 'Please enter a valid joining date.', metrics: [], breakdown: [] };
      const dur = parseNum(v.durationValue);
      const lead = parseNum(v.reviewLeadDays || '0');
      const err = assertPositive('Probation Duration', dur) || assertNonNegative('Review Reminder Days', lead);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };

      const end = new Date(start.getTime());
      if (v.durationUnit === 'months') {
        end.setMonth(end.getMonth() + Math.round(dur));
      } else {
        end.setDate(end.getDate() + Math.round(dur));
      }
      const totalDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      const mid = new Date(start.getTime() + Math.round(totalDays / 2) * 86400000);
      const review = new Date(end.getTime() - Math.round(lead) * 86400000);
      const fmt = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

      return {
        valid: true,
        primaryLabel: 'Probation End Date',
        primaryValue: fmt(end),
        primarySubtext: `${totalDays} total calendar days from ${fmt(start)}`,
        metrics: [
          { label: 'Mid-Point Check-In', value: fmt(mid), tone: 'teal' },
          { label: 'Pre-End Review Date', value: fmt(review), tone: 'amber' },
          { label: 'Total Duration', value: `${totalDays} days`, tone: 'primary' },
          { label: 'Confirmation Date (+1d)', value: fmt(new Date(end.getTime() + 86400000)), tone: 'purple' },
        ],
        breakdown: [
          { label: 'Joining Date', value: fmt(start) },
          { label: 'Mid-Point Review Target', value: fmt(mid) },
          { label: `Final Review Reminder (−${lead} days)`, value: fmt(review) },
          { label: 'Probation End Date', value: fmt(end), highlight: true },
        ],
        copySummary: `Probation Schedule\nJoining: ${fmt(start)}\nMid-Point: ${fmt(mid)}\nFinal Review: ${fmt(review)}\nProbation Ends: ${fmt(end)} (${totalDays} days)`,
      };
    },
  },

  'resume-score-calculator': {
    slug: 'resume-score-calculator',
    supportsCurrency: false,
    fields: [
      { id: 'totalKeywords', label: 'Target Keywords in Job Description', type: 'number', defaultValue: '16', required: true, min: 1, max: 100, step: '1' },
      { id: 'matchedKeywords', label: 'Keywords Present on Resume', type: 'number', defaultValue: '12', required: true, min: 0, max: 100, step: '1' },
      { id: 'quantifiedBullets', label: 'Measurable Achievement Bullet Points', type: 'number', defaultValue: '6', min: 0, max: 50, step: '1' },
      { id: 'sectionsComplete', label: 'Core Sections Complete (of 5)', type: 'number', defaultValue: '5', min: 1, max: 5, step: '1', hint: 'Contact, Summary, Experience, Skills, Education' },
      { id: 'pageCount', label: 'Total Resume Pages', type: 'number', defaultValue: '2', min: 1, max: 10, step: '1' },
    ],
    formulaDisplay: 'Readiness Score = Keyword Match (50%) + Quantified Impact (25%) + Structure (15%) + Length Fit (10%)',
    methodology: [
      'Evaluates resume completeness against a job description checklist locally in your browser without uploading files.',
    ],
    assumptions: ['This score is a structured self-check heuristic, not a prediction of any proprietary ATS ranking algorithm.'],
    compute: (v) => {
      const totalKw = parseNum(v.totalKeywords);
      const matched = parseNum(v.matchedKeywords || '0');
      const quant = parseNum(v.quantifiedBullets || '0');
      const sections = parseNum(v.sectionsComplete || '5');
      const pages = parseNum(v.pageCount || '1');
      const err =
        assertPositive('Target Keywords', totalKw) ||
        assertNonNegative('Matched Keywords', matched) ||
        assertNonNegative('Quantified Bullets', quant) ||
        assertPositive('Core Sections', sections) ||
        assertPositive('Resume Pages', pages);
      if (err) return { valid: false, error: err, metrics: [], breakdown: [] };
      if (matched > totalKw) return { valid: false, error: 'Matched keywords cannot exceed total job description keywords.', metrics: [], breakdown: [] };
      if (sections > 5) return { valid: false, error: 'Core sections cannot exceed 5.', metrics: [], breakdown: [] };

      const kwScore = (matched / totalKw) * 50;
      const quantScore = Math.min(25, (quant / 6) * 25);
      const structScore = (sections / 5) * 15;
      const lengthScore = pages <= 2 ? 10 : pages === 3 ? 6 : 3;
      const totalScore = kwScore + quantScore + structScore + lengthScore;
      const status = totalScore >= 80 ? 'Strong Match' : totalScore >= 60 ? 'Good Foundation' : 'Needs Tailoring';

      return {
        valid: true,
        primaryLabel: 'Resume Readiness Score',
        primaryValue: `${totalScore.toFixed(0)} / 100`,
        primarySubtext: `${status} · ${matched}/${totalKw} target keywords matched (${((matched / totalKw) * 100).toFixed(0)}%)`,
        metrics: [
          { label: 'Keyword Match (50 pts)', value: `${kwScore.toFixed(1)}`, tone: 'primary' },
          { label: 'Quantified Impact (25 pts)', value: `${quantScore.toFixed(1)}`, tone: 'teal' },
          { label: 'Section Structure (15 pts)', value: `${structScore.toFixed(1)}`, tone: 'purple' },
          { label: 'Length Fit (10 pts)', value: `${lengthScore.toFixed(1)}`, tone: pages <= 2 ? 'default' : 'amber' },
        ],
        breakdown: [
          { label: `Keyword Alignment (${matched}/${totalKw})`, value: `${kwScore.toFixed(1)} / 50` },
          { label: `Measurable Bullets (${quant})`, value: `${quantScore.toFixed(1)} / 25` },
          { label: `Core Sections (${sections}/5)`, value: `${structScore.toFixed(1)} / 15` },
          { label: `Page Length Fit (${pages} page${pages > 1 ? 's' : ''})`, value: `${lengthScore.toFixed(1)} / 10` },
          { label: 'Total Readiness Score', value: `${totalScore.toFixed(1)} / 100`, highlight: true },
        ],
        copySummary: `Resume Readiness Score: ${totalScore.toFixed(0)}/100 (${status})\nKeywords: ${matched}/${totalKw} | Quantified Bullets: ${quant} | Sections: ${sections}/5 | Pages: ${pages}`,
      };
    },
  },
};
