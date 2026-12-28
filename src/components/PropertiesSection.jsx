import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize2 } from 'lucide-react';
import { PROPERTY_CATEGORIES } from '../data/siteData';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './Reveal';

export default function PropertiesSection({
  properties,
  activeCategory,
  onSelectCategory,
  onViewProperty,
}) {
  const filtered =
    activeCategory === 'All Properties'
      ? properties
      : properties.filter((item) => item.type === activeCategory);

  return (
    <section id="properties" className="bg-[#E8DCCF] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal>
            <SectionEyebrow>Featured Portfolio</SectionEyebrow>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
              Explore Exceptional{' '}
              <span className="italic text-[#C8A070]">Properties</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#211A14]/70 font-light">
              A curated preview of signature residences, private villas, and
              commercial spaces. Illustrative listings shown ahead of live
              inventory integration.
            </p>
          </Reveal>
        </div>

        {/* Category Filters inside rounded pill container */}
        <Reveal delay={0.15}>
          <div className="mt-10">
            <div
              role="tablist"
              aria-label="Property categories"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-3xl sm:rounded-full bg-[#FAF7F3] border border-[#C8A070]/40 p-1.5 shadow-[0_10px_24px_-16px_rgba(33,26,20,0.14)]"
            >
              {PROPERTY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isActive
                        ? 'text-[#FAF7F3] font-medium'
                        : 'text-[#211A14]/75 hover:text-[#211A14]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activePropertyCategory"
                        transition={{ duration: 0.45, ease: LUXURY_EASE }}
                        className="absolute inset-0 rounded-full bg-[#211A14]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Property Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((property, index) => (
              <motion.article
                key={property.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: LUXURY_EASE,
                }}
                whileHover={{ y: -5 }}
                className="group flex flex-col rounded-[28px] rounded-tr-[56px] bg-[#FAF7F3] border border-[#C8A070]/40 hover:border-[#C8A070] shadow-[0_16px_38px_-20px_rgba(33,26,20,0.16)] p-2.5 transition-all duration-300"
              >
                {/* Inner framed rounded image */}
                <div className="relative overflow-hidden rounded-[22px] rounded-tr-[46px] aspect-[4/3] bg-[#211A14]">
                  <img
                    src={property.image}
                    alt={property.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211A14]/60 via-transparent to-transparent opacity-80" />

                  <span className="absolute top-4 left-4 rounded-full bg-[#FAF7F3]/95 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#211A14] border border-[#E8DCCF]">
                    {property.type}
                  </span>

                  <span className="absolute bottom-4 left-4 font-serif text-2xl text-[#FAF7F3] tracking-wide">
                    {property.price}
                  </span>
                </div>

                {/* Details body */}
                <div className="flex flex-1 flex-col justify-between p-5 pt-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#211A14]/65 tracking-wide">
                      <MapPin className="h-3.5 w-3.5 text-[#C8A070] shrink-0" />
                      <span>{property.location}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-normal text-[#211A14] group-hover:text-[#B08754] transition-colors duration-300">
                      {property.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#211A14]/70 font-light line-clamp-2">
                      {property.summary}
                    </p>
                  </div>

                  <div>
                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#F3EBE4] border border-[#E8DCCF] px-3.5 py-3 text-xs text-[#211A14]/80">
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-[#C8A070] shrink-0" />
                        <span className="truncate">
                          {property.bedrooms !== null
                            ? `${property.bedrooms} Beds`
                            : property.suitesLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="h-3.5 w-3.5 text-[#C8A070] shrink-0" />
                        <span>{property.bathrooms} Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-[#C8A070] shrink-0" />
                        <span className="truncate">{property.area}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewProperty(property)}
                      className="mt-5 w-full inline-flex items-center justify-between rounded-full bg-[#F3EBE4] border border-[#C8A070]/40 hover:border-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#211A14] transition-colors duration-300"
                    >
                      <span>View Property</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A070]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
