'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { ChevronDown, ArrowRight, Phone, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/MagneticButton';
import { TrustBadgeRow } from '@/components/TrustBadge';

const rotatingQuotes = [
  { text: 'Outstanding work — flawless finish every time!', author: 'Robert M.' },
  { text: 'Best drywall contractor in Orange County, hands down.', author: 'Michael T.' },
  { text: 'Professional, punctual, and the quality exceeded our expectations.', author: 'Sarah K.' },
];

const heroParticles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 10 + 8,
  delay: Math.random() * 5,
}));

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const floatingY = useTransform(scrollYProgress, [0, 1], ['0%', '60%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % rotatingQuotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const titleWords = ['Precision', 'Drywall', '&', 'Interior', 'Excellence'];

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-[600px] max-h-[1000px] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background Layer (slow) */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/hero-bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-amber-900/30 to-transparent" />
      </motion.div>

      {/* Geometric Grid Overlay */}
      <motion.svg
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute inset-0 z-[1] pointer-events-none opacity-[0.04]"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern id="heroGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#heroGrid)" />
      </motion.svg>

      {/* Floating Dust Particles */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {heroParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-amber-300/30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Floating Geometric Elements (fast parallax layer) */}
      <motion.div
        style={{ y: floatingY }}
        className="absolute inset-0 z-[2] overflow-hidden pointer-events-none"
      >
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-[10%] w-32 h-32 border border-amber-500/20 rounded-lg"
        />
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, -3, 0],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/3 left-[5%] w-48 h-48 border border-amber-400/10 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, -10, 0],
            x: [0, 10, 0],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-[15%] w-20 h-20 bg-amber-500/10 rounded-lg rotate-45"
        />
        <motion.div
          animate={{
            y: [0, 12, 0],
            opacity: [0.06, 0.12, 0.06],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-[20%] w-24 h-24 border border-amber-300/10 rounded-full"
        />
      </motion.div>

      {/* Content (medium parallax) */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6 sm:mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-amber-300 text-xs sm:text-sm font-medium tracking-wide uppercase">
            Serving Anaheim & Orange County
          </span>
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-4 sm:mb-6">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4 + i * 0.1,
                ease: [0.25, 0.4, 0.25, 1],
              }}
              className={`inline-block mr-[0.25em] ${
                word === '&' ? 'text-amber-400' : ''
              } ${word === 'Excellence' ? 'gradient-text-animated' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 font-light"
        >
          Anaheim&apos;s Premier Drywall Contractor — Residential &amp; Commercial
        </motion.p>

        {/* CTA Buttons with Magnetic Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton strength={0.2}>
            <Button
              size="lg"
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-lg shadow-amber-500/25 font-semibold text-base px-8 py-6 transition-all duration-300 hover:shadow-amber-400/40 hover:scale-105 group"
            >
              Get Free Estimate
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </MagneticButton>
          <MagneticButton strength={0.2}>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold text-base px-8 py-6 backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              View Our Work
            </Button>
          </MagneticButton>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="mt-8 sm:mt-10"
        >
          <TrustBadgeRow />
        </motion.div>

        {/* Rotating Testimonial Snippet */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.2 }}
          className="mt-6 sm:mt-8 max-w-md mx-auto"
        >
          <div className="relative h-16 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="text-center"
              >
                <div className="flex items-center justify-center gap-2 text-white/50">
                  <Quote className="w-4 h-4 text-amber-400/60 rotate-180" />
                  <p className="text-sm italic text-white/50">{rotatingQuotes[currentQuote].text}</p>
                  <Quote className="w-4 h-4 text-amber-400/60" />
                </div>
                <p className="text-xs text-amber-400/60 mt-1">— {rotatingQuotes[currentQuote].author}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Phone number */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.5 }}
          className="mt-4 sm:mt-6"
        >
          <a
            href="tel:7146303037"
            className="inline-flex items-center gap-2 text-white/50 hover:text-amber-400 transition-colors text-sm sm:text-base"
          >
            <Phone className="w-4 h-4" />
            (714) 630-3037
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.button
          onClick={() => {
            document.querySelector('#stats')?.scrollIntoView({ behavior: 'smooth' });
          }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/40 hover:text-amber-400 transition-colors cursor-pointer"
          aria-label="Scroll down"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
}
