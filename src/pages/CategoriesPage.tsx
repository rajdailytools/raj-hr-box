import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Home } from 'lucide-react';
import { PREMIUM_CATEGORIES, getToolsForPremiumCategory } from '../data/categories15';
import { SeoHead } from '../components/SeoHead';

export function CategoriesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Categories', path: '/categories' },
  ];

  return (
    <>
      <SeoHead
        title="All 15 HR Tool Categories | RajHRBox"
        description="Browse all 15 specialized HR tool categories on RajHRBox — Recruitment, Payroll, Attendance, Leave, Performance, Analytics, Compensation, Compliance, and HR Documents."
        path="/categories"
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" aria-hidden="true" /> Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#062F2C] dark:text-white">Categories</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F766E] dark:text-[#D6A84F] mb-2">
              15 Specialized HR Hubs
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
              All HR Categories
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-2xl">
              Explore our complete visual library of international HR calculators, generators, and
              planners grouped into 15 dedicated categories.
            </p>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#22D3EE] hover:underline whitespace-nowrap"
          >
            Browse All Tools <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Distinct Grid Layout: 2 cols mobile, 3 cols tablet, 4 cols desktop with circular 3D artwork */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {PREMIUM_CATEGORIES.map((cat) => {
            const count = getToolsForPremiumCategory(cat).length;
            return (
              <Link
                key={cat.id}
                to={cat.path}
                style={{
                  borderColor: `${cat.glowColor}80`,
                  boxShadow: `0 10px 26px -14px ${cat.glowColor}66`,
                }}
                className="group relative hr-glass-card rounded-3xl p-4 sm:p-6 border-[1.5px] flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Circular 3D Image with Glowing Ring */}
                <div
                  className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full p-1 mb-4 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${cat.glowColor}, rgba(255,255,255,0.2))`,
                    boxShadow: `0 0 22px ${cat.glowColor}55`,
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#031B19]">
                    <img
                      src={cat.image}
                      alt={`${cat.name} category icon`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>

                <h2 className="text-sm sm:text-base font-bold text-[#062F2C] dark:text-white leading-snug group-hover:text-[#0F766E] dark:group-hover:text-[#22D3EE] transition-colors">
                  {cat.name}
                </h2>
                <span
                  className="mt-1.5 text-xs font-bold"
                  style={{ color: cat.glowColor }}
                >
                  {count} {count === 1 ? 'Tool' : 'Tools'}
                </span>
                <p className="mt-2 text-xs text-[#0F2E2B]/75 dark:text-[#B8D7D1]/80 leading-relaxed line-clamp-2 hidden sm:block">
                  {cat.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] dark:text-[#22D3EE] opacity-90 group-hover:opacity-100">
                  Open Hub <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
