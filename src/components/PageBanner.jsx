import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from './Reveal';

export default function PageBanner({
  eyebrow,
  title,
  accentWord,
  subtitle,
  image,
  crumbLabel,
}) {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F3] pt-28 sm:pt-32 lg:pt-36 pb-6">
      {/* Subtle lavender & warm cream ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#E7E6EF]/80 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-[#F3EBE4]/85 border border-[#E8DCCF] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#E7E6EF]/65 blur-2xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E7E6EF] px-4 py-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A070]" />
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#211A14]">
                    {eyebrow}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.05, ease: LUXURY_EASE }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F3] border border-[#E8DCCF] px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#211A14]/70"
                >
                  <Link to="/" className="hover:text-[#C8A070] transition-colors">
                    Home
                  </Link>
                  <span className="text-[#C8A070]">/</span>
                  <span className="font-medium text-[#211A14]">{crumbLabel}</span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: LUXURY_EASE }}
                className="mt-6"
              >
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] font-normal leading-[1.08] text-[#211A14]">
                  {title}{' '}
                  {accentWord && (
                    <span className="italic text-[#C8A070]">{accentWord}</span>
                  )}
                </h1>
                {subtitle && (
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#211A14]/75 font-light">
                    {subtitle}
                  </p>
                )}
              </motion.div>
            </div>

            {image && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
                className="lg:col-span-4 flex lg:justify-end"
              >
                <div className="w-full max-w-xs overflow-hidden rounded-[24px] rounded-tr-[56px] border border-[#E8DCCF] bg-[#FAF7F3] p-2">
                  <img
                    src={image}
                    alt={crumbLabel}
                    className="h-36 sm:h-40 w-full rounded-[18px] rounded-tr-[46px] object-cover"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
