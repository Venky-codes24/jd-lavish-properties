import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Gem, KeyRound, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';
import { LUXURY_EASE, Reveal } from './Reveal';

const ICON_MAP = {
  KeyRound,
  Compass,
  ShieldCheck,
  Gem,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#211A14]/92 backdrop-blur-sm py-24 md:py-32 text-[#FAF7F3]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left editorial statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
                The JD Lavish Standard
              </span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#FAF7F3]">
                Experience Excellence in Every Detail
              </h2>
              <div className="mt-6 h-px w-14 bg-[#C8A070]" />
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#E8DCCF]/80 font-light">
                A disciplined commitment to privacy, architectural integrity,
                and attentive counsel that defines every client relationship.
              </p>
            </Reveal>
          </div>

          {/* Right 2x2 architectural grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Gem;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className="group rounded-2xl bg-[#292019] border border-[#C8A070]/20 hover:border-[#C8A070]/60 p-8 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-6 w-6 text-[#C8A070] transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.35}
                    />
                    <span className="font-serif text-lg tracking-wider text-[#C8A070]/55 group-hover:text-[#C8A070] transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-normal text-[#FAF7F3] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#E8DCCF]/75 font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
