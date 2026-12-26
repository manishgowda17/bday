import React from 'react';
import { Camera } from 'lucide-react';
import { PlaceholderTheme } from '../data/birthdayConfig';

interface ScrapbookPhotoProps {
  src: string;
  alt: string;
  placeholderTheme?: PlaceholderTheme;
  placeholderLabel?: string;
  placeholderHint?: string;
  className?: string;
  aspectClass?: string;
  objectFit?: 'cover' | 'contain' | 'contain-backdrop';
  objectPosition?: string;
}

const themeConfig: Record<
  PlaceholderTheme,
  { bg: string; label: string; accent: string }
> = {
  bouquet: {
    bg: 'from-[#FCE8EC] via-[#FDF5F2] to-[#F3EBF8]',
    label: 'Add your photo here',
    accent: '#C93B52',
  },
  coffee: {
    bg: 'from-[#F9EDE3] via-[#FDF7F2] to-[#F6E2E7]',
    label: 'Add your photo here',
    accent: '#9E624A',
  },
  sunset: {
    bg: 'from-[#FCE5DF] via-[#F9E4EE] to-[#E9E2F6]',
    label: 'Add your photo here',
    accent: '#C95A6E',
  },
  stars: {
    bg: 'from-[#EAE4F5] via-[#F4EEF9] to-[#FCE9EF]',
    label: 'Add your photo here',
    accent: '#6F5896',
  },
  picnic: {
    bg: 'from-[#E9F0E6] via-[#FAF6EE] to-[#FCE7EC]',
    label: 'Add your photo here',
    accent: '#668761',
  },
  vinyl: {
    bg: 'from-[#F6E4EA] via-[#F9F2F7] to-[#EAE5F5]',
    label: 'Add your photo here',
    accent: '#9E2A3D',
  },
  letters: {
    bg: 'from-[#FDF2E9] via-[#FFF9F4] to-[#FAE5EA]',
    label: 'Add your photo here',
    accent: '#C93B52',
  },
  cake: {
    bg: 'from-[#FCE6EB] via-[#FFF7F3] to-[#F2E9F7]',
    label: 'Add your photo here',
    accent: '#C93B52',
  },
};

const PlaceholderIllustration: React.FC<{ theme: PlaceholderTheme }> = ({ theme }) => {
  switch (theme) {
    case 'bouquet':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <path d="M52 94L80 140L108 94Z" fill="#F2D7C4" stroke="#B68B73" strokeWidth="1.5" />
          <path d="M62 86C62 66 72 52 80 42C88 52 98 66 98 86" fill="#C9DEC4" />
          <circle cx="66" cy="70" r="14" fill="#F4B6C4" />
          <circle cx="94" cy="70" r="14" fill="#E3D2F0" />
          <circle cx="80" cy="56" r="15" fill="#F9CED8" />
          <circle cx="80" cy="80" r="13" fill="#EC9FB2" />
          <circle cx="80" cy="56" r="4.5" fill="#F4CA7B" />
          <circle cx="66" cy="70" r="4" fill="#F4CA7B" />
          <circle cx="94" cy="70" r="4" fill="#F4CA7B" />
          <path d="M68 112C76 118 84 118 92 112" stroke="#C93B52" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'coffee':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <ellipse cx="80" cy="122" rx="44" ry="10" fill="#EAD6CB" />
          <path d="M46 74H106V102C106 115 95 122 76 122C57 122 46 115 46 102V74Z" fill="#FFFDFB" stroke="#C8A99B" strokeWidth="2" />
          <path d="M106 81C118 81 122 99 106 104" stroke="#C8A99B" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="76" cy="74" rx="30" ry="7" fill="#D4A68D" />
          <path d="M76 70C73 66 67 68 69 73C71 76 76 78 76 78C76 78 81 76 83 73C85 68 79 66 76 70Z" fill="#FFF5EE" />
          <path d="M64 56C61 48 67 44 64 36" stroke="#D8B6BE" strokeWidth="2" strokeLinecap="round" />
          <path d="M84 54C81 46 87 42 84 34" stroke="#D8B6BE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sunset':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <circle cx="80" cy="78" r="28" fill="#F8C2B0" />
          <circle cx="80" cy="78" r="20" fill="#FCE0B8" />
          <path d="M22 104C42 94 62 110 82 102C102 94 122 108 138 100V132H22V104Z" fill="#E8C6D6" fillOpacity="0.65" />
          <path d="M40 54C44 50 51 50 55 54C59 50 66 52 67 57H36C36 55 38 54 40 54Z" fill="#FFF8F5" />
          <path d="M98 46C102 42 109 42 113 46C117 43 123 44 124 49H94C94 47 96 46 98 46Z" fill="#FFF8F5" />
        </svg>
      );
    case 'stars':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <path d="M92 40C72 44 62 66 72 86C80 100 98 104 112 96C94 102 80 88 82 68C83 56 87 47 92 40Z" fill="#F3CF8A" />
          <path d="M48 56L51 64L59 67L51 70L48 78L45 70L37 67L45 64Z" fill="#C9A8E2" />
          <path d="M114 54L116 60L122 62L116 64L114 70L112 64L106 62L112 60Z" fill="#E89CB0" />
          <circle cx="58" cy="108" r="3" fill="#C9A8E2" />
          <circle cx="104" cy="114" r="2.5" fill="#E89CB0" />
          <circle cx="44" cy="88" r="2" fill="#F3CF8A" />
        </svg>
      );
    case 'picnic':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <path d="M24 116L52 80H108L136 116H24Z" fill="#F8D5DE" stroke="#E29BAE" strokeWidth="1.5" />
          <path d="M52 80L40 116M80 80V116M108 80L120 116M38 98H122" stroke="#FFF8F5" strokeWidth="2.2" />
          <circle cx="64" cy="86" r="10" fill="#E65F76" />
          <path d="M64 76C65 73 68 72 70 73" stroke="#759E6E" strokeWidth="2" strokeLinecap="round" />
          <rect x="82" y="76" width="24" height="16" rx="4" fill="#E5C097" />
        </svg>
      );
    case 'vinyl':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <circle cx="80" cy="80" r="42" fill="#4A383B" />
          <circle cx="80" cy="80" r="32" stroke="#6E5559" strokeWidth="1" />
          <circle cx="80" cy="80" r="24" stroke="#6E5559" strokeWidth="1" />
          <circle cx="80" cy="80" r="15" fill="#F3B8C7" />
          <circle cx="80" cy="80" r="4" fill="#FFF8F5" />
          <path d="M112 42V60M112 42L126 38V56" stroke="#C93B52" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="109" cy="61" r="4" fill="#C93B52" />
          <circle cx="123" cy="57" r="4" fill="#C93B52" />
        </svg>
      );
    case 'letters':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <rect x="34" y="54" width="92" height="62" rx="8" fill="#FFFDFB" stroke="#DFC3B8" strokeWidth="2" />
          <path d="M36 56L80 90L124 56" stroke="#DFC3B8" strokeWidth="2" />
          <circle cx="80" cy="88" r="10" fill="#C93B52" />
          <path d="M80 85C78 82.5 74 84 75.5 87.5C77 90 80 92 80 92C80 92 83 90 84.5 87.5C86 84 82 82.5 80 85Z" fill="#FFF7F8" />
        </svg>
      );
    case 'cake':
      return (
        <svg viewBox="0 0 160 160" className="w-28 h-28" fill="none" aria-hidden="true">
          <rect x="44" y="84" width="72" height="36" rx="8" fill="#FCE0E6" stroke="#E7A5B5" strokeWidth="2" />
          <path d="M44 92C52 98 60 98 68 92C76 98 84 98 92 92C100 98 108 98 116 92" stroke="#FFF8F5" strokeWidth="4" strokeLinecap="round" />
          <rect x="77" y="60" width="6" height="24" rx="2" fill="#E5D7F4" />
          <path d="M80 46C83 51 84 55 80 58C76 55 77 51 80 46Z" fill="#F2AE5C" />
        </svg>
      );
  }
};

export const ScrapbookPhoto: React.FC<ScrapbookPhotoProps> = ({
  src,
  alt,
  placeholderTheme,
  placeholderLabel,
  placeholderHint,
  className = '',
  aspectClass = 'aspect-[4/4.3]',
  objectFit = 'cover',
  objectPosition = '50% 35%',
}) => {
  if (src) {
    if (objectFit === 'contain-backdrop') {
      return (
        <div className={`relative overflow-hidden bg-[#FCE8EF]/45 ${aspectClass} ${className}`}>
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-md"
          />
          <img
            src={src}
            alt={alt}
            className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      );
    }

    return (
      <div className={`relative overflow-hidden bg-[#FCE8EF]/40 ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          style={{ objectPosition }}
          className={`h-full w-full transition-transform duration-500 ${
            objectFit === 'contain'
              ? 'object-contain'
              : 'object-cover group-hover:scale-[1.03]'
          }`}
        />
      </div>
    );
  }

  /* Clean empty-slot photo placeholder */
  if (!placeholderTheme) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCE8EF] via-[#FFF9F5] to-[#F3EEFA] px-4 text-center ${aspectClass} ${className}`}
      >
        <div
          className="pointer-events-none absolute inset-2.5 rounded-sm border-2 border-dashed border-[#E9A9BC]/70"
          aria-hidden="true"
        />
        <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#E9A9BC]/70 bg-[#FFF9F5] text-[#B94763] shadow-xs">
          <Camera className="h-5 w-5" />
        </div>
        <span className="font-hand text-2xl font-semibold text-[#B94763]">
          {placeholderLabel || 'Add Your Photo'}
        </span>
        {placeholderHint && (
          <span className="font-ui mt-1 rounded-full bg-[#FFF9F5]/90 px-2.5 py-0.5 text-[10px] font-medium text-[#795C59]">
            {placeholderHint}
          </span>
        )}
      </div>
    );
  }

  const theme = themeConfig[placeholderTheme];

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${theme.bg} ${aspectClass} ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-2 rounded-sm border border-dashed border-[#B79A9F]/35"
        aria-hidden="true"
      />
      <PlaceholderIllustration theme={placeholderTheme} />
      <span
        className="font-hand mt-1 text-base tracking-wide opacity-80"
        style={{ color: theme.accent }}
      >
        {theme.label}
      </span>
    </div>
  );
};
