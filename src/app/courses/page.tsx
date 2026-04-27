'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Clock, Users, X } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FloatingActions } from '@/components/FloatingActions';
import { courseStorage } from '@/utils/courseStorage';

const CoursesPage = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // Helper function to group courses by category dynamically
  const getGroupedCourses = () => {
    const groupedCourses: Record<string, any[]> = {};
    
    courses.forEach(course => {
      const category = course.category || 'OTHER';
      if (!groupedCourses[category]) {
        groupedCourses[category] = [];
      }
      groupedCourses[category].push(course);
    });
    
    return groupedCourses;
  };

  // Helper function to get category display info
  const getCategoryDisplayInfo = (category: string) => {
    const categoryMap = {
      'BBA': { title: 'BBA', color: 'bg-blue-100 text-blue-800' },
      'BCA': { title: 'BCA', color: 'bg-green-100 text-green-800' },
      'BSC': { title: 'BSC', color: 'bg-purple-100 text-purple-800' },
      'BCOM': { title: 'BCOM', color: 'bg-orange-100 text-orange-800' },
      'BMLT': { title: 'BMLT', color: 'bg-pink-100 text-pink-800' },
      'DMLT': { title: 'DMLT', color: 'bg-yellow-100 text-yellow-800' },
      'UPCOMING': { title: 'UPCOMING', color: 'bg-gray-100 text-gray-800' }
    };
    
    return categoryMap[category] || { 
      title: `${category}`, 
      color: 'bg-gray-100 text-gray-800' 
    };
  };

  const groupedCourses = getGroupedCourses();

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const coursesData = await courseStorage.getCourses();
        setCourses(coursesData);
      } catch (error) {
        console.error('Error loading courses:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadCourses();
  }, []);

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
              COURSES
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
            >
              Our Programs
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              Comprehensive paramedical programs designed for successful healthcare careers
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 mesh-bg">
        <div className="container mx-auto px-4">
          
          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-panel rounded-2xl p-6 h-full">
                  <div className="animate-pulse">
                    <div className="w-12 h-12 rounded-xl bg-muted mb-4"></div>
                    <div className="h-6 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded mb-4"></div>
                    <div className="flex gap-4">
                      <div className="h-4 bg-muted rounded w-16"></div>
                      <div className="h-4 bg-muted rounded w-16"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-16">
              {Object.keys(groupedCourses).map(category => {
                const categoryInfo = getCategoryDisplayInfo(category);
                const categoryCourses = groupedCourses[category];
                return (
                  <div key={category} className="glass-panel rounded-2xl p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-2xl font-display font-bold">{categoryInfo.title}</h2>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryInfo.color}`}>
                        {categoryCourses.length} {categoryCourses.length === 1 ? 'Course' : 'Courses'}
                      </span>
                    </div>

                    {categoryCourses.length > 0 ? (
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categoryCourses.map((course, i) => (
                          <ScrollReveal key={course._id} delay={i * 0.1}>
                            <motion.div
                              whileHover={{ scale: 1.04, y: -8 }}
                              whileTap={{ scale: 0.98 }}
                              transition={{ type: "spring", stiffness: 300 }}
                              onClick={() => setSelected(course)}
                              className="glass-panel rounded-2xl cursor-pointer group h-full overflow-hidden"
                            >
                              {/* Course Image */}
                              <div className="w-full h-40 bg-gray-100 relative overflow-hidden">
                                {course.image ? (
                                  <img 
                                    src={course.image} 
                                    alt={course.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                  />
                                ) : (
                                  <div className="w-full h-full gradient-primary-bg flex items-center justify-center">
                                    <BookOpen size={32} className="text-primary-foreground" />
                                  </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              </div>
                              
                              <div className="p-6">
                                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">{course.name}</h3>
                                <p className="text-sm text-foreground mb-4 line-clamp-2">{course.description}</p>
                                <div className="flex items-center gap-4 text-xs text-foreground">
                                  <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
                                  <span className="flex items-center gap-1"><Users size={12} />{course.seats} Seats</span>
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${categoryInfo.color}`}>
                                    {course.category}
                                  </span>
                                </div>
                              </div>
                            </motion.div>
                          </ScrollReveal>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">No courses available in this category</p>
                        <p className="text-sm text-muted-foreground mt-1">Check back later for new {category} courses.</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Course Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel rounded-2xl p-8 max-w-2xl w-full"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-display font-bold">{selected.name}</h3>
                <button onClick={() => setSelected(null)}>
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-4">
                <div className="w-full h-48 rounded-xl overflow-hidden mb-4">
                  <img 
                    src={selected.image || '/placeholder-course.jpg'} 
                    alt={selected.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-foreground">{selected.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-muted-foreground" />
                    <span>{selected.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-muted-foreground" />
                    <span>{selected.seats} Seats Available</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <FloatingActions />
    </PageLayout>
  );
};

export default CoursesPage;
