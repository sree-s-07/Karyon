'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Clock, Users, BookOpen, Check } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { courseStorage, type Course } from '@/utils/courseStorage';

const CourseDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);

  const courseId = params.id as string;

  useEffect(() => {
    const loadCourse = async () => {
      try {
        const courseData = await courseStorage.getCourse(courseId);
        setCourse(courseData);
      } catch (error) {
        console.error('Error loading course:', error);
      } finally {
        setLoading(false);
      }
    };

    if (courseId) {
      loadCourse();
    }
  }, [courseId]);

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded mb-8 w-48"></div>
              <div className="max-w-2xl mx-auto space-y-8">
                <div className="aspect-video bg-muted rounded-2xl"></div>
                <div className="space-y-6">
                  <div className="h-8 bg-muted rounded w-3/4"></div>
                  <div className="h-6 bg-muted rounded w-1/2"></div>
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-full"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    );
  }

  if (!course) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <p className="text-muted-foreground mb-6">The course you're looking for doesn't exist.</p>
            <Link href="/courses" className="inline-flex items-center gap-2 gradient-primary-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold">
              <ArrowLeft size={18} />
              Back to Courses
            </Link>
          </div>
        </div>
      </PageLayout>
    );
  }

  const isCourseOpen = course.status !== 'closed';
  const hasSeats = course.seats && course.seats > 0;

  return (
    <PageLayout>
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>

          <ScrollReveal>
            <div className="max-w-2xl mx-auto space-y-8">
              {/* Course Image at Top */}
              <div className="aspect-video bg-gray-100 rounded-2xl overflow-hidden">
                {course.image ? (
                  <img 
                    src={course.image} 
                    alt={course.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full gradient-primary-bg flex items-center justify-center">
                    <BookOpen size={64} className="text-primary-foreground" />
                  </div>
                )}
              </div>

              {/* Course Details Below Image */}
              <div className="space-y-6">
                {/* Course Title and Category */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      {course.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      isCourseOpen && hasSeats 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {isCourseOpen && hasSeats ? 'Open' : 'Closed'}
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">{course.name}</h1>
                  
                  {/* Key Info */}
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{course.seats || 0} Seats Available</span>
                    </div>
                  </div>
                </div>

                {/* Price */}
                {course.price && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-3xl font-bold text-primary">₹{course.price.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">Course Fee</div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <h2 className="text-xl font-semibold mb-3">Course Description</h2>
                  <p className="text-muted-foreground leading-relaxed">{course.description}</p>
                </div>

                {/* Instructor Info */}
                {course.instructor && (
                  <div>
                    <h2 className="text-xl font-semibold mb-3">Instructor</h2>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full gradient-primary-bg flex items-center justify-center">
                        <span className="text-primary-foreground font-bold">
                          {course.instructor.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium">{course.instructor}</div>
                        <div className="text-sm text-muted-foreground">Course Instructor</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Course Features */}
                <div>
                  <h2 className="text-xl font-semibold mb-3">What You'll Learn</h2>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-green-500" />
                      <span>Comprehensive curriculum with hands-on training</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-green-500" />
                      <span>Industry-relevant skills and knowledge</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-green-500" />
                      <span>Expert faculty guidance</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Check size={16} className="text-green-500" />
                      <span>Certification upon completion</span>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="border-t border-border pt-6">
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Category</div>
                      <div className="font-medium">{course.category}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageLayout>
  );
};

export default CourseDetailsPage;
