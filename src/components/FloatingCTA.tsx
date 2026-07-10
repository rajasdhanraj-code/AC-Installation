import React from 'react';
import { Phone, Calendar, MessageSquare } from 'lucide-react';

interface FloatingCTAProps {
  onOpenBooking: () => void;
}

export default function FloatingCTA({ onOpenBooking }: FloatingCTAProps) {
  const phoneNumber = '+919172877559';
  const whatsappNumber = '919172877559';
  const formattedPhone = '+91 91728 77559';

  // WhatsApp click handler
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      "Hello Shree Air Conditioner Services, I would like to book a technician for my AC servicing in Pune."
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Desktop Floating Widgets */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col space-y-3">
        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-105 cursor-pointer"
          title="Chat on WhatsApp"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-0.5 rounded-full bg-emerald-500/30 animate-ping opacity-75" />
          {/* Label tooltip */}
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            WhatsApp Online
          </span>
          {/* Custom SVG logo of WhatsApp */}
          <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.973C16.591 1.91 14.121.892 11.5.892c-5.437 0-9.862 4.425-9.866 9.87-.001 1.702.463 3.361 1.34 4.8l-.996 3.633 3.73-.978c1.41.77 2.99 1.17 4.59 1.172h.001zm10.453-7.25c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          </svg>
        </button>

        {/* Call Button */}
        <a
          href={`tel:${phoneNumber}`}
          className="group relative flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-105"
          title="Call Helpline"
        >
          {/* Pulsing ring */}
          <span className="absolute -inset-0.5 rounded-full bg-blue-600/30 animate-ping opacity-75" />
          {/* Label tooltip */}
          <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Call: {formattedPhone}
          </span>
          <Phone className="w-6 h-6 animate-pulse" />
        </a>
      </div>

      {/* Mobile Sticky Bottom Navigation (Touch-Friendly, 60px target) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-100 shadow-[0_-8px_20px_rgba(15,23,42,0.08)] flex items-center justify-around py-2 px-3">
        {/* Call Option */}
        <a
          href={`tel:${phoneNumber}`}
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-blue-600 transition-colors"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-blue-600 mb-0.5">
            <Phone className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-semibold tracking-wide uppercase">Call Now</span>
        </a>

        {/* Central Primary Booking Trigger */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center flex-1 -mt-4 py-1"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/20 active:scale-95 transition-transform">
            <Calendar className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-bold tracking-wide uppercase text-blue-600 mt-1">Book AC Repair</span>
        </button>

        {/* WhatsApp Option */}
        <button
          onClick={handleWhatsAppClick}
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-600 hover:text-emerald-600 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 mb-0.5">
            {/* WhatsApp Custom Path SVG */}
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.019-5.117-2.875-6.973C16.591 1.91 14.121.892 11.5.892c-5.437 0-9.862 4.425-9.866 9.87-.001 1.702.463 3.361 1.34 4.8l-.996 3.633 3.73-.978c1.41.77 2.99 1.17 4.59 1.172h.001zm10.453-7.25c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.568-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            </svg>
          </div>
          <span className="text-[10px] font-semibold tracking-wide uppercase">WhatsApp</span>
        </button>
      </div>
    </>
  );
}
