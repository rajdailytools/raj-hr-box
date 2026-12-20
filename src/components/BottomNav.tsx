import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useSavedTools } from '../hooks/useSavedTools';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { to: '/tools', label: 'Tools', icon: Wrench, match: (p: string) => p.startsWith('/tools') },
  {
    to: '/categories',
    label: 'Categories',
    icon: LayoutGrid,
    match: (p: string) => p.startsWith('/categories') || p.startsWith('/category/'),
  },
  {
    to: '/countries',
    label: 'Countries',
    icon: Globe,
    match: (p: string) => p.startsWith('/countries') || p.startsWith('/country/'),
  },
  { to: '/saved', label: 'Saved', icon: Bookmark, match: (p: string) => p.startsWith('/saved') },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const { savedSlugs } = useSavedTools();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed bottom-0 inset-x-0 z-40 px-2 pb-2 pt-1 lg:hidden pointer-events-none no-print"
    >
      <div className="pointer-events-auto max-w-lg mx-auto rounded-2xl bg-white/95 dark:bg-[#052925]/95 backdrop-blur-xl border border-[#0F766E]/25 dark:border-[#14B8A6]/45 shadow-[0_8px_32px_rgba(0,0,0,0.45),0_0_20px_rgba(20,184,166,0.2)] p-1.5 grid grid-cols-5 gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[11px] font-semibold transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-b from-[#14B8A6] to-[#059669] text-white shadow-[0_0_18px_rgba(20,184,166,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]'
                  : 'text-[#0F2E2B]/75 dark:text-[#B8D7D1] hover:text-[#14B8A6] dark:hover:text-white'
              }`}
            >
              <span className="relative">
                <Icon className="w-5 h-5" aria-hidden="true" />
                {item.to === '/saved' && savedSlugs.length > 0 && !active && (
                  <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#F97316] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {savedSlugs.length}
                  </span>
                )}
              </span>
              <span className="leading-none truncate max-w-full">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
