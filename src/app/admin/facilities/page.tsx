'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, X, Upload } from 'lucide-react';
import { AdminLayout } from '@/components/AdminLayout';
import { facilityStorage } from '@/utils/facilityStorage';
import { toast } from 'sonner';

const AdminFacilities = () => {
  const [items, setItems] = useState<any[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: any | null }>({ open: false, editing: null });
  const [form, setForm] = useState({ name: '', description: '', image: '', icon: 'GraduationCap' });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load facilities from MongoDB
    const loadFacilities = async () => {
      try {
        const facilities = await facilityStorage.getFacilities();
        setItems(facilities);
      } catch (error) {
        console.error('Error loading facilities:', error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    
    loadFacilities();
  }, []);

  const openEdit = (f: any) => {
    setForm({ 
      name: f.name, 
      description: f.description, 
      image: f.image || '', 
      icon: f.icon || 'GraduationCap' 
    });
    setImagePreview(f.image || '');
    setSelectedImage(null);
    setModal({ open: true, editing: f });
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.');
      return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File too large. Maximum size is 5MB.');
      return;
    }
    
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      
      if (response.ok) {
        const result = await response.json();
        setSelectedImage(result.imageUrl);
        setForm(prev => ({ ...prev, image: result.imageUrl }));
        setImagePreview(result.imageUrl);
        toast.success('Image uploaded successfully');
      } else {
        toast.error('Failed to upload image');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const save = async () => {
    try {
      if (modal.editing) {
        await facilityStorage.updateFacility(modal.editing._id, form);
        const facilities = await facilityStorage.getFacilities();
        setItems(facilities);
        toast.success('Facility updated');
      } else {
        await facilityStorage.addFacility({ 
          ...form, 
          isActive: true, 
          addedDate: new Date().toISOString() 
        });
        const facilities = await facilityStorage.getFacilities();
        setItems(facilities);
        toast.success('Facility added');
      }
      
      setModal({ open: false, editing: null });
      setForm({ name: '', description: '', image: '', icon: 'GraduationCap' });
      setImagePreview('');
      setSelectedImage(null);
    } catch (error) {
      console.error('Error saving facility:', error);
      toast.error('Failed to save facility');
    }
  };

  const remove = async (id: string) => {
    try {
      await facilityStorage.deleteFacility(id);
      const facilities = await facilityStorage.getFacilities();
      setItems(facilities);
      toast.success('Facility deleted');
    } catch (error) {
      console.error('Error deleting facility:', error);
      toast.error('Failed to delete facility');
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gradient-text">Manage Facilities</h1>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setForm({ name: '', description: '', image: '', icon: 'GraduationCap' }); setModal({ open: true, editing: null }); }} className="gradient-primary-bg text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2">
          <Plus size={16} /> Add Facility
        </motion.button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((f, i) => (
          <motion.div key={f._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-panel rounded-2xl p-5 flex justify-between items-start">
            <div className="flex gap-4">
              <div className="flex-1">
                <h3 className="font-display font-bold">{f.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{f.description}</p>
              </div>
              {f.image && (
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <img 
                    src={f.image} 
                    alt={f.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => openEdit(f)} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <Edit size={16} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => remove(f._id)} className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors">
                <Trash2 size={16} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50" onClick={() => setModal({ open: false, editing: null })}>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} onClick={(e) => e.stopPropagation()} className="glass-panel rounded-3xl p-8 max-w-md w-full max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between mb-6 flex-shrink-0">
                <h2 className="text-xl font-display font-bold">{modal.editing ? 'Edit Facility' : 'Add Facility'}</h2>
                <button onClick={() => setModal({ open: false, editing: null })} className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-4 overflow-y-auto flex-1">
                <input placeholder="Facility Name" value={form.name} onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors" />
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium mb-2">Facility Image</label>
                    <div className="flex items-center gap-4">
                      {imagePreview ? (
                        <div className="relative">
                          <img 
                            src={imagePreview} 
                            alt="Facility preview" 
                            className="w-20 h-20 object-cover rounded-lg border border-gray-300"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setImagePreview('');
                              setForm(prev => ({ ...prev, image: '' }));
                              setSelectedImage(null);
                            }}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                          <div className="text-center">
                            <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">Click to upload image</p>
                          </div>
                        </div>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="facility-image-upload"
                      />
                      <label
                        htmlFor="facility-image-upload"
                        className="cursor-pointer bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                      >
                        {uploading ? 'Uploading...' : 'Choose Image'}
                      </label>
                    </div>
                  </div>
                  <textarea placeholder="Description" rows={3} value={form.description} onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))} className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors resize-none" />
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={save} className="w-full gradient-primary-bg text-primary-foreground py-3 rounded-xl font-semibold">
                  {modal.editing ? 'Update' : 'Add'} Facility
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default AdminFacilities;
