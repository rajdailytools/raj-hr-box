import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Home, Trash2 } from 'lucide-react';
import { HR_TOOLS } from '../data/tools';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolCard } from '../components/ToolCard';
import { SeoHead } from '../components/SeoHead';

export function SavedToolsPage() {
  const { savedSlugs, clearSaved } = useSavedTools();
  const savedTools = savedSlugs
    .map((slug) => HR_TOOLS.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <>
      <SeoHead
        title="Saved HR Tools | RajHRBox"
        description="Your bookmarked HR calculators, generators, and templates saved locally in your browser."
        path="/saved"
        noIndex
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" aria-hidden="true" /> Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#062F2C] dark:text-white">Saved Tools</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F766E] dark:text-[#D6A84F] mb-2 inline-flex items-center gap-2">
              <Heart className="w-4 h-4 fill-[#F97316] text-[#F97316]" aria-hidden="true" /> Browser Favorites
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
              Saved HR Tools ({savedTools.length})
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-2xl">
              Quick access to the calculators and document generators you bookmark. Favorites are
              stored privately in your browser only.
            </p>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={clearSaved}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-500/40 text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 text-sm font-semibold transition-colors cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" /> Clear All
            </button>
          )}
        </div>

        {savedTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="hr-glass-card rounded-3xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F97316]/15 border border-[#F97316]/40 flex items-center justify-center text-[#F97316] mb-4">
              <Heart className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#062F2C] dark:text-white">
              No saved tools yet
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85">
              Tap the heart icon on any HR tool card to keep it handy for quick return visits.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/tools"
                className="hr-cta-orange inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white"
              >
                Explore All Tools <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0F766E]/35 dark:border-[#14B8A6]/45 text-sm font-semibold text-[#062F2C] dark:text-white hover:bg-[#14B8A6]/15 transition-colors"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
