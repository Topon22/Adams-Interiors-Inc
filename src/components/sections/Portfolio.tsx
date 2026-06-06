'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MagneticButton } from '@/components/MagneticButton';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

const portfolioItems = [
  {
    image: '/images/portfolio-1.png',
    title: 'Commercial Office Build-Out',
    category: 'Commercial',
    description:
      'Complete drywall installation and finishing for a 15,000 sq ft office space in Anaheim. Featuring custom texture work and seamless transitions between meeting rooms and open workspaces.',
  },
  {
    image: '/images/portfolio-2.png',
    title: 'Residential Renovation',
    category: 'Residential',
    description:
      'Full interior renovation of a 3,200 sq ft home including new drywall installation, custom texturing, and professional painting throughout the entire residence.',
  },
  {
    image: '/images/portfolio-3.png',
    title: 'Retail Space Transformation',
    category: 'Commercial',
    description:
      'Drywall and interior construction for a high-end retail space. Custom archways, specialty textures, and premium finishing for an upscale shopping experience.',
  },
];

function KenBurnsImage({ src, isActive }: { src: string; isActive: boolean }) {
  return (
    <motion.div
      animate={isActive ? {
        scale: [1, 1.08],
        x: [0, -10],
        y: [0, -5],
      } : {
        scale: 1,
        x: 0,
        y: 0,
      }}
      transition={{
        duration: 20,
        ease: 'linear',
      }}
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url('${src}')` }}
    />
  );
}

export function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedItem, setSelectedItem] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll gallery
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % portfolioItems.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-28 bg-slate-900 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-900/10 to-transparent pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-amber-400 font-semibold text-sm tracking-wider uppercase mb-3">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Recent{' '}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="max-w-2xl mx-auto text-white/60 text-base sm:text-lg">
            Take a look at some of our recent projects. Every job reflects our
            commitment to quality and precision.
          </p>
        </motion.div>

        {/* Portfolio Horizontal Gallery */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {portfolioItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/5] sm:aspect-[3/4]"
                onClick={() => setSelectedItem(i)}
              >
                {/* Ken Burns Effect Image */}
                <KenBurnsImage src={item.image} isActive={activeSlide === i} />

                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Hover overlay with scale effect */}
                <motion.div
                  initial={false}
                  className="absolute inset-0 bg-amber-600/0"
                  whileHover={{ backgroundColor: 'rgba(217, 119, 6, 0.15)' }}
                  transition={{ duration: 0.5 }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                  <motion.div
                    initial={false}
                    className="transform transition-transform duration-500 group-hover:-translate-y-3"
                  >
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium mb-3">
                      {item.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-sm line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                      {item.description}
                    </p>
                  </motion.div>

                  {/* View button with magnetic effect */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <MagneticButton strength={0.15}>
                      <span className="inline-flex items-center gap-2 text-amber-400 text-sm font-semibold hover:text-amber-300 transition-colors">
                        View Details
                        <ExternalLink className="w-4 h-4" />
                      </span>
                    </MagneticButton>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gallery Navigation Dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {portfolioItems.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === activeSlide
                    ? 'bg-amber-500 w-8'
                    : 'bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dialog/Modal */}
      <Dialog
        open={selectedItem !== null}
        onOpenChange={() => setSelectedItem(null)}
      >
        <DialogContent className="max-w-3xl bg-slate-900 border-white/10 p-0 overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedItem !== null ? portfolioItems[selectedItem].title : 'Project Details'}
          </DialogTitle>
          <AnimatePresence>
            {selectedItem !== null && (
              <div>
                <div
                  className="relative h-64 sm:h-80 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${portfolioItems[selectedItem].image}')`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 sm:p-8">
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-medium mb-3">
                    {portfolioItems[selectedItem].category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-4">
                    {portfolioItems[selectedItem].title}
                  </h3>
                  <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                    {portfolioItems[selectedItem].description}
                  </p>
                  <div className="mt-6">
                    <Button
                      onClick={() => {
                        setSelectedItem(null);
                        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold shadow-lg"
                    >
                      Start a Similar Project
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
}
