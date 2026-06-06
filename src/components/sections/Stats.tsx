'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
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
    progress: 83,
  },
  {
    icon: Briefcase,
    value: 2500,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Across Southern California',
    progress: 92,
  },
  {
    icon: Users,
    value: 500,
    suffix: '+    ',
    label: 'Happy Clients',
    description: 'Satisfaction is our priority',
    progress: 78,
  },
  {
    icon: ThumbsUp,
    value: 100,
    suffix: '%',
    label: 'Satisfaction Guaranteed',
    description: 'We stand behind our work',
    progress: 100,
  },
];

function ProgressRing({ progress, isInView }: { progress: number; isInView: boolean }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
      {/* Background ring */}
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="3"
      />
      {/* Progress ring */}
      <motion.circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="url(#amberGradient)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
        transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
      />
      <defs>
        <linearGradient id="amberGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      ref={sectionRef}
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
                className="text-center group relative"
              >
                {/* Progress Ring */}
                <div className="relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 mb-4">
                  <ProgressRing progress={stat.progress} isInView={isInView} />
                  {/* Icon in center */}
                  <motion.div
                    animate={isInView ? {
                      filter: ['drop-shadow(0 0 0px rgba(217,119,6,0))', 'drop-shadow(0 0 12px rgba(217,119,6,0.4))', 'drop-shadow(0 0 0px rgba(217,119,6,0))'],
                    } : {}}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300"
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-400" />
                  </motion.div>
                </div>

                <motion.div
                  animate={isInView ? {
                    filter: ['drop-shadow(0 0 0px rgba(217,119,6,0))', 'drop-shadow(0 0 8px rgba(217,119,6,0.3))', 'drop-shadow(0 0 0px rgba(217,119,6,0))'],
                  } : {}}
                  transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
                  className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-serif mb-1"
                >
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </motion.div>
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

        {/* Connecting line between stats that draws on scroll */}
        <div className="hidden lg:block absolute top-1/2 left-[12%] right-[12%] h-[2px] -translate-y-1/2 pointer-events-none">
          <div className="w-full h-full bg-white/5 rounded-full overflow-hidden">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gradient-to-r from-amber-500/0 via-amber-500/30 to-amber-500/0 rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Amber accent line at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
    </section>
  );
}
