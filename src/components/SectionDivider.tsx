'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionDividerProps {
  variant?: 'wave' | 'diagonal' | 'angled';
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
}

export function SectionDivider({
  variant = 'wave',
  fromColor = 'bg-slate-900',
  toColor = 'bg-amber-50',
  flip = false,
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  if (variant === 'wave') {
    return (
      <div ref={ref} className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: '80px' }}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <motion.svg
          viewBox="0 0 1440 80"
          className="absolute bottom-0 w-full"
          preserveAspectRatio="none"
          style={{ height: '80px' }}
        >
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
            className={`fill-current ${toColor === 'bg-amber-50' ? 'text-amber-50' : toColor === 'bg-white' ? 'text-white' : toColor === 'bg-slate-50' ? 'text-slate-50' : 'text-white'}`}
          />
        </motion.svg>
      </div>
    );
  }

  if (variant === 'diagonal') {
    return (
      <div ref={ref} className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: '80px' }}>
        <div className={`absolute inset-0 ${fromColor}`} />
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className={`absolute inset-0 ${toColor} origin-left`}
          style={{ clipPath: 'polygon(0 0, 100% 100%, 100% 100%, 0 100%)' }}
        />
      </div>
    );
  }

  // angled
  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''}`} style={{ height: '60px' }}>
      <div className={`absolute inset-0 ${fromColor}`} />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1, ease: 'easeInOut' }}
        className={`absolute inset-0 ${toColor} origin-left`}
        style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
      />
    </div>
  );
}
