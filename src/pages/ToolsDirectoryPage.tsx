import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Filter, RotateCcw, Search, X } from 'lucide-react';
import {
  getToolTypeLabel,
  HR_TOOLS,
  searchTools,
  type ToolType,
} from '../data/tools';
import {
  getPremiumCategoryById,
  PREMIUM_CATEGORIES,
} from '../data/categories15';
import { COUNTRIES, getCountryBySlug, type CountrySlug } from '../data/countries';
import { useCountry } from '../hooks/useCountry';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';

type CollectionFilter = 'all' | 'payroll' | 'recruitment' | 'employee-management' | 'popular' | 'recently-added';
type SortOption = 'relevance' | 'alphabetical' | 'recently-added';

const LEGACY_CATEGORY_ALIASES: Record<string, string> = {
  'salary-payroll': 'payroll-salary',
  'attendance-leave': 'attendance-working-hours',
  'workforce-management': 'hr-analytics-workforce-planning',
  'hr-documents': 'hr-productivity-documents',
};

const COLLECTION_OPTIONS: { value: CollectionFilter; label: string }[] = [
  { value: 'all', label: 'All Collections' },
  { value: 'payroll', label: 'Payroll & Salary' },
  { value: 'recruitment', label: 'Recruitment & Hiring' },
  { value: 'employee-management', label: 'Employee Management' },
  { value: 'popular', label: 'Popular' },
  { value: 'recently-added', label: 'Recently Added' },
];

const TYPE_OPTIONS: { value: ToolType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Tool Types' },
  { value: 'calculator', label: 'Calculator' },
  { value: 'document-generator', label: 'Document Generator' },
  { value: 'planner-template', label: 'Planner & Template' },
];

export function ToolsDirectoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setCountrySlug } = useCountry();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') || '';
  const rawCategoryInput = searchParams.get('category') || 'all';
  const normalizedCategory = LEGACY_CATEGORY_ALIASES[rawCategoryInput] || rawCategoryInput;
  const activeCategoryMeta =
    normalizedCategory !== 'all' ? getPremiumCategoryById(normalizedCategory) : undefined;
  const selectedCategory = activeCategoryMeta ? activeCategoryMeta.id : 'all';

  const rawCountry = searchParams.get('country') || 'all';
  const selectedCountry: CountrySlug | 'all' = COUNTRIES.some((c) => c.slug === rawCountry)
    ? (rawCountry as CountrySlug)
    : 'all';
  const rawType = searchParams.get('type') || 'all';
  const selectedType: ToolType | 'all' = TYPE_OPTIONS.some((t) => t.value === rawType)
    ? (rawType as ToolType | 'all')
    : 'all';
  const rawCollection = searchParams.get('collection') || 'all';
  const selectedCollection: CollectionFilter = COLLECTION_OPTIONS.some((c) => c.value === rawCollection)
    ? (rawCollection as CollectionFilter)
    : 'all';
  const rawSort = searchParams.get('sort') || 'relevance';
  const sortBy: SortOption =
    rawSort === 'alphabetical' || rawSort === 'recently-added' ? rawSort : 'relevance';

  const updateParam = (key: string, value: string, clearValue = 'all') => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === clearValue) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
    if (key === 'country') {
      setCountrySlug(value === 'all' ? null : (value as CountrySlug));
    }
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredTools = useMemo(() => {
    let list = query.trim() ? searchTools(query) : [...HR_TOOLS];

    if (activeCategoryMeta) {
      const slugSet = new Set(activeCategoryMeta.toolSlugs);
      list = list.filter((tool) => slugSet.has(tool.slug));
    }

    if (selectedCountry !== 'all') {
      list = list.filter(
        (tool) => !tool.supportedCountries || tool.supportedCountries.includes(selectedCountry)
      );
    }

    if (selectedType !== 'all') {
      list = list.filter((tool) => tool.toolType === selectedType);
    }

    if (selectedCollection === 'payroll') {
      list = list.filter(
        (t) => t.categories.includes('salary-payroll') || t.categories.includes('compensation-benefits')
      );
    } else if (selectedCollection === 'recruitment') {
      list = list.filter((t) => t.categories.includes('recruitment-hiring'));
    } else if (selectedCollection === 'employee-management') {
      list = list.filter((t) => t.categories.includes('employee-management'));
    } else if (selectedCollection === 'popular') {
      list = list.filter((t) => Boolean(t.popular));
    } else if (selectedCollection === 'recently-added') {
      list = list.filter((t) => Boolean(t.recentlyAdded));
    }

    if (sortBy === 'alphabetical') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'recently-added') {
      list.sort((a, b) => Number(Boolean(b.recentlyAdded)) - Number(Boolean(a.recentlyAdded)));
    }

    return list;
  }, [query, activeCategoryMeta, selectedCountry, selectedType, selectedCollection, sortBy]);

  const activeCountryMeta = selectedCountry !== 'all' ? getCountryBySlug(selectedCountry) : undefined;

  const activeChips: { key: string; label: string; onRemove: () => void }[] = [];
  if (query.trim()) {
    activeChips.push({
      key: 'q',
      label: `Search: "${query.trim()}"`,
      onRemove: () => updateParam('q', '', ''),
    });
  }
  if (activeCategoryMeta) {
    activeChips.push({
      key: 'category',
      label: `Category: ${activeCategoryMeta.shortName}`,
      onRemove: () => updateParam('category', 'all'),
    });
  }
  if (activeCountryMeta) {
    activeChips.push({
      key: 'country',
      label: `${activeCountryMeta.flag} ${activeCountryMeta.shortName}`,
      onRemove: () => updateParam('country', 'all'),
    });
  }
  if (selectedType !== 'all') {
    activeChips.push({
      key: 'type',
      label: `Type: ${getToolTypeLabel(selectedType)}`,
      onRemove: () => updateParam('type', 'all'),
    });
  }
  if (selectedCollection !== 'all') {
    const colLabel = COLLECTION_OPTIONS.find((c) => c.value === selectedCollection)?.label;
    activeChips.push({
      key: 'collection',
      label: `Collection: ${colLabel}`,
      onRemove: () => updateParam('collection', 'all'),
    });
  }
  if (sortBy !== 'relevance') {
    activeChips.push({
      key: 'sort',
      label: `Sort: ${sortBy === 'alphabetical' ? 'A–Z' : 'Recently Added'}`,
      onRemove: () => updateParam('sort', 'relevance', 'relevance'),
    });
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SeoHead
        title={
          activeCategoryMeta
            ? `${activeCategoryMeta.name} – Free Online HR Tools | RajHRBox`
            : `All ${HR_TOOLS.length} Free Online HR & Payroll Tools | RajHRBox`
        }
        description={`Browse all ${HR_TOOLS.length} free browser-based HR tools on RajHRBox covering salary & payroll, attendance, recruitment, workforce planning, compensation, and formal HR letters.`}
        path="/tools"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'All Tools', path: '/tools' },
        ]}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <li>
            <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-semibold text-[#062F2C] dark:text-white" aria-current="page">
            All HR Tools
          </li>
        </ol>
      </nav>

      {/* Page Heading */}
      <div className="max-w-3xl mb-8">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F766E] dark:text-[#D6A84F] mb-2">
          {HR_TOOLS.length} Published Tools · 15 Categories · 10 Countries
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
          {activeCategoryMeta ? activeCategoryMeta.name : 'All Free Online HR Tools'}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 leading-relaxed">
          {activeCategoryMeta
            ? activeCategoryMeta.description
            : `Explore all ${HR_TOOLS.length} browser-based HR utilities covering salary & payroll, employee management, formal HR letters, attendance tracking, workforce scheduling, compensation, and recruitment analytics.`}
        </p>
      </div>

      {/* Combined Search & Filter Panel */}
      <div className="hr-glass-card rounded-2xl p-4 sm:p-5 mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#0F766E] dark:text-[#14B8A6] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value, '')}
              placeholder="Search tools by name, keyword, category, currency, or task..."
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-sm text-[#062F2C] dark:text-white placeholder:text-[#0F2E2B]/55 dark:placeholder:text-[#B8D7D1]/60 focus:border-[#22D3EE] focus:outline-none"
              aria-label="Filter HR tools"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '', '')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#0F766E] dark:text-[#B8D7D1] hover:text-[#22D3EE]"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="sm:hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-sm font-semibold text-[#062F2C] dark:text-white"
            aria-expanded={mobileFiltersOpen}
          >
            <Filter className="w-4 h-4" aria-hidden="true" />
            <span>Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}</span>
          </button>
        </div>

        {/* Combined Filter Select Controls */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden sm:grid'
          } grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1`}
        >
          <div>
            <label htmlFor="filter-country" className="block text-[11px] font-semibold text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 mb-1">
              Country Preference
            </label>
            <select
              id="filter-country"
              value={selectedCountry}
              onChange={(e) => updateParam('country', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-xs sm:text-sm text-[#062F2C] dark:text-white focus:border-[#22D3EE] focus:outline-none"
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
            <label htmlFor="filter-type" className="block text-[11px] font-semibold text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 mb-1">
              Tool Type
            </label>
            <select
              id="filter-type"
              value={selectedType}
              onChange={(e) => updateParam('type', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-xs sm:text-sm text-[#062F2C] dark:text-white focus:border-[#22D3EE] focus:outline-none"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-collection" className="block text-[11px] font-semibold text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 mb-1">
              Collection
            </label>
            <select
              id="filter-collection"
              value={selectedCollection}
              onChange={(e) => updateParam('collection', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-xs sm:text-sm text-[#062F2C] dark:text-white focus:border-[#22D3EE] focus:outline-none"
            >
              {COLLECTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="block text-[11px] font-semibold text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 mb-1">
              Sort By
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value, 'relevance')}
              className="w-full h-10 px-3 rounded-xl bg-white dark:bg-[#031B19]/85 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-xs sm:text-sm text-[#062F2C] dark:text-white focus:border-[#22D3EE] focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
              <option value="recently-added">Recently Added</option>
            </select>
          </div>
        </div>

        {/* All 15 Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Filter by HR category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => updateParam('category', 'all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white shadow-[0_0_12px_rgba(20,184,166,0.45)]'
                : 'bg-[#0F766E]/10 dark:bg-[#031B19]/70 text-[#0F2E2B] dark:text-[#B8D7D1] hover:bg-[#14B8A6]/20'
            }`}
          >
            All Categories ({HR_TOOLS.length})
          </button>
          {PREMIUM_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => updateParam('category', cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#14B8A6] to-[#0F766E] text-white shadow-[0_0_12px_rgba(20,184,166,0.45)]'
                    : 'bg-[#0F766E]/10 dark:bg-[#031B19]/70 text-[#0F2E2B] dark:text-[#B8D7D1] hover:bg-[#14B8A6]/20'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Filter Chips & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs sm:text-sm font-medium text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 tabular-nums mr-1">
            Showing <strong className="text-[#062F2C] dark:text-white">{filteredTools.length}</strong> of {HR_TOOLS.length} tools
          </p>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14B8A6]/15 border border-[#14B8A6]/35 text-[#062F2C] dark:text-[#22D3EE] text-xs font-medium hover:bg-[#14B8A6]/25 transition-colors cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316] dark:text-[#D6A84F] hover:underline whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Clear All Filters
          </button>
        )}
      </div>

      {/* Country Context Banner */}
      {activeCountryMeta && (
        <div className="mb-6 px-4 py-3 rounded-xl hr-glass-card flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="text-[#0F2E2B]/80 dark:text-[#B8D7D1]">
            <strong className="text-[#062F2C] dark:text-white">
              {activeCountryMeta.flag} {activeCountryMeta.name} ({activeCountryMeta.currency})
            </strong>{' '}
            selected as default currency preference. All calculators use manual editable rates.
          </p>
          <Link
            to={activeCountryMeta.path}
            className="text-[#0F766E] dark:text-[#22D3EE] font-semibold hover:underline whitespace-nowrap"
          >
            Open {activeCountryMeta.shortName} Country Guide
          </Link>
        </div>
      )}

      {/* Tool Grid or Empty State */}
      {filteredTools.length === 0 ? (
        <div className="hr-glass-card rounded-2xl p-12 text-center">
          <p className="text-base font-semibold text-[#062F2C] dark:text-white">
            No HR tools match your current filters
          </p>
          <p className="text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 mt-1.5">
            Try removing one of the active filters or searching with broader keywords.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-5 hr-cta-orange h-10 px-6 rounded-full text-white text-sm font-bold cursor-pointer"
          >
            Clear All Filters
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
      <div className="mt-14 flex justify-center">
        <Adsterra300x250 slotId="tools-directory-300x250" />
      </div>
    </div>
  );
}
