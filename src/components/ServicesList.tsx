import React, { useState } from 'react';
import { SERVICES } from '../data';
import { ServiceItem } from '../types';
import { Wrench, Phone, Check, Snowflake, ArrowRight, Wind, Hammer, Droplets, Shield, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesListProps {
  onOpenBooking: (serviceId: string) => void;
}

export default function ServicesList({ onOpenBooking }: ServicesListProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'repair' | 'installation' | 'cleaning' | 'hvac'>('all');

  const filters: { label: string; value: 'all' | 'repair' | 'installation' | 'cleaning' | 'hvac' }[] = [
    { label: 'All Capabilities', value: 'all' },
    { label: 'AC Repair & Leaks', value: 'repair' },
    { label: 'Installation & Shifting', value: 'installation' },
    { label: 'Deep Cleaning', value: 'cleaning' },
    { label: 'HVAC Solutions', value: 'hvac' }
  ];

  const filteredServices = SERVICES.filter(service => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'hvac') {
      return service.category === 'hvac' || service.category === 'duct' || service.category === 'heating';
    }
    return service.category === activeFilter;
  });

  // Helper to map premium Lucide icons based on service categories/ids
  const getServiceIcon = (id: string, category: string) => {
    switch (category) {
      case 'cleaning':
        return <Droplets className="w-5 h-5 text-sky-500" />;
      case 'installation':
        return <Hammer className="w-5 h-5 text-indigo-500" />;
      case 'hvac':
      case 'duct':
      case 'heating':
        return <Snowflake className="w-5 h-5 text-blue-500" />;
      default:
        return <Wrench className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section className="py-24 bg-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-50/80 border border-blue-100/50 px-3.5 py-1.5 rounded-full"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
              Technical Excellence
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Premium AC & HVAC Solutions
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Engineered cooling solutions delivered with surgical precision. Select a capability below to explore diagnostic details and book doorstep dispatch.
          </p>
        </div>

        {/* Premium Pill Tabs Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {filters.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-5 py-3 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer border ${
                activeFilter === tab.value
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/20'
                  : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid with Custom Interactive Cards */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map(service => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                key={service.id}
                className="group flex flex-col h-full bg-white border border-slate-200/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:border-blue-100/50 hover:-translate-y-1.5 transition-all duration-500"
              >
                {/* Image Container with Hover Zoom & Badges */}
                <div className="relative h-56 overflow-hidden bg-slate-50">
                  <img
                    src={service.imageUrl}
                    alt={`${service.title} in Pune`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle vignette/gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
                  
                  {/* Glassmorphism Category Badge overlay */}
                  <span className="absolute top-4 left-4 text-[9px] font-extrabold uppercase tracking-widest bg-white/80 backdrop-blur-md text-slate-800 px-3 py-1.5 rounded-full border border-white/20">
                    {service.category}
                  </span>
                  
                  {service.isPopular && (
                    <span className="absolute top-4 right-4 text-[9px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1.5 rounded-full shadow-sm">
                      Best Seller
                    </span>
                  )}
                </div>

                {/* Card Content with glass-like feel */}
                <div className="flex-grow p-8 flex flex-col justify-between space-y-6 bg-gradient-to-b from-white to-slate-50/30">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      {/* Premium Icon Container */}
                      <div className="w-10 h-10 rounded-xl bg-blue-50/80 border border-blue-100/30 flex items-center justify-center">
                        {getServiceIcon(service.id, service.category)}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    
                    <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>

                    {/* Premium checkmarks */}
                    <ul className="space-y-2 pt-2 border-t border-slate-100">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start text-xs text-slate-600">
                          <Check className="h-4 w-4 text-emerald-500 mr-2.5 flex-shrink-0 mt-0.5" />
                          <span className="leading-tight font-medium">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Trigger Arrow & Booking call */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href="tel:+919172877559"
                      className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors flex items-center space-x-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-sky-400" />
                      <span>Direct Call</span>
                    </a>

                    <button
                      onClick={() => onOpenBooking(service.id)}
                      className="flex items-center space-x-1.5 px-4.5 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-wide transition-all group-hover:bg-blue-600 group-hover:text-white cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Free Inspection Callout Banner with Stripe-inspired style */}
        <div className="mt-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white relative overflow-hidden shadow-2xl">
          {/* Glowing backlighting circles */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-600/10 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-sky-500/10 blur-[100px]" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sky-400">
                Pune HVAC Consulting
              </span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Get Free Layout Audits on New HVAC Installations
            </h3>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Planning centralized VRV units or custom layout duct structures for your commercial office, hotel, or premium home in Pune? Partner with our master technicians for free diagnostic site maps and system proposals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => onOpenBooking('hvac-systems')}
                className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-sky-500 hover:shadow-lg hover:shadow-blue-500/20 text-white font-bold tracking-wide rounded-full text-xs sm:text-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Request Custom Siteproposal</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="tel:+919172877559"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/10 hover:border-white/20 text-white font-bold tracking-wide rounded-full text-xs sm:text-sm transition-all"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                <span>Call Expert: +91 91728 77559</span>
              </a>
            </div>
          </div>
          {/* Subtle decoration */}
          <div className="absolute right-12 bottom-12 opacity-5 hidden lg:block">
            <Snowflake className="w-56 h-56 animate-spin" style={{ animationDuration: '60s' }} />
          </div>
        </div>

      </div>
    </section>
  );
}
