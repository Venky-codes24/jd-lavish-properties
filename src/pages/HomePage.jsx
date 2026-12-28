import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import { LUXURY_EASE, Reveal } from '../components/Reveal';

const DESTINATION_CARDS = [
  {
    tag: 'About Us',
    title: 'About JD Lavish',
    description:
      'Our client-first ethos, architectural standards, and tailored property guidance.',
    to: '/about',
    cta: 'Read Our Story',
    image: '/images/about-architecture.jpg',
  },
  {
    tag: 'Portfolio',
    title: 'Featured Properties',
    description:
      'Curated residential estates, private villas, penthouses, and commercial spaces.',
    to: '/properties',
    cta: 'View Portfolio',
    image: '/images/prop-villa.jpg',
  },
  {
    tag: 'Advisory',
    title: 'Advisory Services',
    description:
      'Bespoke sales representation, buyer assistance, marketing, and advisory.',
    to: '/services',
    cta: 'Explore Services',
    image: '/images/service-advisory.jpg',
  },
  {
    tag: 'Gallery',
    title: 'Architectural Gallery',
    description:
      'An editorial visual archive of modern villas, interiors, and landscapes.',
    to: '/gallery',
    cta: 'Enter Gallery',
    image: '/images/gallery-interior.jpg',
  },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: LUXURY_EASE }}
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

      {/* Homepage Destination Overview */}
      <section id="highlights" className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="rounded-3xl bg-[#FAF7F3]/92 backdrop-blur-sm border border-[#D7C6B3] shadow-[0_16px_38px_-20px_rgba(33,26,20,0.2)] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <Reveal>
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B08754]">
                Curated Real Estate
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
                Private Access to Distinguished Living
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm leading-relaxed text-[#211A14]/75 font-light">
                Explore each dedicated section of JD Lavish Properties—from our
                curated portfolio and advisory services to our architectural
                gallery.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {DESTINATION_CARDS.map((card, idx) => (
              <motion.div
                key={card.to}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.06,
                  ease: LUXURY_EASE,
                }}
              >
                <Link
                  to={card.to}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#FAF7F3]/95 backdrop-blur-sm border border-[#D7C6B3] hover:border-[#C8A070] shadow-[0_16px_36px_-18px_rgba(33,26,20,0.22)] transition-all duration-300"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#211A14]">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C8A070]">
                        {card.tag}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl font-normal text-[#211A14] group-hover:text-[#B08754] transition-colors">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#211A14]/70 font-light">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#E8DCCF] flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#211A14]">
                      <span>{card.cta}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A070] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Closing Consultation Invitation */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <Reveal>
            <div className="rounded-3xl bg-[#FAF7F3]/95 backdrop-blur-sm border border-[#D7C6B3] shadow-[0_18px_40px_-20px_rgba(33,26,20,0.22)] px-8 py-14 sm:px-14 text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
                Private Appointments
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#211A14] leading-tight">
                Begin Your Search With JD Lavish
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
                  className="group inline-flex items-center gap-3 rounded-full bg-[#211A14] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF7F3] hover:bg-[#C8A070] hover:text-[#211A14] transition-colors duration-300"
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
