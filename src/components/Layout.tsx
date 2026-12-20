import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { BottomNav } from './BottomNav';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen flex flex-col hr-emerald-backdrop text-[#0F2E2B] dark:text-white pb-24 lg:pb-0">
      {/* Subtle drifting ambient light wave overlay (lightweight CSS, reduced-motion safe) */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10 no-print"
        aria-hidden="true"
      >
        <div className="animate-hr-wave absolute -top-32 left-1/4 w-[60vw] h-[40vh] rounded-full bg-[#14B8A6]/[0.07] dark:bg-[#14B8A6]/[0.09] blur-[100px]" />
        <div className="animate-hr-glow absolute bottom-1/4 -right-24 w-[45vw] h-[45vh] rounded-full bg-[#D6A84F]/[0.05] dark:bg-[#F97316]/[0.06] blur-[110px]" />
      </div>

      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BottomNav />
    </div>
  );
}
