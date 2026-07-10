import React from 'react';
import { motion } from 'motion/react';
import { Zap, Users, IndianRupee, ShieldCheck, Eye, Home, Flame, Award, Heart, CheckSquare } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Zap,
      title: 'Fast Response Team',
      desc: 'Our service teams are stationed locally in multiple Pune suburbs. Average doorstep response time is under 45 minutes.',
      glowColor: 'from-blue-500/10 to-sky-500/5'
    },
    {
      icon: Users,
      title: 'Professional Team',
      desc: 'Highly trained, vetted, and certified technicians who respect your home. Equipped with modern digital diagnostic kits.',
      glowColor: 'from-sky-500/10 to-indigo-500/5'
    },
    {
      icon: IndianRupee,
      title: 'Affordable Pricing',
      desc: 'Top-tier cooling repairs and installations that do not hurt your wallet. Premium service with competitive, transparent rates.',
      glowColor: 'from-amber-500/10 to-orange-500/5'
    },
    {
      icon: ShieldCheck,
      title: 'Original Spare Parts',
      desc: 'We never compromise. We only use 100% original, brand-certified copper fittings, starter capacitors, and electronic PCBs.',
      glowColor: 'from-emerald-500/10 to-teal-500/5'
    },
    {
      icon: Eye,
      title: 'Transparent Billing',
      desc: 'No hidden charges or surprise line items. Detailed inspection report and clear pricing estimate before any repair work starts.',
      glowColor: 'from-purple-500/10 to-pink-500/5'
    },
    {
      icon: Home,
      title: 'Doorstep Service',
      desc: 'Hassle-free AC repairs in the absolute comfort of your home or office. Includes deep diagnostics and post-service cleanup.',
      glowColor: 'from-blue-500/10 to-indigo-500/5'
    },
    {
      icon: Flame,
      title: 'Emergency Repairs',
      desc: 'Got a sudden late-night AC breakdown? Our emergency line is active 24/7/365 to handle urgent cooling failures across Pune.',
      glowColor: 'from-red-500/10 to-orange-500/5'
    },
    {
      icon: Award,
      title: 'Quality Workmanship',
      desc: 'Engineered standards of repair. Every gas filling, pipe brazing, and unit mounting is executed with supreme professional skill.',
      glowColor: 'from-yellow-500/10 to-amber-500/5'
    },
    {
      icon: Heart,
      title: 'Customer Satisfaction',
      desc: 'Over 63+ five-star verified Google reviews. We do not rest until your air conditioner cools like a brand-new unit.',
      glowColor: 'from-pink-500/10 to-rose-500/5'
    },
    {
      icon: CheckSquare,
      title: 'Experienced Crew',
      desc: 'Our field crew has over 10+ years of expertise working on high-tech inverter ACs, VRF plants, and cassette ventilation units.',
      glowColor: 'from-teal-500/10 to-emerald-500/5'
    }
  ];

  return (
    <section className="py-24 bg-slate-300 border-y border-slate-400/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Agency Elegance */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-50/80 border border-blue-100/50 px-3.5 py-1.5 rounded-full"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
              Pristine Service Standard
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Why Pune Prefers Shree AC
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            We combine standard-defining technical precision, transparent pricing, and rapid response to deliver an unparalleled home service experience.
          </motion.p>
        </div>

        {/* Bento Grid with Linear.app Inspired cards & Hover Glow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            
            // Layout classes: alternate span values to create a premium bento rhythm
            const layoutClass = index === 0 || index === 3 || index === 6 || index === 9
              ? 'lg:col-span-3' 
              : 'lg:col-span-3 md:col-span-1';

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`group relative overflow-hidden p-8 rounded-2xl bg-white border border-slate-200/50 transition-all duration-500 hover:shadow-xl hover:shadow-slate-100/50 hover:-translate-y-1 ${layoutClass}`}
              >
                {/* Backlight / Glow effect */}
                <div className={`absolute -inset-px bg-gradient-to-br ${item.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0 rounded-2xl pointer-events-none`} />
                
                <div className="relative z-10 flex flex-col h-full justify-between space-y-6">
                  {/* Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-slate-50 group-hover:bg-white text-slate-700 group-hover:text-blue-600 border border-slate-100 group-hover:border-blue-100/50 shadow-sm flex items-center justify-center transition-all duration-300">
                    <Icon className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight leading-tight group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
