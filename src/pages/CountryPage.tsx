import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  ExternalLink,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { HR_TOOLS, TOOL_CATEGORIES } from '../data/tools';
import { useCountry } from '../hooks/useCountry';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

export function CountryPage() {
  const { slug } = useParams<{ slug: string }>();
  const country = slug ? getCountryBySlug(slug) : undefined;
  const { selectedCountrySlug, setCountrySlug } = useCountry();

  if (!country) {
    return <NotFoundPage />;
  }

  const isPreferred = selectedCountrySlug === country.slug;

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Countries', path: '/#countries' },
    { name: country.name, path: country.path },
  ];

  const featuredPayroll = HR_TOOLS.filter(
    (t) => t.primaryCategory === 'salary-payroll' || t.primaryCategory === 'compensation-benefits'
  ).slice(0, 6);

  const featuredHr = HR_TOOLS.filter(
    (t) =>
      t.primaryCategory === 'attendance-leave' ||
      t.primaryCategory === 'recruitment-hiring' ||
      t.primaryCategory === 'workforce-management'
  ).slice(0, 6);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: country.seoTitle,
      url: `https://rajhrbox.online${country.path}`,
      description: country.seoDescription,
      isPartOf: {
        '@type': 'WebSite',
        name: 'RajHRBox',
        url: 'https://rajhrbox.online',
      },
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={country.seoTitle}
        description={country.seoDescription}
        path={country.path}
        breadcrumbs={breadcrumbs}
        structuredData={structuredData}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li>
            <Link to="/#countries" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
              Countries
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-medium text-[#1E293B] dark:text-slate-100" aria-current="page">
            {country.name}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <header className="bg-white dark:bg-[#111A2E] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 lg:p-10 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-2">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>International HR &amp; Payroll Guide</span>
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172554] dark:text-white tracking-tight flex items-center gap-3">
              <span aria-hidden="true">{country.flag}</span>
              <span>HR Tools for {country.name}</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#68738A] dark:text-slate-300 leading-relaxed">
              {country.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setCountrySlug(isPreferred ? null : country.slug)}
              className={`inline-flex items-center gap-2 h-11 px-5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                isPreferred
                  ? 'bg-[#059669] hover:bg-[#047857] text-white'
                  : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
              }`}
            >
              {isPreferred ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Preferred Country Active</span>
                </>
              ) : (
                <span>Set as Preferred Country</span>
              )}
            </button>
            <Link
              to={`/tools?country=${country.slug}`}
              className="inline-flex items-center gap-1.5 h-11 px-5 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#172554] dark:text-white hover:border-[#2563EB] transition-colors whitespace-nowrap"
            >
              <span>Filter All Tools</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Regional Metadata Strip */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div>
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Currency</p>
            <p className="mt-1 text-base font-bold text-[#172554] dark:text-white tabular-nums">
              {country.currency} ({country.currencySymbol})
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Date Format</p>
            <p className="mt-1 text-base font-bold text-[#172554] dark:text-white font-mono">
              {country.dateFormatLabel}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Typical Workweek Reference</span>
            </p>
            <p className="mt-1 text-base font-bold text-[#172554] dark:text-white">
              {country.workWeekLabel}
            </p>
          </div>
        </div>
      </header>

      {/* Manual Rate Compliance Disclaimer */}
      <section className="mb-10 bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-800/50 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4">
        <ShieldAlert className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-2">
          <h2 className="text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200">
            Manual Rate Input Notice — No Hardcoded Tax or Statutory Tables
          </h2>
          <p className="text-xs sm:text-sm text-amber-800/95 dark:text-amber-300 leading-relaxed">
            {country.manualRateGuidance}
          </p>
          <a
            href={country.officialAuthorityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline"
          >
            <span>Verify official guidance: {country.officialAuthorityLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Local HR Terminology Grid */}
      <section className="mb-12 bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white mb-5">
          Common HR &amp; Payroll Terminology in {country.shortName}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-4 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/70 dark:border-slate-800">
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Gross Pay Term</p>
            <p className="mt-1 text-sm font-bold text-[#172554] dark:text-white">{country.terminology.grossPay}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/70 dark:border-slate-800">
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Take-Home Term</p>
            <p className="mt-1 text-sm font-bold text-[#172554] dark:text-white">{country.terminology.netPay}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/70 dark:border-slate-800">
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Leave Terminology</p>
            <p className="mt-1 text-sm font-bold text-[#172554] dark:text-white">{country.terminology.leaveTerm}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/70 dark:border-slate-800">
            <p className="text-xs font-medium text-[#68738A] dark:text-slate-400">Payroll Cycle</p>
            <p className="mt-1 text-sm font-bold text-[#172554] dark:text-white">{country.terminology.payrollTerm}</p>
          </div>
        </div>
        <p className="mt-4 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          {country.terminology.statutoryNote}
        </p>
      </section>

      {/* Quick Category Filters */}
      <section className="mb-12">
        <h2 className="text-xl font-bold text-[#172554] dark:text-white mb-4">
          Browse Categories for {country.shortName}
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {TOOL_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/tools?category=${cat.id}&country=${country.slug}`}
              className="px-4 py-2 rounded-xl bg-white dark:bg-[#111A2E] border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm font-medium text-[#1E293B] dark:text-slate-200 hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Salary, Payroll & Compensation Tools */}
      <section className="mb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-1">
              Formatted in {country.currency} ({country.currencySymbol})
            </p>
            <h2 className="text-2xl font-bold text-[#172554] dark:text-white">
              Salary, Payroll &amp; Compensation Tools
            </h2>
          </div>
          <Link
            to={`/tools?category=salary-payroll&country=${country.slug}`}
            className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredPayroll.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Attendance, Recruitment & Workforce Tools */}
      <section className="mb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#059669] mb-1">
              Global People Operations
            </p>
            <h2 className="text-2xl font-bold text-[#172554] dark:text-white">
              Attendance, Hiring &amp; Workforce Tools
            </h2>
          </div>
          <Link
            to={`/tools?country=${country.slug}`}
            className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            Browse all {HR_TOOLS.length} tools
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredHr.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Switch to Other Supported Countries */}
      <section className="bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#172554] dark:text-white mb-4">
          Explore Other Countries
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {COUNTRIES.filter((c) => c.slug !== country.slug).map((other) => (
            <Link
              key={other.slug}
              to={other.path}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/70 dark:border-slate-800 hover:border-[#2563EB] transition-colors text-sm font-medium text-[#172554] dark:text-slate-100"
            >
              <span aria-hidden="true">{other.flag}</span>
              <span className="truncate">{other.shortName}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
