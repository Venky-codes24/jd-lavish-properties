import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/siteData';
import { LUXURY_EASE, Reveal } from './Reveal';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIAL_PLACEHOLDERS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIAL_PLACEHOLDERS.length - 1 ? 0 : prev + 1
    );
  };

  const current = TESTIMONIAL_PLACEHOLDERS[activeIndex];

  return (
    <section id="testimonials" className="py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
        <div className="rounded-3xl bg-[#FAF7F3]/92 backdrop-blur-sm border border-[#D7C6B3] shadow-[0_16px_36px_-20px_rgba(33,26,20,0.18)] px-6 py-9 sm:px-10">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
              Client Perspectives
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
              What Our Clients Say
            </h2>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#211A14]/50">
              Placeholder cards prepared for verified client feedback
            </p>
          </Reveal>
        </div>

        <div className="mt-8 relative rounded-3xl border border-[#D7C6B3] bg-[#FAF7F3]/95 backdrop-blur-sm shadow-[0_18px_40px_-22px_rgba(33,26,20,0.2)] px-6 py-12 sm:px-14 sm:py-14">
          <Quote
            className="mx-auto h-7 w-7 text-[#C8A070]"
            strokeWidth={1.35}
          />

          <div className="mt-6 min-h-[140px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-2xl"
              >
                <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-[#211A14] italic font-normal">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14]">
                    {current.author}
                  </p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-[#B08754] uppercase">
                    {current.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-9 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial placeholder"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F3] border border-[#D7C6B3] text-[#211A14] hover:border-[#C8A070] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              {TESTIMONIAL_PLACEHOLDERS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View testimonial placeholder ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'w-8 bg-[#C8A070]'
                      : 'w-2 bg-[#211A14]/25 hover:bg-[#211A14]/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial placeholder"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F3] border border-[#D7C6B3] text-[#211A14] hover:border-[#C8A070] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
