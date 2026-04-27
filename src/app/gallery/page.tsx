'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FloatingActions } from '@/components/FloatingActions';
import { galleryStorage } from '@/utils/galleryStorage';

const colors = [
  'from-primary/30 to-secondary/30',
  'from-secondary/30 to-primary/30',
  'from-primary/20 to-accent/20',
];

const GalleryPage = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');
  const [galleryImages, setGalleryImages] = useState<any[]>([]);

  useEffect(() => {
    // Load gallery images from storage
    const loadGalleryImages = async () => {
      if (typeof window !== 'undefined') {
        try {
          const images = await galleryStorage.getGalleryImages();
          setGalleryImages(images);
        } catch (error) {
          console.error('Failed to load gallery images:', error);
        }
      }
    };
    
    loadGalleryImages();
  }, []);

  useEffect(() => {
    // Listen for storage changes to refresh gallery
    const handleStorageChange = async () => {
      try {
        const images = await galleryStorage.getGalleryImages();
        setGalleryImages(images);
      } catch (error) {
        console.error('Failed to refresh gallery images:', error);
      }
    };

    // Custom event for MongoDB updates
    if (typeof window !== 'undefined') {
      window.addEventListener('mongodb-gallery-update', handleStorageChange);
      return () => window.removeEventListener('mongodb-gallery-update', handleStorageChange);
    }
  }, []);

  const categories = ['All', ...Array.from(new Set(galleryImages.map(g => g.category)))];
  const filtered = filter === 'All' ? galleryImages : galleryImages.filter(g => g.category === filter);

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative h-48 md:h-56 overflow-hidden transition-all duration-300 hover:brightness-90" style={{backgroundColor: '#1685a1'}}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 left-8 w-24 h-24 border-4 border-white rounded-full"></div>
          <div className="absolute top-16 right-16 w-16 h-16 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-8 left-1/4 w-12 h-12 border-4 border-white rounded-full"></div>
          <div className="absolute bottom-16 right-1/3 w-16 h-16 border-4 border-white rounded-full"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs md:text-sm font-medium text-white/90 uppercase tracking-widest mb-2"
            >
              GALLERY
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
            >
              Campus Life
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              Explore our vibrant campus life and state-of-the-art facilities
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 mesh-bg">
        <div className="container mx-auto px-4">

          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {categories.map(c => (
              <motion.button
                key={c}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === c ? 'gradient-primary-bg text-primary-foreground' : 'glass-panel text-muted-foreground hover:text-foreground'
                }`}
              >
                {c}
              </motion.button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <ScrollReveal key={img.id} delay={i * 0.05}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.05, zIndex: 10 }}
                    onClick={() => setLightbox(img.id)}
                    className={`relative rounded-xl overflow-hidden cursor-pointer group aspect-[4/3] w-full max-w-[280px] mx-auto ${img.imageUrl ? '' : `bg-gradient-to-br ${colors[i % 3]}`}`}
                  >
                    {img.imageUrl ? (
                      <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-foreground/60 font-display font-bold text-sm">{img.title}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                      <ZoomIn className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            {/* X button on the overlay background */}
            <button 
              onClick={() => setLightbox(null)} 
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-all duration-200 z-50 backdrop-blur-sm"
              title="Close"
            >
              <X size={24} />
            </button>
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25, duration: 0.3 }}
              className="relative max-w-[90vw] max-h-[90vh] w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                {galleryImages.find(g => g.id === lightbox)?.imageUrl ? (
                  <img 
                    src={galleryImages.find(g => g.id === lightbox)?.imageUrl} 
                    alt={galleryImages.find(g => g.id === lightbox)?.title} 
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                ) : (
                  <div className={`w-full max-w-2xl h-96 bg-gradient-to-br ${colors[lightbox % 3]} rounded-2xl flex items-center justify-center shadow-2xl`}>
                    <span className="text-white/80 font-display font-bold text-4xl">
                      {galleryImages.find(g => g.id === lightbox)?.title}
                    </span>
                  </div>
                )}
                {galleryImages.find(g => g.id === lightbox)?.title && (
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                    <p className="text-white font-display font-semibold text-lg">{galleryImages.find(g => g.id === lightbox)?.title}</p>
                    <p className="text-white/70 text-sm">{galleryImages.find(g => g.id === lightbox)?.category}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <FloatingActions />
    </PageLayout>
  );
};

export default GalleryPage;
