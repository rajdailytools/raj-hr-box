import { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard } from '../utils/exportUtils';

interface AttendanceInput {
  employeeName: string;
  periodLabel: string;
  totalWorkingDays: string;
  daysPresent: string;
  halfDays: string;
  targetPercent: string;
}

const DEFAULT_INPUT: AttendanceInput = {
  employeeName: '',
  periodLabel: 'Current Month',
  totalWorkingDays: '22',
  daysPresent: '19',
  halfDays: '2',
  targetPercent: '85',
};

export function EmployeeAttendanceCalculator() {
  const tool = getToolBySlug('employee-attendance-calculator')!;
  const [form, setForm] = useState<AttendanceInput>(DEFAULT_INPUT);
  const [copied, setCopied] = useState(false);

  const totalDays = parseFloat(form.totalWorkingDays) || 0;
  const presentDays = parseFloat(form.daysPresent) || 0;
  const halfDays = parseFloat(form.halfDays) || 0;
  const target = parseFloat(form.targetPercent) || 0;

  const effectivePresent = presentDays + halfDays * 0.5;
  const isInvalid =
    totalDays <= 0 ||
    presentDays < 0 ||
    halfDays < 0 ||
    effectivePresent > totalDays ||
    target < 0 ||
    target > 100;

  const percentage = !isInvalid ? (effectivePresent / totalDays) * 100 : 0;
  const daysAbsent = !isInvalid ? Math.max(0, totalDays - effectivePresent) : 0;
  const targetDaysRequired = !isInvalid ? (target / 100) * totalDays : 0;
  const variancePercent = !isInvalid ? percentage - target : 0;
  const meetsTarget = !isInvalid && percentage >= target;

  const handleReset = () => setForm(DEFAULT_INPUT);

  const handleCopySummary = async () => {
    if (isInvalid) return;
    const summary = [
      `Employee Attendance Summary (${form.periodLabel || 'Period'})`,
      form.employeeName ? `Employee: ${form.employeeName}` : null,
      `Total Working Days: ${totalDays}`,
      `Full Days Present: ${presentDays}`,
      `Half Days Attended: ${halfDays} (${(halfDays * 0.5).toFixed(1)} effective days)`,
      `Effective Days Present: ${effectivePresent.toFixed(1)}`,
      `Days Absent: ${daysAbsent.toFixed(1)}`,
      `Attendance Percentage: ${percentage.toFixed(2)}%`,
      `Policy Target: ${target}% (${meetsTarget ? 'Meets Policy' : 'Below Policy'})`,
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
        {/* Form Card */}
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Attendance Inputs</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5] dark:text-slate-400"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Employee Name (Optional)" htmlFor="att-name">
              <input
                id="att-name"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                placeholder="e.g. Kabir Singh"
                className={inputClass}
              />
            </Field>
            <Field label="Period Label" htmlFor="att-period">
              <input
                id="att-period"
                type="text"
                value={form.periodLabel}
                onChange={(e) => setForm({ ...form, periodLabel: e.target.value })}
                placeholder="e.g. April 2026"
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Total Working Days" htmlFor="att-total" required hint="Scheduled workdays excluding weekends & holidays">
            <input
              id="att-total"
              type="number"
              min="1"
              step="0.5"
              value={form.totalWorkingDays}
              onChange={(e) => setForm({ ...form, totalWorkingDays: e.target.value })}
              className={`${inputClass} tabular-nums`}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Full Days Present" htmlFor="att-present" required>
              <input
                id="att-present"
                type="number"
                min="0"
                step="0.5"
                value={form.daysPresent}
                onChange={(e) => setForm({ ...form, daysPresent: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Half Days Attended" htmlFor="att-half" hint="Counts as 0.5 day each">
              <input
                id="att-half"
                type="number"
                min="0"
                step="1"
                value={form.halfDays}
                onChange={(e) => setForm({ ...form, halfDays: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
          </div>

          <Field label="Minimum Attendance Target (%)" htmlFor="att-target">
            <input
              id="att-target"
              type="number"
              min="0"
              max="100"
              step="1"
              value={form.targetPercent}
              onChange={(e) => setForm({ ...form, targetPercent: e.target.value })}
              className={`${inputClass} tabular-nums`}
            />
          </Field>

          {isInvalid && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Please enter valid positive numbers where effective days present ({effectivePresent.toFixed(1)}) do not exceed total working days ({totalDays}).
              </span>
            </div>
          )}
        </div>

        {/* Results Card */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
                Attendance Result
              </h2>
              <p className="text-xs text-[#68738A] dark:text-slate-400">
                {form.employeeName ? `${form.employeeName} · ` : ''}
                {form.periodLabel || 'Evaluation Period'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopySummary}
              disabled={isInvalid}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Summary Copied' : 'Copy Report'}
            </button>
          </div>

          {!isInvalid ? (
            <>
              {/* Hero Metric & Progress */}
              <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                      Calculated Attendance Rate
                    </p>
                    <p className="text-4xl sm:text-5xl font-display font-extrabold text-[#3157D5] dark:text-[#7C9BFF] tabular-nums mt-1">
                      {percentage.toFixed(2)}%
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                    {meetsTarget ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-[#16B8A6]" aria-hidden="true" />
                        <span className="text-[#0E9F8E] dark:text-[#2DD4BF]">
                          Meets {target}% Target (+{variancePercent.toFixed(2)}%)
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-5 h-5 text-amber-500" aria-hidden="true" />
                        <span className="text-amber-700 dark:text-amber-400">
                          Below {target}% Target ({variancePercent.toFixed(2)}%)
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-5">
                  <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(0, percentage))}%`,
                        backgroundColor: meetsTarget ? '#16B8A6' : '#F59E0B',
                      }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-[#68738A] dark:text-slate-400 tabular-nums">
                    <span>0%</span>
                    <span>Target: {target}% ({targetDaysRequired.toFixed(1)} days)</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>

              {/* Breakdown Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricCard
                  label="Effective Days Present"
                  value={effectivePresent.toFixed(1)}
                  subtext={`${presentDays} full + ${halfDays} half`}
                  tone="teal"
                />
                <MetricCard
                  label="Days Absent"
                  value={daysAbsent.toFixed(1)}
                  subtext={`Out of ${totalDays} working days`}
                  tone={daysAbsent > 0 ? 'amber' : 'default'}
                />
                <MetricCard
                  label="Required for Target"
                  value={targetDaysRequired.toFixed(1)}
                  subtext={`Minimum days for ${target}%`}
                  tone="purple"
                />
              </div>
            </>
          ) : (
            <div className="py-10 text-center text-sm text-[#68738A] dark:text-slate-400">
              Adjust the inputs on the left to calculate a valid attendance report.
            </div>
          )}
        </div>
      </div>
    </ToolPageShell>
  );
}
