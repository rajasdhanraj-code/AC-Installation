import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { Wind, Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3 sm:py-5">
      <div 
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500 ${
          isScrolled 
            ? 'max-w-5xl' 
            : 'max-w-7xl'
        }`}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-500 px-4 sm:px-8 h-16 sm:h-20 ${
            isScrolled 
              ? 'bg-white/80 backdrop-blur-xl rounded-full border border-slate-200/40 shadow-xl shadow-slate-100/10' 
              : 'bg-transparent border-b border-transparent'
          }`}
          id="navbar-container"
        >
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2.5 text-left focus:outline-none group cursor-pointer"
            id="nav-logo"
          >
            <div className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-transform duration-300">
              <Wind className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div>
              <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                Shree AC
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-widest text-sky-500">
                Premium HVAC
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center space-x-1" id="desktop-nav">
            {navLinks.map(link => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className="relative px-4 py-2 text-sm font-medium tracking-wide transition-colors cursor-pointer group"
                >
                  <span className={`relative z-10 transition-colors duration-300 ${
                    isActive ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}>
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span 
                      layoutId="active-nav-indicator"
                      className="absolute inset-0 bg-blue-50/70 rounded-full -z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-sky-400 rounded-full transition-all duration-300 group-hover:w-4" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4" id="desktop-actions">
            <a
              href="tel:+919172877559"
              className="flex items-center space-x-2 text-slate-700 hover:text-blue-600 transition-colors font-bold text-sm"
              id="nav-call"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 border border-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-100 transition-all">
                <Phone className="h-3.5 w-3.5" />
              </div>
              <span className="hidden lg:inline text-slate-600 hover:text-slate-900 font-medium">+91 91728 77559</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="relative overflow-hidden group px-6 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 text-white text-sm font-semibold tracking-wide rounded-full shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98] transition-all cursor-pointer"
              id="nav-book-btn"
            >
              <span className="relative z-10">Book Service</span>
              <span className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0" />
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center space-x-2" id="mobile-nav-actions">
            <a
              href="tel:+919172877559"
              className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 active:scale-95 transition-all"
              aria-label="Call support"
              id="mobile-nav-call"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 focus:outline-none transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
              id="mobile-nav-toggle"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 mx-auto max-w-[92%] mt-2 bg-white/95 backdrop-blur-xl border border-slate-200/50 rounded-2xl shadow-xl z-50 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-5 py-6 space-y-3">
              {navLinks.map(link => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold tracking-wide transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-slate-100/80 space-y-3">
                <a
                  href="tel:+919172877559"
                  className="flex items-center justify-center space-x-2 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold text-slate-800 text-sm active:scale-[0.98] transition-all"
                >
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>Call +91 91728 77559</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white rounded-xl font-semibold tracking-wide text-sm shadow-md shadow-blue-500/10 active:scale-[0.98] transition-all cursor-pointer"
                >
                  Book Service Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
