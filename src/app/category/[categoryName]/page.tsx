'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Clock, Users, ArrowRight } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { courseStorage } from '@/utils/courseStorage';

const CategoryCoursesPage = () => {
  const params = useParams();
  const router = useRouter();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryInfo, setCategoryInfo] = useState<any>(null);

  const categoryName = params.categoryName as string;

  // Helper function to get category display info
  const getCategoryDisplayInfo = (category: string) => {
    const categoryMap = {
      'BBA': { title: 'BBA', color: 'bg-blue-100 text-blue-800' },
      'BCA': { title: 'BCA', color: 'bg-green-100 text-green-800' },
      'BSC': { title: 'BSC', color: 'bg-purple-100 text-purple-800' },
      'BCOM': { title: 'BCOM', color: 'bg-orange-100 text-orange-800' },
      'BMLT': { title: 'BMLT', color: 'bg-pink-100 text-pink-800' },
      'DMLT': { title: 'DMLT', color: 'bg-yellow-100 text-yellow-800' },
      'MBA': { title: 'MBA', color: 'bg-blue-100 text-blue-800' },
      'MCA': { title: 'MCA', color: 'bg-green-100 text-green-800' },
      'UPCOMING': { title: 'UPCOMING', color: 'bg-gray-100 text-gray-800' }
    };
    
    return categoryMap[category] || { 
      title: `${category}`, 
      color: 'bg-gray-100 text-gray-800' 
    };
  };

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const coursesData = await courseStorage.getCourses();
        // Filter courses based on category name from URL params
        const filteredCourses = coursesData.filter(
          course => course.category === categoryName
        );
        setCourses(filteredCourses);
        
        // Set category info
        const info = getCategoryDisplayInfo(categoryName);
        setCategoryInfo(info);
      } catch (error) {
        console.error('Error loading courses:', error);
      } finally {
        setLoading(false);
      }
    };
    
    if (categoryName) {
      loadCourses();
    }
  }, [categoryName]);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded mb-8 w-48"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-6 h-full">
                    <div className="w-12 h-12 rounded-xl bg-muted mb-4"></div>
                    <div className="h-6 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded mb-4"></div>
                    <div className="flex gap-4">
                      <div className="h-4 bg-muted rounded w-16"></div>
                      <div className="h-4 bg-muted rounded w-16"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!categoryInfo || courses.length === 0) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-6">No courses found for "{categoryName}" category.</p>
            <Link href="/" className="inline-flex items-center gap-2 gradient-primary-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="min-h-screen">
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
                COURSE CATEGORY
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
              >
                {categoryInfo.title} Programs
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
              >
                Comprehensive {categoryInfo.title.toLowerCase()} programs designed for successful careers
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Back Button */}
        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
        </div>

        {/* Courses Section */}
        <section className="pb-20">
          <div className="container mx-auto px-4">
            <div className="glass-panel rounded-2xl p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold">{categoryInfo.title} Courses</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryInfo.color}`}>
                  {courses.length} {courses.length === 1 ? 'Course' : 'Courses'}
                </span>
              </div>

              {courses.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {courses.map((course, i) => (
                    <ScrollReveal key={course._id} delay={i * 0.1}>
                      <Link href={`/course-details/${course._id || course.id}`}>
                        <motion.div
                          whileHover={{ scale: 1.04, y: -8 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ type: "spring", stiffness: 300 }}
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
                      </Link>
                    </ScrollReveal>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No courses available in this category</p>
                  <p className="text-sm text-muted-foreground mt-1">Check back later for new {categoryInfo.title} courses.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default CategoryCoursesPage;
