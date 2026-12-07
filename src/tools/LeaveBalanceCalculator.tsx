import { useState } from 'react';
import { AlertCircle, Check, Copy, Download, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard, downloadCsv } from '../utils/exportUtils';

interface LeaveRow {
  id: string;
  name: string;
  allocated: number;
  carryForward: number;
  used: number;
  pending: number;
}

const DEFAULT_LEAVES: LeaveRow[] = [
  { id: '1', name: 'Annual / Earned Leave', allocated: 18, carryForward: 3, used: 6, pending: 2 },
  { id: '2', name: 'Sick Leave', allocated: 10, carryForward: 0, used: 2.5, pending: 0 },
  { id: '3', name: 'Casual Leave', allocated: 6, carryForward: 0, used: 3, pending: 0 },
  { id: '4', name: 'Compensatory Off', allocated: 2, carryForward: 0, used: 1, pending: 0 },
];

export function LeaveBalanceCalculator() {
  const tool = getToolBySlug('leave-balance-calculator')!;
  const [employeeName, setEmployeeName] = useState('');
  const [leaveYear, setLeaveYear] = useState('2026');
  const [rows, setRows] = useState<LeaveRow[]>(DEFAULT_LEAVES);
  const [newLeaveName, setNewLeaveName] = useState('');
  const [copied, setCopied] = useState(false);

  const updateRow = (id: string, field: keyof Omit<LeaveRow, 'id'>, value: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === 'name') return { ...row, name: value };
        const parsed = parseFloat(value);
        return { ...row, [field]: Number.isNaN(parsed) ? 0 : Math.max(0, parsed) };
      })
    );
  };

  const handleAddType = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLeaveName.trim();
    if (!trimmed) return;
    setRows((prev) => [
      ...prev,
      { id: String(Date.now()), name: trimmed, allocated: 5, carryForward: 0, used: 0, pending: 0 },
    ]);
    setNewLeaveName('');
  };

  const handleDeleteRow = (id: string) => {
    setRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleReset = () => {
    setEmployeeName('');
    setLeaveYear('2026');
    setRows(DEFAULT_LEAVES);
  };

  const totals = rows.reduce(
    (acc, r) => {
      const entitlement = r.allocated + r.carryForward;
      const available = entitlement - r.used - r.pending;
      return {
        entitlement: acc.entitlement + entitlement,
        used: acc.used + r.used,
        pending: acc.pending + r.pending,
        available: acc.available + available,
      };
    },
    { entitlement: 0, used: 0, pending: 0, available: 0 }
  );

  const utilizationPct =
    totals.entitlement > 0 ? Math.min(100, (totals.used / totals.entitlement) * 100) : 0;

  const handleExportCsv = () => {
    const headers = [
      'Leave Type',
      'Allocated',
      'Carry Forward',
      'Total Entitlement',
      'Used',
      'Pending',
      'Available Balance',
    ];
    const data = rows.map((r) => {
      const ent = r.allocated + r.carryForward;
      const avail = ent - r.used - r.pending;
      return [r.name, r.allocated, r.carryForward, ent, r.used, r.pending, avail];
    });
    downloadCsv(headers, data, `leave-balance-${leaveYear || 'report'}.csv`);
  };

  const handleCopy = async () => {
    const lines = [
      `Leave Balance Statement (${leaveYear || 'Year'})`,
      employeeName ? `Employee: ${employeeName}` : null,
      '',
      ...rows.map((r) => {
        const ent = r.allocated + r.carryForward;
        const avail = ent - r.used - r.pending;
        return `• ${r.name}: ${avail.toFixed(1)} available (Entitlement: ${ent}, Used: ${r.used}, Pending: ${r.pending})`;
      }),
      '',
      `Total Entitlement: ${totals.entitlement.toFixed(1)} days`,
      `Total Used: ${totals.used.toFixed(1)} days`,
      `Total Pending: ${totals.pending.toFixed(1)} days`,
      `Net Available Balance: ${totals.available.toFixed(1)} days`,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const ok = await copyTextToClipboard(lines);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="space-y-6">
        {/* Top Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            label="Total Entitlement"
            value={`${totals.entitlement.toFixed(1)} d`}
            subtext="Allocated + carry forward"
            tone="default"
          />
          <MetricCard
            label="Leaves Used"
            value={`${totals.used.toFixed(1)} d`}
            subtext={`${utilizationPct.toFixed(1)}% utilized`}
            tone="purple"
          />
          <MetricCard
            label="Pending Approval"
            value={`${totals.pending.toFixed(1)} d`}
            subtext="Awaiting confirmation"
            tone="amber"
          />
          <MetricCard
            label="Net Available Balance"
            value={`${totals.available.toFixed(1)} d`}
            subtext={totals.available < 0 ? 'Overdrawn balance' : 'Ready to schedule'}
            tone={totals.available < 0 ? 'rose' : 'teal'}
          />
        </div>

        {/* Employee Meta + Actions */}
        <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-800">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 max-w-xl">
              <Field label="Employee Name (Optional)" htmlFor="lb-emp">
                <input
                  id="lb-emp"
                  type="text"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  placeholder="e.g. Anjali Verma"
                  className={inputClass}
                />
              </Field>
              <Field label="Leave Year / Period" htmlFor="lb-year">
                <input
                  id="lb-year"
                  type="text"
                  value={leaveYear}
                  onChange={(e) => setLeaveYear(e.target.value)}
                  placeholder="e.g. FY 2026"
                  className={inputClass}
                />
              </Field>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-[#68738A] dark:text-slate-300 hover:border-[#3157D5]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-white hover:border-[#3157D5]"
              >
                {copied ? <Check className="w-4 h-4 text-[#16B8A6]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy Statement'}
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={rows.length === 0}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Download CSV
              </button>
            </div>
          </div>

          {/* Interactive Ledger Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="bg-[#F7F8FC] dark:bg-[#0C1224] border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-[#68738A] dark:text-slate-400">
                  <th className="py-3 px-3">Leave Type</th>
                  <th className="py-3 px-3 text-right">Allocated</th>
                  <th className="py-3 px-3 text-right">Carry Forward</th>
                  <th className="py-3 px-3 text-right">Used</th>
                  <th className="py-3 px-3 text-right">Pending</th>
                  <th className="py-3 px-3 text-right">Available</th>
                  <th className="py-3 px-3 text-right">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-sm">
                {rows.map((row) => {
                  const entitlement = row.allocated + row.carryForward;
                  const available = entitlement - row.used - row.pending;
                  const isOverdrawn = available < 0;
                  return (
                    <tr key={row.id} className="hover:bg-[#F7F8FC]/60 dark:hover:bg-[#0C1224]/40">
                      <td className="p-2.5">
                        <input
                          type="text"
                          value={row.name}
                          onChange={(e) => updateRow(row.id, 'name', e.target.value)}
                          aria-label="Leave category name"
                          className="w-full min-w-[160px] px-2.5 py-1.5 rounded-lg bg-transparent border border-transparent hover:border-slate-200 dark:hover:border-slate-700 focus:border-[#3157D5] focus:bg-white dark:focus:bg-[#0C1224] font-medium"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={row.allocated}
                          onChange={(e) => updateRow(row.id, 'allocated', e.target.value)}
                          aria-label={`${row.name} allocated`}
                          className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-right tabular-nums"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={row.carryForward}
                          onChange={(e) => updateRow(row.id, 'carryForward', e.target.value)}
                          aria-label={`${row.name} carry forward`}
                          className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-right tabular-nums"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={row.used}
                          onChange={(e) => updateRow(row.id, 'used', e.target.value)}
                          aria-label={`${row.name} used`}
                          className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-right tabular-nums"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <input
                          type="number"
                          min="0"
                          step="0.5"
                          value={row.pending}
                          onChange={(e) => updateRow(row.id, 'pending', e.target.value)}
                          aria-label={`${row.name} pending`}
                          className="w-20 px-2.5 py-1.5 rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-right tabular-nums"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5 font-mono font-bold tabular-nums">
                          {isOverdrawn && <AlertCircle className="w-4 h-4 text-rose-500" aria-hidden="true" />}
                          <span
                            className={
                              isOverdrawn
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-[#0E9F8E] dark:text-[#2DD4BF]'
                            }
                          >
                            {available.toFixed(1)} d
                          </span>
                        </div>
                        {isOverdrawn && (
                          <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">
                            Overdrawn
                          </p>
                        )}
                      </td>
                      <td className="p-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(row.id)}
                          className="p-2 rounded-lg text-[#68738A] hover:text-rose-600"
                          aria-label={`Remove ${row.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Add Custom Leave Type */}
          <form onSubmit={handleAddType} className="flex flex-wrap items-center gap-3 pt-2">
            <input
              type="text"
              value={newLeaveName}
              onChange={(e) => setNewLeaveName(e.target.value)}
              placeholder="Add custom leave type (e.g. Bereavement Leave, Study Leave)"
              aria-label="New leave type name"
              className={`${inputClass} flex-1 min-w-[240px] max-w-md`}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl bg-[#101B3D] dark:bg-[#3157D5] hover:opacity-90 text-white text-xs font-semibold transition-opacity"
            >
              <Plus className="w-4 h-4" />
              Add Leave Type
            </button>
          </form>
        </div>
      </div>
    </ToolPageShell>
  );
}
