'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  Star,
  Send,
  CheckCircle,
  MapPin,
  Calendar,
  Shield,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useRouter } from '@/lib/router';
import { getServiceBySlug, services } from '@/lib/services-data';
import { AnimatedCounter } from '@/components/AnimatedCounter';

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className="border border-slate-200 rounded-xl overflow-hidden bg-white hover:border-amber-300 transition-colors duration-300"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left"
      >
        <span className="font-semibold text-slate-900 text-sm sm:text-base pr-4">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-amber-600" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-600 text-sm sm:text-base leading-relaxed border-t border-slate-100 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function BookingForm({ serviceTitle }: { serviceTitle: string }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceTitle,
    date: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: '', email: '', phone: '', service: serviceTitle, date: '', message: '' });
    }, 4000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 px-6 sm:px-8 py-5">
        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">Book This Service</h3>
        <p className="text-amber-100 text-sm mt-1">Free estimate • No obligation</p>
      </div>
      <div className="p-6 sm:p-8">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200, delay: 0.1 }}
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            </motion.div>
            <h4 className="text-2xl font-serif font-bold text-slate-900 mb-2">Request Received!</h4>
            <p className="text-slate-600">We&apos;ll contact you within 24 hours to confirm your booking.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="booking-name" className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
              <Input id="booking-name" placeholder="Your full name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} required className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 h-11" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="booking-email" className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
                <Input id="booking-email" type="email" placeholder="you@email.com" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} required className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 h-11" />
              </div>
              <div>
                <label htmlFor="booking-phone" className="block text-sm font-medium text-slate-700 mb-1.5">Phone *</label>
                <Input id="booking-phone" type="tel" placeholder="(714) 555-0123" value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} required className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 h-11" />
              </div>
            </div>
            <div>
              <label htmlFor="booking-service" className="block text-sm font-medium text-slate-700 mb-1.5">Service Type</label>
              <Select value={formState.service} onValueChange={(v) => setFormState({ ...formState, service: v })}>
                <SelectTrigger className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 h-11">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="booking-date" className="block text-sm font-medium text-slate-700 mb-1.5">Preferred Date</label>
              <Input id="booking-date" type="date" value={formState.date} onChange={(e) => setFormState({ ...formState, date: e.target.value })} className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 h-11" />
            </div>
            <div>
              <label htmlFor="booking-message" className="block text-sm font-medium text-slate-700 mb-1.5">Project Details</label>
              <Textarea id="booking-message" placeholder="Describe your project, property type, scope of work..." rows={3} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 resize-none" />
            </div>
            <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold shadow-lg shadow-amber-500/25 transition-all duration-300 hover:shadow-amber-400/40 group h-12 text-base">
              Book Free Estimate
              <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <p className="text-center text-xs text-slate-400 mt-2">
              <Shield className="w-3 h-3 inline mr-1" />
              Your information is secure and never shared
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  const { navigate } = useRouter();
  const heroRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(heroRef, { once: true, amount: 0.2 });

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">Service Not Found</h1>
          <Button onClick={() => navigate('home')} className="bg-amber-600 hover:bg-amber-500 text-white">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Service Hero */}
      <section ref={heroRef} className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center overflow-hidden">
        {/* Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${service.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        </motion.div>

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -15, 0], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-[10%] w-40 h-40 border border-amber-500/15 rounded-full"
          />
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-32 left-[5%] w-24 h-24 border border-amber-400/10 rotate-45"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
          <div className="max-w-3xl">
            {/* Back button */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-2 text-white/60 hover:text-amber-400 transition-colors mb-6 sm:mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="text-sm font-medium">Back to All Services</span>
            </motion.button>

            {/* Service Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, type: 'spring', damping: 15 }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/30 mb-6"
            >
              <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-4 sm:mb-6"
            >
              {service.title.split(' ').map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  className={`inline-block mr-[0.2em] ${i === 0 ? 'gradient-text' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg sm:text-xl text-white/70 max-w-2xl mb-6 sm:mb-8 leading-relaxed"
            >
              {service.heroSubtitle}
            </motion.p>

            {/* Quick CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <Button
                size="lg"
                onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white shadow-lg shadow-amber-500/25 font-semibold transition-all duration-300 hover:shadow-amber-400/40 hover:scale-105 group"
              >
                Book Free Estimate
                <Calendar className="w-5 h-5 ml-2" />
              </Button>
              <a
                href="tel:7146303037"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white hover:bg-white/10 transition-all duration-300 font-semibold"
              >
                <Phone className="w-4 h-4" />
                (714) 630-3037
              </a>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Stats */}
      <section className="bg-slate-900 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              { value: 25, suffix: '+', label: 'Years Experience' },
              { value: 2500, suffix: '+', label: 'Projects Done' },
              { value: 100, suffix: '%', label: 'Satisfaction' },
              { value: 48, suffix: 'hr', label: 'Response Time' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400 mb-1">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/50 text-xs sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Description + Booking */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-5"
            >
              <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-2">
                About This Service
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                Why Choose Adams Interiors?
              </h2>
              {service.longDescription.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-slate-600 text-base sm:text-lg leading-relaxed"
                >
                  {para}
                </motion.p>
              ))}

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-3 pt-4"
              >
                {['Licensed & Insured', 'Free Estimates', 'BBB A+ Rated', '25+ Years'].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs sm:text-sm font-medium">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Booking Form */}
            <motion.div
              id="booking"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <BookingForm serviceTitle={service.title} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
              What You Get
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Service <span className="gradient-text">Features</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {service.features.map((feature, i) => {
              const FIcon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group p-5 sm:p-6 rounded-xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-lg bg-amber-100 group-hover:bg-amber-200 flex items-center justify-center mb-4 transition-colors duration-300">
                    <FIcon className="w-5 h-5 text-amber-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 text-base sm:text-lg mb-2 group-hover:text-amber-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 sm:py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, #F59E0B 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block text-amber-400 font-semibold text-sm tracking-wider uppercase mb-3">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white">
              Our <span className="gradient-text">Process</span>
            </h2>
          </motion.div>
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/0 via-amber-500/30 to-amber-500/0" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {service.process.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30 relative z-10"
                  >
                    <span className="text-white font-bold text-lg sm:text-xl">{step.step}</span>
                  </motion.div>
                  <h3 className="text-white font-semibold text-sm sm:text-base mb-2">{step.title}</h3>
                  <p className="text-white/50 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-amber-50/50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12"
          >
            <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
              Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>
          <div className="space-y-3 sm:space-y-4">
            {service.faq.map((item) => (
              <FAQItem key={item.question} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-12"
          >
            <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
              Explore More
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-slate-900">
              Related <span className="gradient-text">Services</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {service.relatedServices
              .map((slug) => services.find((s) => s.slug === slug))
              .filter(Boolean)
              .map((related, i) => {
                if (!related) return null;
                const RIcon = related.icon;
                return (
                  <motion.div
                    key={related.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    onClick={() => navigate('service', related.slug)}
                    className="group cursor-pointer rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-amber-300 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                        style={{ backgroundImage: `url('${related.image}')` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center">
                          <RIcon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="font-serif font-bold text-slate-900 group-hover:text-amber-700 transition-colors text-base sm:text-lg mb-1">
                        {related.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-sm line-clamp-2">{related.description}</p>
                      <span className="inline-flex items-center gap-1 text-amber-600 text-sm font-medium mt-3 group-hover:gap-2 transition-all">
                        Learn More <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-20 -right-20 w-64 h-64 border border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            className="absolute -bottom-10 -left-10 w-48 h-48 border border-white/10 rounded-full"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mb-4"
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/80 text-base sm:text-lg mb-8 max-w-2xl mx-auto"
          >
            Contact us today for a free, no-obligation estimate on your {service.shortTitle.toLowerCase()} project in Anaheim and Orange County.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="tel:7146303037"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white text-amber-700 font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              (714) 630-3037
            </a>
            <Button
              size="lg"
              onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/20 hover:bg-white/30 text-white border border-white/30 font-semibold px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Request Free Quote
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* SEO Content - hidden visually but good for search */}
      <section className="sr-only">
        <h2>{service.seoTitle}</h2>
        <p>{service.seoDescription}</p>
        <p>Serving Anaheim, Orange County, and Southern California areas including: Anaheim Hills, Yorba Linda, Orange, Fullerton, Placentia, Brea, Garden Grove, Santa Ana, Irvine, and surrounding communities.</p>
      </section>
    </div>
  );
}
