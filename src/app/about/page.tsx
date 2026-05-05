//                   {collegeInfo.description}
//                 </p>
//                 <p className="text-foreground">
//                   We are committed to providing quality education in paramedical sciences, 
//                   equipping students with the knowledge and skills needed to excel in their careers.
//                 </p>
//               </div>

//               <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//                 {[
//                   { icon: GraduationCap, title: "Expert Faculty", description: "Experienced educators dedicated to your success" },
//                   { icon: Award, title: "Certified Programs", description: "Recognized qualifications and certifications" },
//                   { icon: Users, title: "Small Classes", description: "Personalized attention for every student" },
//                   { icon: BookOpen, title: "Comprehensive Curriculum", description: "Up-to-date course materials and methods" }
//                 ].map((feature, i) => (
//                   <ScrollReveal key={feature.title} delay={i * 0.1}>
//                     <div className="glass-panel rounded-2xl p-6 text-center">
//                       <div className="w-12 h-12 rounded-xl gradient-primary-bg flex items-center justify-center mx-auto mb-4">
//                         <feature.icon size={24} className="text-primary-foreground" />
//                       </div>
//                       <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
//                       <p className="text-sm text-foreground">{feature.description}</p>
//                     </div>
//                   </ScrollReveal>
//                 ))}
//               </div>

//               <div className="glass-panel rounded-2xl p-8">
//                 <h2 className="text-2xl font-bold mb-4">Our History</h2>
//                 <p className="text-foreground mb-4">
//                   Established in {collegeInfo.established}, Karyon College has been a leader in 
//                   paramedical education for over two decades.
//                 </p>
//                 <p className="text-foreground">
//                   We have successfully trained hundreds of students who are now working in 
//                   prestigious healthcare institutions across the country.
//                 </p>
//               </div>
//             </div>
//           </ScrollReveal>
//         </div>
//       </div>
//       <FloatingActions />
//     </PageLayout>
//   );
// };

// export default AboutPage;
'use client';

import { useState } from 'react';
import Image from 'next/image';
import PageLayout from '@/components/PageLayout';
import { FloatingActions } from '@/components/FloatingActions';
import { SectionHeading } from '@/components/SectionHeading';
import { ScrollReveal } from '@/components/ScrollReveal';
import { GraduationCap, Award, Users, BookOpen, X } from 'lucide-react';
import { collegeInfo } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

const AboutPage = () => {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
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
              ABOUT US
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
            >
              Karyon College
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              Excellence in Paramedical Education Since {collegeInfo.established}
            </motion.p>
          </motion.div>
        </div>
      </section>

      <div className="py-20">
        <div className="container mx-auto px-4">

          <ScrollReveal>
            <div className="max-w-5xl mx-auto">
              <div className="glass-panel rounded-2xl p-8 mb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                    <p className="text-foreground mb-6 leading-8">
                      {collegeInfo.description}
                    </p>
                    <p className="text-foreground leading-8">
                      We are committed to providing quality education in paramedical
                      sciences, equipping students with the knowledge and skills
                      needed to excel in their careers.
                    </p>
                  </div>

                  <div className="relative w-full h-[260px] md:h-[320px] overflow-hidden rounded-2xl shadow-lg">
                    <Image
                      src="/images/Scholarship.jpg"
                      alt="Our Mission"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {[
                  {
                    icon: GraduationCap,
                    title: 'Expert Faculty',
                    description:
                      'Experienced educators dedicated to your success',
                  },
                  {
                    icon: Award,
                    title: 'Certified Programs',
                    description:
                      'Recognized qualifications and certifications',
                  },
                  {
                    icon: Users,
                    title: 'Small Classes',
                    description:
                      'Personalized attention for every student',
                  },
                  {
                    icon: BookOpen,
                    title: 'Comprehensive Curriculum',
                    description:
                      'Up-to-date course materials and methods',
                  },
                ].map((feature, i) => (
                  <ScrollReveal key={feature.title} delay={i * 0.1}>
                    <div className="glass-panel rounded-2xl p-6 text-center h-full">
                      <div className="w-12 h-12 rounded-xl gradient-primary-bg flex items-center justify-center mx-auto mb-4">
                        <feature.icon
                          size={24}
                          className="text-primary-foreground"
                        />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                      <p className="text-sm text-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <div className="glass-panel rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4">Our History</h2>
                <p className="text-foreground mb-4 leading-8">
                  Established in {collegeInfo.established}, Karyon College has been a
                  leader in paramedical education for over two decades.
                </p>
                <p className="text-foreground leading-8">
                  We have successfully trained hundreds of students who are now
                  working in prestigious healthcare institutions across the country.
                </p>
              </div>

              <ScrollReveal delay={0.2}>
                <div className="mb-12 mt-12">
                  <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-8 text-center">Our College</h2>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                      { image: 'College1.jpeg', title: 'Main Building' },
                      { image: 'College2.jpeg', title: 'Laboratories' },
                      { image: 'College3.jpeg', title: 'Classrooms' },
                      { image: 'College4.jpeg', title: 'Library' }
                    ].map((college, i) => (
                      <ScrollReveal key={college.title} delay={i * 0.1}>
                        <motion.div
                          whileHover={{ scale: 1.02, y: -5 }}
                          transition={{ duration: 0.3 }}
                          className="glass-panel rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                          onClick={() => setLightboxImage(`/images/${college.image}`)}
                        >
                          <div className="relative w-full h-48 overflow-hidden">
                            <Image
                              src={`/images/${college.image}`}
                              alt={college.title}
                              fill
                              className="object-cover transition-transform duration-300 hover:scale-110"
                            />
                          </div>
                        </motion.div>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Lightbox for College Images */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] w-full h-full"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                <X size={24} className="text-white" />
              </button>
              
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={lightboxImage}
                  alt="College building"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <FloatingActions />
    </PageLayout>
  );
};

export default AboutPage;