import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import ServicesList from './components/ServicesList';
import About from './components/About';
import Process from './components/Process';
import GoogleReviews from './components/GoogleReviews';
import ServiceAreas from './components/ServiceAreas';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import FloatingCTA from './components/FloatingCTA';
import LegalPages from './components/LegalPages';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');

  // Handle opening booking from service cards or hero triggers
  const handleOpenBooking = (serviceId: string = '') => {
    setPreselectedService(serviceId);
    setIsBookingOpen(true);
  };

  // SEO Schema Injection on mount
  useEffect(() => {
    // 1. Local HVAC Business Schema
    const hvacBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "HVACBusiness",
      "name": "Shree Air Conditioner Services",
      "image": "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
      "telephony": "+919172877559",
      "telephone": "+91 91728 77559",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "S No. 281 Gala, Shashikant Building, Near Congress House Road, Shivajinagar",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "postalCode": "411005",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 18.5312,
        "longitude": 73.8553
      },
      "url": "https://shreeairconditionerservices.com/",
      "priceRange": "₹₹",
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "21:00"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "63"
      },
      "areaServed": [
        "Shivajinagar", "Baner", "Aundh", "Kothrud", "Pashan", "Wakad", 
        "Hinjewadi", "Kharadi", "Viman Nagar", "Hadapsar", "Magarpatta", 
        "Warje", "Camp", "Erandwane", "Bavdhan", "Koregaon Park", "PCMC"
      ]
    };

    // 2. FAQ Schema
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does AC repair cost in Pune?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our standard doorstep inspection fee is just ₹299, which is completely adjusted/waived off if you go ahead with the repair work. AC deep jet servicing starts from ₹599, and Split AC installation starts from ₹1199."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide emergency AC repair?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we provide 24/7 emergency AC repair services across Pune. Our standby mobile vans can reach your doorstep within 45 minutes of booking."
          }
        },
        {
          "@type": "Question",
          "name": "Which brands do you service?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We repair and install all major air conditioner brands including Daikin, Voltas, LG, Samsung, Blue Star, Carrier, Hitachi, Panasonic, Lloyd, and Mitsubishi."
          }
        }
      ]
    };

    // Create script tags
    const scriptHvac = document.createElement('script');
    scriptHvac.type = 'application/ld+json';
    scriptHvac.id = 'ld-hvac-business';
    scriptHvac.text = JSON.stringify(hvacBusinessSchema);

    const scriptFaq = document.createElement('script');
    scriptFaq.type = 'application/ld+json';
    scriptFaq.id = 'ld-faq';
    scriptFaq.text = JSON.stringify(faqSchema);

    // Append to head
    document.head.appendChild(scriptHvac);
    document.head.appendChild(scriptFaq);

    return () => {
      // Cleanup on unmount
      const existHvac = document.getElementById('ld-hvac-business');
      const existFaq = document.getElementById('ld-faq');
      if (existHvac) document.head.removeChild(existHvac);
      if (existFaq) document.head.removeChild(existFaq);
    };
  }, []);

  // Page switcher router logic
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero 
              onOpenBooking={() => handleOpenBooking()} 
              onNavigateToServices={() => setCurrentPage('services')} 
            />
            {/* Brands Marquee Row */}
            <div className="bg-slate-100 py-6 overflow-hidden border-y border-slate-200/50">
              <div className="max-w-7xl mx-auto px-4 text-center">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block mb-4">
                  BRANDS WE SERVICE & REPAIR IN PUNE
                </span>
                <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 text-slate-500 font-extrabold text-sm sm:text-base tracking-tight">
                  <span className="hover:text-slate-800 transition-colors">DAIKIN</span>
                  <span className="hover:text-slate-800 transition-colors">LG</span>
                  <span className="hover:text-slate-800 transition-colors">SAMSUNG</span>
                  <span className="hover:text-slate-800 transition-colors">VOLTAS</span>
                  <span className="hover:text-slate-800 transition-colors">BLUE STAR</span>
                  <span className="hover:text-slate-800 transition-colors">CARRIER</span>
                  <span className="hover:text-slate-800 transition-colors">HITACHI</span>
                  <span className="hover:text-slate-800 transition-colors">PANASONIC</span>
                  <span className="hover:text-slate-800 transition-colors">O GENERAL</span>
                  <span className="hover:text-slate-800 transition-colors">MITSUBISHI</span>
                </div>
              </div>
            </div>
            <WhyChooseUs />
            <ServicesList onOpenBooking={handleOpenBooking} />
            <Process />
            <GoogleReviews />
            <ServiceAreas />
            <Gallery />
            <FAQ />
            <Contact />
          </>
        );
      case 'about':
        return (
          <>
            <About />
            <WhyChooseUs />
          </>
        );
      case 'services':
        return <ServicesList onOpenBooking={handleOpenBooking} />;
      case 'service-areas':
        return <ServiceAreas />;
      case 'gallery':
        return <Gallery />;
      case 'testimonials':
        return <GoogleReviews />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      case 'privacy':
      case 'terms':
        return <LegalPages type={currentPage} />;
      default:
        return (
          <div className="py-24 text-center">
            <h2 className="text-2xl font-bold">Page Not Found</h2>
            <button 
              onClick={() => setCurrentPage('home')}
              className="mt-4 px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl"
            >
              Back to Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-300">
      {/* Sticky Premium Navbar */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        onOpenBooking={() => handleOpenBooking()} 
      />

      {/* Main content body with smooth page fade transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {renderPageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer 
        setCurrentPage={setCurrentPage} 
        onOpenBooking={() => handleOpenBooking()} 
      />

      {/* Global Booking & Lead Capture Modal Dialog */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        preselectedService={preselectedService}
      />

      {/* Floating Call, WhatsApp widget, and Mobile bottom sticky bar */}
      <FloatingCTA onOpenBooking={() => handleOpenBooking()} />
    </div>
  );
}
