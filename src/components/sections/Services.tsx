'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Layers,
  Paintbrush,
  Hammer,
  Wrench,
  Stamp,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { TiltCard } from '@/components/TiltCard';
import { TextReveal } from '@/components/TextReveal';
import { useRouter } from '@/lib/router';

const services = [
  {
    icon: Layers,
    image: '/images/service-drywall.png',
    title: 'Drywall Installation & Finishing',
    description:
      'Full-service drywall solutions for residential and commercial properties. From hanging to taping and finishing, we deliver flawless results every time.',
    slug: 'drywall-installation',
  },
  {
    icon: Hammer,
    image: '/images/service-interior.png',
    title: 'Interior Construction',
    description:
      'Complete interior build-outs and renovations. We transform spaces with expert framing, partitioning, and structural modifications.',
    slug: 'interior-construction',
  },
  {
    icon: Wrench,
    image: '/images/service-repair.png',
    title: 'Drywall Repair',
    description:
      'Expert patching, crack fixing, and restoration of damaged drywall. We make your walls look brand new again with seamless repairs.',
    slug: 'drywall-repair',
  },
  {
    icon: Stamp,
    image: '/images/service-texture.png',
    title: 'Texturing Services',
    description:
      'Custom drywall textures to match existing designs or create new ones. From knockdown to orange peel, we master every texture.',
    slug: 'texturing',
  },
  {
    icon: Paintbrush,
    image: '/images/service-painting.png',
    title: 'Painting Services',
    description:
      'Professional painting to complement our drywall work. Perfect color matching, precise cutting, and flawless finishes.',
    slug: 'painting',
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { navigate } = useRouter();

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-amber-50 to-white overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #B45309 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Our Expert{' '}
            <span className="gradient-text">Services</span>
          </h2>
          <TextReveal
            text="From installation to finishing, we provide comprehensive drywall and interior solutions backed by 25+ years of experience."
            className="max-w-2xl mx-auto text-slate-600 text-base sm:text-lg"
          />
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            const numBadge = String(i + 1).padStart(2, '0');
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className={`group relative ${i >= 3 ? 'lg:col-span-1' : ''} ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <TiltCard tiltAmount={6} className="h-full">
                  <div className="relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-500 h-full">
                    {/* Left accent border that animates on hover */}
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top z-10" />

                    {/* Numbered badge */}
                    <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-lg bg-slate-900/60 backdrop-blur-sm flex items-center justify-center border border-white/10">
                      <span className="text-amber-400 font-mono text-xs font-bold">{numBadge}</span>
                    </div>

                    {/* Image */}
                    <div className="relative h-48 sm:h-52 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                        style={{ backgroundImage: `url('${service.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      {/* Icon overlay */}
                      <div className="absolute bottom-4 left-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {service.description}
                      </p>

                      {/* Hover action buttons */}
                      <div className="mt-4 flex items-center gap-3 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-500 overflow-hidden">
                        <button
                          onClick={() => navigate('service', service.slug)}
                          className="inline-flex items-center gap-1.5 text-amber-600 hover:text-amber-700 text-sm font-semibold transition-colors"
                        >
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 text-sm font-semibold transition-colors"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          Book Now
                        </button>
                      </div>
                    </div>

                    {/* Bottom border accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-amber-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
