import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Eye, FileText, Wrench, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      icon: Calendar,
      number: '01',
      title: 'Book Service',
      desc: 'Schedule online or call. We confirm your technician slot in under 10 minutes.'
    },
    {
      icon: Eye,
      number: '02',
      title: 'Site Diagnosis',
      desc: 'Our local expert inspects cooling temperatures, pressures, and electronic currents.'
    },
    {
      icon: FileText,
      number: '03',
      title: 'Clear Quote',
      desc: 'Receive a transparent cost breakdown before work begins. Zero hidden charges.'
    },
    {
      icon: Wrench,
      number: '04',
      title: 'Precision Fix',
      desc: 'We perform on-spot repairs using certified, brand-original spare parts.'
    },
    {
      icon: CheckCircle2,
      number: '05',
      title: 'Rigorous Test',
      desc: 'We calibrate thermodynamic cycles and power load to ensure perfect cooling.'
    },
    {
      icon: Award,
      number: '06',
      title: 'Digital Invoicing',
      desc: 'Get a comprehensive digital invoice with a 30-day technical warranty.'
    }
  ];

  return (
    <section className="py-24 bg-slate-300 border-y border-slate-400/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-50/80 border border-blue-100/50 px-3.5 py-1.5 rounded-full"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
              Operational Blueprint
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Flawless Service Timeline
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            From initial booking to final calibration, we follow a high-end, transparent workflow to ensure absolute reliability and zero stress.
          </p>
        </div>

        {/* Horizontal Timeline Row (Desktop) & Stacked (Mobile) */}
        <div className="relative mt-12">
          
          {/* Animated horizontal line for desktop */}
          <div className="hidden lg:block absolute top-[44px] left-[5%] right-[5%] h-0.5 bg-slate-200/60 -z-10 overflow-hidden">
            <motion.div 
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="w-full h-full bg-gradient-to-r from-blue-600 via-sky-500 to-amber-400"
            />
          </div>

          {/* Grid layout containing cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative flex flex-col items-center lg:items-start text-center lg:text-left bg-white lg:bg-transparent p-6 lg:p-0 rounded-2xl lg:rounded-none border lg:border-none border-slate-150 shadow-sm lg:shadow-none"
                >
                  {/* Circle Node with minimal icon */}
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-slate-200 group-hover:border-blue-600 flex items-center justify-center shadow-md shadow-slate-100/50 group-hover:shadow-blue-500/10 transition-all duration-300 z-10">
                    <Icon className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors" />
                  </div>

                  {/* Elegant floating big number background */}
                  <div className="absolute top-2 right-4 lg:static lg:mt-6 text-4xl lg:text-5xl font-black text-slate-100 group-hover:text-blue-50/50 transition-colors leading-none font-mono">
                    {step.number}
                  </div>

                  {/* Text Details */}
                  <div className="mt-4 lg:mt-3 space-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto lg:mx-0">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
