import { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard, downloadCsv, formatCurrency } from '../utils/exportUtils';

interface CostState {
  currency: 'INR' | 'USD' | 'GBP' | 'EUR';
  totalHires: string;
  jobBoardAds: string;
  agencyFees: string;
  interviewTimeCost: string;
  assessmentsBgCheck: string;
  onboardingTraining: string;
  relocationBonus: string;
  otherExpenses: string;
}

const DEFAULT_COSTS: CostState = {
  currency: 'USD',
  totalHires: '4',
  jobBoardAds: '1800',
  agencyFees: '6000',
  interviewTimeCost: '2400',
  assessmentsBgCheck: '800',
  onboardingTraining: '1000',
  relocationBonus: '0',
  otherExpenses: '0',
};

export function RecruitmentCostCalculator() {
  const tool = getToolBySlug('recruitment-cost-calculator')!;
  const [form, setForm] = useState<CostState>(DEFAULT_COSTS);
  const [copied, setCopied] = useState(false);

  const items = useMemo(() => {
    const parse = (v: string) => Math.max(0, parseFloat(v) || 0);
    return [
      { label: 'Job Boards & Advertising', amount: parse(form.jobBoardAds), type: 'External' as const },
      { label: 'Recruiting Agency Fees', amount: parse(form.agencyFees), type: 'External' as const },
      { label: 'Internal HR & Interviewer Time', amount: parse(form.interviewTimeCost), type: 'Internal' as const },
      { label: 'Background Checks & Assessments', amount: parse(form.assessmentsBgCheck), type: 'External' as const },
      { label: 'Onboarding & Training', amount: parse(form.onboardingTraining), type: 'Internal' as const },
      { label: 'Relocation & Signing Bonuses', amount: parse(form.relocationBonus), type: 'External' as const },
      { label: 'Other Hiring Expenses', amount: parse(form.otherExpenses), type: 'Internal' as const },
    ];
  }, [form]);

  const hires = Math.max(1, parseInt(form.totalHires, 10) || 0);
  const totalCost = items.reduce((sum, item) => sum + item.amount, 0);
  const externalCost = items.filter((i) => i.type === 'External').reduce((s, i) => s + i.amount, 0);
  const internalCost = items.filter((i) => i.type === 'Internal').reduce((s, i) => s + i.amount, 0);
  const costPerHire = totalCost / hires;

  const fmt = (val: number) => formatCurrency(val, form.currency);

  const handleCopy = async () => {
    const lines = [
      'Recruitment Cost & Cost Per Hire Summary',
      `Total Hires: ${hires}`,
      `Total Recruitment Spend: ${fmt(totalCost)}`,
      `Cost Per Hire (CPH): ${fmt(costPerHire)}`,
      `External Costs: ${fmt(externalCost)} | Internal Costs: ${fmt(internalCost)}`,
      '',
      'Itemized Breakdown:',
      ...items
        .filter((i) => i.amount > 0)
        .map((i) => `• ${i.label} (${i.type}): ${fmt(i.amount)} (${((i.amount / (totalCost || 1)) * 100).toFixed(1)}%)`),
    ].join('\n');

    const ok = await copyTextToClipboard(lines);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleExportCsv = () => {
    const headers = ['Expense Category', 'Cost Type', `Amount (${form.currency})`, 'Share (%)'];
    const rows = items.map((i) => [
      i.label,
      i.type,
      i.amount.toFixed(2),
      totalCost > 0 ? ((i.amount / totalCost) * 100).toFixed(1) + '%' : '0%',
    ]);
    rows.push(['Total Recruitment Spend', 'All', totalCost.toFixed(2), '100%']);
    rows.push([`Cost Per Hire (${hires} hires)`, 'KPI', costPerHire.toFixed(2), '—']);
    downloadCsv(headers, rows, 'recruitment-cost-breakdown.csv');
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Expense Inputs */}
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Hiring Expenses</h2>
            <button
              type="button"
              onClick={() => setForm(DEFAULT_COSTS)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Currency" htmlFor="rc-curr">
              <select
                id="rc-curr"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value as CostState['currency'] })}
                className={inputClass}
              >
                <option value="USD">USD ($)</option>
                <option value="INR">INR (₹)</option>
                <option value="GBP">GBP (£)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </Field>
            <Field label="Number of Hires" htmlFor="rc-hires" required>
              <input
                id="rc-hires"
                type="number"
                min="1"
                value={form.totalHires}
                onChange={(e) => setForm({ ...form, totalHires: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Advertising & Job Boards" htmlFor="rc-ads">
              <input
                id="rc-ads"
                type="number"
                min="0"
                value={form.jobBoardAds}
                onChange={(e) => setForm({ ...form, jobBoardAds: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Recruiting Agency Fees" htmlFor="rc-agency">
              <input
                id="rc-agency"
                type="number"
                min="0"
                value={form.agencyFees}
                onChange={(e) => setForm({ ...form, agencyFees: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Interview & HR Time Cost" htmlFor="rc-interview">
              <input
                id="rc-interview"
                type="number"
                min="0"
                value={form.interviewTimeCost}
                onChange={(e) => setForm({ ...form, interviewTimeCost: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Assessments & Bg Checks" htmlFor="rc-bg">
              <input
                id="rc-bg"
                type="number"
                min="0"
                value={form.assessmentsBgCheck}
                onChange={(e) => setForm({ ...form, assessmentsBgCheck: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Onboarding & Training" htmlFor="rc-onboard">
              <input
                id="rc-onboard"
                type="number"
                min="0"
                value={form.onboardingTraining}
                onChange={(e) => setForm({ ...form, onboardingTraining: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Relocation / Signing Bonus" htmlFor="rc-reloc">
              <input
                id="rc-reloc"
                type="number"
                min="0"
                value={form.relocationBonus}
                onChange={(e) => setForm({ ...form, relocationBonus: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Other Hiring Costs" htmlFor="rc-other" className="sm:col-span-2">
              <input
                id="rc-other"
                type="number"
                min="0"
                value={form.otherExpenses}
                onChange={(e) => setForm({ ...form, otherExpenses: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          </div>
        </div>

        {/* Analytics Output */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
              Cost Per Hire Breakdown
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-white hover:border-[#3157D5]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#16B8A6]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
              <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                Cost Per Hire (CPH)
              </p>
              <p className="text-3xl sm:text-4xl font-display font-extrabold text-[#3157D5] dark:text-[#7C9BFF] tabular-nums mt-1 break-all">
                {fmt(costPerHire)}
              </p>
              <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1.5 tabular-nums">
                Averaged across {hires} {hires === 1 ? 'hire' : 'hires'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
              <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                Total Recruitment Spend
              </p>
              <p className="text-3xl sm:text-4xl font-display font-extrabold text-[#101B3D] dark:text-white tabular-nums mt-1 break-all">
                {fmt(totalCost)}
              </p>
              <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1.5">
                Combined internal + external costs
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MetricCard
              label="External Costs"
              value={fmt(externalCost)}
              subtext={totalCost > 0 ? `${((externalCost / totalCost) * 100).toFixed(1)}% of spend` : '0%'}
              tone="purple"
            />
            <MetricCard
              label="Internal Costs"
              value={fmt(internalCost)}
              subtext={totalCost > 0 ? `${((internalCost / totalCost) * 100).toFixed(1)}% of spend` : '0%'}
              tone="teal"
            />
          </div>

          {/* Itemized Share Bars */}
          <div className="space-y-3 pt-1">
            <p className="text-xs font-bold text-[#101B3D] dark:text-white">Expense Distribution</p>
            {items.map((item) => {
              const pct = totalCost > 0 ? (item.amount / totalCost) * 100 : 0;
              return (
                <div key={item.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-[#172033] dark:text-slate-200 font-medium truncate">
                      {item.label}{' '}
                      <span className="text-[#68738A] dark:text-slate-400">· {item.type}</span>
                    </span>
                    <span className="font-mono font-semibold text-[#101B3D] dark:text-white tabular-nums shrink-0">
                      {fmt(item.amount)} ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: item.type === 'External' ? '#3157D5' : '#16B8A6',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ToolPageShell>
  );
}
