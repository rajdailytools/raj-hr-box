import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PREMIUM_CATEGORIES, getToolsForPremiumCategory } from '../data/categories15';

const CYCLE_DURATION_SECONDS = 40; // gentle 40s loop across all 15 categories
const INACTIVITY_RESUME_MS = 4000;
const DOT_COUNT = 5;

export function CategoryCarousel() {
  const categories = useMemo(
    () =>
      PREMIUM_CATEGORIES.map((cat) => ({
        ...cat,
        realToolCount: getToolsForPremiumCategory(cat).length,
      })),
    []
  );

  // Duplicate list twice for seamless continuous horizontal looping
  const loopedItems = useMemo(() => [...categories, ...categories], [categories]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragMovedRef = useRef(false);
  const isVisibleRef = useRef(true);
  const isTabVisibleRef = useRef(true);
  const pauseUntilRef = useRef(0);
  const prefersReducedMotionRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(2);
  const [reducedMotion, setReducedMotion] = useState(false);

  const measureWidth = () => {
    const track = trackRef.current;
    if (!track) return;
    singleSetWidthRef.current = track.scrollWidth / 2;
  };

  const applyTransform = () => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const setWidth = singleSetWidthRef.current;
    if (!track || setWidth <= 0) return;

    // Normalize offset smoothly into [0, setWidth)
    let normalized = offsetRef.current % setWidth;
    if (normalized < 0) normalized += setWidth;
    offsetRef.current = normalized;

    track.style.transform = `translate3d(${-normalized}px, 0, 0)`;

    if (viewport) {
      const cardStride = setWidth / categories.length;
      const centerPos = normalized + viewport.clientWidth / 2;
      const rawIdx = Math.floor(centerPos / cardStride) % categories.length;
      setActiveIndex((prev) => (prev === rawIdx ? prev : rawIdx));
    }
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      prefersReducedMotionRef.current = mq.matches;
      setReducedMotion(mq.matches);
    };
    updateMotion();
    mq.addEventListener?.('change', updateMotion);

    measureWidth();
    // Start centered near index 2 (Payroll & Salary) for immediate visual balance matching reference
    const setWidth = singleSetWidthRef.current;
    if (setWidth > 0 && viewportRef.current) {
      const stride = setWidth / categories.length;
      const targetCenter = 2.5 * stride;
      offsetRef.current = targetCenter - viewportRef.current.clientWidth / 2;
      applyTransform();
    }

    const onResize = () => {
      measureWidth();
      applyTransform();
    };
    window.addEventListener('resize', onResize);

    const onVisibilityChange = () => {
      isTabVisibleRef.current = !document.hidden;
      lastTimeRef.current = null;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    let observer: IntersectionObserver | undefined;
    if (viewportRef.current && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          isVisibleRef.current = entries.some((e) => e.isIntersecting);
          if (isVisibleRef.current) lastTimeRef.current = null;
        },
        { threshold: 0.1 }
      );
      observer.observe(viewportRef.current);
    }

    const step = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const deltaSec = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;

      const paused =
        prefersReducedMotionRef.current ||
        isHoveredRef.current ||
        isDraggingRef.current ||
        !isVisibleRef.current ||
        !isTabVisibleRef.current ||
        now < pauseUntilRef.current;

      if (!paused && singleSetWidthRef.current > 0) {
        const speedPxPerSec = singleSetWidthRef.current / CYCLE_DURATION_SECONDS;
        offsetRef.current += speedPxPerSec * deltaSec;
        applyTransform();
      }

      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);

    return () => {
      mq.removeEventListener?.('change', updateMotion);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [categories.length]);

  const pauseTemporarily = () => {
    pauseUntilRef.current = performance.now() + INACTIVITY_RESUME_MS;
  };

  const scrollByCards = (direction: -1 | 1) => {
    measureWidth();
    const setWidth = singleSetWidthRef.current;
    if (setWidth <= 0) return;
    const stride = setWidth / categories.length;
    offsetRef.current += direction * stride;
    applyTransform();
    pauseTemporarily();
  };

  const jumpToDot = (dotIdx: number) => {
    measureWidth();
    const setWidth = singleSetWidthRef.current;
    if (setWidth <= 0 || !viewportRef.current) return;
    const stride = setWidth / categories.length;
    const targetCardIndex = dotIdx * (categories.length / DOT_COUNT) + 1;
    offsetRef.current = targetCardIndex * stride - viewportRef.current.clientWidth / 2;
    applyTransform();
    pauseTemporarily();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    pauseTemporarily();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
    }
    offsetRef.current = dragStartOffsetRef.current - dx;
    applyTransform();
  };

  const handlePointerEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    pauseTemporarily();
  };

  const activeDot = Math.floor((activeIndex / categories.length) * DOT_COUNT) % DOT_COUNT;

  return (
    <div
      className="relative group/carousel"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        isDraggingRef.current = false;
      }}
      onFocus={() => {
        isHoveredRef.current = true;
      }}
      onBlur={() => {
        isHoveredRef.current = false;
      }}
    >
      {/* Edge fade masks */}
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-10 z-10 bg-gradient-to-r from-[#F0F7F5] dark:from-[#031B19] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-10 z-10 bg-gradient-to-l from-[#F0F7F5] dark:from-[#031B19] to-transparent"
        aria-hidden="true"
      />

      {/* Prev / Next Arrows */}
      <button
        type="button"
        onClick={() => scrollByCards(-1)}
        aria-label="Previous HR categories"
        className="absolute left-1 sm:left-2 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#062F2C] shadow-[0_6px_18px_rgba(0,0,0,0.45)] border border-white/80 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => scrollByCards(1)}
        aria-label="Next HR categories"
        className="absolute right-1 sm:right-2 top-[44%] -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#062F2C] shadow-[0_6px_18px_rgba(0,0,0,0.45)] border border-white/80 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Viewport & Moving Track */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`overflow-hidden py-5 px-2 select-none ${
          reducedMotion ? 'overflow-x-auto no-scrollbar' : 'cursor-grab active:cursor-grabbing'
        }`}
        aria-label="Popular HR categories carousel"
      >
        <div
          ref={trackRef}
          className="flex items-stretch gap-3.5 sm:gap-5 will-change-transform w-max"
        >
          {loopedItems.map((cat, idx) => {
            const logicalIdx = idx % categories.length;
            const isHighlighted = logicalIdx === activeIndex;
            return (
              <Link
                key={`${cat.id}-${idx}`}
                to={cat.path}
                onClick={(e) => {
                  if (dragMovedRef.current) {
                    e.preventDefault();
                  }
                }}
                draggable={false}
                style={{
                  borderColor: isHighlighted ? cat.glowColor : `${cat.glowColor}88`,
                  boxShadow: isHighlighted
                    ? `0 0 28px ${cat.glowColor}66, 0 12px 26px -10px rgba(0,0,0,0.65)`
                    : `0 0 14px ${cat.glowColor}30, 0 8px 20px -10px rgba(0,0,0,0.45)`,
                }}
                className={`group shrink-0 w-[166px] sm:w-[192px] md:w-[208px] rounded-[24px] p-3.5 sm:p-4 bg-gradient-to-b from-white via-[#F5FBF9] to-[#E6F4F0] dark:from-[#0C443E]/95 dark:via-[#07312D]/95 dark:to-[#041F1C]/95 border-[2px] flex flex-col items-center text-center transition-transform duration-300 ${
                  isHighlighted ? 'scale-[1.05] z-10' : 'hover:scale-[1.03]'
                }`}
              >
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden mb-3 ring-1 ring-white/20 shadow-lg bg-[#031B19]">
                  <img
                    src={cat.image}
                    alt={`${cat.name} 3D HR illustration`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-25"
                    style={{
                      boxShadow: `inset 0 0 18px ${cat.glowColor}`,
                    }}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[#062F2C] dark:text-white leading-tight line-clamp-2 min-h-[2.4rem] flex items-center justify-center">
                  {cat.shortName}
                </h3>
                <span
                  className="mt-1.5 inline-block text-[11px] font-bold tracking-wide"
                  style={{ color: isHighlighted ? '#D6A84F' : cat.glowColor }}
                >
                  {cat.realToolCount} {cat.realToolCount === 1 ? 'Tool' : 'Tools'}
                </span>
                <p className="mt-1 text-[11px] text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 line-clamp-2 hidden sm:block">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="mt-1 flex items-center justify-center gap-2" role="tablist" aria-label="Carousel pages">
        {Array.from({ length: DOT_COUNT }).map((_, dotIdx) => {
          const active = dotIdx === activeDot;
          return (
            <button
              key={dotIdx}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Jump to category group ${dotIdx + 1}`}
              onClick={() => jumpToDot(dotIdx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                active
                  ? 'w-6 bg-[#14B8A6] shadow-[0_0_10px_rgba(20,184,166,0.85)]'
                  : 'w-2 bg-[#0F766E]/35 dark:bg-[#B8D7D1]/40 hover:bg-[#14B8A6]/70'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
