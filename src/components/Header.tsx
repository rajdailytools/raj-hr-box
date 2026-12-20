import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Bookmark,
  Globe,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../hooks/useTheme';
import { useSavedTools } from '../hooks/useSavedTools';
import { SearchModal } from './SearchModal';
import { HR_TOOLS } from '../data/tools';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { savedSlugs } = useSavedTools();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive
        ? 'text-[#14B8A6] dark:text-[#22D3EE]'
        : 'text-[#0F2E2B]/80 dark:text-[#B8D7D1] hover:text-[#0F766E] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/88 dark:bg-[#031B19]/88 backdrop-blur-xl border-b border-[#0F766E]/20 dark:border-[#14B8A6]/30 shadow-[0_4px_24px_-8px_rgba(20,184,166,0.22)] no-print">
        {/* Top subtle glass reflection edge */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#14B8A6]/70 to-transparent"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Left: Hamburger menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0F766E]/20 dark:border-[#14B8A6]/25 bg-[#F0FAF8]/80 dark:bg-[#07312D]/70 text-[#062F2C] dark:text-white hover:border-[#14B8A6] hover:shadow-[0_0_16px_rgba(20,184,166,0.3)] transition-all shrink-0"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Desktop inline nav links (compact, clean) */}
            <nav className="hidden lg:flex items-center gap-6 ml-2" aria-label="Main navigation">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/tools" className={navLinkClass}>
                All Tools
              </NavLink>
              <NavLink to="/categories" className={navLinkClass}>
                Categories
              </NavLink>
              <NavLink to="/countries" className={navLinkClass}>
                Countries
              </NavLink>
            </nav>
          </div>

          {/* Center: RajHRBox Glowing Brand Logo */}
          <div className="flex items-center justify-center min-w-0 lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <Logo />
          </div>

          {/* Right: Search, Saved Favorites, Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-transparent hover:border-[#14B8A6]/40 text-[#062F2C] dark:text-white hover:bg-[#14B8A6]/10 transition-all shrink-0"
              aria-label="Search HR tools"
              title="Search HR tools (Ctrl+K)"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            <Link
              to="/saved"
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-transparent hover:border-[#14B8A6]/40 text-[#062F2C] dark:text-white hover:bg-[#14B8A6]/10 transition-all shrink-0"
              aria-label={`Saved favorite tools (${savedSlugs.length})`}
              title="Saved Favorite Tools"
            >
              <Heart
                className={`w-5 h-5 ${
                  savedSlugs.length > 0 ? 'fill-[#F97316] text-[#F97316]' : ''
                }`}
                aria-hidden="true"
              />
              {savedSlugs.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F97316] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-[0_0_8px_rgba(249,115,22,0.6)]">
                  {savedSlugs.length > 99 ? '99+' : savedSlugs.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#0F766E]/25 dark:border-[#14B8A6]/35 bg-[#F0FAF8]/80 dark:bg-[#07312D]/80 text-[#062F2C] dark:text-white hover:border-[#22D3EE] transition-all shrink-0"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <Moon className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[82vw] max-w-xs h-full bg-white dark:bg-[#062F2C] border-r border-[#0F766E]/20 dark:border-[#14B8A6]/35 shadow-2xl flex flex-col">
            <div className="px-5 h-16 flex items-center justify-between border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 rounded-lg text-[#062F2C] dark:text-[#B8D7D1] hover:text-[#14B8A6]"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {[
                { to: '/', label: 'Home', icon: Home },
                { to: '/tools', label: `All HR Tools (${HR_TOOLS.length})`, icon: Wrench },
                { to: '/categories', label: 'All 15 Categories', icon: LayoutGrid },
                { to: '/countries', label: '10 Country Hubs', icon: Globe },
                { to: '/saved', label: `Saved Tools (${savedSlugs.length})`, icon: Bookmark },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold text-[#062F2C] dark:text-white hover:bg-[#14B8A6]/15 hover:text-[#0F766E] dark:hover:text-[#22D3EE] transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="my-4 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20" />

              <p className="px-3.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E] dark:text-[#B8D7D1]/70">
                Information &amp; Policies
              </p>
              {[
                { to: '/about', label: 'About RajHRBox' },
                { to: '/contact', label: 'Contact' },
                { to: '/privacy-policy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms & Conditions' },
                { to: '/disclaimer', label: 'Disclaimer' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block px-3.5 py-2.5 rounded-xl text-sm text-[#0F2E2B]/80 dark:text-[#B8D7D1] hover:bg-[#14B8A6]/10 hover:text-[#0F766E] dark:hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="p-4 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 text-[11px] text-[#0F766E] dark:text-[#B8D7D1]/80">
              <p className="font-semibold text-[#062F2C] dark:text-white">A RajToolBox Network Project</p>
              <p className="mt-0.5">Founder: Raj Singh Sengar</p>
            </div>
          </aside>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
