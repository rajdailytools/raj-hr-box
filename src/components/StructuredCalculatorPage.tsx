import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Check, Copy, Globe, RotateCcw } from 'lucide-react';
import { CALCULATOR_DEFINITIONS, type CalcFieldConfig, type CalcMetric } from '../utils/hrCalculations';
import { ALL_CURRENCIES, type SupportedCurrency } from '../data/countries';
import { getToolBySlug } from '../data/tools';
import { useCountry } from '../hooks/useCountry';
import { ToolPageShell } from './ToolPageShell';
import { NotFoundPage } from '../pages/NotFoundPage';

interface StructuredCalculatorPageProps {
  slug: string;
}

const TONE_CLASSES: Record<NonNullable<CalcMetric['tone']>, string> = {
  default: 'bg-white/80 dark:bg-[#031B19]/75 border-[#0F766E]/20 dark:border-[#14B8A6]/25 text-[#062F2C] dark:text-white',
  primary: 'bg-[#14B8A6]/12 dark:bg-[#0F766E]/25 border-[#14B8A6]/35 text-[#062F2C] dark:text-[#22D3EE]',
  teal: 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-500/30 text-emerald-700 dark:text-emerald-300',
  purple: 'bg-purple-50/90 dark:bg-purple-950/30 border-purple-500/30 text-purple-700 dark:text-purple-300',
  amber: 'bg-amber-50/90 dark:bg-amber-950/30 border-amber-400/40 text-amber-800 dark:text-[#FCD34D]',
  rose: 'bg-rose-50/90 dark:bg-rose-950/30 border-rose-400/40 text-rose-700 dark:text-rose-300',
};

function buildDefaults(fields: CalcFieldConfig[]): Record<string, string> {
  const initial: Record<string, string> = {};
  for (const field of fields) {
    initial[field.id] = field.defaultValue;
  }
  return initial;
}

export function StructuredCalculatorPage({ slug }: StructuredCalculatorPageProps) {
  const tool = getToolBySlug(slug);
  const definition = CALCULATOR_DEFINITIONS[slug];
  const { selectedCountry } = useCountry();

  const [values, setValues] = useState<Record<string, string>>(() =>
    definition ? buildDefaults(definition.fields) : {}
  );
  const [currency, setCurrency] = useState<SupportedCurrency>(
    () => selectedCountry?.currency ?? definition?.defaultCurrency ?? 'USD'
  );
  const [copied, setCopied] = useState(false);

  // Sync defaults when navigating between calculator routes
  useEffect(() => {
    if (definition) {
      setValues(buildDefaults(definition.fields));
      setCurrency(selectedCountry?.currency ?? definition.defaultCurrency ?? 'USD');
      setCopied(false);
    }
  }, [slug, definition, selectedCountry?.currency]);

  const result = useMemo(() => {
    if (!definition) return null;
    return definition.compute(values, currency);
  }, [definition, values, currency]);

  if (!tool || !definition || !result) {
    return <NotFoundPage />;
  }

  const handleFieldChange = (id: string, nextValue: string) => {
    setValues((prev) => ({ ...prev, [id]: nextValue }));
  };

  const handleReset = () => {
    setValues(buildDefaults(definition.fields));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result.valid || !result.copySummary) return;
    try {
      await navigator.clipboard.writeText(result.copySummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const activeCurrencyMeta = ALL_CURRENCIES.find((c) => c.code === currency);

  return (
    <ToolPageShell
      tool={tool}
      formulaDisplay={definition.formulaDisplay}
      methodology={definition.methodology}
      assumptions={definition.assumptions}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Input Form Column */}
        <div className="lg:col-span-5 hr-glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#062F2C] dark:text-white">
                Calculator Inputs
              </h2>
              <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 mt-0.5">
                Results update instantly as you edit values.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#68738A] dark:text-slate-300 hover:text-[#172554] dark:hover:text-white bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-700 transition-colors shrink-0"
              aria-label="Reset calculator inputs"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          {/* Optional Country Terminology Banner */}
          {selectedCountry && (
            <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-[#DBEAFE]/50 dark:bg-[#2563EB]/10 border border-[#2563EB]/20 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0 text-[#172554] dark:text-blue-200">
                <Globe className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {selectedCountry.flag} <strong>{selectedCountry.shortName}</strong> preference ({selectedCountry.dateFormatLabel})
                </span>
              </div>
              <Link
                to={selectedCountry.path}
                className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline shrink-0"
              >
                Country Guide
              </Link>
            </div>
          )}

          <div className="space-y-4">
            {/* Currency Selector */}
            {definition.supportsCurrency && (
              <div>
                <label
                  htmlFor={`calc-currency-${slug}`}
                  className="block text-xs font-semibold text-[#1E293B] dark:text-slate-200 mb-1.5"
                >
                  Currency
                </label>
                <select
                  id={`calc-currency-${slug}`}
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as SupportedCurrency)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm font-medium text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
                >
                  {ALL_CURRENCIES.map((cur) => (
                    <option key={cur.code} value={cur.code}>
                      {cur.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Dynamic Fields */}
            {definition.fields.map((field) => {
              const inputId = `calc-${slug}-${field.id}`;
              const val = values[field.id] ?? '';

              if (field.type === 'select' && field.options) {
                return (
                  <div key={field.id}>
                    <label
                      htmlFor={inputId}
                      className="block text-xs font-semibold text-[#1E293B] dark:text-slate-200 mb-1.5"
                    >
                      {field.label}
                    </label>
                    <select
                      id={inputId}
                      value={val}
                      onChange={(e) => handleFieldChange(field.id, e.target.value)}
                      className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    {field.hint && (
                      <p className="mt-1 text-[11px] text-[#68738A] dark:text-slate-400">
                        {field.hint}
                      </p>
                    )}
                  </div>
                );
              }

              const inputType = field.type === 'date' ? 'date' : 'number';

              return (
                <div key={field.id}>
                  <label
                    htmlFor={inputId}
                    className="block text-xs font-semibold text-[#1E293B] dark:text-slate-200 mb-1.5"
                  >
                    {field.label}
                    {field.type === 'currency' && activeCurrencyMeta && (
                      <span className="ml-1 font-mono font-normal text-[#68738A] dark:text-slate-400">
                        ({activeCurrencyMeta.code})
                      </span>
                    )}
                    {field.type === 'percent' && (
                      <span className="ml-1 font-mono font-normal text-[#68738A] dark:text-slate-400">
                        (%)
                      </span>
                    )}
                  </label>
                  <input
                    id={inputId}
                    type={inputType}
                    value={val}
                    min={field.min}
                    max={field.max}
                    step={field.step ?? (field.type === 'currency' || field.type === 'percent' ? 'any' : undefined)}
                    placeholder={field.placeholder}
                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm text-[#1E293B] dark:text-white tabular-nums focus:border-[#2563EB] focus:outline-none"
                  />
                  {field.hint && (
                    <p className="mt-1 text-[11px] text-[#68738A] dark:text-slate-400 leading-relaxed">
                      {field.hint}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-7 space-y-5">
          {!result.valid ? (
            <div
              role="alert"
              className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 rounded-2xl p-6 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-rose-800 dark:text-rose-200">
                  Check Your Input Values
                </h3>
                <p className="text-sm text-rose-700 dark:text-rose-300 mt-1">
                  {result.error || 'Please enter valid numbers to calculate results.'}
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Hero Primary Result Card */}
              <div className="bg-gradient-to-br from-[#063E38] via-[#0F766E] to-[#084D47] border border-[#22D3EE]/40 rounded-2xl p-6 sm:p-8 text-white shadow-[0_14px_38px_-14px_rgba(20,184,166,0.5)]">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#B8D7D1]">
                      {result.primaryLabel}
                    </p>
                    <p className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums break-words text-[#FCD34D]">
                      {result.primaryValue}
                    </p>
                    {result.primarySubtext && (
                      <p className="mt-2 text-xs sm:text-sm text-[#EAF6F4]/90 tabular-nums">
                        {result.primarySubtext}
                      </p>
                    )}
                  </div>
                  {result.copySummary && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-semibold text-white transition-colors shrink-0 whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Summary</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Supporting Metric Grid */}
              {result.metrics.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {result.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className={`rounded-2xl border p-4 sm:p-5 ${TONE_CLASSES[metric.tone ?? 'default']}`}
                    >
                      <p className="text-xs font-medium opacity-80">{metric.label}</p>
                      <p className="mt-1 text-xl sm:text-2xl font-bold tabular-nums tracking-tight">
                        {metric.value}
                      </p>
                      {metric.subtext && (
                        <p className="mt-1 text-xs opacity-75">{metric.subtext}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Detailed Calculation Breakdown Table */}
              {result.breakdown.length > 0 && (
                <div className="hr-glass-card rounded-2xl overflow-hidden">
                  <div className="px-5 sm:px-6 py-4 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20">
                    <h3 className="text-sm sm:text-base font-bold text-[#062F2C] dark:text-white">
                      Detailed Calculation Breakdown
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <tbody className="divide-y divide-[#0F766E]/10 dark:divide-[#14B8A6]/15">
                        {result.breakdown.map((row, idx) => (
                          <tr
                            key={`${row.label}-${idx}`}
                            className={
                              row.highlight
                                ? 'bg-[#14B8A6]/12 dark:bg-[#14B8A6]/15 font-semibold'
                                : ''
                            }
                          >
                            <td className="px-5 sm:px-6 py-3.5 text-[#062F2C] dark:text-[#EAF6F4]">
                              <div>{row.label}</div>
                              {row.note && (
                                <div className="text-xs font-normal text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75">
                                  {row.note}
                                </div>
                              )}
                            </td>
                            <td className="px-5 sm:px-6 py-3.5 text-right font-mono tabular-nums text-[#062F2C] dark:text-white whitespace-nowrap">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Optional Explanation Note */}
              {result.explanation && (
                <div className="hr-glass-card rounded-2xl p-5 text-sm text-[#0F2E2B]/80 dark:text-[#B8D7D1]/90 leading-relaxed">
                  {result.explanation}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </ToolPageShell>
  );
}
