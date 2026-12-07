import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

interface LegalLayoutProps {
  title: string;
  seoTitle: string;
  seoDescription: string;
  path: string;
  lastUpdated: string;
  children: React.ReactNode;
}

function LegalShell({
  title,
  seoTitle,
  seoDescription,
  path,
  lastUpdated,
  children,
}: LegalLayoutProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={seoTitle}
        description={seoDescription}
        path={path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: title, path },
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
            {title}
          </li>
        </ol>
      </nav>

      <article className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-10 space-y-6">
        <header className="pb-5 border-b border-slate-200/80 dark:border-slate-800">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white tracking-tight">
            {title}
          </h1>
          <p className="text-xs text-[#68738A] dark:text-slate-400 mt-2">
            Last Updated: {lastUpdated} · RajHRBox (rajhrbox.online)
          </p>
        </header>
        <div className="space-y-5 text-sm sm:text-[15px] text-[#68738A] dark:text-slate-300 leading-relaxed">
          {children}
        </div>
      </article>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      seoTitle="Privacy Policy – RajHRBox"
      seoDescription="Read the RajHRBox Privacy Policy. Learn how all HR document generators and calculators run locally in your browser without uploading private employee data."
      path="/privacy-policy"
      lastUpdated="2026"
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Browser-Side Processing &amp; Employee Data Privacy
        </h2>
        <p>
          RajHRBox (rajhrbox.online), part of the RajToolBox Network founded by Raj Singh Sengar,
          is architected as a privacy-first client-side web application. All HR inputs—including
          employee names, IDs, photographs, salary details, attendance counts, shift rosters, and
          interview notes—are processed entirely inside your local web browser.
        </p>
        <p>
          We do not transmit, store, log, or sell private employee records or generated HR
          documents on external servers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Local Browser Storage (localStorage)
        </h2>
        <p>
          RajHRBox uses your browser&apos;s localStorage strictly for two non-sensitive interface
          preferences:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Saving your preferred Light or Dark color theme (<code className="font-mono">rajhrbox-theme</code>).</li>
          <li>Remembering the slugs of tools you recently opened (<code className="font-mono">rajhrbox-recent-tools</code>) so you can return to them faster. You may clear this list at any time.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          3. Third-Party Links &amp; Hosting
        </h2>
        <p>
          RajHRBox is served via modern static web hosting infrastructure (such as Vercel) and loads
          web typography from Google Fonts. Standard HTTP access logs may be maintained by hosting
          providers for security and uptime protection.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">4. Contact</h2>
        <p>
          If you have any questions regarding this Privacy Policy, please reach out via our{' '}
          <Link to="/contact" className="text-[#3157D5] dark:text-[#7C9BFF] font-medium hover:underline">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </section>
    </LegalShell>
  );
}

export function DisclaimerPage() {
  return (
    <LegalShell
      title="Disclaimer"
      seoTitle="Disclaimer – RajHRBox"
      seoDescription="Important legal and operational disclaimer for using HR letter templates, calculators, and workforce schedules on RajHRBox."
      path="/disclaimer"
      lastUpdated="2026"
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Informational &amp; Productivity Purpose Only
        </h2>
        <p>
          All HR document templates, calculators, schedules, and guides provided on RajHRBox
          (rajhrbox.online) are intended strictly for general informational and workplace
          productivity purposes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Not Legal, Tax, or Compliance Advice
        </h2>
        <p>
          Employment statutes, labor codes, notice period regulations, statutory payroll
          deductions, and disciplinary procedures vary substantially across countries, states, and
          industries. Documents generated through RajHRBox (including offer letters, appointment
          letters, warning letters, and relieving letters) do not constitute legal advice.
        </p>
        <p>
          Organizations and individuals should review all final HR documentation and calculations
          with qualified legal counsel or certified HR compliance specialists before issuing
          legally binding agreements.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          3. Accuracy Verification
        </h2>
        <p>
          While every calculator and template on RajHRBox is carefully built and tested, users are
          solely responsible for verifying inputs, dates, salary figures, and final exported files
          prior to official distribution or payroll processing.
        </p>
      </section>
    </LegalShell>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      title="Terms & Conditions"
      seoTitle="Terms & Conditions – RajHRBox"
      seoDescription="Terms and Conditions governing the use of RajHRBox free online HR tools, templates, and calculators."
      path="/terms"
      lastUpdated="2026"
    >
      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using RajHRBox (rajhrbox.online), part of the RajToolBox Network founded
          by Raj Singh Sengar, you agree to comply with these Terms &amp; Conditions.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          2. Permitted Use of Tools &amp; Outputs
        </h2>
        <p>
          You are granted a free, non-exclusive right to use all 18 HR tools on RajHRBox for
          personal, academic, or commercial workplace operations. You retain full ownership of any
          custom letters, ID cards, CSV rosters, or scorecards you generate.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          3. Intellectual Property
        </h2>
        <p>
          The RajHRBox name, custom logo, website interface, source architecture, and original
          written guides belong to RajHRBox and RajToolBox Network. You may not scrape, clone, or
          redistribute the website codebase as a competing tool directory without permission.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#101B3D] dark:text-white">
          4. Limitation of Liability
        </h2>
        <p>
          RajHRBox is provided on an &quot;as-is&quot; and &quot;as-available&quot; basis without
          warranties of any kind. Neither RajHRBox nor Raj Singh Sengar shall be liable for any
          indirect, incidental, or consequential damages arising from reliance on generated
          templates or calculations.
        </p>
      </section>
    </LegalShell>
  );
}
