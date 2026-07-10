import React from 'react';
import { SERVICE_AREAS } from '../data';
import { MapPin, CheckCircle, Navigation } from 'lucide-react';

export default function ServiceAreas() {
  return (
    <section className="py-20 bg-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Our Coverage
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            AC Service Areas & Suburbs Covered in Pune
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            With dispatch vans stationed at critical hubs, our average response time is under 45 minutes across Pune. See if your locality is covered below.
          </p>
        </div>

        {/* Areas list bento layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {SERVICE_AREAS.map(area => (
            <div
              key={area.name}
              className="p-5 rounded-2xl bg-slate-50 hover:bg-blue-50/30 border border-slate-100 hover:border-blue-100 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-2">
                {/* Header pins */}
                <div className="flex justify-between items-start">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600 border border-blue-100 group-hover:scale-105 transition-transform">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  {/* Status dot */}
                  <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide bg-emerald-100 text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Active</span>
                  </span>
                </div>

                <div className="pt-2">
                  <h3 className="text-base font-bold text-slate-900 leading-none">
                    {area.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1">Pune Zip: {area.zipCode}</p>
                </div>
              </div>

              {/* Delivery / Response tag */}
              <div className="mt-4 pt-3 border-t border-slate-200/50 flex items-center space-x-1.5 text-xs font-bold text-slate-500">
                <Navigation className="h-3 w-3 text-blue-600" />
                <span>{area.deliveryTime}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Urgent Standby Callout Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-amber-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <span className="text-2xl">⚡</span>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Do you live in a nearby Pune area not listed here?</h4>
              <p className="text-xs text-slate-500 mt-0.5">Don't worry! We frequently send dispatch technicians to nearby housing societies and business parks.</p>
            </div>
          </div>
          <a
            href="tel:+919172877559"
            className="flex-shrink-0 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold tracking-wide rounded-xl text-xs sm:text-sm shadow-md transition-colors"
          >
            Request Urgent Call: +91 91728 77559
          </a>
        </div>

      </div>
    </section>
  );
}
