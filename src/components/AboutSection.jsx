import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Gem, Handshake, Sparkles } from 'lucide-react';
import { LUXURY_EASE } from './Reveal';

const BRAND_VALUES = [
  {
    number: '01',
    title: 'Exclusive Properties',
    description:
      'Discover distinctive properties selected for their quality and appeal.',
    icon: Gem,
    accentBg: 'bg-[#FAF7F3]',
    gridClass: 'lg:col-span-7',
  },
  {
    number: '02',
    title: 'Personalized Guidance',
    description:
      'Experience property assistance aligned with your requirements.',
    icon: Compass,
    accentBg: 'bg-[#E7E6EF]',
    gridClass: 'lg:col-span-5 lg:translate-y-5',
  },
  {
    number: '03',
    title: 'Trusted Relationships',
    description:
      'We believe in transparent communication and lasting relationships.',
    icon: Handshake,
    accentBg: 'bg-[#F3EBE4]',
    gridClass: 'lg:col-span-5',
  },
  {
    number: '04',
    title: 'Exceptional Experience',
    description: 'A thoughtful approach to every property journey.',
    icon: Sparkles,
    accentBg: 'bg-[#FAF7F3]',
    gridClass: 'lg:col-span-7 lg:translate-y-5',
  },
];

export default function AboutSection({ onEnquireClick, showBreadcrumb = false }) {
  const scrollToApproach = () => {
    const el = document.getElementById('about-values');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (onEnquireClick) {
      onEnquireClick();
    }
  };

  return (
    <section
      id="about"
      className={`relative overflow-hidden bg-[#E8DCCF] ${
        showBreadcrumb
          ? 'pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-28'
          : 'py-20 sm:py-24 lg:py-32'
      }`}
    >
      {/* Subtle lavender ambient shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E7E6EF]/60 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Clean Editorial Header */}
        <div className="border-b border-[#D5C3B0] pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E7E6EF] px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A070]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#211A14]">
                About JD Lavish Properties
              </span>
            </motion.div>

            {showBreadcrumb && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: LUXURY_EASE }}
                className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#211A14]/65"
              >
                <Link to="/" className="hover:text-[#C8A070] transition-colors">
                  Home
                </Link>
                <span className="text-[#C8A070]">/</span>
                <span className="text-[#211A14] font-medium">About Us</span>
              </motion.div>
            )}
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.06, ease: LUXURY_EASE }}
              className="lg:col-span-7"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.8rem] font-normal leading-[1.06] tracking-[-0.01em] text-[#211A14]">
                More Than{' '}
                <span className="italic text-[#B08754]">Properties</span>, We
                Create{' '}
                <span className="italic text-[#B08754]">Possibilities</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <p className="text-base leading-relaxed text-[#211A14]/80 font-light">
                Discover a world where exceptional properties meet personalized
                service. At JD Lavish Properties, we help you explore spaces that
                reflect your aspirations and lifestyle.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Main Two-Column Composition */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT SIDE */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full pt-5 pb-6 pl-3 sm:pl-6 pr-3 sm:pr-6">
              {/* Soft lavender decorative shape */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                aria-hidden="true"
                className="absolute top-0 left-0 h-44 w-44 sm:h-52 sm:w-52 rounded-3xl bg-[#E7E6EF]"
              />

              {/* Subtle ivory backdrop shape */}
              <div
                aria-hidden="true"
                className="absolute bottom-1 right-0 h-44 w-48 sm:h-56 sm:w-56 rounded-3xl bg-[#FAF7F3] border border-[#D7C6B3]"
              />

              {/* Small gold decorative line */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-14 -left-1 h-24 w-px bg-[#C8A070]"
              />

              {/* Subtle 3D-inspired architectural prism */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                aria-hidden="true"
                className="absolute -top-2 right-2 sm:right-6 z-20 rounded-2xl bg-[#FAF7F3] p-3 border border-[#D7C6B3] shadow-sm"
              >
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="block"
                >
                  <path
                    d="M32 6L56 19V45L32 58L8 45V19L32 6Z"
                    fill="#E7E6EF"
                    fillOpacity="0.65"
                    stroke="#C8A070"
                    strokeWidth="1.4"
                  />
                  <path
                    d="M32 6V32M32 32L56 19M32 32L8 19M32 32V58"
                    stroke="#211A14"
                    strokeOpacity="0.5"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M20 25.5L32 19L44 25.5V38.5L32 45L20 38.5V25.5Z"
                    fill="#FAF7F3"
                    fillOpacity="0.9"
                    stroke="#C8A070"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Main rounded architectural image container */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="relative z-10 overflow-hidden rounded-3xl bg-[#211A14] shadow-[0_20px_45px_-22px_rgba(33,26,20,0.28)]"
              >
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  src="/images/prop-estate.jpg"
                  alt="Modern luxury villa architecture with warm cedar accents and tranquil pool"
                  className="w-full aspect-[4/4.2] object-cover"
                />
              </motion.div>

              {/* Small floating information card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.18, ease: LUXURY_EASE }}
                className="relative sm:absolute sm:-bottom-2 sm:left-2 z-20 mt-4 sm:mt-0 max-w-[270px]"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rounded-2xl bg-[#FAF7F3] px-5 py-4 border border-[#D7C6B3] shadow-[0_18px_38px_-18px_rgba(33,26,20,0.22)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#C8A070]" />
                    <p className="font-serif text-base font-medium leading-snug text-[#211A14]">
                      Luxury Living, Thoughtfully Curated
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
              className="rounded-3xl bg-[#FAF7F3] border border-[#D7C6B3] shadow-[0_16px_38px_-22px_rgba(33,26,20,0.16)] p-8 sm:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C8A070]">
                  Who We Are
                </span>

                {/* Circular decorative element with gold border */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 36,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  aria-hidden="true"
                  className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C8A070] bg-[#F3EBE4]"
                >
                  <span className="font-serif text-[8px] uppercase tracking-[0.2em] text-[#211A14] text-center leading-tight">
                    Curated
                    <br />
                    Living
                  </span>
                </motion.div>
              </div>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] text-[#211A14]">
                Your Vision. Our Expertise.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#211A14]/80 font-light">
                JD Lavish Properties brings clarity, discretion, and refined
                architectural sensibility to every property journey. Whether
                you are seeking an inspiring private residence, an
                investment-grade estate, or thoughtful representation, we align
                every step with your aspirations.
              </p>

              <p className="mt-4 text-base leading-relaxed text-[#211A14]/70 font-light">
                Rather than treating real estate as a transaction, we curate
                bespoke opportunities defined by design integrity, lasting
                value, and attentive one-on-one counsel.
              </p>

              <div className="mt-8 pt-6 border-t border-[#E8DCCF] flex flex-wrap items-center gap-5">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={scrollToApproach}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#211A14] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F3] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors duration-300"
                >
                  <span>Discover Our Approach</span>
                  <ArrowRight className="h-4 w-4 text-[#C8A070] group-hover:text-[#211A14] transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                {onEnquireClick && (
                  <button
                    type="button"
                    onClick={onEnquireClick}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#211A14] border-b border-[#C8A070] pb-1 hover:text-[#B08754] transition-colors"
                  >
                    Speak With Us
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Brand Values: Asymmetric editorial blocks */}
        <div
          id="about-values"
          className="mt-24 lg:mt-28 pt-14 border-t border-[#D5C3B0]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#211A14]/65">
                Our Guiding Values
              </span>
              <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal text-[#211A14]">
                Crafted Around Enduring Trust
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
              className="max-w-md text-sm leading-relaxed text-[#211A14]/75 font-light"
            >
              Four core principles shape every introduction, private viewing,
              and advisory conversation at JD Lavish Properties.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 pb-0 lg:pb-6">
            {BRAND_VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.07,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={{ y: -4 }}
                  className={`${item.gridClass} group rounded-2xl ${item.accentBg} border border-[#D7C6B3] hover:border-[#C8A070] shadow-[0_14px_30px_-18px_rgba(33,26,20,0.14)] p-8 flex flex-col justify-between transition-all duration-300`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon
                        className="h-6 w-6 text-[#C8A070]"
                        strokeWidth={1.35}
                      />
                      <span className="font-serif text-lg text-[#211A14]/35 group-hover:text-[#C8A070] transition-colors">
                        {item.number}
                      </span>
                    </div>

                    <h4 className="mt-6 font-serif text-2xl font-normal text-[#211A14] leading-snug">
                      {item.title}
                    </h4>

                    <p className="mt-2.5 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#211A14]/75 font-light">
                      {item.description}
                    </p>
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
