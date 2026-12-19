import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Globe,
  Laptop,
  Lock,
  Search,
  Smartphone,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  getCategoryById,
  getPopularTools,
  getRecentlyAddedTools,
  getToolBySlug,
  getToolsByCategory,
  HR_TOOLS,
  searchTools,
  TOOL_CATEGORIES,
} from '../data/tools';
import { COUNTRIES } from '../data/countries';
import { useCountry } from '../hooks/useCountry';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { useRecentTools } from '../hooks/useRecentTools';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';
import { Adsterra320x50 } from '../components/ads/Adsterra320x50';

const HERO_IMAGE_SRC = '/src/assets/images/hero_hr_workspace_1796643407439.jpg';

const SUGGESTED_SEARCHES = [
  'Salary Calculator',
  'Gross to Net',
  'Overtime Pay',
  'Offer Letter',
  'Cost Per Hire',
  'Leave Accrual',
];

const FEATURED_SLUGS = [
  'gross-to-net-salary-calculator',
  'payroll-calculator',
  'offer-letter-generator',
  'employee-attendance-calculator',
  'recruitment-funnel-calculator',
  'total-compensation-calculator',
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Free Online Tools',
    description: `Access all ${HR_TOOLS.length} HR calculators, generators, and templates with no subscriptions or hidden paywalls.`,
    icon: Sparkles,
  },
  {
    title: 'No Software Installation',
    description: 'Open any tool directly in Chrome, Safari, Edge, or Firefox with zero downloads or sign-up friction.',
    icon: Laptop,
  },
  {
    title: 'Easy to Use',
    description: 'Clean forms with clear labels, editable manual rates, and instant print-ready previews built for daily HR work.',
    icon: Clock,
  },
  {
    title: 'Mobile Friendly',
    description: 'Responsive layouts engineered to work smoothly across phones, tablets, laptops, and wide office monitors.',
    icon: Smartphone,
  },
  {
    title: 'Fast Processing',
    description: 'Real-time calculations, CSV exports, and document generation happen instantaneously in your browser.',
    icon: Zap,
  },
  {
    title: 'Privacy Focused',
    description: 'Employee names, salaries, IDs, and photos stay strictly on your device—never uploaded to external servers.',
    icon: Lock,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose an HR tool.',
    description: 'Browse by category, country hub, or search for the payroll calculator, roster builder, or letter you need.',
  },
  {
    step: '02',
    title: 'Enter the required details.',
    description: 'Complete clearly labeled input fields with manual rates and employee, company, date, or hiring info.',
  },
  {
    step: '03',
    title: 'Generate your result or document.',
    description: 'Review transparent formulas, breakdown tables, or customize the live editable document preview.',
  },
  {
    step: '04',
    title: 'Download or copy the result.',
    description: 'Export as CSV, Word (.doc), PNG, plain text, or a clean print-ready PDF in one click.',
  },
];

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [imgFailed, setImgFailed] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { recentSlugs, clearRecentTools } = useRecentTools();
  const { selectedCountry } = useCountry();

  const popularTools = useMemo(() => getPopularTools().slice(0, 8), []);
  const featuredTools = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) => getToolBySlug(slug)).filter(
        (t): t is NonNullable<typeof t> => Boolean(t)
      ),
    []
  );
  const recentlyAddedTools = useMemo(() => getRecentlyAddedTools().slice(0, 8), []);
  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  const suggestions = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchTools(heroQuery).slice(0, 7);
  }, [heroQuery]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showSuggestions && activeIndex >= 0 && suggestions[activeIndex]) {
      navigate(suggestions[activeIndex].path);
      setShowSuggestions(false);
      return;
    }
    const trimmed = heroQuery.trim();
    if (!trimmed) {
      navigate('/tools');
      return;
    }
    const matches = searchTools(trimmed);
    if (matches.length === 1) {
      navigate(matches[0].path);
    } else {
      navigate(`/tools?q=${encodeURIComponent(trimmed)}`);
    }
    setShowSuggestions(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setActiveIndex(-1);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'RajHRBox',
      url: 'https://rajhrbox.online',
      founder: {
        '@type': 'Person',
        name: 'Raj Singh Sengar',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'RajToolBox Network',
      },
      description:
        'Free online HR, payroll, recruitment, attendance, and employee management tools for international teams across 10 countries.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'RajHRBox',
      url: 'https://rajhrbox.online',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://rajhrbox.online/tools?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <div>
      <SeoHead
        title="RajHRBox – Free Online HR & Employee Management Tools"
        description={`Manage People. Simplify HR. Work Smarter. Explore ${HR_TOOLS.length} free browser-based HR, payroll, recruitment, attendance, and compensation tools for 10 countries.`}
        path="/"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative bg-white dark:bg-[#0F172A] border-b border-slate-200/80 dark:border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-3">
                {HR_TOOLS.length} Browser-Based HR Tools · 10 Countries · RajToolBox Network
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#172554] dark:text-white tracking-tight leading-[1.12] text-balance">
                Free Online HR &amp; Employee Management Tools
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#68738A] dark:text-slate-300 leading-relaxed max-w-2xl">
                Manage People. Simplify HR. Work Smarter. Run salary and payroll estimates,
                calculate attendance and leave, analyze hiring funnels, and generate formal HR
                documents right in your browser.
              </p>

              {/* Large Interactive Search Bar */}
              <div ref={searchBoxRef} className="mt-7 relative max-w-2xl">
                <form onSubmit={handleHeroSearchSubmit} role="search" aria-label="Search HR tools">
                  <div className="flex items-center bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-300/90 dark:border-slate-700 rounded-2xl p-1.5 shadow-sm focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#2563EB]/15 transition-all">
                    <Search
                      className="w-5 h-5 text-[#68738A] dark:text-slate-400 ml-3 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={heroQuery}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                      onKeyDown={handleSearchKeyDown}
                      onChange={(e) => {
                        setHeroQuery(e.target.value);
                        setActiveIndex(-1);
                        setShowSuggestions(true);
                      }}
                      placeholder="Search Salary, Gross to Net, Overtime, Offer Letter, Cost Per Hire..."
                      className="w-full h-11 px-3 bg-transparent text-sm sm:text-base text-[#1E293B] dark:text-white placeholder:text-[#68738A] dark:placeholder:text-slate-400 focus:outline-none"
                      aria-label="Search for an HR tool"
                    />
                    {heroQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setHeroQuery('');
                          setActiveIndex(-1);
                        }}
                        className="p-2 text-[#68738A] hover:text-[#172554] dark:hover:text-white"
                        aria-label="Clear search query"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="submit"
                      className="h-11 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Search
                    </button>
                  </div>
                </form>

                {/* Instant Search Suggestions Dropdown */}
                {showSuggestions && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 z-30 bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
                    {suggestions.length === 0 ? (
                      <div className="px-4 py-4 text-sm text-[#68738A] dark:text-slate-400">
                        No tools found for &ldquo;{heroQuery}&rdquo;. Try keywords like salary, payroll, leave, hiring, or letter.
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-100 dark:divide-slate-800" role="listbox">
                        {suggestions.map((tool, index) => {
                          const cat = getCategoryById(tool.primaryCategory);
                          const isActive = index === activeIndex;
                          return (
                            <li key={tool.slug} role="option" aria-selected={isActive}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(index)}
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  navigate(tool.path);
                                  setShowSuggestions(false);
                                }}
                                className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                                  isActive
                                    ? 'bg-[#DBEAFE]/60 dark:bg-[#2563EB]/20'
                                    : 'hover:bg-[#F4F7FC] dark:hover:bg-[#0B1220]'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="w-8 h-8 rounded-lg bg-[#2563EB]/10 dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                                    <ToolIcon name={tool.iconName} className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[#172554] dark:text-white truncate">
                                      {tool.name}
                                    </p>
                                    <p className="text-xs text-[#68738A] dark:text-slate-400 truncate">
                                      {cat?.name}
                                    </p>
                                  </div>
                                </div>
                                <ArrowRight className="w-4 h-4 text-[#68738A] shrink-0" aria-hidden="true" />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}

                {/* Suggested Searches */}
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#68738A] dark:text-slate-400">
                  <span className="font-medium text-[#1E293B] dark:text-slate-300">Try:</span>
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => navigate(`/tools?q=${encodeURIComponent(term)}`)}
                      className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] underline decoration-slate-300 dark:decoration-slate-600 underline-offset-2 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All {HR_TOOLS.length} Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => scrollToSection('countries')}
                  className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-xl bg-white dark:bg-[#111A2E] border border-slate-300 dark:border-slate-700 text-[#172554] dark:text-white hover:border-[#2563EB] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Globe className="w-4 h-4 text-[#059669]" aria-hidden="true" />
                  <span>10 Countries</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('categories')}
                  className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white dark:bg-[#111A2E] border border-slate-300 dark:border-slate-700 text-[#172554] dark:text-white hover:border-[#2563EB] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Categories
                </button>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-[#F4F7FC] dark:bg-[#111A2E] aspect-[4/3] relative">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Modern HR management workspace showing structured payroll calculations, employee profiles, and attendance schedules"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#2563EB]/10 via-[#06B6D4]/10 to-[#059669]/10 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#172554] to-[#2563EB] text-white flex items-center justify-center mb-4">
                      <ToolIcon name="IdCard" className="w-8 h-8" />
                    </div>
                    <p className="font-display font-bold text-lg text-[#172554] dark:text-white">
                      RajHRBox Workspace
                    </p>
                    <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1">
                      {HR_TOOLS.length} Free Online HR, Payroll &amp; Workforce Utilities
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Used Tools (shown when user has browser history) */}
      {recentTools.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#172554] dark:text-white">
                Recently Used Tools
              </h2>
              <p className="text-sm text-[#68738A] dark:text-slate-400 mt-0.5">
                Pick up right where you left off in this browser.
              </p>
            </div>
            <button
              type="button"
              onClick={clearRecentTools}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#68738A] hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Clear History
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentTools.slice(0, 3).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Popular HR Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-1">
              Most Used Workflows
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
              Popular HR Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400 max-w-2xl">
              Jump straight into essential payroll calculators, document generators, attendance trackers, and hiring tools.
            </p>
          </div>
          <Link
            to="/tools?collection=popular"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>View all {HR_TOOLS.length} tools</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* 10 Visible International Country Cards */}
      <section id="countries" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#059669] mb-1">
              International HR &amp; Payroll Hubs
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
              Explore Tools by Country
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400">
              Select a country to view matching currency formatting, local HR terminology, workweek references, and official government links. All rates remain manually editable.
            </p>
          </div>
          {selectedCountry && (
            <Link
              to={selectedCountry.path}
              className="text-xs sm:text-sm font-semibold text-[#059669] hover:underline whitespace-nowrap shrink-0"
            >
              Active preference: {selectedCountry.flag} {selectedCountry.shortName}
            </Link>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {COUNTRIES.map((country) => {
            const isSelected = selectedCountry?.slug === country.slug;
            return (
              <Link
                key={country.slug}
                to={country.path}
                className={`group rounded-2xl border p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between bg-white dark:bg-[#111A2E] ${
                  isSelected
                    ? 'border-[#059669] ring-1 ring-[#059669]/25'
                    : 'border-slate-200/80 dark:border-slate-800 hover:border-[#2563EB]/60 dark:hover:border-[#60A5FA]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-2xl leading-none" aria-hidden="true">
                      {country.flag}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#68738A] dark:text-slate-400">
                      {country.currency}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#172554] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {country.shortName}
                  </h3>
                  <p className="mt-1 text-xs text-[#68738A] dark:text-slate-400">
                    {country.dateFormatLabel}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  <span>Open Guide</span>
                  <ArrowRight
                    className="w-3 h-3 ml-1 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Pending 320x50 Banner Slot (inactive until external script URL is supplied) */}
      <Adsterra320x50
        slotId="home-mid-320x50"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12"
      />

      {/* Tool Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-20">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#06B6D4] mb-1">
            Structured HR Suite
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
            Browse Tool Categories
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400">
            Explore dedicated tools across every stage of the employee lifecycle—from salary planning and hiring to attendance, retention, and exits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOL_CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.id).length;
            return (
              <Link
                key={category.id}
                to={`/tools?category=${category.id}`}
                className="group bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 hover:border-[#2563EB]/55 dark:hover:border-[#60A5FA]/60 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className="w-11 h-11 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: category.accentHex }}
                    >
                      <ToolIcon name={category.iconName} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium text-[#68738A] dark:text-slate-400 tabular-nums">
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#172554] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
                    {category.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  <span>Explore</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-1">
              Core Platform Highlights
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
              Featured Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open full directory</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Recently Added Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#059669] mb-1">
              Newly Released Suite
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
              Recently Added Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400 max-w-2xl">
              Explore our newest payroll, attendance, recruitment funnel, workforce planning, and total compensation calculators.
            </p>
          </div>
          <Link
            to="/tools?collection=recently-added"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
          >
            <span>See all new calculators</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {recentlyAddedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Content Band Advertisement (300x250_1) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <Adsterra300x250 slotId="home-content-300x250" />
      </div>

      {/* Why Choose RajHRBox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white dark:bg-[#111A2E] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#059669] mb-1">
              Built for Practical HR Operations
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
              Why Choose RajHRBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68738A] dark:text-slate-400">
              Engineered for speed, clarity, transparent formulas, and strict employee data privacy across every device.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200/80 dark:border-slate-800 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#172554] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] mb-1">
            Simple 4-Step Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#172554] dark:text-white tracking-tight">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6"
            >
              <p className="font-mono text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] tabular-nums mb-3">
                {item.step}
              </p>
              <h3 className="text-base font-bold text-[#172554] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
