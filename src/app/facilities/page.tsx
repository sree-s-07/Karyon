'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, BookOpen, GraduationCap, Monitor, Presentation, Users, X, ZoomIn } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FloatingActions } from '@/components/FloatingActions';
import { facilityStorage } from '@/utils/facilityStorage';

const iconMap: Record<string, React.ElementType> = {
  FlaskConical, BookOpen, GraduationCap, Monitor, Presentation, Users,
};

const FacilitiesPage = () => {
  const [facilitiesData, setFacilitiesData] = useState<any[]>([]);
  const [selectedFacility, setSelectedFacility] = useState<any | null>(null);
  const [modal, setModal] = useState(false);
  const [lightboxFacility, setLightboxFacility] = useState<any | null>(null);

  useEffect(() => {
    // Load facilities from MongoDB
    const loadFacilities = async () => {
      try {
        const facilities = await facilityStorage.getFacilities();
        setFacilitiesData(facilities);
      } catch (error) {
        console.error('Error loading facilities:', error);
        setFacilitiesData([]);
      }
    };
    
    loadFacilities();
  }, []);

  const viewFacility = (facility: any) => {
    setSelectedFacility(facility);
    setModal(true);
  };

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
            FACILITIES
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
          >
            Our Infrastructure
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
          >
            World-class infrastructure for an exceptional learning experience
          </motion.p>
        </motion.div>
      </div>
    </section>

    <section className="py-20 mesh-bg">
      <div className="container mx-auto px-4">
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-300 ${modal ? 'blur-sm' : ''}`}>
          {facilitiesData.map((f, i) => {
            const Icon = iconMap[f.icon] || GraduationCap;
            return (
              <ScrollReveal key={f.id} delay={i * 0.12}>
                  <motion.div
                    whileHover={{ y: -10, scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`glass-panel rounded-2xl overflow-hidden group cursor-pointer h-full ${modal ? 'opacity-50' : ''}`}
                    onClick={() => viewFacility(f)}
                  >
                  <div className="h-48 rounded-2xl overflow-hidden flex items-center justify-center relative">
                    {f.image ? (
                      <div 
                        className="relative w-full h-full cursor-pointer group"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLightboxFacility(f);
                        }}
                      >
                        <img 
                          src={f.image} 
                          alt={f.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors flex items-center justify-center">
                          <ZoomIn className="text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full gradient-primary-bg flex items-center justify-center relative overflow-hidden">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                          className="absolute w-40 h-40 border border-primary-foreground/10 rounded-full"
                        />
                        <Icon size={56} className="text-primary-foreground relative z-10 group-hover:scale-110 transition-transform" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-xl mb-2">{f.name}</h3>
                    <p className="text-sm text-muted-foreground">{f.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
    
    {/* Image Lightbox with Details */}
    <AnimatePresence>
      {lightboxFacility && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setLightboxFacility(null)}
        >
          {/* X button on the overlay background */}
          <button 
            onClick={() => setLightboxFacility(null)} 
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
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col lg:flex-row gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Section */}
            <div className="flex-1 flex items-center justify-center">
              {lightboxFacility.image ? (
                <img 
                  src={lightboxFacility.image} 
                  alt={lightboxFacility.name} 
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
              ) : (
                <div className="w-full max-w-md h-96 gradient-primary-bg rounded-2xl flex items-center justify-center shadow-2xl">
                  {(() => {
                    const Icon = iconMap[lightboxFacility.icon] || GraduationCap;
                    return <Icon size={80} className="text-primary-foreground" />;
                  })()}
                </div>
              )}
            </div>
            
            {/* Details Section */}
            <div className="lg:w-96 flex flex-col justify-center text-white p-6">
              <h2 className="text-3xl font-display font-bold mb-4">{lightboxFacility.name}</h2>
              <p className="text-lg text-white/90 mb-6 leading-relaxed">{lightboxFacility.description}</p>
              
              <div className="space-y-3 border-t border-white/20 pt-4">
                <div>
                  <h4 className="text-sm font-medium text-white/60 mb-1">Added Date</h4>
                  <p className="font-semibold text-white/90">{lightboxFacility.addedDate}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    
    {/* Facility Details Modal */}
    <AnimatePresence>
      {modal && selectedFacility && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80"
          onClick={() => setModal(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">Facility Details</h2>
              <button 
                onClick={() => setModal(false)} 
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">{selectedFacility.name}</h3>
                <p className="text-muted-foreground">{selectedFacility.description}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-1">Added Date</h4>
                <p className="font-semibold">{selectedFacility.addedDate}</p>
              </div>
            </div>
            
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setModal(false)}
                className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    <FloatingActions />
  </PageLayout>
  );
};

export default FacilitiesPage;
