import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Laptop,
  Lock,
  Search,
  Smartphone,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react';
import {
  getCategoryById,
  getPopularTools,
  getToolBySlug,
  getToolsByCategory,
  HR_TOOLS,
  searchTools,
  TOOL_CATEGORIES,
} from '../data/tools';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { useRecentTools } from '../hooks/useRecentTools';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';
import { Adsterra320x50 } from '../components/ads/Adsterra320x50';

const HERO_IMAGE_SRC = '/src/assets/images/hero_hr_workspace_1796643407439.jpg';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Free Online Tools',
    description: 'Access all 18 HR generators, calculators, and templates with no subscriptions or hidden paywalls.',
    icon: Sparkles,
  },
  {
    title: 'No Software Installation',
    description: 'Open any tool directly in Chrome, Safari, Edge, or Firefox with zero downloads or sign-up friction.',
    icon: Laptop,
  },
  {
    title: 'Easy to Use',
    description: 'Clean forms with clear labels, helpful placeholders, and instant print-ready previews built for daily HR work.',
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
    description: 'Browse by category or search for the document generator, roster builder, or calculator you need.',
  },
  {
    step: '02',
    title: 'Enter the required details.',
    description: 'Complete clearly labeled input fields with employee, company, date, or hiring information.',
  },
  {
    step: '03',
    title: 'Generate your result or document.',
    description: 'Review accurate calculations or customize the live, editable HR document preview instantly.',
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
  const [imgFailed, setImgFailed] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { recentSlugs, clearRecentTools } = useRecentTools();

  const popularTools = useMemo(() => getPopularTools(), []);
  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [recentSlugs]
  );

  const suggestions = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchTools(heroQuery).slice(0, 6);
  }, [heroQuery]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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

  const scrollToCategories = () => {
    const el = document.getElementById('categories');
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
        'Free online HR tools for employee management, HR document generation, attendance calculation, recruitment analytics, and workforce scheduling.',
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
        title="RajHRBox – Free Online HR Tools for Smarter Employee Management"
        description="Create HR documents, manage employee workflows, calculate attendance, organize recruitment, and simplify everyday HR tasks with 18 free browser-based HR tools."
        path="/"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="relative bg-white dark:bg-[#0F172E] border-b border-slate-200/80 dark:border-slate-800/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#3157D5] dark:text-[#7C9BFF] mb-3">
                18 Browser-Based HR Tools · Privacy-First · RajToolBox Network
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#101B3D] dark:text-white tracking-tight leading-[1.12] text-balance">
                Free Online HR Tools for Smarter Employee Management
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#68738A] dark:text-slate-300 leading-relaxed max-w-2xl">
                Create HR documents, manage employee workflows, calculate attendance, organize
                recruitment, and simplify everyday HR tasks with free online tools.
              </p>

              {/* Large Interactive Search Bar */}
              <div ref={searchBoxRef} className="mt-7 relative max-w-2xl">
                <form onSubmit={handleHeroSearchSubmit} role="search" aria-label="Search HR tools">
                  <div className="flex items-center bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-300/90 dark:border-slate-700 rounded-2xl p-1.5 shadow-sm focus-within:border-[#3157D5] focus-within:ring-2 focus-within:ring-[#3157D5]/15 transition-all">
                    <Search
                      className="w-5 h-5 text-[#68738A] dark:text-slate-400 ml-3 shrink-0"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={heroQuery}
                      onFocus={() => setShowSuggestions(true)}
                      onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                      onChange={(e) => {
                        setHeroQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      placeholder="Search tools like Offer Letter, Attendance, Notice Period, ID Card..."
                      className="w-full h-11 px-3 bg-transparent text-sm sm:text-base text-[#172033] dark:text-white placeholder:text-[#68738A] dark:placeholder:text-slate-400 focus:outline-none"
                      aria-label="Search for an HR tool"
                    />
                    <button
                      type="submit"
                      className="h-11 px-5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Search
                    </button>
                  </div>
                </form>

                {/* Instant Search Suggestions Dropdown */}
                {showSuggestions && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 z-30 bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden">
                    {suggestions.length === 0 ? (
                      <div className="px-4 py-4 text-sm text-[#68738A] dark:text-slate-400">
                        No tools found for "{heroQuery}". Press Enter to browse all tools.
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                        {suggestions.map((tool) => {
                          const cat = getCategoryById(tool.primaryCategory);
                          return (
                            <li key={tool.slug}>
                              <button
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  navigate(tool.path);
                                  setShowSuggestions(false);
                                }}
                                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#F7F8FC] dark:hover:bg-[#0C1224] transition-colors"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <span className="w-8 h-8 rounded-lg bg-[#3157D5]/10 dark:bg-[#3157D5]/20 text-[#3157D5] dark:text-[#7C9BFF] flex items-center justify-center shrink-0">
                                    <ToolIcon name={tool.iconName} className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[#101B3D] dark:text-white truncate">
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
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={scrollToCategories}
                  className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-white dark:bg-[#131C35] border border-slate-300 dark:border-slate-700 text-[#101B3D] dark:text-white hover:border-[#3157D5] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Explore Categories
                </button>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 bg-[#F7F8FC] dark:bg-[#131C35] aspect-[4/3] relative">
                {!imgFailed ? (
                  <img
                    src={HERO_IMAGE_SRC}
                    alt="Abstract HR management workspace showing structured employee profile layouts and attendance schedules"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#3157D5]/10 via-[#7655D9]/10 to-[#16B8A6]/10 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3157D5] to-[#7655D9] text-white flex items-center justify-center mb-4">
                      <ToolIcon name="IdCard" className="w-8 h-8" />
                    </div>
                    <p className="font-display font-bold text-lg text-[#101B3D] dark:text-white">
                      RajHRBox Workspace
                    </p>
                    <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1">
                      18 Free Online HR Document &amp; Workforce Utilities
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
              <h2 className="text-xl sm:text-2xl font-bold text-[#101B3D] dark:text-white">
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
            <p className="text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF] mb-1">
              Most Used Workflows
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white tracking-tight">
              Popular HR Tools
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400 max-w-2xl">
              Jump straight into essential HR document generators, attendance trackers, and employee utilities.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3157D5] dark:text-[#7C9BFF] hover:underline whitespace-nowrap shrink-0"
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

      {/* Pending 320x50 Banner Slot (inactive until external script URL is supplied) */}
      <Adsterra320x50
        slotId="home-mid-320x50"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12"
      />

      {/* Tool Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-20">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-[#7655D9] dark:text-[#A892F8] mb-1">
            Structured HR Suite
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white tracking-tight">
            Browse Tool Categories
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#68738A] dark:text-slate-400">
            Explore dedicated tools across every stage of the employee lifecycle—from hiring and onboarding to attendance and exits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOL_CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.id).length;
            return (
              <Link
                key={category.id}
                to={`/tools?category=${category.id}`}
                className="group bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 hover:border-[#3157D5]/55 dark:hover:border-[#6C8EFF]/60 transition-all duration-200 flex flex-col justify-between"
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
                  <h3 className="text-lg font-bold text-[#101B3D] dark:text-white group-hover:text-[#3157D5] dark:group-hover:text-[#7C9BFF] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed">
                    {category.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF]">
                  <span>Explore {category.name}</span>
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

      {/* Content Band Advertisement (300x250_1) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <Adsterra300x250 slotId="home-content-300x250" />
      </div>

      {/* Why Choose RajHRBox */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white dark:bg-[#131C35] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-7 sm:p-10 lg:p-12">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#16B8A6] mb-1">
              Built for Practical HR Operations
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white tracking-tight">
              Why Choose RajHRBox?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#68738A] dark:text-slate-400">
              Engineered for speed, clarity, and strict employee data privacy across every device.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-800 text-[#3157D5] dark:text-[#7C9BFF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#101B3D] dark:text-white">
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
          <p className="text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF] mb-1">
            Simple 4-Step Workflow
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#101B3D] dark:text-white tracking-tight">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6"
            >
              <p className="font-mono text-sm font-bold text-[#3157D5] dark:text-[#7C9BFF] tabular-nums mb-3">
                {item.step}
              </p>
              <h3 className="text-base font-bold text-[#101B3D] dark:text-white">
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
