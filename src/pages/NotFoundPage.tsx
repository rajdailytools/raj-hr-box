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

      <p className="font-mono text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] mb-2">
        404 · Route Not Found
      </p>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172554] dark:text-white tracking-tight">
        We couldn&apos;t find that HR page
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#68738A] dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
        The link may have been mistyped or moved. Jump back to the homepage or explore all{' '}
        {HR_TOOLS.length} free online HR tools below.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-white dark:bg-[#111A2E] border border-slate-300 dark:border-slate-700 text-[#172554] dark:text-white hover:border-[#2563EB] text-sm font-semibold transition-colors"
        >
          <Compass className="w-4 h-4" />
          Browse All {HR_TOOLS.length} Tools
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-slate-800 text-left">
        <p className="text-xs font-semibold text-[#68738A] dark:text-slate-400 mb-3 text-center">
          Popular HR Tools
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {popular.map((tool) => (
            <Link
              key={tool.slug}
              to={tool.path}
              className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-white dark:bg-[#131C35] border border-slate-200/80 dark:border-slate-800 hover:border-[#3157D5] text-sm font-semibold text-[#101B3D] dark:text-white transition-colors"
            >
              <span>{tool.name}</span>
              <ArrowLeft className="w-4 h-4 rotate-180 text-[#3157D5] shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
