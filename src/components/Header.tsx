import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../hooks/useTheme';
import { SearchModal } from './SearchModal';
import { HR_TOOLS } from '../data/tools';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAnchorClick = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive
        ? 'text-[#3157D5] dark:text-[#7C9BFF]'
        : 'text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0C1224]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/90 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark */}
          <Logo />

          {/* Zone 2: Primary navigation links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/tools" className={navLinkClass}>
              All Tools
            </NavLink>
            <a
              href="/#countries"
              onClick={handleAnchorClick('countries')}
              className="text-sm font-medium text-[#68738A] dark:text-slate-300 hover:text-[#172554] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Countries
            </a>
            <a
              href="/#categories"
              onClick={handleAnchorClick('categories')}
              className="text-sm font-medium text-[#68738A] dark:text-slate-300 hover:text-[#172554] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
            >
              Categories
            </a>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: Search, Theme toggle, Mobile drawer trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 h-10 px-3 sm:px-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-[#F7F8FC] dark:bg-[#131C35] text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white hover:border-[#3157D5]/40 transition-colors text-sm whitespace-nowrap shrink-0"
              aria-label="Search HR tools"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden lg:inline text-xs font-medium">Search tools</span>
              <kbd className="hidden lg:inline-block text-[11px] font-mono text-[#68738A] dark:text-slate-400 pl-1">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 hover:border-[#3157D5]/40 transition-colors shrink-0"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#16B8A6]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#3157D5]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#131C35] text-[#172033] dark:text-slate-200 shrink-0"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C1224] px-4 py-4 space-y-1"
            aria-label="Mobile navigation"
          >
            <Link
              to="/"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F7F8FC] dark:hover:bg-[#131C35]"
            >
              Home
            </Link>
            <Link
              to="/tools"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E293B] dark:text-slate-100 hover:bg-[#F4F7FC] dark:hover:bg-[#111A2E]"
            >
              All Tools ({HR_TOOLS.length})
            </Link>
            <a
              href="/#countries"
              onClick={handleAnchorClick('countries')}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E293B] dark:text-slate-100 hover:bg-[#F4F7FC] dark:hover:bg-[#111A2E]"
            >
              Countries (10)
            </a>
            <a
              href="/#categories"
              onClick={handleAnchorClick('categories')}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#1E293B] dark:text-slate-100 hover:bg-[#F4F7FC] dark:hover:bg-[#111A2E]"
            >
              Categories
            </a>
            <Link
              to="/about"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F7F8FC] dark:hover:bg-[#131C35]"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#172033] dark:text-slate-100 hover:bg-[#F7F8FC] dark:hover:bg-[#131C35]"
            >
              Contact
            </Link>
          </nav>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
