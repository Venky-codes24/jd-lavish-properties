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
    gridClass: 'lg:col-span-7 rounded-[28px] rounded-tr-[64px]',
  },
  {
    number: '02',
    title: 'Personalized Guidance',
    description:
      'Experience property assistance aligned with your requirements.',
    icon: Compass,
    accentBg: 'bg-[#E7E6EF]',
    gridClass: 'lg:col-span-5 lg:translate-y-6 rounded-[28px] rounded-bl-[56px]',
  },
  {
    number: '03',
    title: 'Trusted Relationships',
    description:
      'We believe in transparent communication and lasting relationships.',
    icon: Handshake,
    accentBg: 'bg-[#F3EBE4]',
    gridClass: 'lg:col-span-5 rounded-[28px] rounded-tl-[56px]',
  },
  {
    number: '04',
    title: 'Exceptional Experience',
    description: 'A thoughtful approach to every property journey.',
    icon: Sparkles,
    accentBg: 'bg-[#FAF7F3]',
    gridClass: 'lg:col-span-7 lg:translate-y-6 rounded-[28px] rounded-br-[64px]',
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
        showBreadcrumb ? 'pt-32 sm:pt-36 lg:pt-40 pb-20 lg:pb-28' : 'py-20 sm:py-24 lg:py-32'
      }`}
    >
      {/* Soft lavender & warm cream ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#E7E6EF]/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-[#FAF7F3]/50 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Header (NexDentyfy-inspired split header composition) */}
        <div className="rounded-[32px] bg-[#FAF7F3] p-7 sm:p-10 lg:p-12 border border-[#C8A070]/45 shadow-[0_18px_40px_-22px_rgba(33,26,20,0.16)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-3 rounded-full bg-[#E7E6EF] px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A070]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#211A14]">
                About JD Lavish Properties
              </span>
            </motion.div>

            {showBreadcrumb && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: LUXURY_EASE }}
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F3] px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#211A14]/70 border border-[#E8DCCF]"
              >
                <Link to="/" className="hover:text-[#C8A070] transition-colors">
                  Home
                </Link>
                <span className="text-[#C8A070]">/</span>
                <span className="text-[#211A14] font-medium">About Us</span>
              </motion.div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.06, ease: LUXURY_EASE }}
              className="lg:col-span-7"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.8rem] font-normal leading-[1.06] tracking-[-0.01em] text-[#211A14]">
                More Than{' '}
                <span className="italic text-[#C8A070]">Properties</span>, We
                Create{' '}
                <span className="italic text-[#C8A070]">Possibilities</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.14, ease: LUXURY_EASE }}
              className="lg:col-span-5"
            >
              <p className="text-base leading-relaxed text-[#211A14]/75 font-light">
                Discover a world where exceptional properties meet personalized
                service. At JD Lavish Properties, we help you explore spaces that
                reflect your aspirations and lifestyle.
              </p>
              <div className="mt-5 h-px w-16 bg-[#C8A070]" />
            </motion.div>
          </div>
        </div>

        {/* Main Asymmetric Two-Column Bento Composition */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
          {/* LEFT SIDE: Sculpted rounded villa visual + decorative shapes + 3D prism + floating card */}
          <div className="lg:col-span-6 relative flex items-center">
            <div className="relative w-full pt-6 pb-8 pl-2 sm:pl-6 pr-2 sm:pr-6">
              {/* Soft lavender overlapping decorative shape */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                aria-hidden="true"
                className="absolute top-0 left-0 h-44 w-44 sm:h-56 sm:w-56 rounded-[40px] rounded-tl-[88px] bg-[#E7E6EF]"
              />

              {/* Warm ivory overlapping shape bottom right */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 right-0 h-48 w-52 sm:h-60 sm:w-64 rounded-[36px] rounded-br-[88px] bg-[#FAF7F3] border border-[#C8A070]/40"
              />

              {/* Small gold decorative line */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-14 -left-1 h-24 w-px bg-[#C8A070]"
              />

              {/* Subtle 3D-inspired architectural wireframe prism */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                aria-hidden="true"
                className="absolute -top-2 right-2 sm:right-6 z-20 rounded-2xl bg-[#FAF7F3]/95 p-3 border border-[#E8DCCF]"
              >
                <svg
                  width="54"
                  height="54"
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
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M20 25.5L32 19L44 25.5V38.5L32 45L20 38.5V25.5Z"
                    fill="#F3EBE4"
                    fillOpacity="0.85"
                    stroke="#C8A070"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Main rounded architectural image container */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="relative z-10 overflow-hidden rounded-[30px] rounded-tr-[96px] rounded-bl-[72px] bg-[#211A14]"
              >
                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  src="/images/prop-estate.jpg"
                  alt="Modern luxury villa architecture with warm cedar accents and tranquil pool"
                  className="w-full aspect-[4/4.3] object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(33, 26, 20, 0.22) 0%, transparent 45%)',
                  }}
                />
              </motion.div>

              {/* Small floating information card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.2, ease: LUXURY_EASE }}
                className="relative sm:absolute sm:-bottom-2 sm:left-2 z-20 mt-4 sm:mt-0 max-w-[275px]"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="rounded-2xl bg-[#FAF7F3] px-5 py-4 border border-[#E8DCCF] shadow-[0_18px_40px_-20px_rgba(33,26,20,0.2)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EBE4] border border-[#C8A070]/60">
                      <span className="h-2 w-2 rounded-full bg-[#C8A070]" />
                    </span>
                    <div>
                      <p className="font-serif text-base font-medium leading-snug text-[#211A14]">
                        Luxury Living, Thoughtfully Curated
                      </p>
                      <div className="mt-1.5 h-px w-10 bg-[#C8A070]" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* RIGHT SIDE: Modern bento narrative panel + dual architectural micro-cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: 0.1, ease: LUXURY_EASE }}
              className="flex-1 rounded-[32px] bg-[#FAF7F3] border border-[#C8A070]/45 shadow-[0_18px_40px_-22px_rgba(33,26,20,0.16)] p-8 sm:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="h-px w-9 bg-[#C8A070]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C8A070]">
                      Who We Are
                    </span>
                  </div>

                  {/* Elegant circular decorative element with gold border */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 34,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    aria-hidden="true"
                    className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#C8A070] bg-[#E7E6EF]/45 p-1.5"
                  >
                    <div className="flex h-full w-full items-center justify-center rounded-full border border-dashed border-[#C8A070]/70 bg-[#FAF7F3]">
                      <span className="font-serif text-[9px] uppercase tracking-[0.2em] text-[#211A14] text-center leading-tight">
                        Curated
                        <br />
                        Living
                      </span>
                    </div>
                  </motion.div>
                </div>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.12] text-[#211A14]">
                  Your Vision.{' '}
                  <span className="italic text-[#C8A070]">Our Expertise.</span>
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
              </div>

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
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-[#211A14] border-b border-[#C8A070] pb-1 hover:text-[#C8A070] transition-colors"
                  >
                    Speak With Us
                  </button>
                )}
              </div>
            </motion.div>

            {/* Dual asymmetric architectural micro-bento cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.16, ease: LUXURY_EASE }}
                className="rounded-[24px] bg-[#E7E6EF] border border-[#C8A070]/40 shadow-[0_14px_30px_-20px_rgba(33,26,20,0.14)] p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8A070]">
                  Architectural Eye
                </span>
                <h3 className="mt-2 font-serif text-xl text-[#211A14]">
                  Curated Standards
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#211A14]/75 font-light">
                  Selected for natural light, material craftsmanship, and
                  long-term residential poise.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.22, ease: LUXURY_EASE }}
                className="rounded-[24px] bg-[#FAF7F3] border border-[#C8A070]/40 shadow-[0_14px_30px_-20px_rgba(33,26,20,0.14)] p-6"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8A070]">
                  Client-First Ethos
                </span>
                <h3 className="mt-2 font-serif text-xl text-[#211A14]">
                  Private Counsel
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#211A14]/75 font-light">
                  One-on-one property guidance centered on discretion, trust,
                  and seamless clarity.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Brand Values: Asymmetric staggered editorial blocks */}
        <div
          id="about-values"
          className="mt-24 lg:mt-28 pt-16 border-t border-[#E8DCCF]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: LUXURY_EASE }}
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C8A070]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C8A070]">
                  Our Guiding Values
                </span>
              </div>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#211A14]">
                Crafted Around{' '}
                <span className="italic text-[#C8A070]">Enduring Trust</span>
              </h3>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
              className="max-w-md text-sm leading-relaxed text-[#211A14]/70 font-light"
            >
              Four core principles shape every introduction, private viewing,
              and advisory conversation at JD Lavish Properties.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 pb-0 lg:pb-8">
            {BRAND_VALUES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  whileHover={{ y: -6 }}
                  className={`${item.gridClass} group ${item.accentBg} border border-[#C8A070]/40 shadow-[0_16px_36px_-22px_rgba(33,26,20,0.15)] p-8 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-[#C8A070]`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3EBE4] border border-[#C8A070]/45 text-[#C8A070] group-hover:bg-[#211A14] group-hover:border-[#211A14] transition-colors duration-300">
                        <Icon className="h-5 w-5" strokeWidth={1.4} />
                      </span>
                      <span className="font-serif text-2xl text-[#211A14]/30 group-hover:text-[#C8A070] transition-colors">
                        {item.number}
                      </span>
                    </div>

                    <h4 className="mt-7 font-serif text-2xl sm:text-[1.75rem] font-normal text-[#211A14] leading-snug">
                      {item.title}
                    </h4>

                    <p className="mt-3 max-w-md text-sm sm:text-[15px] leading-relaxed text-[#211A14]/75 font-light">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-2">
                    <span className="h-px w-8 bg-[#C8A070]/60 group-hover:w-16 transition-all duration-500 ease-luxury" />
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
