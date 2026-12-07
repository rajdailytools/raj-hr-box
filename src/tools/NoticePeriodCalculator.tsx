import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard, formatReadableDate, getTodayIso } from '../utils/exportUtils';

type DurationUnit = 'days' | 'weeks' | 'months';

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function NoticePeriodCalculator() {
  const tool = getToolBySlug('notice-period-calculator')!;
  const [resignationDate, setResignationDate] = useState(getTodayIso());
  const [duration, setDuration] = useState('60');
  const [unit, setUnit] = useState<DurationUnit>('days');
  const [includeSubmissionDay, setIncludeSubmissionDay] = useState(true);
  const [buyoutDays, setBuyoutDays] = useState('0');
  const [adjustWeekendToFriday, setAdjustWeekendToFriday] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePreset = (days: number) => {
    setDuration(String(days));
    setUnit('days');
  };

  const handleReset = () => {
    setResignationDate(getTodayIso());
    setDuration('60');
    setUnit('days');
    setIncludeSubmissionDay(true);
    setBuyoutDays('0');
    setAdjustWeekendToFriday(false);
  };

  const result = useMemo(() => {
    const durNum = parseInt(duration, 10);
    const buyoutNum = Math.max(0, parseInt(buyoutDays, 10) || 0);
    if (!resignationDate || Number.isNaN(durNum) || durNum <= 0) return null;

    const start = new Date(resignationDate + 'T00:00:00');
    if (Number.isNaN(start.getTime())) return null;

    const end = new Date(start);
    if (unit === 'days') {
      end.setDate(end.getDate() + durNum - (includeSubmissionDay ? 1 : 0));
    } else if (unit === 'weeks') {
      end.setDate(end.getDate() + durNum * 7 - (includeSubmissionDay ? 1 : 0));
    } else {
      end.setMonth(end.getMonth() + durNum);
      if (includeSubmissionDay) end.setDate(end.getDate() - 1);
    }

    if (buyoutNum > 0) {
      end.setDate(end.getDate() - buyoutNum);
    }

    if (end < start) {
      end.setTime(start.getTime());
    }

    let weekendAdjusted = false;
    if (adjustWeekendToFriday) {
      const dow = end.getDay();
      if (dow === 6) {
        end.setDate(end.getDate() - 1);
        weekendAdjusted = true;
      } else if (dow === 0) {
        end.setDate(end.getDate() - 2);
        weekendAdjusted = true;
      }
    }

    const totalCalendarDays =
      Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);

    // Count Mon-Fri business days in period
    let weekdays = 0;
    const cursor = new Date(start);
    let guard = 0;
    while (cursor <= end && guard < 2000) {
      guard++;
      const dow = cursor.getDay();
      if (dow !== 0 && dow !== 6) weekdays++;
      cursor.setDate(cursor.getDate() + 1);
    }

    const handoverDate = new Date(end);
    handoverDate.setDate(Math.max(start.getDate(), handoverDate.getDate() - Math.min(7, Math.floor(totalCalendarDays / 3))));

    return {
      endDateIso: toIsoDate(end),
      endWeekday: end.toLocaleDateString('en-US', { weekday: 'long' }),
      totalCalendarDays,
      weekdays,
      weekendDays: totalCalendarDays - weekdays,
      weekendAdjusted,
      handoverIso: toIsoDate(handoverDate < start ? start : handoverDate),
    };
  }, [resignationDate, duration, unit, includeSubmissionDay, buyoutDays, adjustWeekendToFriday]);

  const handleCopy = async () => {
    if (!result) return;
    const text = [
      'Notice Period Calculation Summary',
      `Resignation Submission Date: ${formatReadableDate(resignationDate)}`,
      `Contractual Notice: ${duration} ${unit}`,
      parseInt(buyoutDays, 10) > 0 ? `Buyout / Waived Days: ${buyoutDays} days` : null,
      `Calculated Last Working Day: ${formatReadableDate(result.endDateIso)} (${result.endWeekday})`,
      `Total Notice Span: ${result.totalCalendarDays} calendar days (${result.weekdays} weekdays)`,
    ]
      .filter(Boolean)
      .join('\n');

    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Notice Period Inputs</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <Field label="Resignation Submission Date" htmlFor="np-date" required>
            <input
              id="np-date"
              type="date"
              value={resignationDate}
              onChange={(e) => setResignationDate(e.target.value)}
              className={inputClass}
            />
          </Field>

          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">
              Quick Presets
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 60, 90].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handlePreset(d)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-colors tabular-nums ${
                    unit === 'days' && duration === String(d)
                      ? 'bg-[#3157D5] text-white border-[#3157D5]'
                      : 'bg-[#F7F8FC] dark:bg-[#0C1224] text-[#68738A] dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#3157D5]'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Notice Duration" htmlFor="np-dur" required>
              <input
                id="np-dur"
                type="number"
                min="1"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Unit" htmlFor="np-unit">
              <select
                id="np-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as DurationUnit)}
                className={inputClass}
              >
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </Field>
          </div>

          <Field
            label="Buyout / Approved Leave Adjustment (Days)"
            htmlFor="np-buyout"
            hint="Optional days deducted from the notice period"
          >
            <input
              id="np-buyout"
              type="number"
              min="0"
              value={buyoutDays}
              onChange={(e) => setBuyoutDays(e.target.value)}
              className={`${inputClass} tabular-nums`}
            />
          </Field>

          <div className="space-y-2.5 pt-1">
            <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSubmissionDay}
                onChange={(e) => setIncludeSubmissionDay(e.target.checked)}
                className="w-4 h-4 accent-[#3157D5]"
              />
              Count resignation submission day as Day 1
            </label>
            <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={adjustWeekendToFriday}
                onChange={(e) => setAdjustWeekendToFriday(e.target.checked)}
                className="w-4 h-4 accent-[#3157D5]"
              />
              Move weekend end date to previous Friday
            </label>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
              Last Working Day Summary
            </h2>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!result}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Summary'}
            </button>
          </div>

          {result ? (
            <>
              <div className="p-6 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                  Calculated Last Working Day
                </p>
                <p className="text-2xl sm:text-4xl font-display font-extrabold text-[#3157D5] dark:text-[#7C9BFF] mt-1">
                  {formatReadableDate(result.endDateIso)}
                </p>
                <p className="text-sm font-semibold text-[#101B3D] dark:text-slate-200 mt-1.5">
                  {result.endWeekday}
                  {result.weekendAdjusted ? ' · Adjusted from weekend to Friday' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <MetricCard
                  label="Calendar Days"
                  value={String(result.totalCalendarDays)}
                  subtext="Total notice span"
                  tone="primary"
                />
                <MetricCard
                  label="Weekdays (Mon–Fri)"
                  value={String(result.weekdays)}
                  subtext="Working business days"
                  tone="teal"
                />
                <MetricCard
                  label="Weekend Days"
                  value={String(result.weekendDays)}
                  subtext="Saturdays & Sundays"
                  tone="purple"
                />
              </div>

              {/* Offboarding Milestones */}
              <div className="p-4 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <p className="text-xs font-bold text-[#101B3D] dark:text-white">
                  Suggested Offboarding Timeline
                </p>
                <ul className="space-y-2 text-xs text-[#68738A] dark:text-slate-300">
                  <li className="flex justify-between gap-2">
                    <span>Resignation Submitted</span>
                    <span className="font-mono font-medium text-[#172033] dark:text-white">
                      {formatReadableDate(resignationDate)}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span>Final Handover &amp; Knowledge Transfer Check</span>
                    <span className="font-mono font-medium text-[#172033] dark:text-white">
                      {formatReadableDate(result.handoverIso)}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span>Asset Return, Exit Interview &amp; Relieving</span>
                    <span className="font-mono font-medium text-[#3157D5] dark:text-[#7C9BFF]">
                      {formatReadableDate(result.endDateIso)}
                    </span>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <p className="text-sm text-[#68738A] dark:text-slate-400">
              Enter a valid resignation date and positive notice duration to calculate your Last Working Day.
            </p>
          )}
        </div>
      </div>
    </ToolPageShell>
  );
}
