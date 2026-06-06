'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Award, Briefcase, Users, ThumbsUp } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: 25,
    suffix: '+',
    label: 'Years Experience',
    description: 'Trusted since 1999',
  },
  {
    icon: Briefcase,
    value: 2500,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Across Southern California',
  },
  {
    icon: Users,
    value: 500,
    suffix: '+',
    label: 'Happy Clients',
    description: 'Satisfaction is our priority',
  },
  {
    icon: ThumbsUp,
    value: 100,
    suffix: '%',
    label: 'Satisfaction Guaranteed',
    description: 'We stand behind our work',
  },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      id="stats"
      className="relative py-16 sm:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Amber accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-4 group-hover:bg-amber-500/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-serif mb-1">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-sm sm:text-base text-amber-400 font-semibold mb-1">
                  {stat.label}
                </div>
                <div className="text-xs sm:text-sm text-white/40">
                  {stat.description}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Amber accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
    </section>
  );
}
