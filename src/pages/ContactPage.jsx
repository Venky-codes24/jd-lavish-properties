import React from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner';
import ContactSection from '../components/ContactSection';
import { LUXURY_EASE } from '../components/Reveal';

export default function ContactPage() {
  const location = useLocation();
  const selectedInterest = location.state?.interest || '';
  const scrollToForm = Boolean(location.state?.scrollToForm);
  const requestKey = location.state?.requestKey || 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, ease: LUXURY_EASE }}
      className="bg-[#FAF7F3]"
    >
      <PageBanner
        eyebrow="Private Office"
        title="Contact"
        accentWord="JD Lavish Properties"
        subtitle="Connect with our advisory team to schedule a confidential consultation or private property viewing."
        image="/images/hero-mansion.jpg"
        crumbLabel="Contact"
      />

      <ContactSection
        selectedInterest={selectedInterest}
        scrollToForm={scrollToForm}
        requestKey={requestKey}
      />
    </motion.div>
  );
}
