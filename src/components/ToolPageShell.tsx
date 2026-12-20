import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight, Heart, ShieldCheck } from 'lucide-react';
import { getCategoryById, getToolBySlug, HR_TOOLS, type HRToolMeta } from '../data/tools';
import { SeoHead } from './SeoHead';
import { ToolIcon } from './ToolIcon';
import { useRecentTools } from '../hooks/useRecentTools';
import { useSavedTools } from '../hooks/useSavedTools';
import { Adsterra300x250 } from './ads/Adsterra300x250';
import { Adsterra320x50 } from './ads/Adsterra320x50';

interface ToolPageShellProps {
  tool: HRToolMeta;
  children: React.ReactNode;
  formulaDisplay?: string;
  methodology?: string[];
  assumptions?: string[];
}

export function ToolPageShell({
  tool,
  children,
  formulaDisplay,
  methodology,
  assumptions,
}: ToolPageShellProps) {
  const { recordToolVisit } = useRecentTools();
  const { isSaved, toggleSaved } = useSavedTools();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const primaryCategory = getCategoryById(tool.primaryCategory);
  const saved = isSaved(tool.slug);

  useEffect(() => {
    recordToolVisit(tool.slug);
  }, [tool.slug, recordToolVisit]);

  const relatedTools = tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is HRToolMeta => Boolean(item));

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'All Tools', path: '/tools' },
    { name: tool.name, path: tool.path },
  ];

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      url: `https://rajhrbox.online${tool.path}`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      description: tool.seoDescription,
      creator: {
        '@type': 'Person',
        name: 'Raj Singh Sengar',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RajHRBox',
        url: 'https://rajhrbox.online',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        path={tool.path}
        breadcrumbs={breadcrumbs}
        structuredData={structuredData}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6 no-print">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/tools" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
              All Tools
            </Link>
          </li>
          {primaryCategory && (
            <>
              <li aria-hidden="true">
                <ChevronRight className="w-3.5 h-3.5" />
              </li>
              <li>
                <Link
                  to={`/tools?category=${primaryCategory.id}`}
                  className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors"
                >
                  {primaryCategory.name}
                </Link>
              </li>
            </>
          )}
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-medium text-[#172033] dark:text-slate-100" aria-current="page">
            {tool.name}
          </li>
        </ol>
      </nav>

      {/* Tool Header */}
      <header className="mb-8 no-print">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#0F766E]/15 dark:bg-[#07312D] border border-[#0F766E]/25 dark:border-[#14B8A6]/40 text-[#0F766E] dark:text-[#22D3EE] flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_18px_rgba(20,184,166,0.2)]">
              <ToolIcon name={tool.iconName} className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#0F766E] dark:text-[#D6A84F] mb-1">
                {primaryCategory?.name} · Free Online HR Tool
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight text-balance">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-3xl leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSaved(tool.slug)}
            aria-pressed={saved}
            className={`shrink-0 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              saved
                ? 'bg-[#F97316]/15 border-[#F97316]/55 text-[#F97316]'
                : 'hr-glass-card text-[#062F2C] dark:text-[#B8D7D1] hover:border-[#F97316]/55 hover:text-[#F97316]'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#F97316]' : ''}`} aria-hidden="true" />
            <span>{saved ? 'Saved' : 'Save Tool'}</span>
          </button>
        </div>

        {/* Browser-Side Privacy Notice */}
        <div className="mt-5 flex items-center gap-2.5 px-4 py-3 rounded-xl hr-glass-card text-xs sm:text-sm text-[#0F2E2B]/80 dark:text-[#B8D7D1]/90">
          <ShieldCheck className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#062F2C] dark:text-white">Privacy Notice:</strong>{' '}
            All inputs and generated HR documents are processed locally in your browser. Private employee data is never uploaded to external servers.
          </span>
        </div>
      </header>

      {/* Tool Interactive Workspace */}
      <section aria-label={`${tool.name} workspace`} className="mb-14">
        {children}
      </section>

      {/* Educational, Example, SEO Guide & FAQ Sections */}
      <div className="space-y-12 no-print">
        {/* How to Use + Practical Example Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-5">
              How to Use the {tool.name}
            </h2>
            <ol className="space-y-4">
              {tool.howToUse.map((step, index) => (
                <li key={index} className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#172033] dark:text-slate-200 leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-[#3157D5]/10 dark:bg-[#3157D5]/25 text-[#3157D5] dark:text-[#8CA8FF] font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="lg:col-span-5 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#16B8A6] mb-1">Worked Example</p>
              <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-3">
                Practical HR Scenario
              </h2>
              <p className="text-sm text-[#68738A] dark:text-slate-300 leading-relaxed mb-4">
                {tool.example.scenario}
              </p>
              <div className="space-y-2 pb-4 mb-4 border-b border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-semibold text-[#172033] dark:text-slate-200">Sample Inputs</p>
                <ul className="space-y-1.5 text-sm text-[#68738A] dark:text-slate-300">
                  {tool.example.inputs.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#3157D5] dark:text-[#7C9BFF] font-bold" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#172033] dark:text-slate-200 mb-1">Result Summary</p>
                <p className="text-sm text-[#172033] dark:text-slate-200 leading-relaxed">
                  {tool.example.outputSummary}
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Optional Formula, Methodology & Assumptions */}
        {(formulaDisplay || (methodology && methodology.length > 0) || (assumptions && assumptions.length > 0)) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-7 bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-1">Formula &amp; Methodology</p>
              <h2 className="text-xl font-bold text-[#172554] dark:text-white mb-4">
                How This Calculation Works
              </h2>
              {formulaDisplay && (
                <div className="mb-4 px-4 py-3 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 font-mono text-xs sm:text-sm text-[#172554] dark:text-blue-200 leading-relaxed">
                  {formulaDisplay}
                </div>
              )}
              {methodology && methodology.length > 0 && (
                <ul className="space-y-2.5 text-sm text-[#68738A] dark:text-slate-300 leading-relaxed">
                  {methodology.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#059669] font-bold mt-0.5" aria-hidden="true">·</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {assumptions && assumptions.length > 0 && (
              <section className="lg:col-span-5 bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
                <p className="text-xs font-semibold text-[#06B6D4] mb-1">Transparency Note</p>
                <h2 className="text-xl font-bold text-[#172554] dark:text-white mb-4">
                  Assumptions &amp; Limitations
                </h2>
                <ul className="space-y-2.5 text-sm text-[#68738A] dark:text-slate-300 leading-relaxed">
                  {assumptions.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#2563EB] dark:text-[#60A5FA] font-bold mt-0.5" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}

        {/* SEO Guide Content + Desktop Sidebar Advertisement (stacks naturally on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-8 bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#172554] dark:text-white mb-4">
              {tool.seoGuide.heading}
            </h2>
            <div className="space-y-3.5 text-sm sm:text-[15px] text-[#68738A] dark:text-slate-300 leading-relaxed max-w-4xl">
              {tool.seoGuide.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <Adsterra300x250 slotId={`tool-sidebar-${tool.slug}`} />
          </div>
        </div>

        {/* FAQs Accordion */}
        <section className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white mb-5">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
            {tool.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left py-1"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-semibold text-[#172033] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#68738A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#3157D5] dark:text-[#7C9BFF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#68738A] dark:text-slate-300 leading-relaxed max-w-4xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Pending 320x50 Banner Slot (inactive until external script URL is supplied) */}
        <Adsterra320x50 slotId={`tool-mid-${tool.slug}`} />

        {/* Related HR Tools */}
        {relatedTools.length > 0 && (
          <section aria-labelledby="related-tools-heading">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 id="related-tools-heading" className="text-xl font-bold text-[#101B3D] dark:text-white">
                Related HR Tools
              </h2>
              <Link
                to="/tools"
                className="text-sm font-medium text-[#3157D5] dark:text-[#7C9BFF] hover:underline whitespace-nowrap"
              >
                Browse all {HR_TOOLS.length} tools
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((rel) => {
                const relCat = getCategoryById(rel.primaryCategory);
                return (
                  <Link
                    key={rel.slug}
                    to={rel.path}
                    className="group bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 hover:border-[#3157D5]/50 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] text-[#3157D5] dark:text-[#7C9BFF] flex items-center justify-center mb-3.5 group-hover:bg-[#3157D5] group-hover:text-white transition-colors">
                        <ToolIcon name={rel.iconName} className="w-5 h-5" />
                      </div>
                      <p className="text-xs text-[#68738A] dark:text-slate-400 mb-1">{relCat?.name}</p>
                      <h3 className="text-base font-bold text-[#101B3D] dark:text-white group-hover:text-[#3157D5] dark:group-hover:text-[#7C9BFF] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#68738A] dark:text-slate-400 line-clamp-2">
                        {rel.shortDescription}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF]">
                      <span>Open Tool</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
