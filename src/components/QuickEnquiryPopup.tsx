'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Mail, MessageSquare } from 'lucide-react';

interface QuickEnquiryPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuickEnquiryPopup = ({ isOpen, onClose }: QuickEnquiryPopupProps) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message || 'Quick enquiry from navbar popup',
          source: 'popup'
        }),
      });

      if (response.ok) {
        console.log('Enquiry submitted:', formData);
        setFormData({ name: '', email: '', message: '' });
        setShowSuccess(true);
        setTimeout(() => {
          setShowSuccess(false);
          onClose();
        }, 2000);
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to submit enquiry. Please try again.');
      }
    } catch (error) {
      console.error('Failed to submit enquiry:', error);
      alert('Failed to submit enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onClose]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={e => e.stopPropagation()}
            className="bg-background rounded-2xl p-6 max-w-md w-full shadow-2xl border glass-panel"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold font-display mb-1 quick-enquiry-heading">Quick Enquiry</h3>
                <p className="text-xs text-muted-foreground">We'll respond within 24 hours</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-primary/10 transition-all duration-200 hover:scale-110"
              >
                <X size={20} className="text-muted-foreground" />
              </button>
            </div>
            
            {!showSuccess ? (
              <>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  Get in touch with us for more information about our courses and admission process.
                </p>
                
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-semibold text-foreground">
                      <User size={16} className="mr-2 text-primary" />
                      Name
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground bg-background transition-all duration-200 hover:border-primary/50"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-semibold text-foreground">
                      <Mail size={16} className="mr-2 text-primary" />
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground bg-background transition-all duration-200 hover:border-primary/50"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="flex items-center text-sm font-semibold text-foreground">
                      <MessageSquare size={16} className="mr-2 text-primary" />
                      Message <span className="ml-2 text-xs text-muted-foreground font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-3 py-2 border-2 border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-foreground placeholder-muted-foreground bg-background resize-none transition-all duration-200 hover:border-primary/50"
                        placeholder="Tell us what you're interested in..."
                      />
                    </div>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gradient-primary-bg text-primary-foreground py-3 rounded-xl font-bold hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary-foreground" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      'Send Enquiry'
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-16 h-16 rounded-full gradient-primary-bg flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <MessageSquare size={32} className="text-primary-foreground" />
                </motion.div>
                <h4 className="text-xl font-bold mb-3 gradient-text">Thank You!</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Your enquiry has been submitted successfully. We'll get back to you soon!
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
