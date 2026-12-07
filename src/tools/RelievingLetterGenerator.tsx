import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass } from '../components/FormFields';
import { addDaysIso, formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  companyName: 'Stratford FinTech Services Pvt. Ltd.',
  companyAddress: 'Tower C, Corporate Plaza, Pune 411014',
  referenceNumber: 'SFS/HR/REL/2026/208',
  issueDate: getTodayIso(),
  employeeName: 'Arjun Malhotra',
  employeeId: 'SFS-0891',
  designation: 'Product Analyst',
  department: 'Product Management',
  joiningDate: '2023-07-03',
  resignationDate: addDaysIso(getTodayIso(), -30),
  lastWorkingDay: getTodayIso(),
  includeClearanceClause: true,
  includeNdaReminder: true,
  signatoryName: 'Shalini Deshpande',
  signatoryTitle: 'People Operations Lead',
};

export function RelievingLetterGenerator() {
  const tool = getToolBySlug('relieving-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const generatedLetter = useMemo(() => {
    const clearancePara = form.includeClearanceClause
      ? '\nWe confirm that you have completed the exit clearance formalities, returned all company property and assets assigned to you, and that your full and final settlement has been processed in accordance with company payroll policy.\n'
      : '';

    const ndaPara = form.includeNdaReminder
      ? '\nPlease note that any continuing obligations regarding confidentiality, intellectual property, and non-disclosure outlined in your employment agreement remain in effect following your separation.\n'
      : '';

    return `Date: ${formatReadableDate(form.issueDate)}

To,
${form.employeeName || '[Employee Full Name]'}
Employee ID: ${form.employeeId || '[Employee ID]'}
${form.designation || '[Designation]'} · ${form.department || '[Department]'}

Subject: Relieving Letter

Dear ${form.employeeName || '[Employee Name]'},

With reference to your resignation submitted on ${formatReadableDate(form.resignationDate)}, we hereby accept your resignation and confirm that you are formally relieved from your duties as ${form.designation || '[Designation]'} at ${form.companyName || '[Company Name]'}, effective close of business on ${formatReadableDate(form.lastWorkingDay)}.

Employment Summary:
• Employee Name: ${form.employeeName || '[Employee Name]'}
• Employee ID: ${form.employeeId || '[Employee ID]'}
• Designation at Exit: ${form.designation || '[Designation]'}
• Department: ${form.department || '[Department]'}
• Date of Joining: ${formatReadableDate(form.joiningDate)}
• Last Working Day: ${formatReadableDate(form.lastWorkingDay)}
${clearancePara}${ndaPara}
We sincerely thank you for your valuable service and contributions during your association with ${form.companyName || '[Company Name]'}, and we wish you every success in your future career.

For ${form.companyName || '[Company Name]'},



${form.signatoryName || '[Authorized Signatory]'}
${form.signatoryTitle || 'Human Resources'}`.trim();
  }, [form]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Relieving Details</h2>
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
            <Field label="Company Name" htmlFor="rel-company" required>
              <input
                id="rel-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="rel-ref">
              <input
                id="rel-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Address" htmlFor="rel-addr" className="sm:col-span-2">
              <input
                id="rel-addr"
                type="text"
                value={form.companyAddress}
                onChange={(e) => setForm({ ...form, companyAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Full Name" htmlFor="rel-emp" required>
              <input
                id="rel-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="rel-id">
              <input
                id="rel-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="rel-role" required>
              <input
                id="rel-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="rel-dept">
              <input
                id="rel-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Joining Date" htmlFor="rel-join">
              <input
                id="rel-join"
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Resignation Date" htmlFor="rel-res">
              <input
                id="rel-res"
                type="date"
                value={form.resignationDate}
                onChange={(e) => setForm({ ...form, resignationDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Last Working Day" htmlFor="rel-lwd" required>
              <input
                id="rel-lwd"
                type="date"
                value={form.lastWorkingDay}
                onChange={(e) => setForm({ ...form, lastWorkingDay: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Issue Date" htmlFor="rel-issue">
              <input
                id="rel-issue"
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Name" htmlFor="rel-sig">
              <input
                id="rel-sig"
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Title" htmlFor="rel-sig-title">
              <input
                id="rel-sig-title"
                type="text"
                value={form.signatoryTitle}
                onChange={(e) => setForm({ ...form, signatoryTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="space-y-2.5 pt-2">
            <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeClearanceClause}
                onChange={(e) => setForm({ ...form, includeClearanceClause: e.target.checked })}
                className="w-4 h-4 rounded accent-[#3157D5]"
              />
              Include Asset Clearance &amp; Full-and-Final Settlement Clause
            </label>
            <label className="flex items-center gap-2.5 text-xs font-medium text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeNdaReminder}
                onChange={(e) => setForm({ ...form, includeNdaReminder: e.target.checked })}
                className="w-4 h-4 rounded accent-[#3157D5]"
              />
              Include Confidentiality / NDA Continuation Reminder
            </label>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle="Relieving Letter"
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`relieving-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
