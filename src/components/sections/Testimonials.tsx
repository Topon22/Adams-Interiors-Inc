'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Robert M.',
    location: 'Anaheim, CA',
    rating: 5,
    text: 'Adams Interiors did an outstanding job on our home renovation. The drywall work was flawless — you couldn\'t even tell where the new walls met the old. Professional, punctual, and the quality exceeded our expectations.',
  },
  {
    name: 'Sarah K.',
    location: 'Orange, CA',
    rating: 5,
    text: 'We hired them for our commercial build-out and they delivered on time and on budget. The team was respectful of our space and kept everything clean. Highly recommend for any commercial project.',
  },
  {
    name: 'Michael T.',
    location: 'Fullerton, CA',
    rating: 5,
    text: 'Best drywall contractor in Orange County, hands down. They matched the existing texture perfectly on our repair job, and the painting was impeccable. Will definitely use them again.',
  },
  {
    name: 'Jennifer L.',
    location: 'Yorba Linda, CA',
    rating: 5,
    text: 'From the initial estimate to the final walk-through, Adams Interiors was professional and transparent. They transformed our outdated living space into something beautiful. Exceptional craftsmanship!',
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setCurrent(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goPrev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const goNext = () => goTo((current + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-amber-50 to-white overflow-hidden"
    >
      {/* Decorative quote */}
      <div className="absolute top-12 left-8 opacity-5">
        <Quote className="w-32 h-32 text-amber-600" />
      </div>

      <div ref={ref} className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            What Our Clients{' '}
            <span className="gradient-text">Say</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-base sm:text-lg">
            Don&apos;t just take our word for it. Here&apos;s what our clients have to say
            about working with Adams Interiors.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl p-6 sm:p-10 md:p-12 min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="text-center"
              >
                {/* Stars */}
                <div className="flex items-center justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-lg sm:text-xl md:text-2xl text-slate-700 font-light leading-relaxed mb-6 italic">
                  &ldquo;{testimonials[current].text}&rdquo;
                </blockquote>

                {/* Author */}
                <div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-3">
                    <span className="text-white font-serif font-bold text-lg">
                      {testimonials[current].name[0]}
                    </span>
                  </div>
                  <div className="font-semibold text-slate-900">
                    {testimonials[current].name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {testimonials[current].location}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            className="absolute left-2 sm:-left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-amber-50 transition-colors duration-200 text-slate-400 hover:text-amber-600"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-2 sm:-right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow-lg hover:bg-amber-50 transition-colors duration-200 text-slate-400 hover:text-amber-600"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-amber-500 w-8'
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
