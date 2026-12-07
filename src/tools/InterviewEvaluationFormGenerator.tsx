import { useMemo, useState } from 'react';
import { Check, Copy, Plus, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { getToolBySlug } from '../data/tools';
import { ToolPageShell } from '../components/ToolPageShell';
import { Field, inputClass, textareaClass } from '../components/FormFields';
import { copyTextToClipboard, formatReadableDate, getTodayIso } from '../utils/exportUtils';

interface CompetencyItem {
  id: string;
  name: string;
  rating: number; // 1 to 5
  notes: string;
}

type HiringDecision = 'Strong Hire' | 'Hire' | 'Hold / Further Review' | 'Do Not Hire';

const DEFAULT_COMPETENCIES: CompetencyItem[] = [
  { id: '1', name: 'Role & Technical Knowledge', rating: 5, notes: 'Demonstrated strong architecture and production debugging depth.' },
  { id: '2', name: 'Problem Solving & Analytical Thinking', rating: 4, notes: 'Broke down edge cases logically and articulated trade-offs clearly.' },
  { id: '3', name: 'Communication & Clarity', rating: 4, notes: 'Clear, structured answers and receptive to follow-up questions.' },
  { id: '4', name: 'Team Collaboration & Culture Alignment', rating: 5, notes: 'Strong track record of cross-functional delivery and mentoring.' },
  { id: '5', name: 'Ownership & Growth Mindset', rating: 4, notes: 'Proactively discussed lessons learned from past project setbacks.' },
];

const DEFAULT_META = {
  companyName: 'Vertex Cloud Technologies',
  candidateName: 'Neha Kulkarni',
  positionApplied: 'Senior Backend Engineer',
  department: 'Platform Engineering',
  interviewStage: 'Technical Interview – Round 2',
  interviewDate: getTodayIso(),
  interviewerName: 'Siddharth Rao',
  interviewerTitle: 'Staff Engineer',
  strengths: 'Strong API design fundamentals, thoughtful approach to database scalability, and clear written/verbal communication.',
  concerns: 'Limited prior exposure to multi-region active-active failover; would benefit from onboarding guidance on internal infra.',
  recommendation: 'Strong Hire' as HiringDecision,
};

export function InterviewEvaluationFormGenerator() {
  const tool = getToolBySlug('interview-evaluation-form-generator')!;
  const [meta, setMeta] = useState(DEFAULT_META);
  const [criteria, setCriteria] = useState<CompetencyItem[]>(DEFAULT_COMPETENCIES);
  const [newCriterion, setNewCriterion] = useState('');
  const [copied, setCopied] = useState(false);

  const summary = useMemo(() => {
    const count = criteria.length;
    const total = criteria.reduce((sum, c) => sum + c.rating, 0);
    const maxScore = count * 5;
    const average = count > 0 ? total / count : 0;
    const percent = maxScore > 0 ? (total / maxScore) * 100 : 0;
    return { count, total, maxScore, average, percent };
  }, [criteria]);

  const updateCriterion = (id: string, field: keyof Omit<CompetencyItem, 'id'>, value: string | number) => {
    setCriteria((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleAddCriterion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCriterion.trim()) return;
    setCriteria((prev) => [
      ...prev,
      { id: String(Date.now()), name: newCriterion.trim(), rating: 3, notes: '' },
    ]);
    setNewCriterion('');
  };

  const handleRemoveCriterion = (id: string) => {
    setCriteria((prev) => prev.filter((c) => c.id !== id));
  };

  const handleReset = () => {
    setMeta(DEFAULT_META);
    setCriteria(DEFAULT_COMPETENCIES);
  };

  const handleCopySummary = async () => {
    const lines = [
      `INTERVIEW EVALUATION SCORECARD – ${meta.companyName || 'Company'}`,
      `Candidate: ${meta.candidateName || '[Candidate]'} | Role: ${meta.positionApplied || '[Role]'}`,
      `Stage: ${meta.interviewStage} | Date: ${formatReadableDate(meta.interviewDate)}`,
      `Interviewer: ${meta.interviewerName} (${meta.interviewerTitle})`,
      `Overall Score: ${summary.total}/${summary.maxScore} (${summary.average.toFixed(2)}/5.00 · ${summary.percent.toFixed(0)}%)`,
      `Recommendation: ${meta.recommendation}`,
      '',
      'Competency Ratings:',
      ...criteria.map((c) => `• ${c.name}: ${c.rating}/5${c.notes ? ` — ${c.notes}` : ''}`),
      '',
      `Key Strengths: ${meta.strengths || '—'}`,
      `Areas of Concern: ${meta.concerns || '—'}`,
    ].join('\n');

    const ok = await copyTextToClipboard(lines);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <ToolPageShell tool={tool}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Controls */}
        <div className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 space-y-5 no-print">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/80 dark:border-slate-800">
            <h2 className="text-base font-bold text-[#101B3D] dark:text-white">Evaluation Inputs</h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-[#3157D5]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Company Name" htmlFor="ie-comp">
              <input
                id="ie-comp"
                type="text"
                value={meta.companyName}
                onChange={(e) => setMeta({ ...meta, companyName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Candidate Full Name" htmlFor="ie-cand" required>
              <input
                id="ie-cand"
                type="text"
                value={meta.candidateName}
                onChange={(e) => setMeta({ ...meta, candidateName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Position Applied For" htmlFor="ie-pos" required>
              <input
                id="ie-pos"
                type="text"
                value={meta.positionApplied}
                onChange={(e) => setMeta({ ...meta, positionApplied: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Department" htmlFor="ie-dept">
              <input
                id="ie-dept"
                type="text"
                value={meta.department}
                onChange={(e) => setMeta({ ...meta, department: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Interview Stage" htmlFor="ie-stage">
              <input
                id="ie-stage"
                type="text"
                value={meta.interviewStage}
                onChange={(e) => setMeta({ ...meta, interviewStage: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Interview Date" htmlFor="ie-date">
              <input
                id="ie-date"
                type="date"
                value={meta.interviewDate}
                onChange={(e) => setMeta({ ...meta, interviewDate: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Interviewer Name" htmlFor="ie-int">
              <input
                id="ie-int"
                type="text"
                value={meta.interviewerName}
                onChange={(e) => setMeta({ ...meta, interviewerName: e.target.value })}
                className={inputClass}
              />
            </Field>
            <Field label="Interviewer Title" htmlFor="ie-int-title">
              <input
                id="ie-int-title"
                type="text"
                value={meta.interviewerTitle}
                onChange={(e) => setMeta({ ...meta, interviewerTitle: e.target.value })}
                className={inputClass}
              />
            </Field>
          </div>

          {/* Interactive Rating Rubric */}
          <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
            <p className="text-xs font-bold text-[#101B3D] dark:text-white">
              Competency Ratings (1 = Weak · 5 = Exceptional)
            </p>

            <div className="space-y-3">
              {criteria.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => updateCriterion(item.id, 'name', e.target.value)}
                      aria-label="Competency name"
                      className="flex-1 bg-transparent text-xs font-bold text-[#101B3D] dark:text-white focus:outline-none border-b border-transparent focus:border-[#3157D5]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveCriterion(item.id)}
                      className="p-1 text-[#68738A] hover:text-rose-600"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        type="button"
                        onClick={() => updateCriterion(item.id, 'rating', score)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-mono font-bold border transition-colors ${
                          item.rating === score
                            ? 'bg-[#3157D5] text-white border-[#3157D5]'
                            : 'bg-white dark:bg-[#131C35] text-[#68738A] dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-[#3157D5]'
                        }`}
                        aria-label={`Rate ${item.name} ${score} out of 5`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    value={item.notes}
                    onChange={(e) => updateCriterion(item.id, 'notes', e.target.value)}
                    placeholder="Evidence or interviewer notes..."
                    aria-label={`Notes for ${item.name}`}
                    className="w-full h-9 px-2.5 rounded-lg bg-white dark:bg-[#131C35] border border-slate-200 dark:border-slate-700 text-xs text-[#172033] dark:text-slate-100"
                  />
                </div>
              ))}
            </div>

            <form onSubmit={handleAddCriterion} className="flex gap-2">
              <input
                type="text"
                value={newCriterion}
                onChange={(e) => setNewCriterion(e.target.value)}
                placeholder="Add custom competency..."
                aria-label="Add custom competency"
                className={`${inputClass} flex-1`}
              />
              <button
                type="submit"
                className="h-11 px-4 rounded-xl bg-[#101B3D] dark:bg-[#3157D5] text-white text-xs font-semibold inline-flex items-center gap-1 shrink-0"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </form>
          </div>

          <Field label="Key Strengths" htmlFor="ie-str">
            <textarea
              id="ie-str"
              rows={2}
              value={meta.strengths}
              onChange={(e) => setMeta({ ...meta, strengths: e.target.value })}
              className={textareaClass}
            />
          </Field>

          <Field label="Areas of Concern / Risks" htmlFor="ie-con">
            <textarea
              id="ie-con"
              rows={2}
              value={meta.concerns}
              onChange={(e) => setMeta({ ...meta, concerns: e.target.value })}
              className={textareaClass}
            />
          </Field>

          <Field label="Overall Hiring Recommendation" htmlFor="ie-rec">
            <select
              id="ie-rec"
              value={meta.recommendation}
              onChange={(e) => setMeta({ ...meta, recommendation: e.target.value as HiringDecision })}
              className={inputClass}
            >
              <option value="Strong Hire">Strong Hire</option>
              <option value="Hire">Hire</option>
              <option value="Hold / Further Review">Hold / Further Review</option>
              <option value="Do Not Hire">Do Not Hire</option>
            </select>
          </Field>
        </div>

        {/* Printable Interview Evaluation Form Preview */}
        <div className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-[#F7F8FC]/80 dark:bg-[#0F172E] no-print">
            <span className="text-xs font-semibold text-[#101B3D] dark:text-white">
              Printable Scorecard Preview
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#131C35] text-[#172033] dark:text-white border border-slate-200 dark:border-slate-700 hover:border-[#3157D5]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#16B8A6]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Summary'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#3157D5] hover:bg-[#2748B8] text-white transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-[#F7F8FC] dark:bg-[#0C1224]/70">
            <article
              id="printable-document"
              className="bg-white text-[#172033] rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6"
            >
              {/* Header */}
              <div className="pb-4 border-b-2 border-[#3157D5] flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#3157D5]">
                    {meta.companyName || 'Organization'}
                  </p>
                  <h2 className="text-xl font-display font-bold text-[#101B3D] mt-0.5">
                    Candidate Interview Evaluation Form
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs text-[#68738A]">Overall Score</p>
                  <p className="text-xl font-mono font-bold text-[#3157D5] tabular-nums">
                    {summary.total} / {summary.maxScore} ({summary.average.toFixed(2)}/5)
                  </p>
                </div>
              </div>

              {/* Candidate Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs bg-[#F7F8FC] rounded-xl p-4 border border-slate-200">
                <p>
                  <span className="text-[#68738A]">Candidate:</span>{' '}
                  <strong className="text-[#101B3D]">{meta.candidateName || '—'}</strong>
                </p>
                <p>
                  <span className="text-[#68738A]">Position:</span>{' '}
                  <strong className="text-[#101B3D]">{meta.positionApplied || '—'}</strong>
                </p>
                <p>
                  <span className="text-[#68738A]">Department:</span>{' '}
                  <strong className="text-[#101B3D]">{meta.department || '—'}</strong>
                </p>
                <p>
                  <span className="text-[#68738A]">Interview Stage:</span>{' '}
                  <strong className="text-[#101B3D]">{meta.interviewStage || '—'}</strong>
                </p>
                <p>
                  <span className="text-[#68738A]">Interviewer:</span>{' '}
                  <strong className="text-[#101B3D]">
                    {meta.interviewerName || '—'}
                    {meta.interviewerTitle ? ` (${meta.interviewerTitle})` : ''}
                  </strong>
                </p>
                <p>
                  <span className="text-[#68738A]">Date:</span>{' '}
                  <strong className="text-[#101B3D]">{formatReadableDate(meta.interviewDate)}</strong>
                </p>
              </div>

              {/* Competency Table */}
              <div>
                <h3 className="text-sm font-bold text-[#101B3D] mb-2.5">Competency Assessment</h3>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#F7F8FC] border-b border-slate-200 text-[#68738A]">
                        <th className="py-2.5 px-3 font-semibold">Competency</th>
                        <th className="py-2.5 px-3 font-semibold text-center w-20">Score</th>
                        <th className="py-2.5 px-3 font-semibold">Observations &amp; Evidence</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {criteria.map((c) => (
                        <tr key={c.id}>
                          <td className="py-2.5 px-3 font-semibold text-[#101B3D] align-top">{c.name}</td>
                          <td className="py-2.5 px-3 text-center font-mono font-bold text-[#3157D5] tabular-nums align-top">
                            {c.rating} / 5
                          </td>
                          <td className="py-2.5 px-3 text-[#68738A] leading-relaxed align-top">
                            {c.notes || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Qualitative Feedback */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200">
                  <p className="font-bold text-[#101B3D] mb-1">Key Strengths</p>
                  <p className="text-[#68738A] leading-relaxed">{meta.strengths || '—'}</p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-200">
                  <p className="font-bold text-[#101B3D] mb-1">Areas of Concern / Follow-Up</p>
                  <p className="text-[#68738A] leading-relaxed">{meta.concerns || '—'}</p>
                </div>
              </div>

              {/* Final Hiring Recommendation */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#68738A]">Hiring Recommendation</p>
                  <p className="text-base font-display font-bold text-[#101B3D] mt-0.5">
                    {meta.recommendation}
                  </p>
                </div>
                <div className="text-xs text-[#68738A]">
                  Interviewer Signature: ___________________________
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </ToolPageShell>
  );
}
