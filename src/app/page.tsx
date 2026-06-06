'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { RouterProvider, useRouter } from '@/lib/router';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Stats } from '@/components/sections/Stats';
import { Services } from '@/components/sections/Services';
import { Portfolio } from '@/components/sections/Portfolio';
import { About } from '@/components/sections/About';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTABanner } from '@/components/sections/CTABanner';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { ServicePage } from '@/components/sections/ServicePage';

function AppContent() {
  const { currentPage, serviceSlug } = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            <Hero />
            <Stats />
            <Services />
            <Portfolio />
            <About />
            <Testimonials />
            <CTABanner />
            <Contact />
          </motion.main>
        ) : (
          <motion.main
            key={`service-${serviceSlug}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="flex-1"
          >
            {serviceSlug && <ServicePage slug={serviceSlug} />}
          </motion.main>
        )}
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
