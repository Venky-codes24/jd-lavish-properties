import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import { LUXURY_EASE, Reveal, SectionEyebrow } from '../components/Reveal';

const DESTINATION_CARDS = [
  {
    eyebrow: '01 · Heritage & Ethos',
    title: 'About JD Lavish',
    description:
      'Discover our client-first approach, architectural standards, and dedication to tailored luxury property guidance.',
    to: '/about',
    cta: 'Read Our Story',
    image: '/images/about-architecture.jpg',
    radiusClass: 'rounded-[28px] rounded-tr-[56px]',
    imgRadiusClass: 'rounded-[20px] rounded-tr-[46px]',
  },
  {
    eyebrow: '02 · Curated Portfolio',
    title: 'Featured Properties',
    description:
      'Explore residential estates, luxury villas, sky penthouses, and boutique commercial addresses.',
    to: '/properties',
    cta: 'View Portfolio',
    image: '/images/prop-villa.jpg',
    radiusClass: 'rounded-[28px] rounded-bl-[56px]',
    imgRadiusClass: 'rounded-[20px]',
  },
  {
    eyebrow: '03 · Private Counsel',
    title: 'Advisory Services',
    description:
      'Bespoke sales representation, private acquisition assistance, marketing, and investment advisory.',
    to: '/services',
    cta: 'Explore Services',
    image: '/images/service-advisory.jpg',
    radiusClass: 'rounded-[28px] rounded-tl-[56px]',
    imgRadiusClass: 'rounded-[20px] rounded-tl-[46px]',
  },
  {
    eyebrow: '04 · Visual Curation',
    title: 'Architectural Gallery',
    description:
      'An editorial collection of villas, modern structures, sculpted interiors, and serene landscapes.',
    to: '/gallery',
    cta: 'Enter Gallery',
    image: '/images/gallery-interior.jpg',
    radiusClass: 'rounded-[28px] rounded-br-[56px]',
    imgRadiusClass: 'rounded-[20px]',
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: LUXURY_EASE }}
      className="bg-[#E8DCCF]"
    >
      <Hero
        onExploreClick={() => navigate('/properties')}
        onContactClick={() =>
          navigate('/contact', {
            state: {
              interest: 'General Luxury Property Enquiry',
              scrollToForm: true,
              requestKey: Date.now(),
            },
          })
        }
      />

      {/* Concise Homepage Welcome & Destination Overview */}
      <section
        id="highlights"
        className="relative overflow-hidden bg-[#E8DCCF] py-20 md:py-24"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-[32px] bg-[#FAF7F3] border border-[#C8A070]/45 shadow-[0_16px_38px_-20px_rgba(33,26,20,0.16)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <Reveal>
              <SectionEyebrow>Curated Real Estate</SectionEyebrow>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
                Private Access to{' '}
                <span className="italic text-[#C8A070]">
                  Distinguished Living
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-relaxed text-[#211A14]/75 font-light">
                Navigate directly to each dedicated space below to explore our
                portfolio, advisory services, visual archive, and private office
                consultation.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {DESTINATION_CARDS.map((card, idx) => (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.07,
                  ease: LUXURY_EASE,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={card.to}
                  className={`group flex h-full flex-col bg-[#FAF7F3] border border-[#C8A070]/40 hover:border-[#C8A070] shadow-[0_16px_36px_-20px_rgba(33,26,20,0.16)] p-2.5 transition-all duration-300 ${card.radiusClass}`}
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden bg-[#211A14] ${card.imgRadiusClass}`}
                  >
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4 pt-5">
                    <div>
                      <span className="inline-block rounded-full bg-[#F3EBE4] border border-[#E8DCCF] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#211A14]">
                        {card.eyebrow}
                      </span>
                      <h3 className="mt-3 font-serif text-2xl text-[#211A14] group-hover:text-[#B08754] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#211A14]/70 font-light">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#E8DCCF] flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-[#211A14]">
                      <span>{card.cta}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EBE4] border border-[#C8A070]/40 group-hover:bg-[#211A14] group-hover:border-[#211A14] transition-colors">
                        <ArrowUpRight className="h-4 w-4 text-[#C8A070] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Homepage Closing Invitation Band */}
      <section className="bg-[#E8DCCF] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Reveal>
            <div className="rounded-[36px] bg-[#FAF7F3] border border-[#C8A070]/45 shadow-[0_18px_40px_-22px_rgba(33,26,20,0.16)] px-8 py-14 sm:px-14 text-center">
              <SectionEyebrow centered>Private Appointments</SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#211A14] leading-tight">
                Begin Your Search With{' '}
                <span className="italic text-[#C8A070]">JD Lavish</span>
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#211A14]/75 font-light">
                Speak directly with our advisory desk for private viewings,
                bespoke acquisition guidance, or representation enquiries.
              </p>
              <div className="mt-9">
                <Link
                  to="/contact"
                  state={{
                    interest: 'General Luxury Property Enquiry',
                    scrollToForm: true,
                    requestKey: Date.now(),
                  }}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C8A070] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors duration-300"
                >
                  <span>Arrange a Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </motion.div>
  );
}
