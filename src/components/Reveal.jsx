import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.75,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({ children, light = false, centered = false }) {
  return (
    <div
      className={`flex items-center gap-3 ${
        centered ? 'justify-center' : ''
      } mb-4`}
    >
      <span className="h-px w-8 bg-[#C8A070]" />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.26em] ${
          light ? 'text-[#C8A070]' : 'text-[#C8A070]'
        }`}
      >
        {children}
      </span>
      {centered && <span className="h-px w-8 bg-[#C8A070]" />}
    </div>
  );
}
