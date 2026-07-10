import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, Star, ShieldCheck, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigateToServices: () => void;
}

export default function Hero({ onOpenBooking, onNavigateToServices }: HeroProps) {
  const handleCall = () => {
    window.location.href = 'tel:+919172877559';
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 flex items-center overflow-hidden bg-slate-200">
      {/* Premium Background Pattern & Blur Circles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Subtle radial dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1.5px,transparent_1.5px)] [background-size:32px_32px] opacity-70" />
        
        {/* Apple-style soft blurred colored circles */}
        <motion.div 
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 20, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 right-10 md:right-[20%] w-[450px] h-[450px] rounded-full bg-blue-400/10 blur-[130px]" 
        />
        <motion.div 
          animate={{
            x: [0, -30, 50, 0],
            y: [0, 40, -30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-10 left-10 md:left-[15%] w-[400px] h-[400px] rounded-full bg-sky-300/15 blur-[120px]" 
        />
        <motion.div 
          animate={{
            x: [0, 20, -10, 0],
            y: [0, 15, -25, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-amber-200/10 blur-[100px]" 
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 space-y-8 text-left">
            {/* Tagline Badge with scale in */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100/80 px-4 py-2 rounded-full shadow-sm"
            >
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <span className="text-[11px] font-extrabold tracking-widest text-blue-600 uppercase">
                Premium HVAC Service in Pune
              </span>
            </motion.div>

            {/* Main Epic Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.08] font-sans"
            >
              Professional <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-amber-500">
                AC Repair & Installation
              </span> <br />
              Services
            </motion.h1>

            {/* Premium Description */}
            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 leading-relaxed max-w-xl font-sans"
            >
              Fast, certified doorstep diagnostic and repair solutions. Experience same-day cooling restoration, precision gas filling, leak fixes, and deep jet cleaning. Backed by a 30-day warranty.
            </motion.p>

            {/* CTAs with Apple/Stripe hover effects */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onOpenBooking}
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 text-white font-semibold tracking-wide rounded-full shadow-lg shadow-blue-500/15 hover:shadow-xl hover:shadow-blue-500/25 active:scale-[0.98] transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 transition-transform group-hover:rotate-6" />
                <span className="relative z-10">Book Service</span>
                <span className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
              </button>

              <button
                onClick={handleCall}
                className="group relative px-8 py-4 bg-white hover:bg-slate-50 border border-slate-200/80 hover:border-slate-300 text-slate-800 font-semibold tracking-wide rounded-full transition-all flex items-center justify-center space-x-2.5 shadow-sm active:scale-[0.98] cursor-pointer"
              >
                <Phone className="w-4 h-4 text-sky-500 group-hover:animate-bounce" />
                <span>Call Now</span>
              </button>
            </motion.div>

            {/* Quick trust metrics line */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-slate-100"
            >
              <div className="flex items-center space-x-2 text-slate-500 text-xs">
                <CheckCircle2 className="w-4 tracking-tight h-4 text-emerald-500" />
                <span>Genuine Spares</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-500 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-500 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>No Hidden Fees</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Illustration & Floating Cards */}
          <div className="lg:col-span-6 relative flex justify-center items-center mt-10 lg:mt-0">
            {/* Central Circle Accent */}
            <div className="absolute w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-br from-blue-50 to-sky-50 border border-slate-100/50 -z-10" />

            {/* Main Luxury Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-[440px] aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl"
            >
              <img
                src="unnamed (3).jpg"
                alt="Shree Siddhnagesh Air Conditioners Services reception and customer desk"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Dark overlay at bottom */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
            </motion.div>

            {/* Floating Card 1: Google Rating */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 sm:-left-10 bg-white/90 backdrop-blur-md border border-slate-200/50 p-4 rounded-2xl shadow-xl flex items-center space-x-3.5 max-w-[200px]"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 flex-shrink-0">
                <Star className="w-5.5 h-5.5 fill-current" />
              </div>
              <div>
                <div className="text-sm font-black text-slate-950 flex items-center">
                  <span>5.0</span>
                  <span className="text-amber-500 ml-1">★</span>
                </div>
                <p className="text-[10px] text-slate-500 font-semibold tracking-wide uppercase">Google Rated Partner</p>
              </div>
            </motion.div>

            {/* Floating Card 2: Emergency Service */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-1/2 -right-8 sm:-right-12 bg-white/90 backdrop-blur-md border border-slate-200/50 p-4 rounded-2xl shadow-xl flex items-center space-x-3.5 max-w-[210px]"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500 flex-shrink-0">
                <Clock className="w-5.5 h-5.5 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">24/7 Emergency AC</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Response under 45m</p>
              </div>
            </motion.div>

            {/* Floating Card 3: Happy Customers/Trust */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 right-6 bg-white/90 backdrop-blur-md border border-slate-200/50 p-4 rounded-2xl shadow-xl flex items-center space-x-3.5 max-w-[200px]"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500 flex-shrink-0">
                <Users className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-tight">10,000+ Happy</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Pune Families Served</p>
              </div>
            </motion.div>
          </div>

        </div>

        {/* TRUST / TRUST-BELT SECTION (Directly after Hero) */}
        <div className="mt-28" id="trust-belt">
          <div className="text-center mb-8">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-2">
              WHY THOUSANDS OF PUNE FAMILIES TRUST SHREE AC
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Card 1: Google Rating */}
            <div className="bg-slate-200/50 hover:bg-white border border-slate-200/60 hover:border-slate-300 p-5 rounded-2xl text-center transition-all duration-300 hover:shadow-md group">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-105">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">5-Star Google Rating</h4>
              <p className="text-xs text-slate-500 mt-1">Verified local reliability</p>
            </div>

            {/* Card 2: Happy Customers */}
            <div className="bg-slate-200/50 hover:bg-white border border-slate-200/60 hover:border-slate-300 p-5 rounded-2xl text-center transition-all duration-300 hover:shadow-md group">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-105">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Happy Customers</h4>
              <p className="text-xs text-slate-500 mt-1">Hassle-free service</p>
            </div>

            {/* Card 3: Fast Response */}
            <div className="bg-slate-200/50 hover:bg-white border border-slate-200/60 hover:border-slate-300 p-5 rounded-2xl text-center transition-all duration-300 hover:shadow-md group">
              <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-105">
                <Clock className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Fast Response</h4>
              <p className="text-xs text-slate-500 mt-1">Doorstep in 45 minutes</p>
            </div>

            {/* Card 4: Same Day Service */}
            <div className="bg-slate-200/50 hover:bg-white border border-slate-200/60 hover:border-slate-300 p-5 rounded-2xl text-center transition-all duration-300 hover:shadow-md group">
              <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-105">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">Same Day Service</h4>
              <p className="text-xs text-slate-500 mt-1">Book before 4pm</p>
            </div>

            {/* Card 5: Affordable Pricing */}
            <div className="bg-slate-200/50 hover:bg-white border border-slate-200/60 hover:border-slate-300 p-5 rounded-2xl text-center col-span-2 lg:col-span-1 transition-all duration-300 hover:shadow-md group">
              <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center mx-auto mb-3 transition-transform group-hover:scale-105">
                <span className="text-sm font-extrabold font-mono">₹</span>
              </div>
              <h4 className="text-sm font-bold text-slate-900">Affordable Pricing</h4>
              <p className="text-xs text-slate-500 mt-1">Diagnostics for ₹299 only</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
