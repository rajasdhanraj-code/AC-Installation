import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, ThumbsUp, MapPin, Users, Heart } from 'lucide-react';

export default function About() {
  return (
    <section className="py-24 bg-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Image & Floating statistics cards */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Visual Frame */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[400px] aspect-[4/5] rounded-[2.5rem] overflow-hidden border-8 border-slate-50 shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600"
                alt="Shree Air Conditioner Services technician working professionally"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Subtle vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />
            </motion.div>

            {/* Floating Stat Card 1: Experience */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="absolute -top-4 -left-6 sm:-left-10 bg-white/95 backdrop-blur-md border border-slate-200/50 p-5 rounded-2xl shadow-xl flex items-center space-x-3 max-w-[200px]"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 leading-none">10+ Years</h4>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wide uppercase mt-1">Industry Mastery</p>
              </div>
            </motion.div>

            {/* Floating Stat Card 2: Satisfied */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-8 -right-6 sm:-right-10 bg-white/95 backdrop-blur-md border border-slate-200/50 p-5 rounded-2xl shadow-xl flex items-center space-x-3 max-w-[210px]"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 leading-none">15k+ Repaired</h4>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wide uppercase mt-1">AC Units Solved</p>
              </div>
            </motion.div>

            {/* Floating Stat Card 3: Google Reviews */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 left-6 bg-white/95 backdrop-blur-md border border-slate-200/50 p-4 rounded-xl shadow-lg flex items-center space-x-2.5 max-w-[170px]"
            >
              <ThumbsUp className="w-4 h-4 text-amber-500 fill-current" />
              <span className="text-xs font-bold text-slate-800">5.0 Star Google Rated</span>
            </motion.div>
          </div>

          {/* Right Column: Copy & Value list */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-blue-50/80 border border-blue-100/50 px-3.5 py-1.5 rounded-full"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
                Our Story & Promise
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.12]"
            >
              Setting the Gold Standard for AC Repair and HVAC Contracts in Pune
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed"
            >
              Comfort isn't just a service—it's our absolute commitment. Headquartered in the central hub of Shivajinagar, Pune, <strong>Shree Air Conditioner Services</strong> is a highly trusted local crew specializing in premium diagnostic repairs, leak resolutions, copper pipe routing, and advanced high-pressure jet wash maintenance.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-sm sm:text-base text-slate-500 leading-relaxed"
            >
              Our model is built on absolute transparency and technical precision. We don't believe in quick band-aids; we diagnose the systemic issue and resolve it with original certified parts, ensuring your systems run at maximum thermodynamic efficiency to slash your monthly utility bills.
            </motion.p>

            {/* List of custom values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-slate-100">
              
              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100/20 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Residential Diagnostics</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Surgical troubleshooting of bedroom inverter systems, drainage overflow, and noisy fans.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100/20 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Commercial Contracting</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    VRV/VRF blueprints, centralized duct works, cassette ACs, and strict SLA maintenance packages.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100/20 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Pune Local Hub</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Based in Shivajinagar with rapid-dispatch technician vans stationed in Baner, Kothrud, Hinjewadi, and Kharadi.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100/20 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">30-Day Guarantee</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Uncompromising backup warranting all parts and technical craftsmanship on every singular visit.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
