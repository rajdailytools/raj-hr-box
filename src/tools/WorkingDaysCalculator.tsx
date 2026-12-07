import { useMemo, useState } from 'react';
import { AlertCircle, Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { addDaysIso, copyTextToClipboard, formatReadableDate, getTodayIso } from '../utils/exportUtils';

interface HolidayItem {
  id: string;
  date: string;
  name: string;
}

const WEEKDAYS = [
  { dayIndex: 0, short: 'Sun', full: 'Sunday' },
  { dayIndex: 1, short: 'Mon', full: 'Monday' },
  { dayIndex: 2, short: 'Tue', full: 'Tuesday' },
  { dayIndex: 3, short: 'Wed', full: 'Wednesday' },
  { dayIndex: 4, short: 'Thu', full: 'Thursday' },
  { dayIndex: 5, short: 'Fri', full: 'Friday' },
  { dayIndex: 6, short: 'Sat', full: 'Saturday' },
];

export function WorkingDaysCalculator() {
  const tool = getToolBySlug('working-days-calculator')!;
  const today = getTodayIso();
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(addDaysIso(today, 29));
  const [includeEndDate, setIncludeEndDate] = useState(true);
  const [weekendDays, setWeekendDays] = useState<number[]>([0, 6]); // Sun & Sat
  const [holidays, setHolidays] = useState<HolidayItem[]>([]);
  const [newHolidayDate, setNewHolidayDate] = useState(addDaysIso(today, 10));
  const [newHolidayName, setNewHolidayName] = useState('Public Holiday');
  const [copied, setCopied] = useState(false);

  const toggleWeekend = (dayIndex: number) => {
    setWeekendDays((prev) =>
      prev.includes(dayIndex) ? prev.filter((d) => d !== dayIndex) : [...prev, dayIndex]
    );
  };

  const handleAddHoliday = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHolidayDate) return;
    if (holidays.some((h) => h.date === newHolidayDate)) return;
    setHolidays((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        date: newHolidayDate,
        name: newHolidayName.trim() || 'Holiday',
      },
    ]);
  };

  const handleRemoveHoliday = (id: string) => {
    setHolidays((prev) => prev.filter((h) => h.id !== id));
  };

  const handleReset = () => {
    const t = getTodayIso();
    setStartDate(t);
    setEndDate(addDaysIso(t, 29));
    setIncludeEndDate(true);
    setWeekendDays([0, 6]);
    setHolidays([]);
  };

  const result = useMemo(() => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
    if (end < start) return { error: 'End date must be on or after the start date.' };

    const limitDate = new Date(end);
    if (!includeEndDate) {
      limitDate.setDate(limitDate.getDate() - 1);
    }

    const holidaySet = new Set(holidays.map((h) => h.date));
    let totalCalendarDays = 0;
    let weekendCount = 0;
    let weekdayHolidayCount = 0;
    let workingDays = 0;

    const cursor = new Date(start);
    // Cap safeguard at 15 years to protect browser loop
    let guard = 0;
    while (cursor <= limitDate && guard < 5500) {
      guard++;
      totalCalendarDays++;
      const iso = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(
        cursor.getDate()
      ).padStart(2, '0')}`;
      const isWeekend = weekendDays.includes(cursor.getDay());
      const isHoliday = holidaySet.has(iso);

      if (isWeekend) {
        weekendCount++;
      } else if (isHoliday) {
        weekdayHolidayCount++;
      } else {
        workingDays++;
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    return {
      error: null,
      totalCalendarDays,
      weekendCount,
      weekdayHolidayCount,
      workingDays,
      estimatedHours: workingDays * 8,
    };
  }, [startDate, endDate, includeEndDate, weekendDays, holidays]);

  const handleCopy = async () => {
    if (!result || result.error) return;
    const weekendNames = WEEKDAYS.filter((w) => weekendDays.includes(w.dayIndex))
      .map((w) => w.full)
      .join(', ');
    const summary = [
      'Working Days Calculation Summary',
      `Range: ${formatReadableDate(startDate)} to ${formatReadableDate(endDate)} (${includeEndDate ? 'Inclusive' : 'Exclusive of end date'})`,
      `Selected Weekends: ${weekendNames || 'None'}`,
      `Total Calendar Days: ${result.totalCalendarDays}`,
      `Net Working Days: ${result.workingDays}`,
      `Weekend Days Excluded: ${result.weekendCount}`,
      `Weekday Holidays Excluded: ${result.weekdayHolidayCount}`,
      `Estimated Standard Hours (8h/day): ${result.estimatedHours} hrs`,
    ].join('\n');

    const ok = await copyTextToClipboard(summary);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls */}
        <div className="lg:col-span-6 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Date &amp; Schedule Settings</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Start Date" htmlFor="wd-start" required>
              <input
                id="wd-start"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="End Date" htmlFor="wd-end" required>
              <input
                id="wd-end"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              checked={includeEndDate}
              onChange={(e) => setIncludeEndDate(e.target.checked)}
              className="w-4 h-4 accent-[#3157D5]"
            />
            Include end date in total calculation
          </label>

          {/* Weekend Selection */}
          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-2">
              Select Weekend / Non-Working Days
            </p>
            <div className="grid grid-cols-7 gap-1.5">
              {WEEKDAYS.map((day) => {
                const selected = weekendDays.includes(day.dayIndex);
                return (
                  <button
                    key={day.dayIndex}
                    type="button"
                    onClick={() => toggleWeekend(day.dayIndex)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      selected
                        ? 'bg-[#3157D5] text-white border-[#3157D5]'
                        : 'bg-[#F7F8FC] dark:bg-[#0C1224] text-[#68738A] dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#3157D5]'
                    }`}
                    aria-pressed={selected}
                    title={`Toggle ${day.full} as weekend`}
                  >
                    {day.short}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Public Holidays */}
          <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200">
              Exclude Public / Company Holidays (Optional)
            </p>
            <form onSubmit={handleAddHoliday} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="date"
                value={newHolidayDate}
                onChange={(e) => setNewHolidayDate(e.target.value)}
                aria-label="Holiday date"
                className={`${inputClass} sm:col-span-5`}
              />
              <input
                type="text"
                value={newHolidayName}
                onChange={(e) => setNewHolidayName(e.target.value)}
                placeholder="Holiday name"
                aria-label="Holiday name"
                className={`${inputClass} sm:col-span-5`}
              />
              <button
                type="submit"
                className="sm:col-span-2 h-11 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </form>

            {holidays.length > 0 && (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F7F8FC] dark:bg-[#0C1224]">
                {holidays.map((h) => (
                  <li key={h.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="font-semibold text-[#101B3D] dark:text-white">{h.name}</span>
                      <span className="text-[#68738A] dark:text-slate-400 ml-2 font-mono">
                        {formatReadableDate(h.date)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveHoliday(h.id)}
                      className="p-1 text-[#68738A] hover:text-rose-600"
                      aria-label={`Remove ${h.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Calculation Summary</h2>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!result || Boolean(result.error)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Summary'}
            </button>
          </div>

          {result?.error ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs sm:text-sm text-rose-700 dark:text-rose-300"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{result.error}</span>
            </div>
          ) : result ? (
            <>
              <div className="p-5 rounded-2xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Net Working Days</p>
                <p className="text-4xl sm:text-5xl font-display font-extrabold text-[#3157D5] dark:text-[#7C9BFF] tabular-nums mt-1">
                  {result.workingDays}
                </p>
                <p className="text-xs text-[#68738A] dark:text-slate-400 mt-2">
                  {formatReadableDate(startDate)} – {formatReadableDate(endDate)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <MetricCard
                  label="Total Calendar Days"
                  value={String(result.totalCalendarDays)}
                  tone="default"
                />
                <MetricCard
                  label="Weekend Days Excluded"
                  value={String(result.weekendCount)}
                  tone="purple"
                />
                <MetricCard
                  label="Holidays Excluded"
                  value={String(result.weekdayHolidayCount)}
                  subtext="Non-weekend holidays"
                  tone="amber"
                />
                <MetricCard
                  label="Standard Work Hours"
                  value={`${result.estimatedHours}h`}
                  subtext="Based on 8 hrs / day"
                  tone="teal"
                />
              </div>
            </>
          ) : null}
        </div>
      </div>
    </ToolPageShell>
  );
}
