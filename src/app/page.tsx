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
import { ScrollProgress } from '@/components/ScrollProgress';
import { PageLoader } from '@/components/PageLoader';
import { SectionDivider } from '@/components/SectionDivider';

function AppContent() {
  const { currentPage, serviceSlug } = useRouter();

  return (
    <div className="min-h-screen flex flex-col">
      <PageLoader />
      <ScrollProgress />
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
            <SectionDivider variant="wave" fromColor="bg-transparent" toColor="bg-slate-900" />
            <Stats />
            <SectionDivider variant="diagonal" fromColor="bg-slate-900" toColor="bg-amber-50" />
            <Services />
            <SectionDivider variant="angled" fromColor="bg-white" toColor="bg-slate-900" />
            <Portfolio />
            <SectionDivider variant="wave" fromColor="bg-slate-900" toColor="bg-white" />
            <About />
            <SectionDivider variant="wave" fromColor="bg-white" toColor="bg-amber-50" />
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
