'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  Facebook,
  Instagram,
} from 'lucide-react';

const quickLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About Us', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
  'Drywall Installation',
  'Interior Construction',
  'Drywall Repair',
  'Texturing Services',
  'Painting Services',
];

export function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="relative bg-slate-900 pt-16 sm:pt-20 pb-8">
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12 sm:mb-16">
            {/* Company Info */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                  <span className="text-white font-serif font-bold text-xl">A</span>
                </div>
                <div>
                  <span className="text-white font-serif font-bold text-lg leading-none">
                    Adams Interiors
                  </span>
                  <span className="block text-amber-400 text-xs tracking-wider uppercase">
                    Inc.
                  </span>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
                Anaheim&apos;s premier drywall contractor with 25+ years of
                experience in residential and commercial interior construction.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-amber-500/20 flex items-center justify-center text-white/40 hover:text-amber-400 transition-all duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-amber-500/20 flex items-center justify-center text-white/40 hover:text-amber-400 transition-all duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-amber-500/20 flex items-center justify-center text-white/40 hover:text-amber-400 transition-all duration-200"
                  aria-label="Yelp"
                >
                  <span className="text-sm font-bold">y</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Our Services
              </h4>
              <ul className="space-y-2.5">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <button
                      onClick={() => handleLinkClick('#services')}
                      className="text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                Contact Us
              </h4>
              <div className="space-y-3">
                <a
                  href="tel:7146303037"
                  className="flex items-center gap-3 text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  (714) 630-3037
                </a>
                <a
                  href="mailto:info@adamsinteriors.com"
                  className="flex items-center gap-3 text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  info@adamsinteriors.com
                </a>
                <a
                  href="https://maps.google.com/?q=2970+E+La+Palma+Ave+Anaheim+CA+92806"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                >
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  2970 E La Palma Ave, Anaheim, CA 92806
                </a>
              </div>

              {/* CTA */}
              <div className="mt-6">
                <button
                  onClick={() => handleLinkClick('#contact')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white text-sm font-semibold shadow-lg shadow-amber-500/20 transition-all duration-300"
                >
                  <Phone className="w-4 h-4" />
                  Get Free Quote
                </button>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-white/30 text-xs sm:text-sm text-center sm:text-left">
                © {new Date().getFullYear()} Adams Interiors Inc. All rights
                reserved. Licensed & Insured.
              </p>
              <div className="flex items-center gap-4 text-white/30 text-xs">
                <span>Residential</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>Commercial</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>Anaheim, CA</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gradient-to-r from-amber-600 to-amber-500 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-400/40 flex items-center justify-center transition-all duration-300 hover:scale-110"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
