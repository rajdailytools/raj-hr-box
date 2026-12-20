import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { getPopularTools, HR_TOOLS } from '../data/tools';

export function NotFoundPage() {
  const popular = getPopularTools().slice(0, 4);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
      <SeoHead
        title="Page Not Found (404) – RajHRBox"
        description={`The page you requested could not be found on RajHRBox. Browse all ${HR_TOOLS.length} free online HR tools or return to the homepage.`}
        path="/404"
        noIndex
      />

      <p className="font-mono text-sm font-bold text-[#0F766E] dark:text-[#D6A84F] mb-2">
        404 · Route Not Found
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
        We couldn&apos;t find that HR page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-xl mx-auto leading-relaxed">
        The link may have been mistyped or moved. Jump back to the homepage or explore all{' '}
        {HR_TOOLS.length} free online HR tools below.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="hr-cta-orange inline-flex items-center gap-2 h-11 px-6 rounded-full text-white text-sm font-bold"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full hr-glass-card text-[#062F2C] dark:text-white hover:border-[#22D3EE] text-sm font-semibold transition-colors"
        >
          <Compass className="w-4 h-4" />
          Browse All {HR_TOOLS.length} Tools
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 text-left">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F766E] dark:text-[#D6A84F] mb-3 text-center">
          Popular HR Tools
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {popular.map((tool) => (
            <Link
              key={tool.slug}
              to={tool.path}
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl hr-glass-card hover:border-[#22D3EE] text-sm font-semibold text-[#062F2C] dark:text-white transition-colors"
            >
              <span>{tool.name}</span>
              <ArrowLeft className="w-4 h-4 rotate-180 text-[#14B8A6] shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
