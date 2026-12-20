import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { PREMIUM_CATEGORIES } from '../data/categories15';
import { COUNTRIES } from '../data/countries';

export function Footer() {
  return (
    <footer className="bg-white/90 dark:bg-[#021412]/95 border-t border-[#0F766E]/20 dark:border-[#14B8A6]/25 mt-20 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="sm" />
            <p className="text-xs font-semibold tracking-wider uppercase text-[#0F766E] dark:text-[#D6A84F]">
              Hire • Manage • Payroll • Grow
            </p>
            <p className="text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 leading-relaxed max-w-sm">
              All-in-one international HR toolkit providing free browser-based calculators,
              generators, and planners for businesses, HR professionals, and employees.
            </p>
            <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75">
              Domain: <span className="font-mono text-[#062F2C] dark:text-white">rajhrbox.online</span>
              {' · '}
              Founder: <span className="font-semibold text-[#062F2C] dark:text-white">Raj Singh Sengar</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#062F2C] dark:text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85">
              <li>
                <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  All Categories
                </Link>
              </li>
              <li>
                <Link to="/countries" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Countries
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories (all 15 compact 2-col) */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold text-[#062F2C] dark:text-white mb-4">HR Categories (15)</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85">
              {PREMIUM_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={category.path}
                    className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors"
                  >
                    {category.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold text-[#062F2C] dark:text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85">
              <li>
                <Link to="/about" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  About RajHRBox
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Countries strip */}
        <div className="mt-10 pt-6 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <span className="font-semibold text-[#062F2C] dark:text-white">Countries:</span>
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] transition-colors whitespace-nowrap"
            >
              {country.flag} {country.shortName}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <p>© RajHRBox | A RajToolBox Network Project</p>
          <p>
            Founder: <span className="font-semibold text-[#062F2C] dark:text-white">Raj Singh Sengar</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
