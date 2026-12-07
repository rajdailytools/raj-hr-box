import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass } from '../components/FormFields';
import { addDaysIso, formatCurrency, formatReadableDate, getTodayIso } from '../utils/exportUtils';

const DEFAULT_FORM = {
  companyName: 'NordicPulse Analytics Pvt. Ltd.',
  companyAddress: 'Level 8, Business Tower, Gurugram 122002',
  referenceNumber: 'NPA/HR/OL/2026/312',
  offerDate: getTodayIso(),
  candidateName: 'Sneha Kapoor',
  candidateLocation: 'New Delhi, India',
  designation: 'Performance Marketing Specialist',
  department: 'Growth & Marketing',
  reportingManager: 'Aditya Menon (VP Marketing)',
  employmentType: 'Full-Time',
  workMode: 'Hybrid (Gurugram Office)',
  currency: 'INR' as 'INR' | 'USD' | 'GBP' | 'EUR',
  salaryAmount: '1200000',
  salaryPeriod: 'per annum (Annual CTC)',
  joiningDate: addDaysIso(getTodayIso(), 30),
  probationPeriod: '3 months',
  acceptanceDeadline: addDaysIso(getTodayIso(), 7),
  signatoryName: 'Kavita Rao',
  signatoryTitle: 'Talent Acquisition Lead',
};

export function OfferLetterGenerator() {
  const tool = getToolBySlug('offer-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const formattedSalary = useMemo(() => {
    const num = parseFloat(form.salaryAmount);
    if (Number.isNaN(num) || num <= 0) return '[Compensation Amount]';
    return formatCurrency(num, form.currency);
  }, [form.salaryAmount, form.currency]);

  const generatedLetter = useMemo(() => {
    return `Date: ${formatReadableDate(form.offerDate)}

To,
${form.candidateName || '[Candidate Full Name]'}
${form.candidateLocation || ''}

Subject: Offer of Employment – ${form.designation || '[Job Title]'}

Dear ${form.candidateName || '[Candidate Name]'},

Following our recent discussions and interviews, we are pleased to offer you the ${form.employmentType.toLowerCase()} position of ${form.designation || '[Job Title]'} in the ${form.department || '[Department]'} department at ${form.companyName || '[Company Name]'}.

Key Offer Terms:
• Position: ${form.designation || '[Job Title]'}
• Department: ${form.department || '[Department]'}
• Reporting To: ${form.reportingManager || '[Reporting Manager]'}
• Work Arrangement: ${form.workMode || '[Work Location / Mode]'}
• Compensation: ${formattedSalary} ${form.salaryPeriod}
• Expected Joining Date: ${formatReadableDate(form.joiningDate)}
• Probation Period: ${form.probationPeriod || '3 months'}

Compensation will be disbursed monthly in accordance with standard company payroll cycles and applicable statutory deductions. A detailed Appointment Letter outlining complete benefits, leave entitlements, and company policies will be provided upon joining.

This offer is contingent upon successful completion of standard employment and background verification. Please confirm your acceptance by signing and returning a copy of this letter on or before ${formatReadableDate(form.acceptanceDeadline)}.

We are excited about the skills and energy you will bring to ${form.companyName || '[Company Name]'} and look forward to welcoming you to the team.

Warm regards,

${form.signatoryName || '[Authorized Signatory]'}
${form.signatoryTitle || 'Human Resources'}
${form.companyName || '[Company Name]'}

------------------------------------------------------------------
CANDIDATE ACCEPTANCE

I, ${form.candidateName || '[Candidate Full Name]'}, accept the offer of employment for the position of ${form.designation || '[Job Title]'} under the terms outlined above and confirm my joining date as ${formatReadableDate(form.joiningDate)}.

Candidate Signature: _______________________   Date: _______________`.trim();
  }, [form, formattedSalary]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Job Offer Details</h2>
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
            <Field label="Company Name" htmlFor="ol-company" required>
              <input
                id="ol-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reference Number" htmlFor="ol-ref">
              <input
                id="ol-ref"
                type="text"
                value={form.referenceNumber}
                onChange={(e) => setForm({ ...form, referenceNumber: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Address" htmlFor="ol-addr" className="sm:col-span-2">
              <input
                id="ol-addr"
                type="text"
                value={form.companyAddress}
                onChange={(e) => setForm({ ...form, companyAddress: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Candidate Full Name" htmlFor="ol-cand" required>
              <input
                id="ol-cand"
                type="text"
                value={form.candidateName}
                onChange={(e) => setForm({ ...form, candidateName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Candidate City / Address" htmlFor="ol-cand-loc">
              <input
                id="ol-cand-loc"
                type="text"
                value={form.candidateLocation}
                onChange={(e) => setForm({ ...form, candidateLocation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Job Designation" htmlFor="ol-role" required>
              <input
                id="ol-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="ol-dept">
              <input
                id="ol-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Currency" htmlFor="ol-curr">
              <select
                id="ol-curr"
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
            <Field label="Salary Amount" htmlFor="ol-salary" required>
              <input
                id="ol-salary"
                type="number"
                min="0"
                value={form.salaryAmount}
                onChange={(e) => setForm({ ...form, salaryAmount: e.target.value })}
                className={`${inputClass} tabular-nums`}
              />
            </Field>
            <Field label="Compensation Cadence" htmlFor="ol-cadence">
              <select
                id="ol-cadence"
                value={form.salaryPeriod}
                onChange={(e) => setForm({ ...form, salaryPeriod: e.target.value })}
                className={inputClass}
              >
                <option value="per annum (Annual CTC)">Per Annum (Annual CTC)</option>
                <option value="per month (Gross Monthly)">Per Month (Gross)</option>
                <option value="per hour">Per Hour</option>
              </select>
            </Field>
            <Field label="Probation Period" htmlFor="ol-prob">
              <input
                id="ol-prob"
                type="text"
                value={form.probationPeriod}
                onChange={(e) => setForm({ ...form, probationPeriod: e.target.value })}
                placeholder="e.g. 3 months"
                className={inputClass}
              />
            </Field>
            <Field label="Joining Date" htmlFor="ol-join" required>
              <input
                id="ol-join"
                type="date"
                value={form.joiningDate}
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Acceptance Deadline" htmlFor="ol-dead">
              <input
                id="ol-dead"
                type="date"
                value={form.acceptanceDeadline}
                onChange={(e) => setForm({ ...form, acceptanceDeadline: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Work Mode & Location" htmlFor="ol-mode" className="sm:col-span-2">
              <input
                id="ol-mode"
                type="text"
                value={form.workMode}
                onChange={(e) => setForm({ ...form, workMode: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Reporting Manager" htmlFor="ol-mgr" className="sm:col-span-2">
              <input
                id="ol-mgr"
                type="text"
                value={form.reportingManager}
                onChange={(e) => setForm({ ...form, reportingManager: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Name" htmlFor="ol-sig">
              <input
                id="ol-sig"
                type="text"
                value={form.signatoryName}
                onChange={(e) => setForm({ ...form, signatoryName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Signatory Title" htmlFor="ol-sig-title">
              <input
                id="ol-sig-title"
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
            documentTitle="Job Offer Letter"
            companyName={form.companyName}
            companyAddress={form.companyAddress}
            referenceNumber={form.referenceNumber}
            generatedContent={generatedLetter}
            fileNameBase={`offer-letter-${(form.candidateName || 'candidate').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
