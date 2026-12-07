import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { DocumentLetterPreview } from '../components/DocumentLetterPreview';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { addDaysIso, formatReadableDate, getTodayIso } from '../utils/exportUtils';

type ResignationTone = 'professional' | 'grateful' | 'short';

const DEFAULT_FORM = {
  tone: 'grateful' as ResignationTone,
  employeeName: 'Siddharth Nair',
  employeeId: 'EMP-0718',
  designation: 'Operations Manager',
  department: 'Operations',
  companyName: 'Bluecrest Logistics Pvt. Ltd.',
  managerName: 'Rajeshwari Iyer',
  managerTitle: 'Director of Operations',
  submissionDate: getTodayIso(),
  lastWorkingDay: addDaysIso(getTodayIso(), 30),
  noticePeriod: '30 days',
  reason: 'pursuing a new career opportunity aligned with my long-term goals',
  personalEmail: 'siddharth.nair@personal.example',
};

export function ResignationLetterGenerator() {
  const tool = getToolBySlug('resignation-letter-generator')!;
  const [form, setForm] = useState(DEFAULT_FORM);

  const generatedLetter = useMemo(() => {
    const reasonSentence = form.reason.trim()
      ? ` This decision comes after careful thought as I focus on ${form.reason.trim()}.`
      : '';

    let middleParagraph = '';
    if (form.tone === 'short') {
      middleParagraph = `In accordance with my ${form.noticePeriod || 'contractual'} notice period, my final working day will be ${formatReadableDate(form.lastWorkingDay)}. I am committed to completing a smooth handover of my responsibilities before my departure.`;
    } else if (form.tone === 'grateful') {
      middleParagraph = `In accordance with my ${form.noticePeriod || 'contractual'} notice period, my last working day will be ${formatReadableDate(form.lastWorkingDay)}.${reasonSentence}

I want to express my sincere gratitude to you and the entire team at ${form.companyName || '[Company Name]'} for the support, mentorship, and opportunities for growth I have experienced during my tenure. Working here has been genuinely rewarding, and I value the professional relationships built along the way.

Over the coming weeks, I am fully committed to documenting ongoing workflows, transferring responsibilities, and assisting in onboarding my successor so the transition remains seamless.`;
    } else {
      middleParagraph = `As per the terms of my employment agreement (${form.noticePeriod || 'notice period'}), my final working day with the organization will be ${formatReadableDate(form.lastWorkingDay)}.${reasonSentence}

I appreciate the professional experience and opportunities provided during my time in the ${form.department || '[Department]'} department. During my notice period, I will work diligently to wrap up active deliverables and ensure a structured handover of all ongoing duties.

Please let me know the next steps for exit formalities and clearance procedures.`;
    }

    return `Date: ${formatReadableDate(form.submissionDate)}

To,
${form.managerName || '[Manager Name]'}
${form.managerTitle || '[Manager Title]'}
${form.companyName || '[Company Name]'}

Subject: Resignation – ${form.employeeName || '[Employee Name]'} (${form.designation || '[Designation]'})

Dear ${form.managerName || 'Sir/Madam'},

Please accept this letter as formal notification of my resignation from my position as ${form.designation || '[Designation]'} at ${form.companyName || '[Company Name]'}.

${middleParagraph}

Wishing you and ${form.companyName || '[Company Name]'} continued success ahead.

Sincerely,

${form.employeeName || '[Employee Name]'}
${form.designation || '[Designation]'}${form.employeeId ? ` · ID: ${form.employeeId}` : ''}
${form.personalEmail ? `Personal Email: ${form.personalEmail}` : ''}`.trim();
  }, [form]);

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Resignation Details</h2>
            <button
              type="button"
              onClick={() => setForm(DEFAULT_FORM)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1.5">Letter Tone</p>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700">
              {(
                [
                  { id: 'professional', label: 'Formal' },
                  { id: 'grateful', label: 'Grateful' },
                  { id: 'short', label: 'Short' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setForm({ ...form, tone: item.id })}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                    form.tone === item.id
                      ? 'bg-[#3157D5] text-white'
                      : 'text-[#68738A] dark:text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Your Full Name" htmlFor="res-name" required>
              <input
                id="res-name"
                type="text"
                value={form.employeeName}
                onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Employee ID" htmlFor="res-id">
              <input
                id="res-id"
                type="text"
                value={form.employeeId}
                onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Designation" htmlFor="res-role" required>
              <input
                id="res-role"
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="res-dept">
              <input
                id="res-dept"
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Company Name" htmlFor="res-company" required>
              <input
                id="res-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Notice Period" htmlFor="res-notice">
              <input
                id="res-notice"
                type="text"
                value={form.noticePeriod}
                onChange={(e) => setForm({ ...form, noticePeriod: e.target.value })}
                placeholder="e.g. 30 days or 2 weeks"
                className={inputClass}
              />
            </Field>
            <Field label="Manager Name" htmlFor="res-mgr" required>
              <input
                id="res-mgr"
                type="text"
                value={form.managerName}
                onChange={(e) => setForm({ ...form, managerName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Manager Title" htmlFor="res-mgr-title">
              <input
                id="res-mgr-title"
                type="text"
                value={form.managerTitle}
                onChange={(e) => setForm({ ...form, managerTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Resignation Date" htmlFor="res-sub" required>
              <input
                id="res-sub"
                type="date"
                value={form.submissionDate}
                onChange={(e) => setForm({ ...form, submissionDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Last Working Day" htmlFor="res-lwd" required>
              <input
                id="res-lwd"
                type="date"
                value={form.lastWorkingDay}
                onChange={(e) => setForm({ ...form, lastWorkingDay: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Personal Email (Optional)" htmlFor="res-email" className="sm:col-span-2">
              <input
                id="res-email"
                type="email"
                value={form.personalEmail}
                onChange={(e) => setForm({ ...form, personalEmail: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          {form.tone !== 'short' && (
            <Field label="Reason for Leaving (Optional)" htmlFor="res-reason">
              <textarea
                id="res-reason"
                rows={2}
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="Leave blank if you prefer not to state a reason"
                className={textareaClass}
              />
            </Field>
          )}
        </div>

        <div className="lg:col-span-7">
          <DocumentLetterPreview
            documentTitle="Resignation Letter"
            generatedContent={generatedLetter}
            fileNameBase={`resignation-letter-${(form.employeeName || 'employee').toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
    </ToolPageShell>
  );
}
