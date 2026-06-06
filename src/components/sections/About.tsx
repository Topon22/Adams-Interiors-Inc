'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Shield,
  Clock,
  Star,
  Users,
} from 'lucide-react';
import { TextReveal } from '@/components/TextReveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';

const values = [
  {
    icon: Shield,
    title: 'Licensed & Insured',
    description: 'Fully licensed contractor with comprehensive insurance coverage for your peace of mind.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your timeline. Every project is completed on schedule without compromising quality.',
  },
  {
    icon: Star,
    title: 'Quality Materials',
    description: 'We use only premium-grade materials from trusted suppliers for lasting results.',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Our skilled craftsmen bring decades of combined experience to every project.',
  },
];

const aboutStats = [
  { value: 25, suffix: '+', label: 'Years in Business' },
  { value: 2500, suffix: '+', label: 'Projects Done' },
  { value: 100, suffix: '%', label: 'BBB A+ Rating', isText: false },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-white overflow-hidden"
    >
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6">
              Building Trust{' '}
              <span className="gradient-text">Since 1999</span>
            </h2>
            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
              <TextReveal
                text="Adams Interiors Inc. has been Anaheim's trusted drywall contractor for over 25 years. What started as a small family-owned operation has grown into one of Orange County's most respected interior construction companies."
                className="text-slate-600 text-base sm:text-lg leading-relaxed"
                delay={0.2}
              />
              <TextReveal
                text="Our commitment to craftsmanship, attention to detail, and customer satisfaction has earned us a reputation that speaks for itself. We treat every project—whether a small residential repair or a large commercial build-out—with the same level of dedication and professionalism."
                className="text-slate-600 text-base sm:text-lg leading-relaxed"
                delay={0.4}
              />
              <TextReveal
                text="Located on East La Palma Avenue in the heart of Anaheim, we proudly serve residential and commercial clients throughout Orange County and the greater Southern California area."
                className="text-slate-600 text-base sm:text-lg leading-relaxed"
                delay={0.6}
              />
            </div>

            {/* Key Stats Inline with Animated Counters */}
            <div className="flex flex-wrap gap-6 mt-8 pt-8 border-t border-slate-200">
              {aboutStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                >
                  <div className="text-3xl font-serif font-bold text-amber-600">
                    {stat.isText ? (
                      'A+'
                    ) : (
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    )}
                  </div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Values / Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Image with decorative element */}
            <div className="relative mb-8">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <motion.div
                  initial={{ scale: 1.1 }}
                  animate={isInView ? { scale: 1 } : { scale: 1.1 }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="aspect-[4/3] bg-cover bg-center"
                  style={{ backgroundImage: "url('/images/service-interior.png')" }}
                />
              </div>
              {/* Decorative element */}
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -45 }}
                transition={{ duration: 0.6, delay: 0.5, type: 'spring', damping: 15 }}
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl -z-10"
              />
              {/* Badge */}
              <motion.div
                initial={{ scale: 0, y: -20 }}
                animate={isInView ? { scale: 1, y: 0 } : { scale: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.6, type: 'spring', damping: 12 }}
                className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Licensed</div>
                    <div className="text-xs text-slate-500">& Insured</div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Values Grid - Staggered reveal with animated icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20, rotateX: -15 }}
                    animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-amber-50/50 hover:bg-amber-50 transition-colors duration-300 group"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.5 + i * 0.15,
                        type: 'spring',
                        damping: 12,
                      }}
                      className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-200 transition-colors duration-300"
                    >
                      <Icon className="w-5 h-5 text-amber-600" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm mb-1">
                        {value.title}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
