import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from './Reveal';

export default function Hero({ onExploreClick, onContactClick }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-end md:items-center overflow-hidden bg-[#211A14]"
    >
      {/* Full-bleed cinematic architectural photography with subtle entrance scale */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: LUXURY_EASE }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-mansion.jpg"
          alt="JD Lavish Properties architectural luxury residence at twilight"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Subtle dark architectural scrim for editorial legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(33, 26, 20, 0.86) 0%, rgba(33, 26, 20, 0.56) 48%, rgba(33, 26, 20, 0.34) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(33, 26, 20, 0.72), transparent)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10 pt-32 pb-20 md:py-36">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: LUXURY_EASE }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-10 bg-[#C8A070]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#C8A070]">
              JD Lavish Properties
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: LUXURY_EASE }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-normal leading-[1.06] tracking-[-0.01em] text-[#FAF7F3]"
          >
            Discover the Art of{' '}
            <span className="italic text-[#C8A070] font-normal">
              Luxury Living
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.44, ease: LUXURY_EASE }}
            className="mt-6 max-w-xl text-base md:text-lg font-light leading-relaxed text-[#E8DCCF]"
          >
            Exceptional properties. Exclusive opportunities. A lifestyle beyond
            ordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: LUXURY_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onExploreClick}
              className="group inline-flex items-center gap-3 rounded-full bg-[#C8A070] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#FAF7F3] transition-colors duration-300"
            >
              Explore Properties
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={onContactClick}
              className="group inline-flex items-center gap-3 rounded-full border border-[#FAF7F3]/50 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FAF7F3] hover:border-[#C8A070] hover:text-[#C8A070] transition-colors duration-300"
            >
              Contact Us
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Minimal vertical scroll cue */}
      <motion.a
        href="#highlights"
        onClick={(e) => {
          e.preventDefault();
          document
            .querySelector('#highlights')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="hidden md:flex absolute bottom-8 right-10 z-10 items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#E8DCCF]/80 hover:text-[#C8A070] transition-colors"
      >
        <span>Scroll to Discover</span>
        <span className="h-px w-10 bg-[#C8A070]/70" />
      </motion.a>
    </section>
  );
}
