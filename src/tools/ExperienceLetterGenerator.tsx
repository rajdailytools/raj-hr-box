import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  companyName: 'Crestline Advisory LLP',
  companyAddress: 'Suite 602, Financial District, Mumbai 400051',
  referenceNumber: 'CAL/HR/EXP/2026/114',
  issueDate: getTodayIso(),
  employeeName: 'Meera Joshi',
  pronounSet: 'she/her' as 'he/him' | 'she/her' | 'they/them',
  employeeId: 'CAL-0429',
  designation: 'Senior Accountant',
  department: 'Finance & Compliance',
  startDate: '2023-04-10',
  endDate: getTodayIso(),
  remarks:
    'During her tenure, she demonstrated strong analytical accuracy, managed monthly statutory reconciliations, and maintained a collaborative, dependable work ethic across cross-functional audits.',
  signatoryName: 'Vikramaditya Sen',
  signatoryTitle: 'Human Resources Manager',
};

function computeTenureText(startIso: string, endIso: string): string {
  if (!startIso || !endIso) return '';
  const start = new Date(startIso + 'T00:00:00');
  const end = new Date(endIso + 'T00:00:00');
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) return '';

  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonthLastDay;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts: string[] = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  if (parts.length === 0 || (years === 0 && days > 0)) {
    parts.push(`${days} ${days === 1 ? 'day' : 'days'}`);
  }
  return parts.join(', ');
}

export function ExperienceLetterGenerator() {
  const tool = getToolBySlug('experience-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const tenureText = useMemo(
    () => computeTenureText(form.startDate, form.endDate),
    [form.startDate, form.endDate]
  );

  const generatedLetter = useMemo(() => {
    const objPronoun =
      form.pronounSet === 'he/him' ? 'him' : form.pronounSet === 'she/her' ? 'her' : 'them';
    const possPronoun =
      form.pronounSet === 'he/him' ? 'his' : form.pronounSet === 'she/her' ? 'her' : 'their';

    return `Date: ${formatReadableDate(form.issueDate)}

TO WHOMSOEVER IT MAY CONCERN

This is to certify that ${form.employeeName || '[Employee Name]'}${form.employeeId ? ` (Employee ID: ${form.employeeId})` : ''} was employed as a full-time team member with ${form.companyName || '[Company Name]'} from ${formatReadableDate(form.startDate)} to ${formatReadableDate(form.endDate)}${tenureText ? ` (total tenure of ${tenureText})` : ''}.

At the time of separation, ${form.employeeName || '[Employee Name]'} held the position of ${form.designation || '[Designation]'} in the ${form.department || '[Department]'} department.

${form.remarks || `Throughout ${possPronoun} association with the company, ${form.employeeName || '[Employee Name]'} performed ${possPronoun} duties diligently and maintained high standards of professional conduct.`}

We appreciate ${possPronoun} contributions to ${form.companyName || '[Company Name]'} and wish ${objPronoun} every success in ${possPronoun} future professional endeavors.

For ${form.companyName || '[Company Name]'},



${form.signatoryName || '[Authorized Signatory]'}
${form.signatoryTitle || 'Human Resources'}`.trim();
  }, [form, tenureText]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Certificate Details</h2>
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
            <Field label="Company Name" htmlFor="exp-company" required>
              <input
                id="exp-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="exp-ref">
              <input
                id="exp-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Address" htmlFor="exp-addr" className="sm:col-span-2">
              <input
                id="exp-addr"
                type="text"
                value={form.companyAddress}
                onChange={(e) => setForm({ ...form, companyAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Full Name" htmlFor="exp-emp" required>
              <input
                id="exp-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="exp-id">
              <input
                id="exp-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Last Held Designation" htmlFor="exp-role" required>
              <input
                id="exp-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="exp-dept">
              <input
                id="exp-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Joining Date" htmlFor="exp-start" required>
              <input
                id="exp-start"
                type="date"
                value={form.startDate}
                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Last Working Date" htmlFor="exp-end" required>
              <input
                id="exp-end"
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Issue Date" htmlFor="exp-issue">
              <input
                id="exp-issue"
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Pronouns" htmlFor="exp-pronoun">
              <select
                id="exp-pronoun"
                value={form.pronounSet}
                onChange={(e) =>
                  setForm({ ...form, pronounSet: e.target.value as 'he/him' | 'she/her' | 'they/them' })
                }
                className={inputClass}
              >
                <option value="she/her">She / Her</option>
                <option value="he/him">He / Him</option>
                <option value="they/them">They / Them</option>
              </select>
            </Field>
          </div>

          {tenureText && (
            <p className="text-xs font-medium text-[#16B8A6] tabular-nums">
              Calculated Tenure: {tenureText}
            </p>
          )}

          <Field label="Performance & Conduct Remarks" htmlFor="exp-remarks">
            <textarea
              id="exp-remarks"
              rows={3}
              value={form.remarks}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              className={textareaClass}
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Authorized Signatory" htmlFor="exp-sig">
              <input
                id="exp-sig"
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Designation" htmlFor="exp-sig-title">
              <input
                id="exp-sig-title"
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
            documentTitle="Experience Certificate"
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`experience-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
