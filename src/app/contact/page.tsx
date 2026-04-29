'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import PageLayout from '@/components/PageLayout';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { FloatingActions } from '@/components/FloatingActions';
import MapSection from '@/components/MapSection';
import { contentStorage } from '@/utils/contentStorage';
import { toast } from 'sonner';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [content, setContent] = useState({
    phone: '',
    email: '',
    address: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load content from MongoDB
    const loadContent = async () => {
      try {
        const contentData = await contentStorage.getContent();
        setContent({
          phone: contentData.phone || '',
          email: contentData.email || '',
          address: contentData.address || ''
        });
      } catch (error) {
        console.error('Error loading content:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadContent();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...form, source: 'contact' }),
      });

      if (response.ok) {
        toast.success('Message sent successfully! We will contact you soon.');
        setForm({ name: '', email: '', phone: '', message: '' });
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to send message');
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading contact information...</p>
          </div>
        </div>
      </PageLayout>
    );
  }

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
              CONTACT US
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-4xl font-bold text-white mb-2 leading-tight"
            >
              Get In Touch
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              Reach out to us for any queries or information about our programs
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 mesh-bg">
        <div className="container mx-auto px-4">

          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Info */}
            <div className="space-y-6">
              {[
                { icon: Phone, label: "Phone", value: content.phone, href: `tel:${content.phone}` },
                { icon: Mail, label: "Email", value: content.email, href: `mailto:${content.email}` },
                { icon: MapPin, label: "Address", value: content.address },
              ].map((c, i) => (
                <ScrollReveal key={c.label} delay={i * 0.1} direction="left">
                  <motion.div whileHover={{ x: 5 }} className="glass-panel rounded-2xl p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-primary-bg flex items-center justify-center shrink-0">
                      <c.icon size={22} className="text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{c.label}</p>
                      {c.href ? (
                        <a href={c.href} className="font-semibold hover:text-primary transition-colors">{c.value}</a>
                      ) : (
                        <p className="font-semibold">{c.value}</p>
                      )}
                    </div>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>

            {/* Form */}
            <ScrollReveal direction="right">
              <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-8">
                <h3 className="font-display font-bold text-xl mb-6 gradient-text">Send us a Message</h3>
                <div className="space-y-4">
                  {[
                    { name: 'name', type: 'text', placeholder: 'Your Name', required: true },
                    { name: 'email', type: 'email', placeholder: 'Your Email', required: true },
                    { name: 'phone', type: 'tel', placeholder: 'Phone Number', required: false, maxLength: 10 },
                  ].map(f => (
                    <input
                      key={f.name}
                      type={f.type}
                      placeholder={f.placeholder}
                      required={f.required}
                      maxLength={f.maxLength}
                      value={form[f.name as keyof typeof form]}
                      onChange={(e) => {
                        if (f.name === 'phone') {
                          // Only allow numbers and limit to 10 digits
                          const value = e.target.value.replace(/\D/g, '').slice(0, 10);
                          setForm(prev => ({ ...prev, [f.name]: value }));
                        } else {
                          setForm(prev => ({ ...prev, [f.name]: e.target.value }));
                        }
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors"
                    />
                  ))}
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors resize-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full gradient-primary-bg text-primary-foreground py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <Send size={18} /> Send Message
                  </motion.button>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="py-16 mesh-bg">
        <div className="mx-auto max-w-6xl px-4">
          <ScrollReveal delay={0.3} direction="up">
            <MapSection 
              location="KARYON GROUP OF INSTITUTION, Chandan Nagar, Pune, Maharashtra"
              coordinates="22.0621138,78.9374201"
              height="h-[450px]"
              className="w-full rounded-xl overflow-hidden shadow-lg"
            />
          </ScrollReveal>
        </div>
      </section>

      <FloatingActions />
    </PageLayout>
  );
};

export default ContactPage;
