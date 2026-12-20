import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-[22px] sm:text-2xl';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 group focus-visible:rounded-lg ${className}`}
      aria-label="RajHRBox Home"
    >
      {/* Glowing 3-people HR brand mark matching the reference identity */}
      <span
        className={`${iconSize} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 40" className="w-full h-full drop-shadow-[0_2px_10px_rgba(249,115,22,0.45)]" fill="none">
          <defs>
            <linearGradient id="hrLeftGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="hrCenterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="hrRightGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          {/* Left person (gold/orange) */}
          <circle cx="12" cy="14" r="5" fill="url(#hrLeftGrad)" />
          <path d="M3 32C3 26.5 7 22.5 12 22.5C14.5 22.5 16.7 23.4 18.2 25L15 32H3Z" fill="url(#hrLeftGrad)" />
          {/* Right person (neon teal/cyan) */}
          <circle cx="36" cy="14" r="5" fill="url(#hrRightGrad)" />
          <path d="M45 32C45 26.5 41 22.5 36 22.5C33.5 22.5 31.3 23.4 29.8 25L33 32H45Z" fill="url(#hrRightGrad)" />
          {/* Center lead person (champagne gold/orange) */}
          <circle cx="24" cy="11" r="6.2" fill="url(#hrCenterGrad)" />
          <path d="M12.5 34.5C12.5 27.6 17.6 22 24 22C30.4 22 35.5 27.6 35.5 34.5V36H12.5V34.5Z" fill="url(#hrCenterGrad)" />
        </svg>
      </span>
      <span className={`font-display font-extrabold tracking-tight ${textSize} text-[#062F2C] dark:text-white leading-none`}>
        RajHR
        <span className="bg-gradient-to-r from-[#F5C451] via-[#D6A84F] to-[#F97316] bg-clip-text text-transparent">
          Box
        </span>
      </span>
    </Link>
  );
}
