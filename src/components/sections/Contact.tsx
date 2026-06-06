'use client';

import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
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

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '2970 E La Palma Ave, Anaheim, CA 92806',
    href: 'https://maps.google.com/?q=2970+E+La+Palma+Ave+Anaheim+CA+92806',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '(714) 630-3037',
    href: 'tel:7146303037',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@adamsinteriors.com',
    href: 'mailto:info@adamsinteriors.com',
  },
];

const businessHours = [
  { day: 'Monday — Friday', hours: '7:00 AM — 5:00 PM' },
  { day: 'Saturday', hours: '8:00 AM — 2:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-slate-50 overflow-hidden"
    >
      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-amber-600 font-semibold text-sm tracking-wider uppercase mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
            Contact{' '}
            <span className="gradient-text">Us</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-base sm:text-lg">
            Ready to start your project? Fill out the form below or give us a
            call. We provide free estimates for all services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                    Thank You!
                  </h3>
                  <p className="text-slate-600">
                    We&apos;ve received your message and will get back to you shortly.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        placeholder="John Smith"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        required
                        className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        required
                        className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="(714) 555-0123"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-medium text-slate-700 mb-1.5"
                      >
                        Service Type *
                      </label>
                      <Select
                        value={formState.service}
                        onValueChange={(value) =>
                          setFormState({ ...formState, service: value })
                        }
                      >
                        <SelectTrigger className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="drywall-installation">
                            Drywall Installation & Finishing
                          </SelectItem>
                          <SelectItem value="interior-construction">
                            Interior Construction
                          </SelectItem>
                          <SelectItem value="drywall-repair">
                            Drywall Repair
                          </SelectItem>
                          <SelectItem value="texturing">
                            Texturing Services
                          </SelectItem>
                          <SelectItem value="painting">
                            Painting Services
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      Project Details *
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your project — type of property, scope of work, timeline, etc."
                      rows={5}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      required
                      className="border-slate-200 focus:border-amber-500 focus:ring-amber-500/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold shadow-lg shadow-amber-500/25 transition-all duration-300 hover:shadow-amber-400/40 group"
                  >
                    Send Message
                    <Send className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <h3 className="text-lg font-serif font-bold text-slate-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-5">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={info.label}
                      href={info.href}
                      target={info.icon === MapPin ? '_blank' : undefined}
                      rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-200 transition-colors duration-200">
                        <Icon className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">
                          {info.label}
                        </div>
                        <div className="text-sm sm:text-base text-slate-900 font-medium group-hover:text-amber-600 transition-colors duration-200">
                          {info.value}
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-lg font-serif font-bold text-slate-900">
                  Business Hours
                </h3>
              </div>
              <div className="space-y-3">
                {businessHours.map((schedule) => (
                  <div
                    key={schedule.day}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-slate-600">{schedule.day}</span>
                    <span
                      className={`font-medium ${
                        schedule.hours === 'Closed'
                          ? 'text-red-500'
                          : 'text-slate-900'
                      }`}
                    >
                      {schedule.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="aspect-[16/9] bg-slate-100 relative">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "url('https://maps.googleapis.com/maps/api/staticmap?center=2970+E+La+Palma+Ave+Anaheim+CA+92806&zoom=14&size=600x340&maptype=roadmap&markers=color:0xD97706%7Clabel:A%7C2970+E+La+Palma+Ave+Anaheim+CA+92806&key=')",
                  }}
                />
                {/* Fallback styled block */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-amber-700 font-semibold text-sm">
                      2970 E La Palma Ave
                    </p>
                    <p className="text-amber-600 text-xs">Anaheim, CA 92806</p>
                    <a
                      href="https://maps.google.com/?q=2970+E+La+Palma+Ave+Anaheim+CA+92806"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-xs text-amber-600 hover:text-amber-700 underline font-medium"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
