import { useMemo, useState } from 'react';
import { Check, Copy, Download, Plus, RotateCcw, Search, Trash2 } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, MetricCard } from '../components/FormFields';
import { copyTextToClipboard, downloadCsv, generateCsvContent } from '../utils/exportUtils';

interface EmployeeRecord {
  id: string;
  empCode: string;
  fullName: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  joiningDate: string;
  status: 'Active' | 'Probation' | 'On Leave' | 'Inactive';
}

const SAMPLE_EMPLOYEES: EmployeeRecord[] = [
  {
    id: '1',
    empCode: 'EMP-1001',
    fullName: 'Aarav Kulkarni',
    department: 'Engineering',
    designation: 'Lead Software Engineer',
    email: 'aarav.k@company.example',
    phone: '+91 98110 22301',
    joiningDate: '2023-04-10',
    status: 'Active',
  },
  {
    id: '2',
    empCode: 'EMP-1002',
    fullName: 'Meera Nair',
    department: 'People Operations',
    designation: 'HR Generalist',
    email: 'meera.n@company.example',
    phone: '+91 98110 22302',
    joiningDate: '2024-01-15',
    status: 'Active',
  },
  {
    id: '3',
    empCode: 'EMP-1003',
    fullName: 'Rohan Deshmukh',
    department: 'Finance',
    designation: 'Senior Financial Analyst',
    email: 'rohan.d@company.example',
    phone: '+91 98110 22303',
    joiningDate: '2022-09-01',
    status: 'On Leave',
  },
  {
    id: '4',
    empCode: 'EMP-1004',
    fullName: 'Neha Verma',
    department: 'Marketing',
    designation: 'Growth Marketing Specialist',
    email: 'neha.v@company.example',
    phone: '+91 98110 22304',
    joiningDate: '2026-01-08',
    status: 'Probation',
  },
];

const EMPTY_NEW_FORM: Omit<EmployeeRecord, 'id'> = {
  empCode: '',
  fullName: '',
  department: '',
  designation: '',
  email: '',
  phone: '',
  joiningDate: '',
  status: 'Active',
};

const CSV_HEADERS = [
  'Employee ID',
  'Full Name',
  'Department',
  'Designation',
  'Email',
  'Phone',
  'Joining Date',
  'Status',
];

export function EmployeeDatabaseTemplate() {
  const tool = getToolBySlug('employee-database-template')!;
  const [records, setRecords] = useState<EmployeeRecord[]>(SAMPLE_EMPLOYEES);
  const [newRow, setNewRow] = useState<Omit<EmployeeRecord, 'id'>>(EMPTY_NEW_FORM);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [copied, setCopied] = useState(false);

  const departments = useMemo(() => {
    const set = new Set(records.map((r) => r.department).filter(Boolean));
    return ['All', ...Array.from(set).sort()];
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesDept = deptFilter === 'All' || rec.department === deptFilter;
      const matchesSearch =
        !q ||
        rec.fullName.toLowerCase().includes(q) ||
        rec.empCode.toLowerCase().includes(q) ||
        rec.department.toLowerCase().includes(q) ||
        rec.designation.toLowerCase().includes(q) ||
        rec.email.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [records, searchQuery, deptFilter]);

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRow.fullName.trim() || !newRow.empCode.trim()) {
      setError('Please enter at least an Employee ID and Full Name.');
      return;
    }
    setError('');
    setRecords((prev) => [
      ...prev,
      {
        ...newRow,
        id: String(Date.now()) + Math.random().toString(36).slice(2, 6),
        empCode: newRow.empCode.trim(),
        fullName: newRow.fullName.trim(),
        department: newRow.department.trim() || 'General',
        designation: newRow.designation.trim() || 'Staff Member',
      },
    ]);
    setNewRow(EMPTY_NEW_FORM);
  };

  const handleCellChange = <K extends keyof EmployeeRecord>(
    id: string,
    field: K,
    value: EmployeeRecord[K]
  ) => {
    setRecords((prev) => prev.map((rec) => (rec.id === id ? { ...rec, [field]: value } : rec)));
  };

  const handleDeleteRow = (id: string) => {
    setRecords((prev) => prev.filter((rec) => rec.id !== id));
  };

  const buildRows = () =>
    records.map((r) => [
      r.empCode,
      r.fullName,
      r.department,
      r.designation,
      r.email,
      r.phone,
      r.joiningDate,
      r.status,
    ]);

  const handleDownloadCsv = () => {
    downloadCsv(CSV_HEADERS, buildRows(), 'rajhrbox-employee-database.csv');
  };

  const handleCopyCsv = async () => {
    const csv = generateCsvContent(CSV_HEADERS, buildRows());
    const ok = await copyTextToClipboard(csv);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const activeCount = records.filter((r) => r.status === 'Active').length;
  const probationCount = records.filter((r) => r.status === 'Probation').length;
  const deptCount = new Set(records.map((r) => r.department).filter(Boolean)).size;

  return (
    <ToolPageShell tool={tool}>
      <div className="space-y-6">
        {/* Live Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="Total Employees" value={String(records.length)} tone="primary" />
          <MetricCard label="Active Staff" value={String(activeCount)} tone="teal" />
          <MetricCard label="Departments" value={String(deptCount)} tone="purple" />
          <MetricCard label="In Probation" value={String(probationCount)} />
        </div>

        {/* Add Employee Form */}
        <form
          onSubmit={handleAddRecord}
          className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Add Employee Record</h2>
            <div className="flex items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setRecords(SAMPLE_EMPLOYEES)}
                className="inline-flex items-center gap-1 text-[#3157D5] dark:text-[#7C9BFF] font-medium hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Load Sample Data
              </button>
              <button
                type="button"
                onClick={() => setRecords([])}
                className="text-rose-600 dark:text-rose-400 font-medium hover:underline"
              >
                Clear All Rows
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Field label="Employee ID" htmlFor="db-code" required>
              <input
                id="db-code"
                type="text"
                value={newRow.empCode}
                onChange={(e) => setNewRow({ ...newRow, empCode: e.target.value })}
                placeholder="e.g. EMP-1005"
                className={inputClass}
              />
            </Field>
            <Field label="Full Name" htmlFor="db-name" required>
              <input
                id="db-name"
                type="text"
                value={newRow.fullName}
                onChange={(e) => setNewRow({ ...newRow, fullName: e.target.value })}
                placeholder="e.g. Priya Sharma"
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="db-dept">
              <input
                id="db-dept"
                type="text"
                value={newRow.department}
                onChange={(e) => setNewRow({ ...newRow, department: e.target.value })}
                placeholder="e.g. Operations"
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="db-role">
              <input
                id="db-role"
                type="text"
                value={newRow.designation}
                onChange={(e) => setNewRow({ ...newRow, designation: e.target.value })}
                placeholder="e.g. Operations Analyst"
                className={inputClass}
              />
            </Field>
            <Field label="Email Address" htmlFor="db-email">
              <input
                id="db-email"
                type="email"
                value={newRow.email}
                onChange={(e) => setNewRow({ ...newRow, email: e.target.value })}
                placeholder="priya@company.com"
                className={inputClass}
              />
            </Field>
            <Field label="Phone" htmlFor="db-phone">
              <input
                id="db-phone"
                type="tel"
                value={newRow.phone}
                onChange={(e) => setNewRow({ ...newRow, phone: e.target.value })}
                placeholder="+91 98765 00000"
                className={inputClass}
              />
            </Field>
            <Field label="Joining Date" htmlFor="db-join">
              <input
                id="db-join"
                type="date"
                value={newRow.joiningDate}
                onChange={(e) => setNewRow({ ...newRow, joiningDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Status" htmlFor="db-status">
              <select
                id="db-status"
                value={newRow.status}
                onChange={(e) =>
                  setNewRow({ ...newRow, status: e.target.value as EmployeeRecord['status'] })
                }
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Probation">Probation</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </Field>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Employee Row
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCsv}
                disabled={records.length === 0}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#172033] dark:text-slate-200 hover:border-[#3157D5] disabled:opacity-50"
              >
                {copied ? <Check className="w-4 h-4 text-[#16B8A6]" /> : <Copy className="w-4 h-4" />}
                {copied ? 'CSV Copied' : 'Copy CSV'}
              </button>
              <button
                type="button"
                onClick={handleDownloadCsv}
                disabled={records.length === 0}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#16B8A6] hover:bg-[#119C8D] text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                <Download className="w-4 h-4" />
                Export CSV ({records.length})
              </button>
            </div>
          </div>
        </form>

        {/* Interactive Database Table */}
        <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#68738A] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search records by name, ID, role, or email..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-sm text-[#172033] dark:text-white focus:border-[#3157D5] focus:outline-none"
                aria-label="Search employee records"
              />
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="db-dept-filter" className="text-xs font-medium text-[#68738A] dark:text-slate-400">
                Department:
              </label>
              <select
                id="db-dept-filter"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="h-10 px-3 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-xs font-medium text-[#172033] dark:text-white focus:border-[#3157D5] focus:outline-none"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredRecords.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-semibold text-[#101B3D] dark:text-white">
                {records.length === 0 ? 'Your employee database is empty' : 'No matching employees found'}
              </p>
              <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1">
                {records.length === 0
                  ? 'Add a record above or load the sample roster to get started.'
                  : 'Adjust your search keyword or department filter.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-[#F7F8FC] dark:bg-[#0C1224] border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-[#68738A] dark:text-slate-400">
                    <th className="py-3 px-3">Emp ID</th>
                    <th className="py-3 px-3">Full Name</th>
                    <th className="py-3 px-3">Department</th>
                    <th className="py-3 px-3">Designation</th>
                    <th className="py-3 px-3">Email</th>
                    <th className="py-3 px-3">Phone</th>
                    <th className="py-3 px-3">Joining Date</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-xs sm:text-sm">
                  {filteredRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#F7F8FC]/60 dark:hover:bg-[#0C1224]/40">
                      <td className="p-2">
                        <input
                          type="text"
                          value={rec.empCode}
                          onChange={(e) => handleCellChange(rec.id, 'empCode', e.target.value)}
                          aria-label="Employee ID"
                          className="w-24 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5] font-mono text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={rec.fullName}
                          onChange={(e) => handleCellChange(rec.id, 'fullName', e.target.value)}
                          aria-label="Full Name"
                          className="w-36 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5] font-medium"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={rec.department}
                          onChange={(e) => handleCellChange(rec.id, 'department', e.target.value)}
                          aria-label="Department"
                          className="w-32 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          value={rec.designation}
                          onChange={(e) => handleCellChange(rec.id, 'designation', e.target.value)}
                          aria-label="Designation"
                          className="w-40 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="email"
                          value={rec.email}
                          onChange={(e) => handleCellChange(rec.id, 'email', e.target.value)}
                          aria-label="Email"
                          className="w-44 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5]"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="tel"
                          value={rec.phone}
                          onChange={(e) => handleCellChange(rec.id, 'phone', e.target.value)}
                          aria-label="Phone"
                          className="w-36 px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5] tabular-nums"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="date"
                          value={rec.joiningDate}
                          onChange={(e) => handleCellChange(rec.id, 'joiningDate', e.target.value)}
                          aria-label="Joining Date"
                          className="px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] focus:bg-white dark:focus:bg-[#0C1224] border border-transparent focus:border-[#3157D5] tabular-nums text-xs"
                        />
                      </td>
                      <td className="p-2">
                        <select
                          value={rec.status}
                          onChange={(e) =>
                            handleCellChange(
                              rec.id,
                              'status',
                              e.target.value as EmployeeRecord['status']
                            )
                          }
                          aria-label="Status"
                          className="px-2 py-1.5 rounded-lg bg-transparent hover:bg-white dark:hover:bg-[#0C1224] border border-transparent focus:border-[#3157D5] text-xs font-medium"
                        >
                          <option value="Active">Active</option>
                          <option value="Probation">Probation</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </td>
                      <td className="p-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteRow(rec.id)}
                          className="p-2 rounded-lg text-[#68738A] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                          aria-label={`Remove ${rec.fullName}`}
                          title="Remove row"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </ToolPageShell>
  );
}
