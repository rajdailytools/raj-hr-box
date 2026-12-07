import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Layers, Lock, ShieldCheck, UserCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HR_TOOLS, TOOL_CATEGORIES } from '../data/tools';

export function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title="About RajHRBox – Privacy-First HR Tools by Raj Singh Sengar"
        description="Learn about RajHRBox, founded by Raj Singh Sengar as part of the RajToolBox Network to offer free, browser-based HR document generators and calculators."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]}
      />

      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-medium text-[#172033] dark:text-slate-100" aria-current="page">
            About Us
          </li>
        </ol>
      </nav>

      <header className="mb-10">
        <p className="text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF] mb-2">
          Part of RajToolBox Network · rajhrbox.online
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101B3D] dark:text-white tracking-tight text-balance">
          About RajHRBox
        </h1>
        <p className="mt-3 text-base text-[#68738A] dark:text-slate-300 leading-relaxed max-w-3xl">
          RajHRBox is a dedicated collection of free online HR tools crafted to help HR managers,
          startup founders, small business owners, and employees handle everyday people operations
          quickly, accurately, and privately.
        </p>
      </header>

      <div className="space-y-8">
        <section className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">Our Mission</h2>
          <p className="text-sm sm:text-base text-[#68738A] dark:text-slate-300 leading-relaxed">
            Small and growing teams spend hours formatting offer letters, verifying notice period
            dates, calculating attendance rates, or organizing weekly shift schedules in messy
            spreadsheets. Enterprise HR suites are often expensive and over-engineered for routine
            tasks.
          </p>
          <p className="text-sm sm:text-base text-[#68738A] dark:text-slate-300 leading-relaxed">
            RajHRBox bridges that gap with {HR_TOOLS.length} focused, browser-based HR utilities
            grouped across {TOOL_CATEGORIES.length} practical categories—each designed with clean
            defaults, instant calculations, editable print-ready layouts, and valid CSV exports.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-[#3157D5]/10 text-[#3157D5] dark:text-[#7C9BFF] flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#101B3D] dark:text-white">
              Local Browser Processing
            </h3>
            <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
              Employee photos, compensation figures, and personnel records stay inside your browser
              memory and are never transmitted to external databases.
            </p>
          </div>

          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-[#7655D9]/10 text-[#7655D9] dark:text-[#A892F8] flex items-center justify-center mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#101B3D] dark:text-white">
              Built for Practical Output
            </h3>
            <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
              Every generator supports clean copy-to-clipboard, editable previews, print-to-PDF
              stylesheets, Word downloads, or RFC-4180 CSV exports.
            </p>
          </div>

          <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-[#16B8A6]/10 text-[#0E9F8E] dark:text-[#2DD4BF] flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#101B3D] dark:text-white">
              Honest &amp; Accessible
            </h3>
            <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
              No account walls, no misleading metrics, and responsive interfaces tested across
              mobile phones, tablets, and desktop monitors.
            </p>
          </div>
        </section>

        {/* Founder & Network */}
        <section className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#16B8A6]">
              <UserCheck className="w-4 h-4" />
              <span>Founder &amp; Parent Network</span>
            </div>
            <h2 className="text-xl font-bold text-[#101B3D] dark:text-white">
              Founded by Raj Singh Sengar
            </h2>
            <p className="text-sm text-[#68738A] dark:text-slate-300 leading-relaxed">
              RajHRBox is built in India by <strong className="text-[#101B3D] dark:text-white">Raj Singh Sengar</strong>{' '}
              as a specialized vertical within the{' '}
              <strong className="text-[#101B3D] dark:text-white">RajToolBox Network</strong>—an
              independent ecosystem of fast, clean, and reliable web utilities built to simplify
              daily professional workflows.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore All Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
