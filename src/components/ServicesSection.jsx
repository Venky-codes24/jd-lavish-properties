import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { LUXURY_EASE, Reveal } from './Reveal';

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-3xl bg-[#FAF7F3]/92 backdrop-blur-sm border border-[#D7C6B3] shadow-[0_16px_36px_-20px_rgba(33,26,20,0.18)] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#211A14]/65">
              Advisory &amp; Representation
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
              Tailored Real Estate Services
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#211A14]/75 font-light">
              Comprehensive property expertise across acquisition, private
              sales, strategic marketing, and long-term advisory.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 gap-7">
          {SERVICES.map((service, idx) => {
            const isSecondRow = idx >= 3;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.06,
                  ease: LUXURY_EASE,
                }}
                whileHover={{ y: -4 }}
                className={`group relative overflow-hidden rounded-2xl bg-[#211A14] border border-[#C8A070]/30 hover:border-[#C8A070] shadow-[0_16px_34px_-18px_rgba(33,26,20,0.28)] transition-all duration-300 ${
                  isSecondRow
                    ? 'md:col-span-3 min-h-[380px]'
                    : 'md:col-span-2 min-h-[410px]'
                }`}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105 opacity-75"
                />

                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(33, 26, 20, 0.94) 10%, rgba(33, 26, 20, 0.62) 55%, rgba(33, 26, 20, 0.25) 100%)',
                  }}
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C8A070]">
                      {service.subtitle}
                    </span>
                    <span className="font-serif text-lg text-[#C8A070]/70">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="pt-24">
                    <h3 className="font-serif text-3xl font-normal text-[#FAF7F3] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#E8DCCF]/85 font-light">
                      {service.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#FAF7F3]/10 border border-[#C8A070]/45 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C8A070] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors duration-300"
                    >
                      <span>Enquire About Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
