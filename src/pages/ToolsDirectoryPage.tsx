import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Search, X } from 'lucide-react';
import {
  getCategoryById,
  HR_TOOLS,
  searchTools,
  TOOL_CATEGORIES,
  type CategoryId,
} from '../data/tools';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';

export function ToolsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryId | 'all') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    TOOL_CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    const paramCat = searchParams.get('category') as CategoryId | null;
    const paramQ = searchParams.get('q') || '';
    if (paramCat && TOOL_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }
    setQuery(paramQ);
  }, [searchParams]);

  const handleCategoryChange = (cat: CategoryId | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    const next = new URLSearchParams(searchParams);
    if (val.trim()) {
      next.set('q', val);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredTools = useMemo(() => {
    const bySearch = query.trim() ? searchTools(query) : HR_TOOLS;
    if (selectedCategory === 'all') return bySearch;
    return bySearch.filter((tool) => tool.categories.includes(selectedCategory));
  }, [query, selectedCategory]);

  const activeCategoryMeta = selectedCategory !== 'all' ? getCategoryById(selectedCategory) : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={
          activeCategoryMeta
            ? `${activeCategoryMeta.name} – Free Online HR Tools | RajHRBox`
            : 'All 18 Free Online HR Tools – Complete Directory | RajHRBox'
        }
        description="Browse all 18 free browser-based HR tools on RajHRBox including ID card generator, offer letters, attendance calculators, shift rosters, and recruitment analytics."
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      {/* Breadcrumb */}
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
            All HR Tools
          </li>
        </ol>
      </nav>

      {/* Page Heading */}
      <div className="max-w-3xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#101B3D] dark:text-white tracking-tight">
          {activeCategoryMeta ? activeCategoryMeta.name : 'All Free Online HR Tools'}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#68738A] dark:text-slate-300 leading-relaxed">
          {activeCategoryMeta
            ? activeCategoryMeta.shortDescription
            : 'Explore all 18 browser-based HR utilities covering employee management, formal HR letters, attendance tracking, workforce scheduling, and recruitment analytics.'}
        </p>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 mb-8 space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#68738A] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Filter tools by name, keyword, or category..."
            className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200 dark:border-slate-700 text-sm text-[#172033] dark:text-white placeholder:text-[#68738A] focus:border-[#3157D5] focus:outline-none"
            aria-label="Filter HR tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#68738A] hover:text-[#172033] dark:hover:text-white"
              aria-label="Clear filter"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by HR category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#3157D5] text-white'
                : 'bg-[#F7F8FC] dark:bg-[#0C1224] text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white'
            }`}
          >
            All Tools ({HR_TOOLS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#3157D5] text-white'
                    : 'bg-[#F7F8FC] dark:bg-[#0C1224] text-[#68738A] dark:text-slate-300 hover:text-[#101B3D] dark:hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs font-medium text-[#68738A] dark:text-slate-400 mb-5 tabular-nums">
        Showing {filteredTools.length} of {HR_TOOLS.length} HR tools
      </p>

      {/* Tool Grid or Empty State */}
      {filteredTools.length === 0 ? (
        <div className="bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-12 text-center">
          <p className="text-base font-semibold text-[#101B3D] dark:text-white">
            No HR tools match your current filter
          </p>
          <p className="text-sm text-[#68738A] dark:text-slate-400 mt-1.5">
            Try clearing your search term or switching back to All Tools.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setQuery('');
              setSearchParams({}, { replace: true });
            }}
            className="mt-5 h-10 px-5 rounded-xl bg-[#3157D5] hover:bg-[#2748B8] text-white text-sm font-semibold transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      )}

      {/* Directory Content Advertisement (300x250_1) */}
      <div className="mt-14">
        <Adsterra300x250 slotId="tools-directory-300x250" />
      </div>
    </div>
  );
}
