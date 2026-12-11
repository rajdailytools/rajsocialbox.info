import { Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const iconBoxClasses =
    size === 'lg'
      ? 'w-11 h-11 rounded-2xl'
      : size === 'sm'
      ? 'w-9 h-9 rounded-xl'
      : 'w-10 h-10 rounded-xl';

  const iconSize = size === 'lg' ? 20 : size === 'sm' ? 17 : 18;
  const textSize =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-[1.2rem]';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group ${className}`}
      aria-label="RajSocialBox.info Home"
    >
      <span
        className={`${iconBoxClasses} rsb-gradient-brand inline-flex items-center justify-center text-white shadow-sm shadow-[#6D28D9]/25 transition-transform duration-150 group-hover:scale-[1.03]`}
      >
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-md border border-white/50">
          <Share2 size={iconSize - 4} strokeWidth={2.2} />
        </span>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#1E1038] dark:text-white">Raj</span>
        <span className="bg-gradient-to-r from-[#6D28D9] to-[#EC4899] bg-clip-text text-transparent">
          SocialBox
        </span>
        <span className="text-[#06B6D4] dark:text-[#22D3EE] font-bold">.info</span>
      </span>
    </Link>
  );
}
