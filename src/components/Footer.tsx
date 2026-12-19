import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { TOOL_CATEGORIES } from '../data/tools';

import { COUNTRIES } from '../data/countries';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-[#090E1A] border-t border-slate-200/90 dark:border-slate-800/90 mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="sm" />
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              Manage People. Simplify HR. Work Smarter.
            </p>
            <p className="text-sm text-[#68738A] dark:text-slate-400 leading-relaxed max-w-sm">
              RajHRBox provides free, browser-based HR, payroll, recruitment, attendance, and
              employee management tools built for international teams across 10 countries.
            </p>
            <p className="text-xs text-[#68738A] dark:text-slate-400">
              Domain: <span className="font-mono text-[#1E293B] dark:text-slate-200">rajhrbox.online</span>
              {' · '}
              Founder: <span className="font-medium text-[#1E293B] dark:text-slate-200">Raj Singh Sengar</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#101B3D] dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#68738A] dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  All HR Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Tool Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#101B3D] dark:text-white mb-4">Tool Categories</h3>
            <ul className="space-y-2.5 text-sm text-[#68738A] dark:text-slate-400">
              {TOOL_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/tools?category=${category.id}`}
                    className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#101B3D] dark:text-white mb-4">Policies & Network</h3>
            <ul className="space-y-2.5 text-sm text-[#68738A] dark:text-slate-400">
              <li>
                <Link to="/privacy-policy" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#3157D5] dark:hover:text-[#7C9BFF] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#68738A] dark:text-slate-400">
                Part of <span className="font-medium text-[#172033] dark:text-slate-200">RajToolBox Network</span>
              </li>
            </ul>
          </div>
        </div>

        {/* International Country Hubs Strip */}
        <div className="mt-10 pt-6 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#68738A] dark:text-slate-400">
          <span className="font-semibold text-[#172554] dark:text-slate-200">Countries:</span>
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
            >
              {country.flag} {country.shortName}
            </Link>
          ))}
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#68738A] dark:text-slate-400">
          <p>© 2026 RajHRBox. All Rights Reserved.</p>
          <p>
            RajHRBox · Part of <span className="font-medium text-[#1E293B] dark:text-slate-200">RajToolBox Network</span> · Founded and owned by <span className="font-medium text-[#1E293B] dark:text-slate-200">Raj Singh Sengar</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
