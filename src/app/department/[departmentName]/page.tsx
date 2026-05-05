'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone, MapPin, Building, BookOpen, Clock, Users, ArrowRight, Check } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { courseStorage } from '@/utils/courseStorage';

const DepartmentPage = () => {
  const params = useParams();
  const router = useRouter();
  const [sections, setSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [departmentInfo, setDepartmentInfo] = useState<any>(null);

  const departmentName = params.departmentName as string;

  // Department data structure
  const departmentsData = {
    paramedical: {
      name: 'Paramedical Science',
      email: 'karyoncwa07@gmail.com',
      contact: '6262586862, 8989115868',
      campusArea: '4 Acres',
      address: 'Hill side homes, Khajri ring road, Near new RTO office, Manegaon, Dungariya, Chhindwara - 480001',
      facilities: [
        'Histology lab, Hematology lab, Cytology lab, Clinical pathology lab',
        'Separate Toilet with washrooms',
        'Drinking water area',
        'Library (1300 books)',
        'Transportation',
        'Digital library',
        'Smart classrooms (audio/video)',
        'LED projector room',
        'CCTV',
        'Parking',
        'Playground',
        'Prayer courtyard',
        'Cafeteria',
        'Govt. Hospital Training',
        'Personality development classes'
      ],
      color: 'bg-blue-100 text-blue-800',
      sections: ['BMLT', 'DMLT', 'UPCOMING'] // These will be filtered based on actual courses
    },
    degree: {
      name: 'Degree College',
      email: 'karyoncwa07@gmail.com',
      contact: '8989115868, 6262586862',
      campusArea: '152024 sq.ft.',
      address: 'Hill side homes, Khajri Ring road, Near new RTO office, Manegaon, Dungariya, Chhindwara - 480001',
      facilities: [
        'Zoology, Physics, Chemistry, Microbiology/Biotech labs',
        'Separate Toilet & washrooms',
        'Drinking water',
        'Library (2120 books)',
        'Transportation',
        'Smart classrooms',
        'Digital library',
        'LED projector',
        'CCTV',
        'Parking',
        'Computer room',
        'Playground',
        'Prayer courtyard',
        'Cafeteria'
      ],
      color: 'bg-green-100 text-green-800',
      sections: ['MBA', 'MCA'] // These will be filtered based on actual courses
    }
  };

  useEffect(() => {
    const loadDepartmentData = async () => {
      try {
        const deptData = departmentsData[departmentName as keyof typeof departmentsData];
        
        if (!deptData) {
          setLoading(false);
          return;
        }

        // Load sections from API
        const response = await fetch('/api/sections');
        if (response.ok) {
          const sectionsData = await response.json();
          
          // Filter sections that belong to this department
          const departmentSections = sectionsData.filter(section => 
            section.department === deptData.name
          );

          setSections(departmentSections);
          setDepartmentInfo(deptData);
        }
      } catch (error) {
        console.error('Error loading department data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    if (departmentName) {
      loadDepartmentData();
    }
  }, [departmentName]);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded mb-8 w-48"></div>
              <div className="h-64 bg-muted rounded mb-8"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="glass-panel rounded-2xl p-6 h-full">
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

  if (!departmentInfo) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Department Not Found</h1>
            <p className="text-muted-foreground mb-6">No department found for "{departmentName}".</p>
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
                DEPARTMENT
              </motion.p>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
              >
                {departmentInfo.name}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
              >
                Excellence in education with state-of-the-art facilities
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

        {/* Sections Section */}
        <section className="pb-12">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="glass-panel rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-display font-bold">Available Courses</h2>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${departmentInfo.color}`}>
                    {sections.length} {sections.length === 1 ? 'Course' : 'Courses'}
                  </span>
                </div>

                {sections.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sections.map((section, i) => (
                      <ScrollReveal key={section._id} delay={i * 0.1}>
                        <Link href={`/category/${section.name}`}>
                          <motion.div
                            whileHover={{ scale: 1.04, y: -8 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="glass-panel rounded-2xl cursor-pointer group h-full overflow-hidden"
                          >
                            {/* Section Image */}
                            <div className="w-full h-40 bg-gray-100 relative overflow-hidden">
                              {section.backgroundImage ? (
                                <>
                                  <div 
                                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                                    style={{ backgroundImage: `url(${section.backgroundImage})` }}
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </>
                              ) : (
                                <div className="w-full h-full gradient-primary-bg flex items-center justify-center">
                                  <div 
                                    className="w-16 h-16 rounded-full flex items-center justify-center"
                                    style={{ backgroundColor: section.color }}
                                  >
                                    <BookOpen size={24} className="text-white" />
                                  </div>
                                </div>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>
                            
                            <div className="p-6">
                              <h3 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">{section.name}</h3>
                              <p className="text-sm text-foreground mb-4">Explore {section.title} programs</p>
                              <div className="flex items-center justify-between text-xs text-foreground">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${departmentInfo.color}`}>
                                  {section.name}
                                </span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                              </div>
                            </div>
                          </motion.div>
                        </Link>
                      </ScrollReveal>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No sections available in this department</p>
                    <p className="text-sm text-muted-foreground mt-1">Check back later for new sections.</p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Department Information Section */}
        <section className="pb-20">
          <div className="container mx-auto px-4">
            <ScrollReveal>
              <div className="glass-panel rounded-2xl p-8">
                <h2 className="text-2xl font-display font-bold mb-6">Department Information</h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg mb-3">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Mail size={18} className="text-primary" />
                        <a 
                          href={`mailto:${departmentInfo.email}`}
                          className="text-sm text-primary hover:underline transition-colors"
                        >
                          {departmentInfo.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone size={18} className="text-primary" />
                        <div className="flex flex-wrap gap-2">
                          {departmentInfo.contact.split(',').map((phone: string, index: number) => (
                            <a
                              key={index}
                              href={`tel:${phone.trim()}`}
                              className="text-sm text-primary hover:underline transition-colors"
                            >
                              {phone.trim()}
                            </a>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-primary" />
                        <span className="text-sm">{departmentInfo.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Building size={18} className="text-primary" />
                        <span className="text-sm">Campus Area: {departmentInfo.campusArea}</span>
                      </div>
                    </div>
                  </div>

                  {/* Facilities */}
                  <div className="md:col-span-2 lg:col-span-2">
                    <h3 className="font-semibold text-lg mb-3">Facilities</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      {departmentInfo.facilities.map((facility: string, index: number) => (
                        <div key={index} className="flex items-start gap-2">
                          <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{facility}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default DepartmentPage;
