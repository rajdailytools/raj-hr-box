import { useMemo, useState } from 'react';
import { Download, Plus, Printer, RefreshCw, RotateCcw, Trash2 } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass } from '../components/FormFields';
import { downloadCsv, formatReadableDate, getTodayIso } from '../utils/exportUtils';

interface ShiftDef {
  code: string;
  label: string;
  hours: string;
}

interface StaffMember {
  id: string;
  name: string;
  role: string;
  assignments: string[]; // 7 days Mon..Sun shift codes
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DEFAULT_SHIFTS: ShiftDef[] = [
  { code: 'M', label: 'Morning', hours: '08:00–16:00' },
  { code: 'E', label: 'Evening', hours: '14:00–22:00' },
  { code: 'N', label: 'Night', hours: '22:00–06:00' },
  { code: 'OFF', label: 'Day Off', hours: 'Rest' },
];

const DEFAULT_STAFF: StaffMember[] = [
  { id: '1', name: 'Aarav Sharma', role: 'Support Lead', assignments: ['M', 'M', 'M', 'M', 'M', 'OFF', 'OFF'] },
  { id: '2', name: 'Priya Menon', role: 'Operations Specialist', assignments: ['E', 'E', 'E', 'E', 'E', 'OFF', 'OFF'] },
  { id: '3', name: 'Rohan Verma', role: 'Support Specialist', assignments: ['OFF', 'M', 'M', 'E', 'E', 'M', 'M'] },
  { id: '4', name: 'Neha Kulkarni', role: 'Night Desk Analyst', assignments: ['N', 'N', 'OFF', 'OFF', 'N', 'N', 'N'] },
  { id: '5', name: 'Vikram Patel', role: 'Support Specialist', assignments: ['M', 'OFF', 'OFF', 'M', 'E', 'E', 'E'] },
];

export function ShiftScheduleGenerator() {
  const tool = getToolBySlug('shift-schedule-generator')!;
  const [scheduleTitle, setScheduleTitle] = useState('Customer Operations Weekly Roster');
  const [weekStart, setWeekStart] = useState(getTodayIso());
  const [shifts, setShifts] = useState<ShiftDef[]>(DEFAULT_SHIFTS);
  const [staff, setStaff] = useState<StaffMember[]>(DEFAULT_STAFF);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const updateShiftDef = (index: number, field: 'label' | 'hours', value: string) => {
    setShifts((prev) => prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setStaff((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: newName.trim(),
        role: newRole.trim() || 'Team Member',
        assignments: ['M', 'M', 'M', 'M', 'M', 'OFF', 'OFF'],
      },
    ]);
    setNewName('');
    setNewRole('');
  };

  const handleRemoveEmployee = (id: string) => {
    setStaff((prev) => prev.filter((emp) => emp.id !== id));
  };

  const handleCellChange = (empId: string, dayIdx: number, code: string) => {
    setStaff((prev) =>
      prev.map((emp) => {
        if (emp.id !== empId) return emp;
        const next = [...emp.assignments];
        next[dayIdx] = code;
        return { ...emp, assignments: next };
      })
    );
  };

  const handleAutoGenerate = () => {
    const workingShiftCodes = shifts.filter((s) => s.code !== 'OFF').map((s) => s.code);
    if (workingShiftCodes.length === 0) return;

    setStaff((prev) =>
      prev.map((emp, empIndex) => {
        const primaryShift = workingShiftCodes[empIndex % workingShiftCodes.length];
        const offStart = (empIndex * 2) % 7;
        const offDays = new Set([offStart, (offStart + 1) % 7]);
        const assignments = DAYS.map((_, dayIdx) => (offDays.has(dayIdx) ? 'OFF' : primaryShift));
        return { ...emp, assignments };
      })
    );
  };

  const handleReset = () => {
    setScheduleTitle('Customer Operations Weekly Roster');
    setWeekStart(getTodayIso());
    setShifts(DEFAULT_SHIFTS);
    setStaff(DEFAULT_STAFF);
  };

  const coverageByDay = useMemo(() => {
    return DAYS.map((_, dayIdx) => {
      const counts: Record<string, number> = {};
      for (const s of shifts) counts[s.code] = 0;
      for (const emp of staff) {
        const code = emp.assignments[dayIdx] || 'OFF';
        counts[code] = (counts[code] || 0) + 1;
      }
      return counts;
    });
  }, [staff, shifts]);

  const getShiftLabel = (code: string) => {
    const found = shifts.find((s) => s.code === code);
    return found ? `${found.label} (${found.hours})` : code;
  };

  const handleExportCsv = () => {
    const headers = ['Employee', 'Role', ...DAYS, 'Working Days'];
    const rows = staff.map((emp) => {
      const workDays = emp.assignments.filter((c) => c !== 'OFF').length;
      return [emp.name, emp.role, ...emp.assignments.map(getShiftLabel), workDays];
    });
    downloadCsv(headers, rows, `shift-schedule-${weekStart || 'weekly'}.csv`);
  };

  const shiftCellTone = (code: string) => {
    switch (code) {
      case 'M':
        return 'bg-[#3157D5]/10 text-[#1F42B5] dark:bg-[#3157D5]/25 dark:text-[#9AB3FF] border-[#3157D5]/25';
      case 'E':
        return 'bg-[#7655D9]/10 text-[#5B3BC0] dark:bg-[#7655D9]/25 dark:text-[#C5B3FF] border-[#7655D9]/25';
      case 'N':
        return 'bg-[#101B3D]/10 text-[#101B3D] dark:bg-slate-700/70 dark:text-slate-100 border-slate-300 dark:border-slate-600';
      default:
        return 'bg-slate-100 text-[#68738A] dark:bg-[#0C1224] dark:text-slate-400 border-slate-200 dark:border-slate-800';
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="space-y-6">
        {/* Top Controls Panel */}
        <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 no-print">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">
              Schedule Setup &amp; Shift Definitions
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAutoGenerate}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#7655D9] hover:bg-[#6442C9] text-white text-xs font-semibold transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Auto-Balance Rotation
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-[#68738A] dark:text-slate-300 hover:border-[#3157D5]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Schedule / Department Title" htmlFor="sh-title">
              <input
                id="sh-title"
                type="text"
                value={scheduleTitle}
                onChange={(e) => setScheduleTitle(e.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Week Starting Date" htmlFor="sh-start">
              <input
                id="sh-start"
                type="date"
                value={weekStart}
                onChange={(e) => setWeekStart(e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>

          {/* Shift Definitions */}
          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-2">
              Customize Shift Labels &amp; Hours
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {shifts.map((s, idx) => (
                <div
                  key={s.code}
                  className="p-3 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#3157D5] dark:text-[#7C9BFF]">
                      Code: {s.code}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={s.label}
                    onChange={(e) => updateShiftDef(idx, 'label', e.target.value)}
                    aria-label={`${s.code} shift label`}
                    className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#131C35] border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={s.hours}
                    onChange={(e) => updateShiftDef(idx, 'hours', e.target.value)}
                    aria-label={`${s.code} shift hours`}
                    className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#131C35] border border-slate-200 dark:border-slate-700 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Add Employee to Roster */}
          <form onSubmit={handleAddEmployee} className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Employee full name"
              aria-label="Employee name"
              className={`${inputClass} sm:col-span-5`}
            />
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="Role / Position"
              aria-label="Employee role"
              className={`${inputClass} sm:col-span-4`}
            />
            <button
              type="submit"
              className="sm:col-span-3 h-11 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add to Roster
            </button>
          </form>
        </div>

        {/* Printable Weekly Shift Matrix */}
        <div
          id="printable-document"
          className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden"
        >
          <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
                {scheduleTitle || 'Weekly Shift Schedule'}
              </h2>
              <p className="text-xs text-[#68738A] dark:text-slate-400">
                Week starting {formatReadableDate(weekStart)} · {staff.length} employees scheduled
              </p>
            </div>
            <div className="flex items-center gap-2 no-print">
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={staff.length === 0}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#16B8A6] hover:bg-[#119C8D] text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / PDF
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#F7F8FC] dark:bg-[#0C1224] border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-[#68738A] dark:text-slate-400">
                  <th className="py-3 px-4">Employee</th>
                  {DAYS.map((day) => (
                    <th key={day} className="py-3 px-2 text-center">
                      {day}
                    </th>
                  ))}
                  <th className="py-3 px-3 text-right">Work Days</th>
                  <th className="py-3 px-3 text-right no-print">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs">
                {staff.map((emp) => {
                  const workDays = emp.assignments.filter((c) => c !== 'OFF').length;
                  return (
                    <tr key={emp.id}>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-[#101B3D] dark:text-white text-sm">{emp.name}</p>
                        <p className="text-[11px] text-[#68738A] dark:text-slate-400">{emp.role}</p>
                      </td>
                      {DAYS.map((day, dayIdx) => {
                        const code = emp.assignments[dayIdx] || 'OFF';
                        return (
                          <td key={day} className="p-1.5 text-center">
                            <select
                              value={code}
                              onChange={(e) => handleCellChange(emp.id, dayIdx, e.target.value)}
                              aria-label={`${emp.name} ${day} shift`}
                              className={`w-full py-2 px-1.5 rounded-lg border text-xs font-semibold text-center cursor-pointer focus:outline-none ${shiftCellTone(
                                code
                              )}`}
                            >
                              {shifts.map((s) => (
                                <option key={s.code} value={s.code}>
                                  {s.label}
                                </option>
                              ))}
                            </select>
                          </td>
                        );
                      })}
                      <td className="py-3 px-3 text-right font-mono font-semibold text-[#101B3D] dark:text-white tabular-nums">
                        {workDays}/7
                      </td>
                      <td className="py-3 px-3 text-right no-print">
                        <button
                          type="button"
                          onClick={() => handleRemoveEmployee(emp.id)}
                          className="p-1.5 text-[#68738A] hover:text-rose-600"
                          aria-label={`Remove ${emp.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-[#F7F8FC] dark:bg-[#0C1224] border-t border-slate-200 dark:border-slate-800 text-[11px]">
                  <td className="py-3 px-4 font-semibold text-[#101B3D] dark:text-white">
                    Daily Shift Coverage
                  </td>
                  {DAYS.map((day, idx) => (
                    <td key={day} className="py-2.5 px-2 text-center font-mono text-[#68738A] dark:text-slate-400 tabular-nums">
                      {shifts
                        .filter((s) => s.code !== 'OFF')
                        .map((s) => `${s.code}:${coverageByDay[idx][s.code] || 0}`)
                        .join(' ')}
                    </td>
                  ))}
                  <td className="py-3 px-3" />
                  <td className="py-3 px-3 no-print" />
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Shift Legend */}
          <div className="px-5 py-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap gap-4 text-xs text-[#68738A] dark:text-slate-400">
            {shifts.map((s) => (
              <span key={s.code}>
                <strong className="text-[#101B3D] dark:text-slate-200">{s.label}</strong> ({s.code}): {s.hours}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ToolPageShell>
  );
}
