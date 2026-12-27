import React from 'react';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner';
import GallerySection from '../components/GallerySection';
import { LUXURY_EASE } from '../components/Reveal';

export default function GalleryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
    >
      <PageBanner
        eyebrow="Visual Archive"
        title="Architectural"
        accentWord="Gallery"
        subtitle="A curated study in proportion, light, natural stone, and timeless residential landscapes."
        image="/images/gallery-landscape.jpg"
        crumbLabel="Gallery"
      />

      <GallerySection />
    </motion.div>
  );
}
