import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { addDaysIso, formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  employeeName: 'Rohan Mehta',
  employeeId: 'EMP-1042',
  designation: 'Senior Business Analyst',
  department: 'Strategy & Operations',
  companyName: 'Apex Meridian Solutions',
  managerName: 'Priya Nair',
  managerTitle: 'Operations Manager',
  leaveType: 'Casual Leave',
  startDate: addDaysIso(getTodayIso(), 3),
  endDate: addDaysIso(getTodayIso(), 5),
  reason: 'attending a close family function out of town',
  handoverColleague: 'Vikram Rao',
  contactPhone: '+91 98765 43210',
  applicationDate: getTodayIso(),
};

export function LeaveApplicationGenerator() {
  const tool = getToolBySlug('leave-application-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const totalLeaveDays = useMemo(() => {
    if (!form.startDate || !form.endDate) return 0;
    const start = new Date(form.startDate + 'T00:00:00');
    const end = new Date(form.endDate + 'T00:00:00');
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return diff > 0 ? diff : 0;
  }, [form.startDate, form.endDate]);

  const resumeDate = useMemo(() => {
    if (!form.endDate) return '[Resume Date]';
    return formatReadableDate(addDaysIso(form.endDate, 1));
  }, [form.endDate]);

  const generatedLetter = useMemo(() => {
    const dayLabel = totalLeaveDays === 1 ? '1 day' : `${totalLeaveDays || '[X]'} days`;
    const dateRange =
      form.startDate === form.endDate
        ? formatReadableDate(form.startDate)
        : `${formatReadableDate(form.startDate)} to ${formatReadableDate(form.endDate)}`;

    return `Date: ${formatReadableDate(form.applicationDate)}

To,
${form.managerName || '[Manager Name]'}
${form.managerTitle || '[Manager Title]'}
${form.companyName || '[Company Name]'}

Subject: Application for ${form.leaveType} (${dateRange})

Dear ${form.managerName || 'Sir/Madam'},

I am writing to formally request ${form.leaveType.toLowerCase()} for ${dayLabel}, from ${dateRange}, due to ${form.reason || '[reason for leave]'}. I plan to resume my regular duties on ${resumeDate}.

${
  form.handoverColleague
    ? `To ensure uninterrupted workflow during my absence, I have briefed ${form.handoverColleague}, who will assist with any urgent deliverables and ongoing tasks.`
    : 'I will ensure all my priority tasks and deliverables are up to date prior to my leave.'
}

${
  form.contactPhone
    ? `Should any urgent matter require my attention, I will remain reachable by phone at ${form.contactPhone}.`
    : 'I will check messages periodically for any urgent operational queries.'
}

I kindly request you to approve my leave application. Thank you for your time and understanding.

Sincerely,

${form.employeeName || '[Employee Name]'}
${form.designation || '[Designation]'}${form.department ? ` · ${form.department}` : ''}
${form.employeeId ? `Employee ID: ${form.employeeId}` : ''}`.trim();
  }, [form, totalLeaveDays, resumeDate]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Leave Request Details</h2>
            <button
              type="button"
              onClick={() => setForm(DEFAULT_FORM)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Employee Name" htmlFor="la-emp" required>
              <input
                id="la-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="la-id">
              <input
                id="la-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="la-role">
              <input
                id="la-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="la-dept">
              <input
                id="la-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Manager Name" htmlFor="la-mgr" required>
              <input
                id="la-mgr"
                type="text"
                value={form.managerName}
                onChange={(e) => setForm({ ...form, managerName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Manager Title" htmlFor="la-mgr-title">
              <input
                id="la-mgr-title"
                type="text"
                value={form.managerTitle}
                onChange={(e) => setForm({ ...form, managerTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Name" htmlFor="la-company">
              <input
                id="la-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Leave Type" htmlFor="la-type">
              <select
                id="la-type"
                value={form.leaveType}
                onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
                className={inputClass}
              >
                <option value="Casual Leave">Casual Leave</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Annual / Earned Leave">Annual / Earned Leave</option>
                <option value="Emergency Leave">Emergency Leave</option>
                <option value="Maternity / Paternity Leave">Maternity / Paternity Leave</option>
                <option value="Unpaid Leave">Unpaid Leave</option>
              </select>
            </Field>
            <Field label="Leave Start Date" htmlFor="la-start" required>
              <input
                id="la-start"
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Leave End Date" htmlFor="la-end" required>
              <input
                id="la-end"
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          <p className="text-xs font-medium text-[#3157D5] dark:text-[#7C9BFF] tabular-nums">
            Duration calculated: {totalLeaveDays > 0 ? `${totalLeaveDays} calendar day(s)` : 'Select an end date on or after start date'}
          </p>

          <Field label="Reason for Leave" htmlFor="la-reason" required>
            <textarea
              id="la-reason"
              rows={3}
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              placeholder="Briefly explain your reason for leave..."
              className={textareaClass}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Handover Colleague" htmlFor="la-handover">
              <input
                id="la-handover"
                type="text"
                value={form.handoverColleague}
                onChange={(e) => setForm({ ...form, handoverColleague: e.target.value })}
                placeholder="Optional colleague name"
                className={inputClass}
              />
            </Field>
            <Field label="Emergency Contact Phone" htmlFor="la-phone">
              <input
                id="la-phone"
                type="tel"
                value={form.contactPhone}
                onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
                placeholder="Optional phone"
                className={inputClass}
              />
            </Field>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle="Leave Application"
            companyName={form.companyName}
            generatedContent={generatedLetter}
            fileNameBase={`leave-application-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
