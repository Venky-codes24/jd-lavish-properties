import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import TestimonialsSection from '../components/TestimonialsSection';
import { LUXURY_EASE } from '../components/Reveal';

export default function AboutPage() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="bg-[#FAF7F3]"
    >
      {/* Unified About Us page (seamless light editorial header + content, no boxy dark banner border) */}
      <AboutSection
        showBreadcrumb
        onEnquireClick={() =>
          navigate('/contact', {
            state: {
              interest: 'General Luxury Property Enquiry',
              scrollToForm: true,
              requestKey: Date.now(),
            },
          })
        }
      />

      <TestimonialsSection />
    </motion.div>
  );
}
