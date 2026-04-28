'use client';

import { useState, useEffect } from 'react';
import { Star, Send, Edit, Trash2 } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { SectionHeading } from '@/components/SectionHeading';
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
  const [currentPage, setCurrentPage] = useState(1);
  const testimonialsPerPage = 3;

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
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
              Student Testimonials
            </h1>
            <p className="text-white max-w-2xl mx-auto mb-8">
              Hear from our successful graduates about their experiences at Karyon College
            </p>
            <div className="w-20 h-1 gradient-primary-bg rounded-full mx-auto" />
          </div>
        </div>
      </section>

      {/* Testimonial Form */}
      <section id="testimonial-form" className="py-16 mesh-bg">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-display font-bold gradient-text mb-3">
                Share Your Experience
              </h2>
              <p className="text-white">
                We'd love to hear about your journey at Karyon College
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-8">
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
              </div>
            </div>
        </div>
      </section>

      {/* Student Testimonials - Card Layout */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-3">
              Student Testimonials
            </h2>
            <p className="text-white max-w-2xl mx-auto">
              Hear from our successful graduates
            </p>
            <div className="w-20 h-1 gradient-primary-bg rounded-full mx-auto mt-4" />
          </div>

          {/* Admin-style Testimonial Card */}
          <div className="flex justify-center items-center mt-16 mb-16">
            <div className="max-w-2xl mx-auto p-6 rounded-xl bg-white shadow-lg">
              {/* Card Header with Avatar and Actions */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200">
                    <img 
                      src="/uploads/facilities/user-icon.avif" 
                      alt="Tester 1" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  
                  {/* User Info */}
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Tester 1
                    </h3>
                    <p className="text-gray-600 text-sm">
                      BCA - 2
                    </p>
                  </div>
                </div>
                
                {/* Action Icons */}
                <div className="flex gap-2">
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Edit size={16} className="text-gray-600" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>
              
              {/* Approved Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Approved
                </span>
              </div>
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star
                    key={star}
                    size={16}
                    className={star <= 1 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              
              {/* Testimonial Text */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 leading-relaxed" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                  "Modify the testimonial review description so that the text does not appear in a single long line. Limit each line to approximately 8 words by controlling the width of the text container. Ensure proper word wrapping so that after 8 words, the remaining text automatically moves to the next line. Maintain readability, avoid text overflow, and keep the design responsive across different screen sizes. Use CSS (such as max-width or ch units) or JavaScript if necessary, but do not truncate the content—only wrap it into multiple lines."
                </p>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {testimonials.length === 0 && (
            <div className="text-center py-12">
              <p className="text-white/70">
                No testimonials yet. Be the first to share your experience!
              </p>
            </div>
          )}
        </div>
      </section>

    </PageLayout>
  );
};

export default TestimonialsPage;
