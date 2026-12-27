import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { LUXURY_EASE } from './Reveal';

export default function PropertyModal({ property, onClose, onRequestViewing }) {
  useEffect(() => {
    if (!property) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [property, onClose]);

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A14]/80 p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-[32px] bg-[#FAF7F3] border border-[#E8DCCF] shadow-2xl overflow-hidden my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#211A14]/90 text-[#FAF7F3] border border-[#C8A070]/40 hover:bg-[#C8A070] hover:text-[#211A14] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 bg-[#211A14] relative min-h-[260px] md:min-h-[460px]">
                <img
                  src={property.image}
                  alt={property.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 rounded-2xl bg-[#211A14]/90 border border-[#C8A070]/40 px-4 py-2.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C8A070] block">
                    {property.type}
                  </span>
                  <span className="font-serif text-2xl text-[#FAF7F3]">
                    {property.price}
                  </span>
                </div>
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#211A14]/65 tracking-wide">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A070]" />
                    <span>{property.location}</span>
                  </div>

                  <h3
                    id="property-modal-title"
                    className="mt-2 font-serif text-3xl text-[#211A14] leading-tight"
                  >
                    {property.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#211A14]/75 font-light">
                    {property.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-[#E8DCCF] py-4 text-xs text-[#211A14]">
                    <div className="flex items-center gap-2">
                      <BedDouble className="h-4 w-4 text-[#C8A070] shrink-0" />
                      <span>
                        {property.bedrooms !== null
                          ? `${property.bedrooms} Bedrooms`
                          : property.suitesLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Bath className="h-4 w-4 text-[#C8A070] shrink-0" />
                      <span>{property.bathrooms} Bathrooms</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Maximize2 className="h-4 w-4 text-[#C8A070] shrink-0" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#211A14]">
                      Architectural Highlights
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {property.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#211A14]/80 font-light"
                        >
                          <Check className="h-4 w-4 text-[#C8A070] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E8DCCF]">
                  <button
                    type="button"
                    onClick={() => onRequestViewing(property)}
                    className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#C8A070] px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#211A14] hover:bg-[#211A14] hover:text-[#FAF7F3] transition-colors duration-300"
                  >
                    Request Private Viewing
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
