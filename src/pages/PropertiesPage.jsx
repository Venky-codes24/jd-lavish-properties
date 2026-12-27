import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageBanner from '../components/PageBanner';
import PropertiesSection from '../components/PropertiesSection';
import PropertyModal from '../components/PropertyModal';
import { PROPERTIES, PROPERTY_CATEGORIES } from '../data/siteData';
import { LUXURY_EASE } from '../components/Reveal';

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get('category');
  const validCategory = PROPERTY_CATEGORIES.includes(initialCategory)
    ? initialCategory
    : 'All Properties';

  const [activeCategory, setActiveCategory] = useState(validCategory);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PROPERTY_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('All Properties');
    }
  }, [searchParams]);

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    if (category === 'All Properties') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const handleRequestViewing = (property) => {
    setSelectedProperty(null);
    navigate('/contact', {
      state: {
        interest: property.name,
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
    >
      <PageBanner
        eyebrow="Exclusive Listings"
        title="Curated"
        accentWord="Property Portfolio"
        subtitle="Explore private residences, architectural villas, sky penthouses, and boutique commercial landmarks."
        image="/images/prop-villa.jpg"
        crumbLabel="Properties"
      />

      <PropertiesSection
        properties={PROPERTIES}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        onViewProperty={setSelectedProperty}
      />

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onRequestViewing={handleRequestViewing}
      />
    </motion.div>
  );
}
