'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from '@/lib/router';

const navLinks = [
  { label: 'Services', href: '#services', page: 'home' as const },
  { label: 'Portfolio', href: '#portfolio', page: 'home' as const },
  { label: 'About', href: '#about', page: 'home' as const },
  { label: 'Testimonials', href: '#testimonials', page: 'home' as const },
  { label: 'Contact', href: '#contact', page: 'home' as const },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { currentPage, navigate } = useRouter();

  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100) {
        setIsScrolled(true);
        setIsVisible(currentScrollY < lastScrollY || currentScrollY < 200);
      } else {
        setIsScrolled(false);
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home') {
      navigate('home');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    } else {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogoClick = () => {
    navigate('home');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-dark shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <button
                onClick={handleLogoClick}
                className="flex items-center gap-2"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                  <span className="text-white font-serif font-bold text-lg sm:text-xl">A</span>
                </div>
                <div className="hidden sm:block">
                  <span className="text-white font-serif font-bold text-lg leading-none">
                    Adams Interiors
                  </span>
                  <span className="block text-amber-400 text-xs tracking-wider uppercase">Inc.</span>
                </div>
                <span className="sm:hidden text-white font-serif font-bold text-base">
                  Adams Interiors
                </span>
              </button>
            </motion.div>

            {/* Desktop Nav Links */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="hidden md:flex items-center gap-1"
            >
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="px-3 lg:px-4 py-2 text-sm text-white/80 hover:text-amber-400 transition-colors duration-200 rounded-lg hover:bg-white/5 font-medium"
                >
                  {link.label}
                </button>
              ))}
            </motion.div>

            {/* Desktop CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="hidden md:flex items-center gap-3"
            >
              <a
                href="tel:7146303037"
                className="flex items-center gap-2 text-white/70 hover:text-amber-400 transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>(714) 630-3037</span>
              </a>
              <Button
                onClick={() => handleNavClick('#contact')}
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-lg shadow-amber-500/25 font-semibold transition-all duration-300 hover:shadow-amber-400/40"
              >
                Get Free Quote
              </Button>
            </motion.div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <a href="tel:7146303037" className="p-2 text-white/70 hover:text-amber-400 transition-colors">
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:text-amber-400 transition-colors"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Progress Indicator below navbar */}
        <div className="h-[2px] bg-white/5">
          <motion.div
            style={{ width: progressWidth }}
            className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-500"
          />
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-72 bg-slate-900 shadow-2xl"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                  <span className="text-white font-serif font-bold text-lg">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-white/60 hover:text-white transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 px-4 py-6 space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.button
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                      onClick={() => handleNavClick(link.href)}
                      className="w-full text-left px-4 py-3 text-white/80 hover:text-amber-400 hover:bg-white/5 rounded-lg transition-all duration-200 text-base font-medium"
                    >
                      {link.label}
                    </motion.button>
                  ))}
                </div>
                <div className="px-6 py-6 border-t border-white/10 space-y-4">
                  <a
                    href="tel:7146303037"
                    className="flex items-center gap-3 text-amber-400 font-semibold"
                  >
                    <Phone className="w-5 h-5" />
                    (714) 630-3037
                  </a>
                  <Button
                    onClick={() => handleNavClick('#contact')}
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold shadow-lg"
                  >
                    Get Free Quote
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
