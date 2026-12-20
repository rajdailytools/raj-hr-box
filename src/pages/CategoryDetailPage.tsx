import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Home, Search, X } from 'lucide-react';
import {
  PREMIUM_CATEGORIES,
  getPremiumCategoryById,
  getToolsForPremiumCategory,
} from '../data/categories15';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';
import { Adsterra300x250 } from '../components/ads/Adsterra300x250';

type SortMode = 'popular' | 'alpha' | 'newest';

export function CategoryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug ? getPremiumCategoryById(slug) : undefined;

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortMode>('popular');

  const tools = useMemo(
    () => (category ? getToolsForPremiumCategory(category) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? tools.filter(
          (t) =>
            t.name.toLowerCase().includes(q) ||
            t.shortDescription.toLowerCase().includes(q) ||
            t.keywords.some((k) => k.toLowerCase().includes(q))
        )
      : [...tools];

    if (sort === 'alpha') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'newest') {
      list.reverse();
    } else {
      list.sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)));
    }
    return list;
  }, [tools, query, sort]);

  const relatedCategories = useMemo(() => {
    if (!category) return [];
    return PREMIUM_CATEGORIES.filter((c) => c.id !== category.id).slice(0, 4);
  }, [category]);

  if (!category) {
    return <NotFoundPage />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
    { name: category.name, path: category.path },
  ];

  return (
    <>
      <SeoHead
        title={`${category.name} — Free HR Tools & Calculators | RajHRBox`}
        description={`${category.description} Explore ${tools.length} free browser-based HR tools in ${category.name}.`}
        path={category.path}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" aria-hidden="true" /> Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <Link to="/categories" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE]">
            Categories
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#062F2C] dark:text-white">{category.name}</span>
        </nav>

        {/* Category Hero */}
        <section
          style={{
            borderColor: `${category.glowColor}88`,
            boxShadow: `0 16px 40px -20px ${category.glowColor}66`,
          }}
          className="hr-glass-card rounded-3xl p-6 sm:p-8 border-[1.5px] mb-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8"
        >
          <div
            className="shrink-0 w-28 h-28 sm:w-36 sm:h-36 rounded-3xl p-1"
            style={{
              background: `linear-gradient(135deg, ${category.glowColor}, rgba(255,255,255,0.18))`,
              boxShadow: `0 0 28px ${category.glowColor}55`,
            }}
          >
            <img
              src={category.image}
              alt={`${category.name} 3D illustration`}
              className="w-full h-full object-cover rounded-[20px]"
            />
          </div>

          <div className="text-center sm:text-left flex-1">
            <span
              className="inline-block text-xs font-bold tracking-wider uppercase mb-2"
              style={{ color: category.glowColor }}
            >
              {tools.length} Published {tools.length === 1 ? 'Tool' : 'Tools'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
              {category.name}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-2xl">
              {category.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <Link
                to="/categories"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F766E] dark:text-[#22D3EE] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All Categories
              </Link>
            </div>
          </div>
        </section>

        {/* Local Search & Sort Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0F766E] dark:text-[#14B8A6]" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search inside ${category.shortName}...`}
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#07312D]/90 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-sm text-[#062F2C] dark:text-white placeholder:text-[#0F2E2B]/50 dark:placeholder:text-[#B8D7D1]/60 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#0F766E] dark:text-[#B8D7D1] hover:text-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm">
            <label htmlFor="cat-sort" className="text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80 font-medium">
              Sort:
            </label>
            <select
              id="cat-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="h-11 px-3 rounded-xl bg-white dark:bg-[#07312D]/90 border border-[#0F766E]/25 dark:border-[#14B8A6]/35 text-[#062F2C] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#14B8A6]"
            >
              <option value="popular">Popular First</option>
              <option value="alpha">A – Z</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="hr-glass-card rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-[#062F2C] dark:text-white">
              No tools match “{query}” in {category.name}.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0F766E] text-white text-sm font-semibold hover:bg-[#14B8A6] transition-colors"
            >
              Clear Filter
            </button>
          </div>
        )}

        {/* Balanced Ad Placement */}
        <div className="mt-12 flex justify-center">
          <Adsterra300x250 slotId={`category-${category.id}-300x250`} />
        </div>

        {/* Related Categories */}
        <section className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-[#062F2C] dark:text-white">
              Explore Related Categories
            </h2>
            <Link
              to="/categories"
              className="text-sm font-semibold text-[#0F766E] dark:text-[#D6A84F] inline-flex items-center gap-1 hover:underline"
            >
              View All <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedCategories.map((rel) => {
              const count = getToolsForPremiumCategory(rel).length;
              return (
                <Link
                  key={rel.id}
                  to={rel.path}
                  style={{ borderColor: `${rel.glowColor}66` }}
                  className="hr-glass-card rounded-2xl p-4 border flex items-center gap-3 hover:-translate-y-0.5 transition-all"
                >
                  <img
                    src={rel.image}
                    alt={rel.name}
                    loading="lazy"
                    decoding="async"
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#062F2C] dark:text-white truncate">
                      {rel.shortName}
                    </p>
                    <p className="text-xs" style={{ color: rel.glowColor }}>
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
