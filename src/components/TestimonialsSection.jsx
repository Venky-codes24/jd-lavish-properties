import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../data/siteData';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './Reveal';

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
    <section id="testimonials" className="bg-[#E8DCCF] py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <Reveal>
          <SectionEyebrow centered>Client Perspectives</SectionEyebrow>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
            What Our Clients <span className="italic text-[#C8A070]">Say</span>
          </h2>
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#211A14]/55">
            Sample placeholder cards ready for verified client feedback
          </p>
        </Reveal>

        <div className="mt-12 relative rounded-[32px] border border-[#C8A070]/45 bg-[#FAF7F3] shadow-[0_18px_40px_-22px_rgba(33,26,20,0.16)] px-6 py-12 sm:px-14 sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EBE4] border border-[#C8A070]/50 text-[#C8A070]">
            <Quote className="h-5 w-5 stroke-[1.5]" />
          </div>

          <div className="mt-8 min-h-[150px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
                className="max-w-3xl"
              >
                <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-[#211A14] italic font-normal">
                  &ldquo;{current.quote}&rdquo;
                </p>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14]">
                    {current.author}
                  </p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-[#C8A070] uppercase">
                    {current.role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial placeholder"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBE4] border border-[#C8A070]/40 text-[#211A14] hover:border-[#C8A070] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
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
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBE4] border border-[#C8A070]/40 text-[#211A14] hover:border-[#C8A070] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
