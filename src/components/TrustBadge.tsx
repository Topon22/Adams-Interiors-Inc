'use client';

import { motion } from 'framer-motion';
import { Shield, Award, CheckCircle, Clock } from 'lucide-react';
import { type LucideIcon } from 'lucide-react';

interface TrustBadgeProps {
  icon: LucideIcon;
  label: string;
  index?: number;
}

const badges = [
  { icon: Shield, label: 'Licensed & Insured' },
  { icon: Award, label: 'BBB A+ Rated' },
  { icon: Clock, label: '25+ Years' },
  { icon: CheckCircle, label: 'Free Estimates' },
];

export function TrustBadgeRow() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
      {badges.map((badge, i) => (
        <TrustBadge key={badge.label} icon={badge.icon} label={badge.label} index={i} />
      ))}
    </div>
  );
}

function TrustBadge({ icon: Icon, label, index = 0 }: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.5,
        delay: 1.8 + (index || 0) * 0.1,
        type: 'spring',
        damping: 15,
        stiffness: 120,
      }}
      className="group flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/20 hover:border-amber-400/30 transition-all duration-300"
    >
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          delay: (index || 0) * 0.5,
          ease: 'easeInOut',
        }}
      >
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
      </motion.div>
      <span className="text-white/80 text-xs sm:text-sm font-medium whitespace-nowrap">{label}</span>
    </motion.div>
  );
}
