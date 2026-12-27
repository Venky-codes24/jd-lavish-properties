import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Gem, KeyRound, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './Reveal';

const ICON_MAP = {
  KeyRound,
  Compass,
  ShieldCheck,
  Gem,
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-[#FAF7F3] py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-[36px] bg-[#211A14] px-6 py-16 sm:px-10 lg:px-14 lg:py-20 text-[#FAF7F3] border border-[#C8A070]/25">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#C8A070]/20">
            <Reveal>
              <SectionEyebrow light>The JD Lavish Standard</SectionEyebrow>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#FAF7F3]">
                Experience Excellence in{' '}
                <span className="italic text-[#C8A070]">Every Detail</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-relaxed text-[#E8DCCF]/75 font-light">
                A disciplined commitment to privacy, architectural quality, and
                attentive advisory that sets every client relationship apart.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Gem;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-[26px] bg-[#2A211A]/90 border border-[#C8A070]/25 hover:border-[#C8A070] p-7 lg:p-8 flex flex-col justify-between transition-colors duration-400"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8A070]/45 bg-[#211A14] text-[#C8A070] group-hover:bg-[#C8A070] group-hover:text-[#211A14] transition-colors duration-300">
                        <Icon className="h-5 w-5 stroke-[1.5]" />
                      </span>
                      <span className="font-serif text-2xl text-[#C8A070]/50 group-hover:text-[#C8A070] transition-colors duration-300">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="mt-7 font-serif text-2xl font-normal text-[#FAF7F3] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#E8DCCF]/75 font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-2">
                    <span className="h-px w-10 bg-[#C8A070]/50 group-hover:w-20 transition-all duration-500 ease-luxury" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C8A070]/70" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
