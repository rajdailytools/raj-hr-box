import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck2,
  Coins,
  Globe,
  Layers,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  getPopularTools,
  getRecentlyAddedTools,
  HR_TOOLS,
  searchTools,
  type ToolType,
} from '../data/tools';
import { PREMIUM_CATEGORIES } from '../data/categories15';
import { COUNTRIES } from '../data/countries';
import { useCountry } from '../hooks/useCountry';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { SeoHead } from '../components/SeoHead';
import { Adsterra320x50 } from '../components/ads/Adsterra320x50';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';

const QUICK_ACCESS_CARDS = [
  {
    label: 'Recruitment',
    to: '/category/recruitment-hiring/',
    icon: Users,
    borderColor: '#22D3EE',
    iconColor: '#22D3EE',
    bgTint: 'from-[#0B4B52]/90 via-[#062F2C]/90 to-[#041F1C]/95',
    glow: '0 0 22px rgba(34,211,238,0.28), inset 0 1px 0 rgba(255,255,255,0.12)',
  },
  {
    label: 'Payroll',
    to: '/category/payroll-salary/',
    icon: Coins,
    borderColor: '#D6A84F',
    iconColor: '#F5C451',
    bgTint: 'from-[#4A3B14]/85 via-[#072B27]/90 to-[#041F1C]/95',
    glow: '0 0 22px rgba(214,168,79,0.28), inset 0 1px 0 rgba(255,255,255,0.12)',
  },
  {
    label: 'Attendance',
    to: '/category/attendance-working-hours/',
    icon: CalendarCheck2,
    borderColor: '#14B8A6',
    iconColor: '#2DD4BF',
    bgTint: 'from-[#094C46]/90 via-[#062F2C]/90 to-[#041F1C]/95',
    glow: '0 0 22px rgba(20,184,166,0.28), inset 0 1px 0 rgba(255,255,255,0.12)',
  },
  {
    label: 'Employee',
    to: '/category/employee-management/',
    icon: UserRound,
    borderColor: '#7C3AED',
    iconColor: '#C084FC',
    bgTint: 'from-[#2C1B57]/90 via-[#0A2530]/90 to-[#041F1C]/95',
    glow: '0 0 22px rgba(124,58,237,0.32), inset 0 1px 0 rgba(255,255,255,0.12)',
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Zap,
    title: 'Easy to Use',
    subtitle: 'HR Tools',
    ringColor: '#F59E0B',
    iconColor: '#FBBF24',
  },
  {
    icon: ShieldCheck,
    title: 'Accurate',
    subtitle: 'Calculators',
    ringColor: '#10B981',
    iconColor: '#34D399',
  },
  {
    icon: Layers,
    title: 'Business &',
    subtitle: 'Employee Friendly',
    ringColor: '#22D3EE',
    iconColor: '#38BDF8',
  },
  {
    icon: Globe,
    title: 'Global HR',
    subtitle: 'Resources',
    ringColor: '#14B8A6',
    iconColor: '#2DD4BF',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { selectedCountrySlug, setCountrySlug } = useCountry();

  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  // Filter Drawer State
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterCountry, setFilterCountry] = useState(selectedCountrySlug || 'all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState<ToolType | 'all'>('all');
  const [filterSort, setFilterSort] = useState<'relevance' | 'alphabetical' | 'recently-added'>('relevance');

  useEffect(() => {
    setFilterCountry(selectedCountrySlug || 'all');
  }, [selectedCountrySlug]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const toolSuggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchTools(query).slice(0, 6);
  }, [query]);

  const categorySuggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PREMIUM_CATEGORIES.filter(
      (cat) =>
        cat.name.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [query]);

  const popularTools = useMemo(() => getPopularTools().slice(0, 6), []);
  const recentTools = useMemo(() => getRecentlyAddedTools().slice(0, 6), []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && toolSuggestions[activeIndex]) {
      navigate(toolSuggestions[activeIndex].path);
      setDropdownOpen(false);
      return;
    }
    const trimmed = query.trim();
    navigate(trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : '/tools');
    setDropdownOpen(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      setActiveIndex(-1);
    } else if (e.key === 'ArrowDown' && toolSuggestions.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % toolSuggestions.length);
    } else if (e.key === 'ArrowUp' && toolSuggestions.length > 0) {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + toolSuggestions.length) % toolSuggestions.length);
    }
  };

  const applyFilterDrawer = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (filterCountry !== 'all') {
      params.set('country', filterCountry);
      setCountrySlug(filterCountry as typeof selectedCountrySlug);
    } else {
      setCountrySlug(null);
    }
    if (filterCategory !== 'all') params.set('category', filterCategory);
    if (filterType !== 'all') params.set('type', filterType);
    if (filterSort !== 'relevance') params.set('sort', filterSort);
    setFilterOpen(false);
    const qs = params.toString();
    navigate(qs ? `/tools?${qs}` : '/tools');
  };

  const resetFilterDrawer = () => {
    setFilterCountry('all');
    setFilterCategory('all');
    setFilterType('all');
    setFilterSort('relevance');
  };

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RajHRBox',
      url: 'https://rajhrbox.online',
      description:
        'Free international HR tools, payroll calculators, recruitment calculators, attendance trackers, and HR document generators.',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://rajhrbox.online/tools?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'RajHRBox',
      url: 'https://rajhrbox.online',
      parentOrganization: {
        '@type': 'Organization',
        name: 'RajToolBox Network',
      },
      founder: {
        '@type': 'Person',
        name: 'Raj Singh Sengar',
      },
    },
  ];

  return (
    <>
      <SeoHead
        title="RajHRBox — Free Online HR Tools & Calculators"
        description={`Explore ${HR_TOOLS.length} free browser-based HR tools & calculators across 15 categories and 10 countries — payroll, salary, attendance, leave, recruitment, performance, analytics & HR documents.`}
        path="/"
        structuredData={structuredData}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-8 space-y-6 sm:space-y-8">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden rounded-[28px] border border-[#0F766E]/20 dark:border-[#14B8A6]/25 bg-gradient-to-br from-[#063833] via-[#042320] to-[#031B19] text-white p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-24px_rgba(3,27,25,0.85)]">
          {/* Subtle ambient radial glows */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#14B8A6]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-[#D6A84F]/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-[#B8D7D1]">
                HIRE <span className="text-[#22D3EE]">•</span> MANAGE{' '}
                <span className="text-[#D6A84F]">•</span> PAYROLL{' '}
                <span className="text-[#14B8A6]">•</span> GROW
              </p>

              <h1 className="text-[32px] sm:text-5xl lg:text-[52px] font-extrabold leading-[1.06] tracking-tight">
                <span className="block text-white">Free Online</span>
                <span className="block bg-gradient-to-r from-[#22D3EE] via-[#67E8F9] to-[#2DD4BF] bg-clip-text text-transparent">
                  HR Tools &amp;
                </span>
                <span className="block bg-gradient-to-r from-[#FCD34D] via-[#D6A84F] to-[#F97316] bg-clip-text text-transparent">
                  Calculators
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#B8D7D1]/90 max-w-md leading-relaxed">
                All-in-One HR Toolkit for Businesses, HR Professionals and Employees.
              </p>

              <div className="pt-1.5 flex flex-wrap items-center gap-3">
                <Link
                  to="/tools"
                  className="hr-cta-orange inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-bold text-white"
                >
                  <span>Explore HR Tools</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Floating 3D Workspace Illustration */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#22D3EE]/35 shadow-[0_0_45px_rgba(34,211,238,0.22)] animate-hr-float bg-[#031B19]">
                <img
                  src="/images/hr_hero_workspace.jpg"
                  alt="3D illustration of an HR professional using a glowing analytics dashboard"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full aspect-[16/9] object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031B19]/50 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. FOUR QUICK ACCESS SHORTCUT CARDS */}
        <section aria-label="Quick HR access" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {QUICK_ACCESS_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                style={{
                  borderColor: card.borderColor,
                  boxShadow: card.glow,
                }}
                className={`group rounded-2xl border-[1.5px] bg-gradient-to-b ${card.bgTint} px-4 py-4 sm:py-5 flex flex-col items-center justify-center text-center transition-transform duration-200 hover:-translate-y-1`}
              >
                <div
                  className="mb-2 transition-transform duration-200 group-hover:scale-110"
                  style={{ color: card.iconColor, filter: `drop-shadow(0 0 10px ${card.borderColor}88)` }}
                >
                  <Icon className="w-8 h-8 sm:w-9 sm:h-9" strokeWidth={2} aria-hidden="true" />
                </div>
                <span className="text-sm sm:text-base font-bold text-white tracking-tight">
                  {card.label}
                </span>
              </Link>
            );
          })}
        </section>

        {/* 3. GLOBAL SEARCH BAR + SEPARATE FILTER BUTTON */}
        <section aria-label="Search HR tools" className="relative z-30">
          <div ref={searchWrapRef} className="relative flex items-center gap-2.5 sm:gap-3">
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <Search
                className="w-5 h-5 text-[#062F2C] absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                  setActiveIndex(-1);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search HR tools, calculators or categories..."
                aria-label="Search HR tools, calculators or categories"
                className="w-full h-12 sm:h-14 pl-12 sm:pl-14 pr-11 rounded-full bg-[#EBF7F5] dark:bg-[#EAF6F4] text-[#062F2C] placeholder:text-[#0F2E2B]/65 text-sm sm:text-base font-medium border-2 border-[#14B8A6]/35 focus:border-[#22D3EE] focus:outline-none shadow-[0_10px_28px_-12px_rgba(20,184,166,0.4)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(-1);
                  }}
                  aria-label="Clear search query"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#062F2C]/70 hover:bg-[#062F2C]/10 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </form>

            {/* Separate Filter Drawer Trigger */}
            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              aria-label="Open HR tool filters"
              className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#062F2C] border-[1.5px] border-[#22D3EE]/70 text-[#22D3EE] shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
            </button>

            {/* Autocomplete Dropdown */}
            {dropdownOpen && query.trim().length > 0 && (
              <div className="absolute left-0 right-14 sm:right-16 top-[calc(100%+8px)] rounded-2xl bg-white dark:bg-[#07312D] border border-[#14B8A6]/45 shadow-2xl overflow-hidden max-h-[65vh] overflow-y-auto z-40">
                {toolSuggestions.length === 0 && categorySuggestions.length === 0 ? (
                  <div className="p-5 text-center text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]">
                    No tools or categories matched “{query}”.
                  </div>
                ) : (
                  <div className="p-2.5 space-y-2">
                    {categorySuggestions.length > 0 && (
                      <div className="pb-2 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20">
                        <p className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#D6A84F]">
                          Matching Categories
                        </p>
                        {categorySuggestions.map((cat) => (
                          <Link
                            key={cat.id}
                            to={cat.path}
                            onClick={() => setDropdownOpen(false)}
                            className="flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-[#14B8A6]/15 transition-colors"
                          >
                            <img
                              src={cat.image}
                              alt={cat.name}
                              className="w-8 h-8 rounded-lg object-cover shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#062F2C] dark:text-white truncate">
                                {cat.name}
                              </p>
                              <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 truncate">
                                {cat.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    {toolSuggestions.length > 0 && (
                      <div>
                        <p className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#22D3EE]">
                          Matching Tools
                        </p>
                        {toolSuggestions.map((tool, idx) => (
                          <Link
                            key={tool.slug}
                            to={tool.path}
                            onClick={() => setDropdownOpen(false)}
                            onMouseEnter={() => setActiveIndex(idx)}
                            className={`flex items-center justify-between gap-3 px-2.5 py-2 rounded-xl transition-colors ${
                              idx === activeIndex
                                ? 'bg-[#14B8A6]/20 text-[#062F2C] dark:text-white'
                                : 'hover:bg-[#14B8A6]/10'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-lg bg-[#0F766E]/10 dark:bg-[#031B19] text-[#0F766E] dark:text-[#22D3EE] flex items-center justify-center shrink-0">
                                <ToolIcon name={tool.iconName} className="w-4 h-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#062F2C] dark:text-white truncate">
                                  {tool.name}
                                </p>
                                <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 truncate">
                                  {tool.shortDescription}
                                </p>
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#14B8A6] shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="pt-1 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 text-center">
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full py-2 text-xs font-bold text-[#0F766E] dark:text-[#22D3EE] hover:underline cursor-pointer"
                      >
                        View all matching results in directory →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 4. POPULAR HR CATEGORIES — 15 Categories Auto-Moving Carousel */}
        <section aria-labelledby="categories-heading">
          <div className="flex items-center justify-between gap-3 mb-2">
            <h2
              id="categories-heading"
              className="flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold text-[#062F2C] dark:text-white tracking-tight"
            >
              <span className="w-1.5 h-6 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" aria-hidden="true" />
              <span>Popular HR Categories</span>
            </h2>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#F97316] dark:text-[#F5B041] hover:underline whitespace-nowrap"
            >
              View All <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <CategoryCarousel />
        </section>

        {/* 5. EXPLORE HR TOOLS BY COUNTRY — All 10 Visible Flags */}
        <section aria-labelledby="countries-heading">
          <div className="flex items-center justify-between gap-3 mb-3.5">
            <h2
              id="countries-heading"
              className="flex items-center gap-2.5 text-lg sm:text-2xl font-extrabold text-[#062F2C] dark:text-white tracking-tight"
            >
              <span className="w-1.5 h-6 rounded-full bg-[#14B8A6] shadow-[0_0_10px_#14B8A6]" aria-hidden="true" />
              <span>Explore HR Tools by Country</span>
            </h2>
            <Link
              to="/countries"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#F97316] dark:text-[#F5B041] hover:underline whitespace-nowrap"
            >
              View All <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-5 lg:grid-cols-10 gap-2 sm:gap-2.5">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={country.path}
                className="group hr-glass-card rounded-2xl px-1.5 py-2.5 sm:py-3 flex flex-col items-center justify-center text-center hover:border-[#22D3EE] hover:-translate-y-0.5 transition-all"
              >
                <span
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#031B19]/10 dark:bg-[#031B19]/75 border border-[#14B8A6]/35 flex items-center justify-center text-xl sm:text-2xl leading-none mb-1.5 group-hover:scale-110 transition-transform"
                  aria-hidden="true"
                >
                  {country.flag}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold text-[#062F2C] dark:text-white truncate max-w-full">
                  {country.shortName}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. TWO SIDE-BY-SIDE FEATURE SHOWCASE CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: HR Management Tools */}
          <div className="group relative overflow-hidden rounded-[26px] border-[1.5px] border-[#14B8A6]/55 bg-gradient-to-r from-[#073B36] via-[#062F2C] to-[#041E1C] min-h-[210px] sm:min-h-[235px] flex items-center shadow-[0_14px_34px_-16px_rgba(20,184,166,0.45)]">
            <img
              src="/images/hr_management_team.jpg"
              alt="3D HR management team professionals"
              loading="lazy"
              decoding="async"
              className="w-[46%] sm:w-[48%] h-full object-cover object-top self-stretch transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex-1 p-4 sm:p-6 flex flex-col justify-center items-start gap-2.5">
              <h2 className="text-lg sm:text-2xl font-extrabold text-white leading-tight">
                HR Management Tools
              </h2>
              <p className="text-xs sm:text-sm text-[#B8D7D1]/85 leading-relaxed">
                Employee, Performance, Training &amp; Engagement.
              </p>
              <Link
                to="/category/employee-management/"
                className="mt-1 inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-[0_0_18px_rgba(20,184,166,0.5)] hover:brightness-110 transition-all"
              >
                Explore Tools <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Card 2: HR Analytics & Planning */}
          <div className="group relative overflow-hidden rounded-[26px] border-[1.5px] border-[#D6A84F]/60 bg-gradient-to-r from-[#062A27] via-[#07302C] to-[#1A291F] min-h-[210px] sm:min-h-[235px] flex items-center shadow-[0_14px_34px_-16px_rgba(214,168,79,0.4)]">
            <img
              src="/images/hr_analytics_target.jpg"
              alt="3D HR analytics chart and goal target"
              loading="lazy"
              decoding="async"
              className="w-[46%] sm:w-[48%] h-full object-cover self-stretch transition-transform duration-500 group-hover:scale-105"
            />
            <div className="flex-1 p-4 sm:p-6 flex flex-col justify-center items-start gap-2.5">
              <h2 className="text-lg sm:text-2xl font-extrabold text-white leading-tight">
                HR Analytics &amp; Planning
              </h2>
              <p className="text-xs sm:text-sm text-[#B8D7D1]/85 leading-relaxed">
                Workforce, Cost, Retention &amp; Productivity Tools.
              </p>
              <Link
                to="/category/hr-analytics-workforce-planning/"
                className="hr-cta-orange mt-1 inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full text-white text-xs sm:text-sm font-bold"
              >
                Explore Tools <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 7. WHY CHOOSE RAJHRBOX? — Sleek 4-Item Bar */}
        <section
          aria-label="Why choose RajHRBox"
          className="hr-glass-card rounded-2xl border border-[#14B8A6]/35 px-4 py-4 sm:px-6 sm:py-5"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3">
                  <div
                    className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 flex items-center justify-center bg-[#031B19]/10 dark:bg-[#031B19]/75"
                    style={{ borderColor: item.ringColor, color: item.iconColor }}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="text-xs sm:text-sm font-bold text-[#062F2C] dark:text-white">
                      {item.title}
                    </p>
                    <p className="text-[11px] sm:text-xs font-medium text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. POPULAR HR TOOLS */}
        <section aria-labelledby="popular-tools-heading" className="pt-2">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2
              id="popular-tools-heading"
              className="flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold text-[#062F2C] dark:text-white tracking-tight"
            >
              <span className="w-1.5 h-6 rounded-full bg-[#D6A84F] shadow-[0_0_10px_#D6A84F]" aria-hidden="true" />
              <span>Popular HR Tools</span>
            </h2>
            <Link
              to="/tools?collection=popular"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#F97316] dark:text-[#F5B041] hover:underline whitespace-nowrap"
            >
              View All <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {popularTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Pending 320x50 Banner Slot (inactive until external script URL is supplied) */}
        <Adsterra320x50 slotId="home-mid-320x50" />

        {/* 9. RECENTLY ADDED TOOLS */}
        <section aria-labelledby="recent-tools-heading">
          <div className="flex items-center justify-between gap-3 mb-5">
            <h2
              id="recent-tools-heading"
              className="flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold text-[#062F2C] dark:text-white tracking-tight"
            >
              <span className="w-1.5 h-6 rounded-full bg-[#7C3AED] shadow-[0_0_10px_#7C3AED]" aria-hidden="true" />
              <span>Recently Added Tools</span>
            </h2>
            <Link
              to="/tools?collection=recently-added"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#F97316] dark:text-[#F5B041] hover:underline whitespace-nowrap"
            >
              Browse All {HR_TOOLS.length} <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        {/* Content Area Advertisement (300x250_1) */}
        <div className="pt-4 flex justify-center">
          <Adsterra300x250 slotId="home-footer-300x250" />
        </div>
      </div>

      {/* SLIDE-OVER FILTER DRAWER */}
      {filterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Filter HR tools"
          onClick={() => setFilterOpen(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#F4FAF8] dark:bg-[#062F2C] border border-[#14B8A6]/40 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#062F2C] dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-[#14B8A6]" aria-hidden="true" />
                Filter HR Tools
              </h2>
              <button
                type="button"
                onClick={() => setFilterOpen(false)}
                aria-label="Close filter drawer"
                className="p-2 rounded-xl text-[#062F2C] dark:text-[#B8D7D1] hover:bg-[#14B8A6]/15 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="home-filter-category" className="block text-xs font-bold text-[#0F2E2B] dark:text-[#B8D7D1] mb-1.5">
                  Category (15)
                </label>
                <select
                  id="home-filter-category"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#031B19] border border-[#0F766E]/30 dark:border-[#14B8A6]/40 text-sm text-[#062F2C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                >
                  <option value="all">All 15 Categories</option>
                  {PREMIUM_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="home-filter-country" className="block text-xs font-bold text-[#0F2E2B] dark:text-[#B8D7D1] mb-1.5">
                  Country Preference
                </label>
                <select
                  id="home-filter-country"
                  value={filterCountry}
                  onChange={(e) => setFilterCountry(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#031B19] border border-[#0F766E]/30 dark:border-[#14B8A6]/40 text-sm text-[#062F2C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                >
                  <option value="all">All Countries (Global)</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.flag} {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="home-filter-type" className="block text-xs font-bold text-[#0F2E2B] dark:text-[#B8D7D1] mb-1.5">
                  Tool Type
                </label>
                <select
                  id="home-filter-type"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as ToolType | 'all')}
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#031B19] border border-[#0F766E]/30 dark:border-[#14B8A6]/40 text-sm text-[#062F2C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                >
                  <option value="all">All Tool Types</option>
                  <option value="calculator">Calculator</option>
                  <option value="document-generator">Document Generator</option>
                  <option value="planner-template">Planner &amp; Template</option>
                </select>
              </div>

              <div>
                <label htmlFor="home-filter-sort" className="block text-xs font-bold text-[#0F2E2B] dark:text-[#B8D7D1] mb-1.5">
                  Sort By
                </label>
                <select
                  id="home-filter-sort"
                  value={filterSort}
                  onChange={(e) =>
                    setFilterSort(e.target.value as 'relevance' | 'alphabetical' | 'recently-added')
                  }
                  className="w-full h-11 px-3 rounded-xl bg-white dark:bg-[#031B19] border border-[#0F766E]/30 dark:border-[#14B8A6]/40 text-sm text-[#062F2C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
                >
                  <option value="relevance">Relevance</option>
                  <option value="alphabetical">Alphabetical (A–Z)</option>
                  <option value="recently-added">Recently Added</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={resetFilterDrawer}
                className="flex-1 h-11 rounded-full border border-[#0F766E]/35 dark:border-[#14B8A6]/40 text-sm font-semibold text-[#062F2C] dark:text-[#B8D7D1] hover:bg-[#14B8A6]/10 cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={applyFilterDrawer}
                className="flex-1 hr-cta-orange h-11 rounded-full text-sm font-bold text-white cursor-pointer"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
