import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'install' | 'repair' | 'cleaning' | 'commercial' | 'before-after';
  desc: string;
  imageUrl: string;
  beforeUrl?: string; // For before-after comparison slider
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'install' | 'repair' | 'cleaning' | 'commercial' | 'before-after'>('all');

  const categories: { label: string; value: 'all' | 'install' | 'repair' | 'cleaning' | 'commercial' | 'before-after' }[] = [
    { label: 'All Projects', value: 'all' },
    { label: 'AC Installations', value: 'install' },
    { label: 'Repairs & Fixes', value: 'repair' },
    { label: 'AC Deep Jet Wash', value: 'cleaning' },
    { label: 'Commercial HVAC', value: 'commercial' },
    { label: 'Before / After', value: 'before-after' }
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      title: 'Premium Daikin Split AC Installation',
      category: 'install',
      desc: 'Flawless copper conduit layout and perfect indoor-outdoor positioning for a residential flat in Baner.',
      imageUrl: '/AC 1.jpg'
    },
    {
      id: 'gal-2',
      title: 'Inverter AC electronic PCB repair',
      category: 'repair',
      desc: 'Chip-level circuit diagnosis and power line capacitor replacement completed at our Shivajinagar workshop.',
      imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'gal-3',
      title: 'High-Pressure AC Deep Jet Wash',
      category: 'cleaning',
      desc: 'Complete wash using protective waterproof jacket and eco-friendly soap flush for maximum cooling output.',
      imageUrl: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'gal-4',
      title: 'Commercial Cassette AC Installation',
      category: 'commercial',
      desc: 'Multi-tonnage cassette air distribution system fitted at a premium corporate showroom in Kharadi.',
      imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'gal-5',
      title: 'Before & After: Evaporator Coil Wash',
      category: 'before-after',
      desc: 'Removal of thick mold and soot buildup from inner evaporator fins, boosting airflow by 45%.',
      imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600',
      beforeUrl: 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'gal-6',
      title: 'VRF Central HVAC System Maintenance',
      category: 'commercial',
      desc: 'Full diagnostic checkout, pressure balancing, and electrical compliance test on a multi-split VRV system in Hinjewadi.',
      imageUrl: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const filteredItems = galleryItems.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section className="py-20 bg-slate-300 border-y border-slate-400/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            Work Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our AC Repair & Installation Work Gallery
          </h2>
          <p className="text-base sm:text-lg text-slate-500">
            See real snapshots of doorstep repairs, cassette fittings, deep jet-wash services, and complex corporate HVAC system cleanups completed in Pune.
          </p>
        </div>

        {/* Categories filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                activeCategory === cat.value
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/15'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group flex flex-col bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Images */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  {item.category === 'before-after' && item.beforeUrl ? (
                    /* Slider comparison mock or simple side-by-side presentation */
                    <div className="grid grid-cols-2 h-full">
                      <div className="relative overflow-hidden h-full">
                        <img
                          src={item.beforeUrl}
                          alt="Before AC cleaning"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover filter brightness-90 border-r border-white/50"
                        />
                        <span className="absolute bottom-3 left-3 bg-red-600/90 text-[10px] font-black uppercase text-white px-2 py-0.5 rounded">
                          Dirty
                        </span>
                      </div>
                      <div className="relative overflow-hidden h-full">
                        <img
                          src={item.imageUrl}
                          alt="After AC cleaning"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover filter brightness-100"
                        />
                        <span className="absolute bottom-3 left-3 bg-emerald-600/90 text-[10px] font-black uppercase text-white px-2 py-0.5 rounded">
                          Clean
                        </span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                    />
                  )}
                  {/* Category overlay label */}
                  <span className="absolute top-4 left-4 text-[9px] font-bold uppercase bg-slate-900/80 text-white px-2.5 py-1 rounded border border-slate-800">
                    {item.category.toUpperCase()}
                  </span>
                </div>

                {/* Info Text */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
