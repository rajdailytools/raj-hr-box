import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { addDaysIso, formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  warningLevel: 'First Written Warning',
  issueCategory: 'Attendance & Punctuality',
  companyName: 'Meridian Retail Logistics Pvt. Ltd.',
  companyAddress: 'Plot 24, Sector 18, Noida 201301',
  referenceNumber: 'MRL/HR/WN/2026/041',
  issueDate: getTodayIso(),
  employeeName: 'Deepak Rao',
  employeeId: 'MRL-0542',
  designation: 'Warehouse Coordinator',
  department: 'Fulfillment Operations',
  incidentDate: addDaysIso(getTodayIso(), -3),
  incidentSummary:
    'Unscheduled absence without prior notification on three separate shifts within the last 21 calendar days, despite an informal verbal reminder from your team supervisor.',
  correctiveAction:
    'Adhere strictly to scheduled shift timings and inform your reporting manager at least 4 hours in advance in case of emergencies, logging all leave requests in advance as per the attendance policy.',
  reviewDate: addDaysIso(getTodayIso(), 30),
  signatoryName: 'Anil Kapoor',
  signatoryTitle: 'HR Compliance Manager',
};

export function WarningLetterGenerator() {
  const tool = getToolBySlug('warning-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const generatedLetter = useMemo(() => {
    const escalationNote =
      form.warningLevel === 'Final Written Warning'
        ? 'Please treat this notice with utmost seriousness. Any further recurrence or failure to demonstrate sustained improvement may lead to further disciplinary action, up to and including termination of employment.'
        : 'Failure to demonstrate consistent improvement or any recurrence of similar policy violations may result in further progressive disciplinary action in accordance with company HR policy.';

    return `Date: ${formatReadableDate(form.issueDate)}
CONFIDENTIAL – HUMAN RESOURCES RECORD

To,
${form.employeeName || '[Employee Full Name]'}
Employee ID: ${form.employeeId || '[Employee ID]'}
${form.designation || '[Designation]'} · ${form.department || '[Department]'}

Subject: ${form.warningLevel} – ${form.issueCategory}

Dear ${form.employeeName || '[Employee Name]'},

This letter serves as a formal ${form.warningLevel.toLowerCase()} regarding concerns observed in the area of ${form.issueCategory.toLowerCase()} (most recent incident dated ${formatReadableDate(form.incidentDate)}).

Summary of Observed Concern:
${form.incidentSummary || '[Enter objective details of the incident and applicable company policy.]'}

Expected Corrective Action:
To resolve this matter constructively, you are expected to implement the following corrective measures immediately:
${form.correctiveAction || '[Enter clear, measurable steps required for improvement.]'}

Performance / Conduct Review:
Your progress will be reviewed with your reporting manager on or around ${formatReadableDate(form.reviewDate)}. Our goal is to support you in meeting the expectations of your role and maintaining a professional workplace environment.

${escalationNote}

A copy of this warning letter will be placed in your employee personnel file. If you have questions or require support to address these expectations, please reach out to Human Resources.

Sincerely,

${form.signatoryName || '[Authorized Signatory]'}
${form.signatoryTitle || 'Human Resources'}
${form.companyName || '[Company Name]'}

------------------------------------------------------------------
EMPLOYEE ACKNOWLEDGMENT OF RECEIPT

I acknowledge receipt of this ${form.warningLevel.toLowerCase()}. I understand that my signature confirms receipt of this document and that I may submit a written response to Human Resources if desired.

Employee Signature: _______________________   Date: _______________`.trim();
  }, [form]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Warning Notice Details</h2>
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
            <Field label="Warning Level" htmlFor="wl-level">
              <select
                id="wl-level"
                value={form.warningLevel}
                onChange={(e) => setForm({ ...form, warningLevel: e.target.value })}
                className={inputClass}
              >
                <option value="First Written Warning">First Written Warning</option>
                <option value="Second Written Warning">Second Written Warning</option>
                <option value="Final Written Warning">Final Written Warning</option>
              </select>
            </Field>
            <Field label="Issue Category" htmlFor="wl-cat">
              <select
                id="wl-cat"
                value={form.issueCategory}
                onChange={(e) => setForm({ ...form, issueCategory: e.target.value })}
                className={inputClass}
              >
                <option value="Attendance & Punctuality">Attendance &amp; Punctuality</option>
                <option value="Performance Standards">Performance Standards</option>
                <option value="Company Policy Violation">Company Policy Violation</option>
                <option value="Workplace Conduct">Workplace Conduct</option>
                <option value="Safety Compliance">Safety Compliance</option>
              </select>
            </Field>
            <Field label="Company Name" htmlFor="wl-company" required>
              <input
                id="wl-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="wl-ref">
              <input
                id="wl-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Name" htmlFor="wl-emp" required>
              <input
                id="wl-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="wl-id">
              <input
                id="wl-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="wl-role">
              <input
                id="wl-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="wl-dept">
              <input
                id="wl-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Incident Date" htmlFor="wl-inc-date">
              <input
                id="wl-inc-date"
                type="date"
                value={form.incidentDate}
                onChange={(e) => setForm({ ...form, incidentDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Follow-Up Review Date" htmlFor="wl-rev-date">
              <input
                id="wl-rev-date"
                type="date"
                value={form.reviewDate}
                onChange={(e) => setForm({ ...form, reviewDate: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          <Field label="Factual Incident Summary" htmlFor="wl-summary" required>
            <textarea
              id="wl-summary"
              rows={3}
              value={form.incidentSummary}
              onChange={(e) => setForm({ ...form, incidentSummary: e.target.value })}
              className={textareaClass}
            />
          </Field>

          <Field label="Expected Corrective Action" htmlFor="wl-action" required>
            <textarea
              id="wl-action"
              rows={3}
              value={form.correctiveAction}
              onChange={(e) => setForm({ ...form, correctiveAction: e.target.value })}
              className={textareaClass}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Signatory Name" htmlFor="wl-sig">
              <input
                id="wl-sig"
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Title" htmlFor="wl-sig-title">
              <input
                id="wl-sig-title"
                type="text"
                value={form.signatoryTitle}
                onChange={(e) => setForm({ ...form, signatoryTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle={form.warningLevel}
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`warning-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
