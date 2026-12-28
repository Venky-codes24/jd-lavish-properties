import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import ServicesSection from '../components/ServicesSection';
import { LUXURY_EASE, Reveal } from '../components/Reveal';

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
      transition={{ duration: 0.4, ease: LUXURY_EASE }}
      className="bg-[#E8DCCF]"
    >
      <PageBanner
        eyebrow="Advisory & Representation"
        title="Bespoke Real Estate"
        accentWord="Services"
        subtitle="Dedicated counsel across luxury sales, private buyer representation, strategic marketing, and property advisory."
        crumbLabel="Services"
      />

      <ServicesSection onSelectService={handleSelectService} />

      <section className="bg-[#211A14] py-20 md:py-24 text-[#FAF7F3]">
        <div className="mx-auto max-w-4xl px-6 lg:px-10 text-center">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C8A070]">
              Tailored Engagement
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#FAF7F3] leading-tight">
              Need Dedicated Property Counsel?
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#E8DCCF]/80 font-light">
              Share your objectives with our advisory desk for discreet
              representation, acquisition strategy, or bespoke marketing.
            </p>
            <div className="mt-9">
              <Link
                to="/contact"
                state={{
                  interest: 'Real Estate Advisory',
                  scrollToForm: true,
                  requestKey: Date.now(),
                }}
                className="group inline-flex items-center gap-3 rounded-full bg-[#C8A070] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#FAF7F3] transition-colors duration-300"
              >
                <span>Speak With Advisory</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </motion.div>
  );
}
