import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  mode: 'hr-confirmation' as 'hr-confirmation' | 'employee-report',
  companyName: 'Horizon Systems Pvt. Ltd.',
  companyAddress: '4th Floor, Tech Park One, Bengaluru 560103',
  referenceNumber: 'HSPL/HR/JN/2026/084',
  letterDate: getTodayIso(),
  employeeName: 'Karthik Verma',
  employeeId: 'HS-2094',
  designation: 'Frontend Engineer',
  department: 'Product Engineering',
  joiningDate: getTodayIso(),
  reportingTime: '09:30 AM',
  reportingManager: 'Sonal Gupta (Engineering Manager)',
  workLocation: 'Bengaluru Head Office',
  documentsNote: 'Government-issued photo ID, educational certificates, PAN/tax ID, and previous relieving letter (if applicable).',
  hrSignatory: 'Nikhil Rao',
  hrTitle: 'Head of Human Resources',
};

export function EmployeeJoiningLetterGenerator() {
  const tool = getToolBySlug('employee-joining-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const generatedLetter = useMemo(() => {
    if (form.mode === 'employee-report') {
      return `Date: ${formatReadableDate(form.letterDate)}

To,
${form.hrSignatory || 'The Human Resources Department'}
${form.hrTitle || 'Human Resources'}
${form.companyName || '[Company Name]'}
${form.companyAddress || ''}

Subject: Formal Joining Report – ${form.designation || '[Designation]'}

Dear ${form.hrSignatory || 'Sir/Madam'},

With reference to the employment offer issued by ${form.companyName || '[Company Name]'}, I am pleased to formally report for duty as ${form.designation || '[Designation]'} in the ${form.department || '[Department]'} department effective ${formatReadableDate(form.joiningDate)} at ${form.workLocation || '[Office Location]'}.

I will be reporting to ${form.reportingManager || '[Reporting Manager]'} and have submitted the required onboarding documentation for HR verification and payroll activation.

I look forward to contributing to the team and upholding the organization's standards and policies.

Sincerely,

${form.employeeName || '[Employee Name]'}
${form.designation || '[Designation]'}
${form.employeeId ? `Employee ID: ${form.employeeId}` : ''}`.trim();
    }

    return `Date: ${formatReadableDate(form.letterDate)}

To,
${form.employeeName || '[Employee Name]'}
${form.employeeId ? `Employee ID: ${form.employeeId}` : ''}

Subject: Employee Joining Confirmation & Onboarding Instructions

Dear ${form.employeeName || '[Employee Name]'},

We are delighted to welcome you to ${form.companyName || '[Company Name]'}! This letter formally confirms your joining as ${form.designation || '[Designation]'} in the ${form.department || '[Department]'} department.

Joining Details:
• Date of Joining: ${formatReadableDate(form.joiningDate)}
• Reporting Time: ${form.reportingTime || '09:30 AM'}
• Work Location: ${form.workLocation || '[Office Location]'}
• Reporting Manager: ${form.reportingManager || '[Reporting Manager]'}

Onboarding Checklist:
Please bring or submit copies of the following documents during your orientation session:
${form.documentsNote || 'Standard identity and employment verification records.'}

We are excited to have you on board and wish you a rewarding and successful journey with us.

Warm regards,

${form.hrSignatory || '[Authorized Signatory]'}
${form.hrTitle || 'Human Resources'}
${form.companyName || '[Company Name]'}

Employee Acknowledgment:
I confirm that I have joined duty on ${formatReadableDate(form.joiningDate)}.
Signature: _________________________   Date: _______________`.trim();
  }, [form]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Joining Letter Details</h2>
            <button
              type="button"
              onClick={() => setForm(DEFAULT_FORM)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Mode Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setForm({ ...form, mode: 'hr-confirmation' })}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors ${
                form.mode === 'hr-confirmation'
                  ? 'bg-[#3157D5] text-white'
                  : 'text-[#68738A] dark:text-slate-300'
              }`}
            >
              HR Confirmation
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, mode: 'employee-report' })}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors ${
                form.mode === 'employee-report'
                  ? 'bg-[#3157D5] text-white'
                  : 'text-[#68738A] dark:text-slate-300'
              }`}
            >
              Employee Report
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Company Name" htmlFor="jl-company" required>
              <input
                id="jl-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="jl-ref">
              <input
                id="jl-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Address" htmlFor="jl-addr" className="sm:col-span-2">
              <input
                id="jl-addr"
                type="text"
                value={form.companyAddress}
                onChange={(e) => setForm({ ...form, companyAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Full Name" htmlFor="jl-emp" required>
              <input
                id="jl-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="jl-id">
              <input
                id="jl-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="jl-role" required>
              <input
                id="jl-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="jl-dept">
              <input
                id="jl-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Joining Date" htmlFor="jl-join" required>
              <input
                id="jl-join"
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reporting Time" htmlFor="jl-time">
              <input
                id="jl-time"
                type="text"
                value={form.reportingTime}
                onChange={(e) => setForm({ ...form, reportingTime: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reporting Manager" htmlFor="jl-mgr" className="sm:col-span-2">
              <input
                id="jl-mgr"
                type="text"
                value={form.reportingManager}
                onChange={(e) => setForm({ ...form, reportingManager: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Work Location" htmlFor="jl-loc" className="sm:col-span-2">
              <input
                id="jl-loc"
                type="text"
                value={form.workLocation}
                onChange={(e) => setForm({ ...form, workLocation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="HR Signatory Name" htmlFor="jl-sig">
              <input
                id="jl-sig"
                type="text"
                value={form.hrSignatory}
                onChange={(e) => setForm({ ...form, hrSignatory: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Title" htmlFor="jl-sig-title">
              <input
                id="jl-sig-title"
                type="text"
                value={form.hrTitle}
                onChange={(e) => setForm({ ...form, hrTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          {form.mode === 'hr-confirmation' && (
            <Field label="Onboarding Documents Note" htmlFor="jl-docs">
              <textarea
                id="jl-docs"
                rows={3}
                value={form.documentsNote}
                onChange={(e) => setForm({ ...form, documentsNote: e.target.value })}
                className={textareaClass}
              />
            </Field>
          )}
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle={form.mode === 'hr-confirmation' ? 'Employee Joining Letter' : 'Employee Joining Report'}
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`joining-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
