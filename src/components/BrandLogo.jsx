import React, { useState } from 'react';

/**
 * Renders the original JD Lavish Properties logo without modification.
 * Expects the original logo image at `/logo.png` in the `public/` folder.
 * Displays an unobtrusive typographic lockup only if `/logo.png` has not yet been placed.
 */
export default function BrandLogo({ variant = 'light', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/logo.png"
        alt="JD Lavish Properties"
        onError={() => setImgFailed(true)}
        className={`h-11 md:h-12 w-auto object-contain select-none ${className}`}
      />
    );
  }

  const isDarkText = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-3 select-none ${className}`}
      aria-label="JD Lavish Properties"
    >
      <div
        className={`flex h-10 w-10 items-center justify-center border border-[#C8A070] ${
          isDarkText ? 'bg-[#211A14]' : 'bg-[#211A14]/70'
        }`}
      >
        <span className="font-serif text-lg tracking-wider text-[#C8A070] font-medium">
          JD
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg md:text-xl tracking-[0.14em] uppercase ${
            isDarkText ? 'text-[#211A14]' : 'text-[#FAF7F3]'
          }`}
        >
          JD Lavish
        </span>
        <span className="mt-1 text-[10px] tracking-[0.34em] uppercase text-[#C8A070]">
          Properties
        </span>
      </div>
    </div>
  );
}
