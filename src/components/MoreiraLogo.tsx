import React from 'react';

interface MoreiraLogoProps {
  variant?: 'light' | 'dark';
  showCreci?: boolean;
  className?: string;
}

export const MoreiraLogo: React.FC<MoreiraLogoProps> = ({
  variant = 'dark',
  showCreci = true,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryFill = isLight ? '#F7F5F0' : '#141413';
  const accentStroke = '#C8B58A';
  const subText = isLight ? 'text-[#C8B58A]' : 'text-[#8C774B]';
  const mainText = isLight ? 'text-[#F7F5F0]' : 'text-[#141413]';
  const mutedText = isLight ? 'text-white/60' : 'text-neutral-500';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Emblem faithfully evolved from Moreira Imóveis geometric house/diamond + serif M */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Outer architectural diamond/roof frame */}
        <path
          d="M32 4L58 26L32 60L6 26L32 4Z"
          fill={isLight ? 'rgba(200, 181, 138, 0.10)' : '#141413'}
          stroke={accentStroke}
          strokeWidth="2.2"
        />
        {/* Subtle inner roofline */}
        <path
          d="M15 26.5L32 12L49 26.5"
          stroke={accentStroke}
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Crisp serif-inspired M */}
        <path
          d="M19.5 41V23.5H23.6L32 35.4L40.4 23.5H44.5V41H41V29.6L32.8 40.7H31.2L23 29.6V41H19.5Z"
          fill={isLight ? '#F7F5F0' : primaryFill === '#141413' ? '#F7F5F0' : '#141413'}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.28em] ${subText}`}
        >
          Matheus
        </span>
        <span
          className={`font-display text-[22px] sm:text-[24px] font-semibold tracking-[0.06em] uppercase leading-[0.95] ${mainText}`}
        >
          Moreira
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={`text-[9.5px] font-semibold uppercase tracking-[0.24em] ${
              isLight ? 'text-white/85' : 'text-[#1E1D1B]'
            }`}
          >
            Imóveis
          </span>
          {showCreci && (
            <>
              <span className="text-[#C8B58A] text-[9px]">•</span>
              <span className={`text-[8.5px] tracking-[0.12em] font-medium ${mutedText}`}>
                CRECI 177607-F
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
