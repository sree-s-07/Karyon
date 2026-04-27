'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Send } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { SectionHeading } from '@/components/SectionHeading';
import { ScrollReveal } from '@/components/ScrollReveal';
import { toast } from 'sonner';

const TestimonialsPage = () => {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [form, setForm] = useState({ 
    name: '', 
    course: '', 
    year: '', 
    text: '', 
    image: '', 
    rating: 5 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch('/api/testimonials');
        if (response.ok) {
          const testimonialsData = await response.json();
          setTestimonials(testimonialsData);
        } else {
          console.error('Failed to fetch testimonials');
        }
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.name || !form.course || !form.year || !form.text) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        toast.success('Testimonial submitted successfully! It will be visible after approval.');
        setForm({ name: '', course: '', year: '', text: '', image: '', rating: 5 });
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to submit testimonial');
      }
    } catch (error) {
      console.error('Error submitting testimonial:', error);
      toast.error('Failed to submit testimonial');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-white">Loading...</div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                Student Testimonials
              </h1>
              <p className="text-white max-w-2xl mx-auto mb-8">
                Hear from our successful graduates about their experiences at Karyon College
              </p>
              <div className="w-20 h-1 gradient-primary-bg rounded-full mx-auto" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonial Form */}
      <section className="py-16 mesh-bg">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text mb-3">
                  Share Your Experience
                </h2>
                <p className="text-white">
                  We'd love to hear about your journey at Karyon College
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-panel rounded-2xl p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Student Name *"
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm"
                    required
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      value={form.course}
                      onChange={e => setForm(p => ({ ...p, course: e.target.value }))}
                      placeholder="Course *"
                      className="px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm"
                      required
                    />
                    <input
                      value={form.year}
                      onChange={e => setForm(p => ({ ...p, year: e.target.value }))}
                      placeholder="Year *"
                      className="px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm"
                      required
                    />
                  </div>

                  <input
                    value={form.image}
                    onChange={e => setForm(p => ({ ...p, image: e.target.value }))}
                    placeholder="Image URL (optional)"
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm"
                  />

                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium">Rating:</label>
                    <select
                      value={form.rating}
                      onChange={e => setForm(p => ({ ...p, rating: parseInt(e.target.value) }))}
                      className="px-3 py-2 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm"
                    >
                      <option value={1}>1 Star</option>
                      <option value={2}>2 Stars</option>
                      <option value={3}>3 Stars</option>
                      <option value={4}>4 Stars</option>
                      <option value={5}>5 Stars</option>
                    </select>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star
                          key={star}
                          size={16}
                          className={star <= form.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>

                  <textarea
                    value={form.text}
                    onChange={e => setForm(p => ({ ...p, text: e.target.value }))}
                    placeholder="Your testimonial *"
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:border-primary outline-none text-sm resize-none"
                    required
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gradient-primary-bg text-primary-foreground py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    <Send size={16} />
                    {isSubmitting ? 'Submitting...' : 'Submit Testimonial'}
                  </button>
                </form>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Approved Testimonials Display */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-3">
              What Our Students Say
            </h2>
            <p className="text-white max-w-2xl mx-auto">
              Real experiences from our alumni
            </p>
            <div className="w-20 h-1 gradient-primary-bg rounded-full mx-auto mt-4" />
          </div>

          {testimonials.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-white">No approved testimonials yet. Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <ScrollReveal key={testimonial._id} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -5 }}
                    className="glass-panel rounded-2xl p-6 h-full"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        {testimonial.image ? (
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name} 
                            className="w-full h-full object-cover" 
                          />
                        ) : (
                          <div className="w-full h-full gradient-primary-bg flex items-center justify-center text-primary-foreground font-bold">
                            {testimonial.avatar || testimonial.name.split(' ').map(w => w[0]).join('')}
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.course} · {testimonial.year}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              size={14}
                              className={star <= (testimonial.rating || 5) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground italic leading-relaxed">
                      "{testimonial.text}"
                    </p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default TestimonialsPage;
