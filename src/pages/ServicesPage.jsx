import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/ServicesSection';
import { LUXURY_EASE, Reveal, SectionEyebrow } from '../components/Reveal';

export default function ServicesPage() {
  const navigate = useNavigate();

  const handleSelectService = (serviceTitle) => {
    navigate('/contact', {
      state: {
        interest: serviceTitle,
        scrollToForm: true,
        requestKey: Date.now(),
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="bg-[#E8DCCF]"
    >
      <PageBanner
        eyebrow="Advisory & Representation"
        title="Bespoke Real Estate"
        accentWord="Services"
        subtitle="Dedicated counsel across luxury sales, private buyer representation, strategic marketing, and property advisory."
        image="/images/service-advisory.jpg"
        crumbLabel="Services"
      />

      <ServicesSection onSelectService={handleSelectService} />

      <section className="bg-[#E8DCCF] pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="rounded-[36px] bg-[#211A14] px-8 py-14 sm:px-14 text-center text-[#FAF7F3] border border-[#C8A070]/25">
              <SectionEyebrow centered light>
                Tailored Engagement
              </SectionEyebrow>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF7F3] leading-tight">
                Need Dedicated{' '}
                <span className="italic text-[#C8A070]">Property Counsel?</span>
              </h2>
              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#E8DCCF]/80 font-light">
                Share your objectives with our advisory desk for discreet
                representation, acquisition strategy, or bespoke marketing.
              </p>
              <div className="mt-9">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#C8A070] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#FAF7F3] transition-colors duration-300"
                >
                  <span>Speak With Advisory</span>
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
