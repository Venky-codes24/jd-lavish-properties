import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from './Reveal';

export default function PageBanner({
  eyebrow,
  title,
  accentWord,
  subtitle,
  crumbLabel,
}) {
  return (
    <section className="bg-[#FAF7F3] pt-32 pb-12 md:pt-40 md:pb-16 border-b border-[#D8C7B4]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: LUXURY_EASE }}
          className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#211A14]/60"
        >
          <Link to="/" className="hover:text-[#C8A070] transition-colors">
            Home
          </Link>
          <span className="text-[#C8A070]">/</span>
          <span className="text-[#211A14] font-medium">{crumbLabel}</span>
        </motion.div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: LUXURY_EASE }}
            className="max-w-3xl"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
              {eyebrow}
            </span>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.06] text-[#211A14]">
              {title}{' '}
              {accentWord && (
                <span className="italic text-[#B08754]">{accentWord}</span>
              )}
            </h1>
          </motion.div>

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: LUXURY_EASE }}
              className="max-w-md text-sm sm:text-base leading-relaxed text-[#211A14]/75 font-light"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
