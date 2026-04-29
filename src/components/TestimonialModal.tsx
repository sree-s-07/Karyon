'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star } from 'lucide-react';
import { toast } from 'sonner';

interface TestimonialModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const TestimonialModal = ({ isOpen, onClose, onSuccess }: TestimonialModalProps) => {
  const [form, setForm] = useState({ 
    name: '', 
    course: '', 
    year: '', 
    text: '', 
    image: null as File | null, 
    rating: 5 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const save = async () => {
    // Validate required fields
    if (!form.name.trim() || !form.course.trim() || !form.year.trim() || !form.text.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      let imageUrl = '';
      
      // Upload image if provided, otherwise use default
      if (form.image) {
        console.log('Uploading image:', form.image.name);
        const uploadFormData = new FormData();
        uploadFormData.append('file', form.image);
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: uploadFormData,
        });
        
        if (uploadResponse.ok) {
          const uploadResult = await uploadResponse.json();
          imageUrl = uploadResult.imageUrl;
          console.log('Image uploaded successfully:', imageUrl);
        } else {
          const uploadError = await uploadResponse.json();
          console.error('Image upload failed:', uploadError);
          toast.error('Failed to upload image. Please try again.');
          return;
        }
      } else {
        // Use default user.png if no image selected
        imageUrl = '/uploads/facilities/user.png';
        console.log('Using default image:', imageUrl);
      }
      
      // Prepare testimonial payload
      const payload = {
        name: form.name.trim(),
        course: form.course.trim(),
        year: form.year.trim(),
        text: form.text.trim(),
        image: imageUrl,
        rating: form.rating,
        avatar: form.name.split(' ').map(w => w[0]).join(''),
        status: 'pending'
      };
      
      console.log('Submitting testimonial with payload:', payload);
      
      // Submit testimonial
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      console.log('API Response status:', response.status);
      console.log('API Response ok:', response.ok);
      
      if (response.ok) {
        const result = await response.json();
        console.log('API Response data:', result);
        toast.success('Testimonial submitted successfully! It will be visible after approval.');
        setForm({ name: '', course: '', year: '', text: '', image: null, rating: 5 });
        onClose();
        onSuccess();
      } else {
        const errorData = await response.json();
        console.error('API Error response:', errorData);
        toast.error(errorData.error || 'Failed to submit testimonial');
      }
    } catch (error) {
      console.error('Network error submitting testimonial:', error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: string, value: string | number | File | null) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    handleInputChange('image', file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80" 
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.8 }} 
            animate={{ scale: 1 }} 
            exit={{ scale: 0.8 }} 
            onClick={e => e.stopPropagation()} 
            className="glass-panel rounded-3xl p-6 max-w-lg w-full max-h-[90vh]"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-display font-bold">Submit Your Testimonial</h3>
              <button onClick={onClose} className="p-1 rounded-lg hover:bg-muted transition-colors"><X size={20} /></button>
            </div>
            
            <div className="space-y-3">
              {/* Row 1: Name (full width) */}
              <input 
                value={form.name} 
                onChange={e => handleInputChange('name', e.target.value)} 
                placeholder="Student Name *" 
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm" 
                required
              />
              
              {/* Row 2: Course + Year (side by side) */}
              <div className="grid grid-cols-2 gap-3">
                <input 
                  value={form.course} 
                  onChange={e => handleInputChange('course', e.target.value)} 
                  placeholder="Course *" 
                  className="px-3 py-2.5 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm" 
                  required
                />
                <input 
                  value={form.year} 
                  onChange={e => handleInputChange('year', e.target.value)} 
                  placeholder="Year *" 
                  className="px-3 py-2.5 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm" 
                  required
                />
              </div>
              
              {/* Row 3: Image Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Image (optional)</label>
                <input 
                  type="file" 
                  onChange={handleFileChange} 
                  accept="image/*"
                  className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm file:mr-4 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 cursor-pointer" 
                />
                {form.image && (
                  <p className="text-xs text-muted-foreground">
                    Selected: {form.image.name}
                  </p>
                )}
              </div>
              
              {/* Row 4: Rating */}
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium min-w-fit">Rating:</label>
                <select 
                  value={form.rating} 
                  onChange={e => handleInputChange('rating', parseInt(e.target.value))} 
                  className="px-3 py-2 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm"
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
              
              {/* Row 5: Feedback textarea */}
              <textarea 
                value={form.text} 
                onChange={e => handleInputChange('text', e.target.value)} 
                placeholder="Your Testimonial *" 
                rows={5} 
                className="w-full px-3 py-2.5 rounded-lg bg-muted border border-border focus:border-primary outline-none text-sm resize-none" 
                required
              />
              
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={save} 
                  disabled={isSubmitting}
                  className="flex-1 gradient-primary-bg text-primary-foreground py-2.5 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting...
                    </span>
                  ) : (
                    'Submit Testimonial'
                  )}
                </button>
                <button 
                  type="button"
                  onClick={onClose} 
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-lg border border-border hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TestimonialModal;
