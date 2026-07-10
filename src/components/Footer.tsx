import React from 'react';
import { Page } from '../types';
import { Wind, Phone, MapPin, Mail, Star, Facebook, Instagram, Twitter, ShieldCheck, Clock } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onOpenBooking: () => void;
}

export default function Footer({ setCurrentPage, onOpenBooking }: FooterProps) {
  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-12 border-t border-slate-900 relative overflow-hidden">
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          {/* Column 1: Brand details (span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-2.5 text-left focus:outline-none group cursor-pointer"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600 text-white shadow-md">
                <Wind className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-base font-extrabold tracking-tight text-white leading-tight">
                  Shree Air Conditioner
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-blue-400">
                  Services • Pune
                </span>
              </div>
            </button>

            <p className="text-sm text-slate-500 leading-relaxed">
              Pune's premier residential & commercial HVAC contractor. Certified Same-Day doorstep AC repair, leak diagnosis, jet wash service, and copper conduit fittings.
            </p>

            {/* Google Rating badge */}
            <div className="flex items-center space-x-1 bg-slate-900 p-3.5 rounded-xl border border-slate-800/80 w-fit">
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <Star className="w-4 h-4 text-amber-400 fill-current" />
              <span className="text-xs text-white font-extrabold ml-1.5">5.0 (63 Reviews)</span>
            </div>
          </div>

          {/* Column 2: Sitemap Navigation (span 2) */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Sitemap</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button onClick={() => handleNavClick('home')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('services')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('service-areas')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  Service Areas
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('gallery')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  Our Gallery
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faq')} className="hover:text-white transition-colors cursor-pointer text-slate-400">
                  Help & FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Coordinates (span 3) */}
          <div className="lg:col-span-3 space-y-5 text-sm">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Connect With Us</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-slate-400">
                <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  S No. 281 Gala, Shashikant Building, Near Congress House Road, Shivajinagar, Pune, MH - 411005
                </span>
              </div>

              <div className="flex items-center space-x-3 text-slate-400">
                <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <a href="tel:+919172877559" className="hover:text-white font-bold text-slate-300 transition-colors">
                  +91 91728 77559
                </a>
              </div>

              <div className="flex items-center space-x-3 text-slate-400">
                <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <a href="mailto:info@shreeacservices.com" className="hover:text-white text-slate-300 transition-colors">
                  info@shreeacservices.com
                </a>
              </div>

              <div className="flex items-center space-x-3 text-slate-400">
                <Clock className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span>Open Daily: 8:00 AM - 9:00 PM</span>
              </div>
            </div>
          </div>

          {/* Column 4: Integrated Google Maps Iframe (span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Location Blueprint</h4>
            <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-800 shadow-lg">
              <iframe
                title="Shree Air Conditioner Services Shivajinagar Pune Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.011025219929!2d73.84715567501375!3d18.528354982570054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c07df74df49b%3A0xe54e15642d62be04!2sCongress%20House%20Rd%2C%20Shivajinagar%2C%20Pune%2C%20Maharashtra%20411005!5e0!3m2!1sen!2sin!4v1719999999999!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>

        {/* Lower Legal & Social Channels Bar */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <p>© {currentYear} Shree Air Conditioner Services. All rights reserved.</p>
          
          {/* Social Icons */}
          <div className="flex items-center space-x-3.5">
            <a href="#" className="p-2.5 bg-slate-900 hover:bg-blue-600 hover:text-white rounded-lg transition-all" aria-label="Facebook Account">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 bg-slate-900 hover:bg-sky-400 hover:text-white rounded-lg transition-all" aria-label="Instagram Handle">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 bg-slate-900 hover:bg-slate-800 hover:text-white rounded-lg transition-all" aria-label="Twitter Feed">
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button onClick={() => handleNavClick('privacy')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <span className="text-slate-800">|</span>
            <button onClick={() => handleNavClick('terms')} className="hover:text-slate-300 transition-colors cursor-pointer">
              Terms of Service
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
