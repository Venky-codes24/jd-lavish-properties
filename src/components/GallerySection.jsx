import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { LUXURY_EASE, Reveal } from './Reveal';

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-3xl bg-[#FAF7F3]/92 backdrop-blur-sm border border-[#D7C6B3] shadow-[0_16px_36px_-20px_rgba(33,26,20,0.18)] p-7 sm:p-9 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <Reveal>
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#211A14]/65">
              Architectural Perspectives
            </span>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal leading-[1.1] text-[#211A14]">
              A Curated Visual Gallery
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-[#211A14]/75 font-light">
              Villas, sculpted interiors, contemporary architecture, and serene
              landscapes captured through an editorial lens.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.05,
                ease: LUXURY_EASE,
              }}
              className={`group relative overflow-hidden rounded-2xl bg-[#211A14] shadow-[0_14px_30px_-18px_rgba(33,26,20,0.25)] text-left focus:outline-none ${item.layout}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-75 group-hover:opacity-90 transition-opacity duration-400"
                style={{
                  background:
                    'linear-gradient(to top, rgba(33, 26, 20, 0.85) 0%, rgba(33, 26, 20, 0.12) 55%, transparent 100%)',
                }}
              />

              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#211A14]/80 border border-[#C8A070]/45 text-[#FAF7F3] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Expand className="h-4 w-4 text-[#C8A070]" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-6">
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#C8A070]">
                  {item.category}
                </span>
                <h3 className="mt-1.5 font-serif text-2xl text-[#FAF7F3]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#E8DCCF]/80 font-light">
                  {item.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox preview */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A14]/90 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full rounded-3xl bg-[#211A14] border border-[#C8A070]/35 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery view"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#211A14]/90 text-[#FAF7F3] border border-[#C8A070]/40 hover:bg-[#C8A070] hover:text-[#211A14] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-[76vh] w-full object-contain bg-[#211A14]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-7 py-5 border-t border-[#C8A070]/20 bg-[#211A14]">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#C8A070]">
                    {selectedItem.category}
                  </span>
                  <h4 className="font-serif text-2xl text-[#FAF7F3]">
                    {selectedItem.title}
                  </h4>
                </div>
                <p className="text-xs text-[#E8DCCF]/75 font-light">
                  {selectedItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
