import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md';
}

export function Logo({ className = '', size = 'md' }: LogoProps) {
  const iconBox = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-[20px]';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:rounded-lg ${className}`}
      aria-label="RajHRBox Home"
    >
      <span
        className={`${iconBox} rounded-[10px] bg-gradient-to-br from-[#3157D5] to-[#7655D9] flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-[1.03] shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none">
          <circle cx="13.5" cy="13" r="3.8" fill="#FFFFFF" />
          <path
            d="M7 25C7 21.4 9.9 18.5 13.5 18.5C17.1 18.5 20 21.4 20 25V26.5H7V25Z"
            fill="#FFFFFF"
          />
          <rect x="22" y="10.5" width="7.5" height="16" rx="2.2" fill="#16B8A6" />
          <path
            d="M24 15H27.5M24 18.5H27.5M24 22H26.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-display font-bold tracking-tight ${textSize} text-[#101B3D] dark:text-white leading-none`}>
        Raj<span className="text-[#3157D5] dark:text-[#6C8EFF]">HR</span>Box
      </span>
    </Link>
  );
}
