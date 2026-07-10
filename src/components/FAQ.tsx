import React, { useState } from 'react';
import { FAQS } from '../data';
import { Search, ChevronDown, HelpCircle, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'repair' | 'installation' | 'pricing' | 'general' | 'hvac'>('all');
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    if (openIndexes.includes(index)) {
      setOpenIndexes(openIndexes.filter(i => i !== index));
    } else {
      setOpenIndexes([...openIndexes, index]);
    }
  };

  const categories: { label: string; value: 'all' | 'repair' | 'installation' | 'pricing' | 'general' | 'hvac' }[] = [
    { label: 'All FAQs', value: 'all' },
    { label: 'AC Repair & Leaks', value: 'repair' },
    { label: 'Installation', value: 'installation' },
    { label: 'Pricing', value: 'pricing' },
    { label: 'General', value: 'general' },
    { label: 'HVAC Systems', value: 'hvac' }
  ];

  const filteredFAQs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-24 bg-slate-200 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Premium Tag */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-50/80 border border-blue-100/50 px-3.5 py-1.5 rounded-full"
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600">
              Instant Answers
            </span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Answered Questions
          </h2>
          <p className="text-base text-slate-500 leading-relaxed">
            Get instant expert insights on diagnostic costs, same-day dispatch timelines, gas filling safety standards, and commercial AMC options in Pune.
          </p>
        </div>

        {/* Live Search Input Box */}
        <div className="relative mb-10 max-w-xl mx-auto">
          <span className="absolute inset-y-0 left-4 flex items-center pl-1 text-slate-400 pointer-events-none">
            <Search className="w-5 h-5 text-slate-400" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search FAQs (e.g., 'gas price', 'drainage leakage')..."
            className="w-full pl-12 pr-6 py-4 bg-slate-50 hover:bg-slate-100/40 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-full text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/5 transition-all text-sm shadow-sm"
          />
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => {
                setActiveCategory(cat.value);
                setOpenIndexes([]); // Reset open indexes when changing categories
              }}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer border ${
                activeCategory === cat.value
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-900/10'
                  : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-150'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordions listing */}
        <div className="space-y-4">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = openIndexes.includes(index);
              return (
                <motion.div
                  layout
                  key={index}
                  className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen 
                      ? 'border-blue-500/40 shadow-xl shadow-slate-100/80' 
                      : 'border-slate-200/60 shadow-sm hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5.5 flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                  >
                    <div className="flex items-start space-x-3.5 pr-4">
                      <HelpCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 transition-colors ${isOpen ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-500'}`} />
                      <span className={`text-base font-bold transition-colors ${isOpen ? 'text-blue-700' : 'text-slate-900 group-hover:text-blue-600'}`}>
                        {faq.question}
                      </span>
                    </div>
                    
                    {/* Plus/Minus Indicator */}
                    <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isOpen ? 'bg-blue-50 text-blue-600 rotate-180' : 'bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600'
                    }`}>
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                      >
                        <div className="px-6 pb-6 pt-2 border-t border-slate-100 text-sm text-slate-600 leading-relaxed bg-slate-50/20">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-16 bg-slate-50/50 border border-dashed border-slate-200 rounded-2xl">
              <p className="text-sm text-slate-400 font-bold">No matches found for your filter query.</p>
              <p className="text-xs text-slate-400 mt-1">Try searching with other generic keywords or select another filter tab.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
