import { useState } from 'react';
import { AlertCircle, Check, Copy, RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard } from '../utils/exportUtils';

type PeriodType = 'monthly' | 'quarterly' | 'semi-annual' | 'annual';

const PERIOD_MULTIPLIER: Record<PeriodType, { label: string; factor: number }> = {
  monthly: { label: 'Monthly', factor: 12 },
  quarterly: { label: 'Quarterly', factor: 4 },
  'semi-annual': { label: 'Semi-Annual', factor: 2 },
  annual: { label: 'Annual', factor: 1 },
};

export function EmployeeTurnoverCalculator() {
  const tool = getToolBySlug('employee-turnover-calculator')!;
  const [period, setPeriod] = useState<PeriodType>('quarterly');
  const [headcountMode, setHeadcountMode] = useState<'start-end' | 'average'>('start-end');
  const [startHeadcount, setStartHeadcount] = useState('116');
  const [endHeadcount, setEndHeadcount] = useState('124');
  const [directAverage, setDirectAverage] = useState('120');
  const [voluntaryLeft, setVoluntaryLeft] = useState('5');
  const [involuntaryLeft, setInvoluntaryLeft] = useState('1');
  const [copied, setCopied] = useState(false);

  const avgEmployees =
    headcountMode === 'start-end'
      ? ((parseFloat(startHeadcount) || 0) + (parseFloat(endHeadcount) || 0)) / 2
      : parseFloat(directAverage) || 0;

  const vol = Math.max(0, parseFloat(voluntaryLeft) || 0);
  const invol = Math.max(0, parseFloat(involuntaryLeft) || 0);
  const totalLeft = vol + invol;

  const isInvalid = avgEmployees <= 0;
  const turnoverRate = !isInvalid ? (totalLeft / avgEmployees) * 100 : 0;
  const retentionRate = !isInvalid ? Math.max(0, 100 - turnoverRate) : 0;
  const voluntaryRate = !isInvalid ? (vol / avgEmployees) * 100 : 0;
  const involuntaryRate = !isInvalid ? (invol / avgEmployees) * 100 : 0;
  const annualizedRate = !isInvalid ? turnoverRate * PERIOD_MULTIPLIER[period].factor : 0;

  const handleReset = () => {
    setPeriod('quarterly');
    setHeadcountMode('start-end');
    setStartHeadcount('116');
    setEndHeadcount('124');
    setDirectAverage('120');
    setVoluntaryLeft('5');
    setInvoluntaryLeft('1');
  };

  const handleCopy = async () => {
    if (isInvalid) return;
    const summary = [
      `Employee Turnover Analytics (${PERIOD_MULTIPLIER[period].label})`,
      `Average Headcount: ${avgEmployees.toFixed(1)}`,
      `Total Employees Left: ${totalLeft} (Voluntary: ${vol}, Involuntary: ${invol})`,
      `Period Turnover Rate: ${turnoverRate.toFixed(2)}%`,
      `Retention Rate: ${retentionRate.toFixed(2)}%`,
      `Voluntary Turnover: ${voluntaryRate.toFixed(2)}% | Involuntary Turnover: ${involuntaryRate.toFixed(2)}%`,
      period !== 'annual' ? `Annualized Turnover Projection: ${annualizedRate.toFixed(2)}%` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const ok = await copyTextToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Headcount &amp; Exits</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <Field label="Reporting Period" htmlFor="et-period">
            <select
              id="et-period"
              value={period}
              onChange={(e) => setPeriod(e.target.value as PeriodType)}
              className={inputClass}
            >
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="semi-annual">Semi-Annual (6 Months)</option>
              <option value="annual">Annual (12 Months)</option>
            </select>
          </Field>

          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Headcount Input Method
            </p>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setHeadcountMode('start-end')}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                  headcountMode === 'start-end'
                    ? 'bg-[#3157D5] text-white'
                    : 'text-[#68738A] dark:text-slate-300'
                }`}
              >
                Start &amp; End Count
              </button>
              <button
                type="button"
                onClick={() => setHeadcountMode('average')}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                  headcountMode === 'average'
                    ? 'bg-[#3157D5] text-white'
                    : 'text-[#68738A] dark:text-slate-300'
                }`}
              >
                Direct Average
              </button>
            </div>
          </div>

          {headcountMode === 'start-end' ? (
            <div className="grid grid-cols-2 gap-4">
              <Field label="Starting Headcount" htmlFor="et-start" required>
                <input
                  id="et-start"
                  type="number"
                  min="0"
                  value={startHeadcount}
                  onChange={(e) => setStartHeadcount(e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
              </Field>
              <Field label="Ending Headcount" htmlFor="et-end" required>
                <input
                  id="et-end"
                  type="number"
                  min="0"
                  value={endHeadcount}
                  onChange={(e) => setEndHeadcount(e.target.value)}
                  className={`${inputClass} tabular-nums`}
                />
              </Field>
            </div>
          ) : (
            <Field label="Average Number of Employees" htmlFor="et-avg" required>
              <input
                id="et-avg"
                type="number"
                min="1"
                step="0.5"
                value={directAverage}
                onChange={(e) => setDirectAverage(e.target.value)}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          )}

          <div className="grid grid-cols-2 gap-4 pt-1">
            <Field label="Voluntary Exits" htmlFor="et-vol" hint="Resignations">
              <input
                id="et-vol"
                type="number"
                min="0"
                value={voluntaryLeft}
                onChange={(e) => setVoluntaryLeft(e.target.value)}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Involuntary Exits" htmlFor="et-invol" hint="Terminations / Layoffs">
              <input
                id="et-invol"
                type="number"
                min="0"
                value={involuntaryLeft}
                onChange={(e) => setInvoluntaryLeft(e.target.value)}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          </div>

          {isInvalid && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Average headcount must be greater than zero to compute turnover rate.</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
                Turnover &amp; Retention Analytics
              </h2>
              <p className="text-xs text-[#68738A] dark:text-slate-400">
                {PERIOD_MULTIPLIER[period].label} Period · Average Headcount: {avgEmployees.toFixed(1)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              disabled={isInvalid}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Analytics'}
            </button>
          </div>

          {!isInvalid ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
                  <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                    {PERIOD_MULTIPLIER[period].label} Turnover Rate
                  </p>
                  <p className="text-4xl font-display font-extrabold text-[#3157D5] dark:text-[#7C9BFF] tabular-nums mt-1">
                    {turnoverRate.toFixed(2)}%
                  </p>
                  <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1.5 tabular-nums">
                    {totalLeft} departures ÷ {avgEmployees.toFixed(1)} avg staff
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
                  <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                    Employee Retention Rate
                  </p>
                  <p className="text-4xl font-display font-extrabold text-[#0E9F8E] dark:text-[#2DD4BF] tabular-nums mt-1">
                    {retentionRate.toFixed(2)}%
                  </p>
                  <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1.5">
                    Retained workforce share
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricCard
                  label="Voluntary Turnover"
                  value={`${voluntaryRate.toFixed(2)}%`}
                  subtext={`${vol} employee(s)`}
                  tone="purple"
                />
                <MetricCard
                  label="Involuntary Turnover"
                  value={`${involuntaryRate.toFixed(2)}%`}
                  subtext={`${invol} employee(s)`}
                  tone="amber"
                />
                <MetricCard
                  label="Annualized Run Rate"
                  value={`${annualizedRate.toFixed(2)}%`}
                  subtext={period === 'annual' ? 'Full-year actual' : `Projected (×${PERIOD_MULTIPLIER[period].factor})`}
                  tone="default"
                />
              </div>

              {/* Voluntary vs Involuntary Split Bar */}
              {totalLeft > 0 && (
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-xs text-[#68738A] dark:text-slate-400 tabular-nums">
                    <span>Voluntary: {((vol / totalLeft) * 100).toFixed(1)}%</span>
                    <span>Involuntary: {((invol / totalLeft) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800">
                    <div
                      className="bg-[#7655D9] h-full transition-all"
                      style={{ width: `${(vol / totalLeft) * 100}%` }}
                    />
                    <div
                      className="bg-amber-500 h-full transition-all"
                      style={{ width: `${(invol / totalLeft) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </ToolPageShell>
  );
}
