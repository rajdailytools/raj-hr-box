import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Globe2, Home } from 'lucide-react';
import { COUNTRIES } from '../data/countries';
import { SeoHead } from '../components/SeoHead';

export function CountriesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Countries', path: '/countries' },
  ];

  return (
    <>
      <SeoHead
        title="HR Tools by Country — 10 International Hubs | RajHRBox"
        description="Explore currency-aware HR calculators and document workflows for India, USA, UK, Canada, Australia, Germany, France, UAE, Singapore, and Japan."
        path="/countries"
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <Link to="/" className="hover:text-[#14B8A6] dark:hover:text-[#22D3EE] inline-flex items-center gap-1">
            <Home className="w-3.5 h-3.5" aria-hidden="true" /> Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#062F2C] dark:text-white">Countries</span>
        </nav>

        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#0F766E] dark:text-[#D6A84F] mb-2 inline-flex items-center gap-2">
            <Globe2 className="w-4 h-4" aria-hidden="true" /> Global HR Hubs
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#062F2C] dark:text-white tracking-tight">
            Explore HR Tools by Country
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 max-w-2xl">
            Select a country to prefill currency formatting, date conventions, and typical workweek
            defaults across calculators. All tax and statutory deduction fields remain user-entered
            for accuracy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COUNTRIES.map((country) => (
            <Link
              key={country.slug}
              to={country.path}
              className="group hr-glass-card rounded-2xl p-6 hover:border-[#22D3EE]/70 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-[#031B19]/80 border-2 border-[#14B8A6]/45 flex items-center justify-center text-3xl shadow-[0_0_16px_rgba(20,184,166,0.3)] group-hover:scale-105 transition-transform">
                    {country.flag}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#062F2C] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#22D3EE] transition-colors">
                      {country.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#0F766E] dark:text-[#D6A84F]">
                      {country.currency} ({country.currencySymbol}) · {country.dateFormatLabel}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 leading-relaxed">
                  {country.summary}
                </p>
              </div>
              <div className="mt-5 pt-3.5 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 flex items-center justify-between text-xs font-semibold text-[#0F766E] dark:text-[#22D3EE]">
                <span>Open {country.shortName} Hub</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
