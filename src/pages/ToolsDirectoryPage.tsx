import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Filter, RotateCcw, Search, X } from 'lucide-react';
import {
  getCategoryById,
  getToolTypeLabel,
  HR_TOOLS,
  searchTools,
  TOOL_CATEGORIES,
  type CategoryId,
  type ToolType,
} from '../data/tools';
import { COUNTRIES, getCountryBySlug, type CountrySlug } from '../data/countries';
import { useCountry } from '../hooks/useCountry';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';

type CollectionFilter = 'all' | 'payroll' | 'recruitment' | 'employee-management' | 'popular' | 'recently-added';
type SortOption = 'relevance' | 'alphabetical' | 'recently-added';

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

  // Read combined filter state directly from URL search params so filters combine cleanly without resetting each other
  const query = searchParams.get('q') || '';
  const rawCategory = searchParams.get('category') || 'all';
  const selectedCategory: CategoryId | 'all' = TOOL_CATEGORIES.some((c) => c.id === rawCategory)
    ? (rawCategory as CategoryId)
    : 'all';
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

    if (selectedCategory !== 'all') {
      list = list.filter((tool) => tool.categories.includes(selectedCategory));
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
  }, [query, selectedCategory, selectedCountry, selectedType, selectedCollection, sortBy]);

  const activeCategoryMeta = selectedCategory !== 'all' ? getCategoryById(selectedCategory) : undefined;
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
      label: `Category: ${activeCategoryMeta.name}`,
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
        <ol className="flex items-center gap-1.5 text-xs sm:text-sm text-[#68738A] dark:text-slate-400">
          <li>
            <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li className="font-medium text-[#1E293B] dark:text-slate-100" aria-current="page">
            All HR Tools
          </li>
        </ol>
      </nav>

      {/* Page Heading */}
      <div className="max-w-3xl mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#172554] dark:text-white tracking-tight">
          {activeCategoryMeta ? activeCategoryMeta.name : 'All Free Online HR Tools'}
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#68738A] dark:text-slate-300 leading-relaxed">
          {activeCategoryMeta
            ? activeCategoryMeta.shortDescription
            : `Explore all ${HR_TOOLS.length} browser-based HR utilities covering salary & payroll, employee management, formal HR letters, attendance tracking, workforce scheduling, compensation, and recruitment analytics.`}
        </p>
      </div>

      {/* Combined Search & Filter Panel */}
      <div className="bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-5 mb-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#68738A] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value, '')}
              placeholder="Search tools by name, keyword, category, currency, or task..."
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm text-[#1E293B] dark:text-white placeholder:text-[#68738A] focus:border-[#2563EB] focus:outline-none"
              aria-label="Filter HR tools"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateParam('q', '', '')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#68738A] hover:text-[#172554] dark:hover:text-white"
                aria-label="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="sm:hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#172554] dark:text-white"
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
            <label htmlFor="filter-country" className="block text-[11px] font-semibold text-[#68738A] dark:text-slate-400 mb-1">
              Country Preference
            </label>
            <select
              id="filter-country"
              value={selectedCountry}
              onChange={(e) => updateParam('country', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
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
            <label htmlFor="filter-type" className="block text-[11px] font-semibold text-[#68738A] dark:text-slate-400 mb-1">
              Tool Type
            </label>
            <select
              id="filter-type"
              value={selectedType}
              onChange={(e) => updateParam('type', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
            >
              {TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-collection" className="block text-[11px] font-semibold text-[#68738A] dark:text-slate-400 mb-1">
              Collection
            </label>
            <select
              id="filter-collection"
              value={selectedCollection}
              onChange={(e) => updateParam('collection', e.target.value)}
              className="w-full h-10 px-3 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
            >
              {COLLECTION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="block text-[11px] font-semibold text-[#68738A] dark:text-slate-400 mb-1">
              Sort By
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => updateParam('sort', e.target.value, 'relevance')}
              className="w-full h-10 px-3 rounded-xl bg-[#F4F7FC] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-[#1E293B] dark:text-white focus:border-[#2563EB] focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="alphabetical">Alphabetical (A–Z)</option>
              <option value="recently-added">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Filter by HR category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => updateParam('category', 'all')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#F4F7FC] dark:bg-[#0B1220] text-[#68738A] dark:text-slate-300 hover:text-[#172554] dark:hover:text-white'
            }`}
          >
            All Categories ({HR_TOOLS.length})
          </button>
          {TOOL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => updateParam('category', cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-[#F4F7FC] dark:bg-[#0B1220] text-[#68738A] dark:text-slate-300 hover:text-[#172554] dark:hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Filter Chips & Result Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs sm:text-sm font-medium text-[#68738A] dark:text-slate-400 tabular-nums mr-1">
            Showing <strong className="text-[#172554] dark:text-white">{filteredTools.length}</strong> of {HR_TOOLS.length} tools
          </p>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#DBEAFE]/70 dark:bg-[#2563EB]/20 text-[#172554] dark:text-blue-200 text-xs font-medium hover:bg-[#DBEAFE] transition-colors"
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Clear All Filters
          </button>
        )}
      </div>

      {/* Country Context Banner */}
      {activeCountryMeta && (
        <div className="mb-6 px-4 py-3 rounded-xl bg-white dark:bg-[#111A2E] border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <p className="text-[#68738A] dark:text-slate-300">
            <strong className="text-[#172554] dark:text-white">
              {activeCountryMeta.flag} {activeCountryMeta.name} ({activeCountryMeta.currency})
            </strong>{' '}
            selected as default currency preference. All calculators use manual editable rates.
          </p>
          <Link
            to={activeCountryMeta.path}
            className="text-[#2563EB] dark:text-[#60A5FA] font-semibold hover:underline whitespace-nowrap"
          >
            Open {activeCountryMeta.shortName} Country Guide
          </Link>
        </div>
      )}

      {/* Tool Grid or Empty State */}
      {filteredTools.length === 0 ? (
        <div className="bg-white dark:bg-[#111A2E] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-12 text-center">
          <p className="text-base font-semibold text-[#172554] dark:text-white">
            No HR tools match your current filters
          </p>
          <p className="text-sm text-[#68738A] dark:text-slate-400 mt-1.5">
            Try removing one of the active filters or searching with broader keywords.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-5 h-10 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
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
      <div className="mt-14">
        <Adsterra300x250 slotId="tools-directory-300x250" />
      </div>
    </div>
  );
}
