import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass } from '../components/FormFields';
import { formatCurrency, formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  companyName: 'Vanguard Cloud Infrastructure Pvt. Ltd.',
  companyAddress: 'Building 7, Tech Corridor, Hyderabad 500081',
  referenceNumber: 'VCI/HR/APT/2026/156',
  issueDate: getTodayIso(),
  employeeName: 'Priya Deshmukh',
  employeeAddress: 'Banjara Hills, Hyderabad 500034',
  designation: 'Operations Lead',
  department: 'Business Operations',
  reportingManager: 'Suresh Menon (VP Operations)',
  workLocation: 'Hyderabad Office (Hybrid)',
  joiningDate: getTodayIso(),
  currency: 'INR' as 'INR' | 'USD' | 'GBP' | 'EUR',
  annualCtc: '1650000',
  probationPeriod: '6 months',
  noticePeriod: '60 days',
  workingHours: 'Monday to Friday, 9:30 AM – 6:30 PM',
  includeConfidentiality: true,
  includeLeaveClause: true,
  includeCodeOfConduct: true,
  signatoryName: 'Ritu Chatterjee',
  signatoryTitle: 'Director – Human Resources',
};

export function AppointmentLetterGenerator() {
  const tool = getToolBySlug('appointment-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const formattedSalary = useMemo(() => {
    const val = parseFloat(form.annualCtc);
    if (Number.isNaN(val) || val <= 0) return '[Annual Compensation]';
    return formatCurrency(val, form.currency);
  }, [form.annualCtc, form.currency]);

  const generatedLetter = useMemo(() => {
    const clauses: string[] = [
      `1. Position & Reporting\nYou are appointed as ${form.designation || '[Designation]'} in the ${form.department || '[Department]'} department, reporting to ${form.reportingManager || '[Reporting Manager]'}. Your primary place of work will be ${form.workLocation || '[Work Location]'}.`,
      `2. Commencement Date\nYour employment with ${form.companyName || '[Company Name]'} commences on ${formatReadableDate(form.joiningDate)}.`,
      `3. Compensation & Payroll\nYour total annual Cost to Company (CTC) will be ${formattedSalary}, payable monthly after applicable statutory deductions and tax withholdings as governed by local regulations.`,
      `4. Probation & Confirmation\nYou will serve a probation period of ${form.probationPeriod || '6 months'} from your joining date. Confirmation of permanent employment will follow a satisfactory performance evaluation.`,
      `5. Working Schedule\nStandard working hours are ${form.workingHours || 'Monday to Friday, 9:30 AM – 6:30 PM'}. You may occasionally be requested to adjust schedules based on legitimate operational requirements.`,
      `6. Notice Period & Separation\nFollowing confirmation, either party may terminate this employment by providing ${form.noticePeriod || '60 days'} written notice or salary in lieu thereof, subject to organizational approval.`,
    ];

    let nextNum = 7;
    if (form.includeLeaveClause) {
      clauses.push(
        `${nextNum}. Leave & Holidays\nYou will be entitled to annual paid leave, sick leave, and public holidays in accordance with the prevailing ${form.companyName || '[Company Name]'} Leave Policy.`
      );
      nextNum++;
    }
    if (form.includeConfidentiality) {
      clauses.push(
        `${nextNum}. Confidentiality & Intellectual Property\nDuring and after your employment, you agree to keep strictly confidential all proprietary business data, client lists, trade secrets, and intellectual property belonging to ${form.companyName || '[Company Name]'}.`
      );
      nextNum++;
    }
    if (form.includeCodeOfConduct) {
      clauses.push(
        `${nextNum}. Company Policies & Code of Conduct\nYour employment is governed by the Employee Handbook, IT security guidelines, and ethical workplace policies of ${form.companyName || '[Company Name]'} as updated from time to time.`
      );
    }

    return `Date: ${formatReadableDate(form.issueDate)}

To,
${form.employeeName || '[Employee Full Name]'}
${form.employeeAddress || ''}

Subject: Letter of Appointment – ${form.designation || '[Designation]'}

Dear ${form.employeeName || '[Employee Name]'},

We are pleased to formally appoint you to the position of ${form.designation || '[Designation]'} at ${form.companyName || '[Company Name]'}. Your employment will be governed by the terms and conditions outlined below:

${clauses.join('\n\n')}

Please sign and return the duplicate copy of this Appointment Letter as a token of your formal acceptance of these terms. We welcome you to ${form.companyName || '[Company Name]'} and look forward to a mutually rewarding association.

For ${form.companyName || '[Company Name]'},



${form.signatoryName || '[Authorized Signatory]'}
${form.signatoryTitle || 'Human Resources'}

------------------------------------------------------------------
ACCEPTANCE OF APPOINTMENT

I, ${form.employeeName || '[Employee Full Name]'}, have read, understood, and voluntarily accept the terms and conditions of my appointment as stated above.

Employee Signature: _______________________   Date: _______________`.trim();
  }, [form, formattedSalary]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Appointment Terms</h2>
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
            <Field label="Company Name" htmlFor="apt-company" required>
              <input
                id="apt-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="apt-ref">
              <input
                id="apt-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Address" htmlFor="apt-caddr" className="sm:col-span-2">
              <input
                id="apt-caddr"
                type="text"
                value={form.companyAddress}
                onChange={(e) => setForm({ ...form, companyAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Full Name" htmlFor="apt-emp" required>
              <input
                id="apt-emp"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee Address" htmlFor="apt-eaddr">
              <input
                id="apt-eaddr"
                type="text"
                value={form.employeeAddress}
                onChange={(e) => setForm({ ...form, employeeAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="apt-role" required>
              <input
                id="apt-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="apt-dept">
              <input
                id="apt-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Currency" htmlFor="apt-curr">
              <select
                id="apt-curr"
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value as 'INR' | 'USD' | 'GBP' | 'EUR' })}
                className={inputClass}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="GBP">GBP (£)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </Field>
            <Field label="Annual CTC" htmlFor="apt-ctc" required>
              <input
                id="apt-ctc"
                type="number"
                min="0"
                value={form.annualCtc}
                onChange={(e) => setForm({ ...form, annualCtc: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Joining Date" htmlFor="apt-join" required>
              <input
                id="apt-join"
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Probation Period" htmlFor="apt-prob">
              <input
                id="apt-prob"
                type="text"
                value={form.probationPeriod}
                onChange={(e) => setForm({ ...form, probationPeriod: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Notice Period" htmlFor="apt-notice">
              <input
                id="apt-notice"
                type="text"
                value={form.noticePeriod}
                onChange={(e) => setForm({ ...form, noticePeriod: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Work Location" htmlFor="apt-loc">
              <input
                id="apt-loc"
                type="text"
                value={form.workLocation}
                onChange={(e) => setForm({ ...form, workLocation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Working Hours" htmlFor="apt-hours" className="sm:col-span-2">
              <input
                id="apt-hours"
                type="text"
                value={form.workingHours}
                onChange={(e) => setForm({ ...form, workingHours: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reporting Manager" htmlFor="apt-mgr" className="sm:col-span-2">
              <input
                id="apt-mgr"
                type="text"
                value={form.reportingManager}
                onChange={(e) => setForm({ ...form, reportingManager: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Name" htmlFor="apt-sig">
              <input
                id="apt-sig"
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Title" htmlFor="apt-sig-title">
              <input
                id="apt-sig-title"
                type="text"
                value={form.signatoryTitle}
                onChange={(e) => setForm({ ...form, signatoryTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200">Optional Clauses</p>
            <label className="flex items-center gap-2.5 text-xs text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeLeaveClause}
                onChange={(e) => setForm({ ...form, includeLeaveClause: e.target.checked })}
                className="w-4 h-4 accent-[#3157D5]"
              />
              Leave &amp; Holidays Entitlement
            </label>
            <label className="flex items-center gap-2.5 text-xs text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeConfidentiality}
                onChange={(e) => setForm({ ...form, includeConfidentiality: e.target.checked })}
                className="w-4 h-4 accent-[#3157D5]"
              />
              Confidentiality &amp; Intellectual Property
            </label>
            <label className="flex items-center gap-2.5 text-xs text-[#172033] dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={form.includeCodeOfConduct}
                onChange={(e) => setForm({ ...form, includeCodeOfConduct: e.target.checked })}
                className="w-4 h-4 accent-[#3157D5]"
              />
              Company Policies &amp; Code of Conduct
            </label>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle="Letter of Appointment"
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`appointment-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
