'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { Plus, Edit, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/components/AdminLayout';
import { courseStorage } from '@/utils/courseStorage';
import { sectionStorage } from '@/utils/sectionStorage';
import { toast } from 'sonner';

const AdminCourses = () => {
  const [items, setItems] = useState<any[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: any | null; category?: string; type?: 'course' | 'section' }>({ open: false, editing: null });
  const [form, setForm] = useState({ name: '', duration: '', seats: '', description: '', category: 'BSC' as string, image: null as File | null, imagePreview: '' as string });
  const [sectionForm, setSectionForm] = useState({ 
  name: '', 
  department: 'Degree Science',
  image: null as File | null,
  imagePreview: '' as string
});
  const [loading, setLoading] = useState(true);
  const [newSectionName, setNewSectionName] = useState('');
  const [categories, setCategories] = useState<any[]>([]);
  const searchParams = useSearchParams();

  // Check if we're in admin panel (always true for this component)
  const isAdminPanel = true;

  useEffect(() => {
    const loadCourses = async () => {
      try {
        console.log('DEBUG: Loading courses from API...');
        const coursesData = await courseStorage.getCourses();
        console.log('DEBUG: Courses loaded:', coursesData.length, 'items');
        setItems(coursesData);
      } catch (error) {
        console.error('Error loading courses:', error);
        setItems([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    const loadSections = async () => {
      try {
        console.log('DEBUG: Loading sections from API...');
        const sectionsData = await sectionStorage.getSections();
        console.log('DEBUG: Sections loaded:', sectionsData.length, 'sections');
        setCategories(sectionsData);
      } catch (error) {
        console.error('Error loading sections:', error);
      }
    };

    loadCourses();
    loadSections();
  }, []); // Keep empty to avoid infinite loops, but data will load on every mount

  // Check for create parameter and auto-open modal
  useEffect(() => {
    const createParam = searchParams.get('create');
    if (createParam === 'true' && !modal.open) {
      // Auto-open the create course modal
      setModal({ open: true, editing: null, type: 'section' });
      
      // Clean up the URL parameter
      window.history.replaceState({}, '', '/admin/courses');
    }
  }, [searchParams, modal.open]);

  // Refetch courses function
  const refetchCourses = async () => {
    try {
      console.log('DEBUG: Refetching courses...');
      const coursesData = await courseStorage.getCourses();
      console.log('DEBUG: Refetched courses:', coursesData.length, 'items');
      setItems(coursesData);
    } catch (error) {
      console.error('Error refetching courses:', error);
    }
  };

  // Add window focus and visibility listeners to refresh data when user returns to page
  useEffect(() => {
    const handleFocus = () => {
      console.log('DEBUG: Window focused, refetching courses...');
      refetchCourses();
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        console.log('DEBUG: Page became visible, refetching courses...');
        refetchCourses();
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refetchCourses]);

  const openEdit = (c: any) => {
    setForm({ 
      name: c.name, 
      duration: c.duration, 
      seats: c.seats ? c.seats.toString() : '', 
      description: c.description || '',
      category: c.category || 'BSC',
      image: null,
      imagePreview: c.image || ''
    });
    setModal({ open: true, editing: c });
  };

  const openNew = (category: string) => {
    setForm({ name: '', duration: '', seats: '', description: '', category, image: null, imagePreview: '' });
    setModal({ open: true, editing: null, category });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          setForm(prev => ({ ...prev, image: null, imagePreview: result }));
        };
        reader.readAsDataURL(file);
      } else {
        toast.error('Please select a valid image file');
      }
    }
  };

  const clearImage = () => {
    setForm(prev => ({ ...prev, image: null, imagePreview: '' }));
  };

  const save = async () => {
    try {
      if (!form.name || !form.description || !form.duration || !form.category) {
        toast.error('Please fill in all required fields');
        return;
      }

      const courseData: any = {
        name: form.name,
        description: form.description,
        duration: form.duration,
        seats: parseInt(form.seats) || 0,
        category: form.category,
        image: form.imagePreview || null
      };
      
      if (modal.editing) {
        // Update existing course
        courseData.id = modal.editing._id;
        const response = await fetch('/api/courses', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(courseData),
        });
        
        const result = await response.json();
        
        if (response.ok) {
          await refetchCourses();
          toast.success('Course updated');
        } else {
          throw new Error(result.message || result.error || 'Failed to update course');
        }
      } else {
        // Add new course
        const response = await fetch('/api/courses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(courseData),
        });
        
        const result = await response.json();
        
        if (response.ok) {
          await refetchCourses();
          toast.success('Course added successfully');
        } else {
          throw new Error(result.message || result.error || 'Failed to add course');
        }
      }
      setModal({ open: false, editing: null });
    } catch (error) {
      console.error('Error saving course:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to save course';
      toast.error(errorMessage);
    }
  };

  const remove = async (id: string) => {
    try {
      await courseStorage.deleteCourse(id);
      await refetchCourses();
      toast.success('Course deleted');
    } catch (error) {
      console.error('Error deleting course:', error);
      toast.error('Failed to delete course');
    }
  };

  const handleSectionImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          setSectionForm(prev => ({ ...prev, image: file, imagePreview: result }));
        };
        reader.readAsDataURL(file);
      } else {
        toast.error('Please select a valid image file');
      }
    }
  };

  const clearSectionImage = () => {
    setSectionForm(prev => ({ ...prev, image: null, imagePreview: '' }));
  };

  const createNewSectionFromModal = async () => {
    // Form validation
    if (!sectionForm.name.trim()) {
      toast.error('Please enter a section name');
      return;
    }

    if (sectionForm.name.trim().length < 2) {
      toast.error('Section name must be at least 2 characters long');
      return;
    }

    if (sectionForm.name.trim().length > 50) {
      toast.error('Section name must be less than 50 characters');
      return;
    }

    if (!sectionForm.department) {
      toast.error('Please select a department');
      return;
    }

    // Validate department value
    const validDepartments = ['Degree Science', 'Paramedical Science'];
    if (!validDepartments.includes(sectionForm.department)) {
      toast.error('Invalid department selected');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('name', sectionForm.name.trim());
      formData.append('department', sectionForm.department);
      
      // Add image if selected
      if (sectionForm.image) {
        formData.append('image', sectionForm.image);
        console.log('DEBUG: Adding image to FormData:', sectionForm.image.name, sectionForm.image.type, sectionForm.image.size);
      } else {
        console.log('DEBUG: No image selected');
      }
      
      console.log('DEBUG: Sending section creation request with FormData');
      
      const response = await fetch('/api/sections', {
        method: 'POST',
        // Don't set Content-Type header - browser will set it automatically for FormData
        body: formData,
      });

      console.log('DEBUG: Response status:', response.status);
      
      const responseData = await response.json();
      console.log('DEBUG: Response data:', responseData);

      if (response.ok) {
        const newSection = responseData;
        
        // Refetch sections to get updated data
        const sectionsData = await sectionStorage.getSections();
        setCategories(sectionsData);
        
        // Reset form and close modal
        setSectionForm({ 
          name: '', 
          department: 'Degree Science',
          image: null,
          imagePreview: ''
        });
        setModal({ open: false, editing: null });
        toast.success(`Section "${sectionForm.name}" created successfully`);
      } else {
        // Show the actual server error message
        const errorMessage = responseData.error || responseData.message || 'Failed to create section';
        toast.error(errorMessage);
      }
    } catch (error) {
      console.error('Error creating section:', error);
      toast.error('Network error. Please try again.');
    }
  };

  const createNewSection = async () => {
    if (!newSectionName.trim()) {
      toast.error('Please enter a section name');
      return;
    }

    const sectionId = newSectionName.toUpperCase().replace(/\s+/g, '_');
    const sectionTitle = newSectionName.toUpperCase().trim();
    
    const colors = ['bg-red-100 text-red-800', 'bg-indigo-100 text-indigo-800', 'bg-pink-100 text-pink-800', 'bg-teal-100 text-teal-800', 'bg-yellow-100 text-yellow-800'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newSection = {
      name: sectionId,
      title: sectionTitle,
      color: randomColor,
      department: 'Degree Science' // Add missing department field
    };

    try {
      await sectionStorage.addSection(newSection);
      
      // Refetch sections to get updated data
      const sectionsData = await sectionStorage.getSections();
      setCategories(sectionsData);
      
      setNewSectionName('');
      toast.success(`Section "${sectionTitle}" created successfully`);
    } catch (error) {
      console.error('Error creating section:', error);
      // Show specific error message from API
      const errorMessage = error instanceof Error ? error.message : 'Failed to create section';
      toast.error(errorMessage);
    }
  };

  const deleteSection = async (sectionId: string, sectionTitle: string) => {
    if (!confirm(`Are you sure you want to delete the section "${sectionTitle}"? This will also delete all courses in this section.`)) {
      return;
    }

    try {
      await sectionStorage.deleteSection(sectionId);
      
      // Refetch sections to get updated data
      const sectionsData = await sectionStorage.getSections();
      setCategories(sectionsData);
      
      // Also refetch courses to remove courses from deleted section
      await refetchCourses();
      
      toast.success(`Section "${sectionTitle}" deleted successfully`);
    } catch (error) {
      console.error('Error deleting section:', error);
      toast.error('Failed to delete section');
    }
  };

  // Helper function to get courses by category
  const getCoursesByCategory = (category: string) => {
    console.log('DEBUG: Filtering courses for category:', category);
    console.log('DEBUG: Available courses:', items.map(c => ({ name: c.name, category: c.category })));
    const filtered = items.filter(course => course.category === category);
    console.log('DEBUG: Filtered courses:', filtered.length, 'for category:', category);
    return filtered;
  };

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gradient-text">Manage Courses</h1>
        
        {/* Section Creation Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setModal({ open: true, editing: null, type: 'section' })}
          className="gradient-primary-bg text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2"
        >
          <Plus size={16} />
          Create Course
        </motion.button>
      </div>

      <div className="space-y-8">
        {categories.map(category => {
          const categoryCourses = getCoursesByCategory(category.name);
          console.log('DEBUG: Section data:', category);
          console.log('DEBUG: Background image:', category.backgroundImage);
          return (
            <div key={category.id} 
              className={`glass-panel rounded-2xl ${!isAdminPanel && category.backgroundImage ? 'overflow-hidden' : ''} p-6`}
              style={{
                backgroundImage: !isAdminPanel && category.backgroundImage ? `url(${category.backgroundImage})` : 'none',
                backgroundSize: !isAdminPanel && category.backgroundImage ? 'cover' : 'auto',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              {/* Overlay for better text visibility when image is present (only in frontend) */}
              {!isAdminPanel && category.backgroundImage && (
                <div className="absolute inset-0 bg-black/40" />
              )}
              
              <div className={`${!isAdminPanel && category.backgroundImage ? 'relative' : ''}`}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-xl font-display font-bold ${!isAdminPanel && category.backgroundImage ? 'text-white' : ''}`}>
                    {category.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      !isAdminPanel && category.backgroundImage 
                        ? 'bg-white/90 text-gray-800' 
                        : category.color
                    }`}>
                      {categoryCourses.length} {categoryCourses.length === 1 ? 'Course' : 'Courses'}
                    </span>
                    {/* Add Course Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => openNew(category.name)}
                      className={`p-2 rounded-full transition-colors shadow-lg ${
                        !isAdminPanel && category.backgroundImage
                          ? 'bg-white text-gray-800 hover:bg-white/90'
                          : 'bg-primary text-primary-foreground hover:bg-primary/90'
                      }`}
                      title={`Add course to ${category.title}`}
                    >
                      <Plus size={16} />
                    </motion.button>
                    {/* Delete Section Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => deleteSection(category._id || category.id, category.title)}
                      className={`p-2 rounded-full transition-colors shadow-lg ${
                        !isAdminPanel && category.backgroundImage
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                      }`}
                      title={`Delete section ${category.title}`}
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </div>

              {loading ? (
                <div className="grid gap-4">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div key={i} className="glass-panel rounded-xl p-4">
                      <div className="animate-pulse">
                        <div className="h-6 bg-muted rounded w-1/3 mb-2"></div>
                        <div className="h-4 bg-muted rounded mb-2"></div>
                        <div className="flex gap-4">
                          <div className="h-3 bg-muted rounded w-20"></div>
                          <div className="h-3 bg-muted rounded w-16"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : categoryCourses.length > 0 ? (
                <div className="grid gap-4">
                  {categoryCourses.map((c, i) => (
                    <motion.div 
                      key={c._id} 
                      initial={{ opacity: 0, x: -20 }} 
                      animate={{ opacity: 1, x: 0 }} 
                      transition={{ delay: i * 0.05 }} 
                      className="glass-panel rounded-xl p-4"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-display font-bold text-lg">{c.name}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${category.color}`}>
                              {c.category}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{c.description}</p>
                          <div className="flex gap-4 mt-3 text-xs text-muted-foreground">
                            <span>Duration: {c.duration}</span>
                            <span>Seats: {c.seats}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <motion.button 
                            whileHover={{ scale: 1.1 }} 
                            whileTap={{ scale: 0.9 }} 
                            onClick={() => openEdit(c)} 
                            className="p-2 rounded-lg hover:bg-muted transition-colors"
                          >
                            <Edit size={16} />
                          </motion.button>
                          <motion.button 
                            whileHover={{ scale: 1.1 }} 
                            whileTap={{ scale: 0.9 }} 
                            onClick={() => remove(c._id)} 
                            className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                          >
                            <Trash2 size={16} />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No courses available in this category</p>
                  <p className="text-sm text-muted-foreground mt-1">Click the "+" button above to create a {category.title.split(' - ')[0]} course.</p>
                </div>
              )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50" 
            onClick={() => setModal({ open: false, editing: null })}
          >
            <motion.div 
              initial={{ scale: 0.8 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.8 }} 
              onClick={(e) => e.stopPropagation()} 
              className="glass-panel rounded-3xl p-8 max-w-lg w-full max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between mb-6 flex-shrink-0">
                <h2 className="text-xl font-display font-bold">
                  {modal.type === 'section' ? 'Create Course' : (modal.editing ? 'Edit Course' : 'Add Course')}
                </h2>
                <button onClick={() => setModal({ open: false, editing: null })}>
                  <X size={20} />
                </button>
              </div>

              {/* Section Form */}
              {modal.type === 'section' ? (
                <div className="space-y-4 overflow-y-auto flex-1">
                  {/* Image Upload Section */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Background Image</label>
                    
                    {/* Image Preview */}
                    {sectionForm.imagePreview && (
                      <div className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={sectionForm.imagePreview} 
                          alt="Section background preview" 
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={clearSectionImage}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                    
                    {/* File Input */}
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSectionImageChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                      />
                    </div>
                    <p className="text-xs text-gray-500">Supported formats: JPG, PNG, JPEG, WebP (Max 2MB)</p>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Section Name</label>
                    <input
                      type="text"
                      placeholder="Enter section name (e.g., MBA, MCA)"
                      value={sectionForm.name}
                      onChange={(e) => setSectionForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Select Department</label>
                    <select
                      value={sectionForm.department}
                      onChange={(e) => setSectionForm(prev => ({ ...prev, department: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors"
                    >
                      <option value="Degree Science">Degree Science</option>
                      <option value="Paramedical Science">Paramedical Science</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setModal({ open: false, editing: null })}
                      className="flex-1 px-4 py-3 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={createNewSectionFromModal}
                      className="flex-1 px-4 py-3 rounded-xl gradient-primary-bg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
                    >
                      Create Course
                    </button>
                  </div>
                </div>
              ) : (
                /* Course Form (existing) */
                <div className="space-y-4 overflow-y-auto flex-1">
                  {/* Image Upload Section */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Course Cover Image</label>
                    
                    {/* Image Preview */}
                    {form.imagePreview && (
                      <div className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden">
                        <img 
                          src={form.imagePreview} 
                          alt="Course preview" 
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={clearImage}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    )}
                    
                    {/* File Input */}
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                      />
                    </div>
                    <p className="text-xs text-gray-500">Supported formats: JPG, PNG, JPEG, WebP (Max 2MB)</p>
                  </div>

                <input 
                  placeholder="Course Name" 
                  value={form.name} 
                  onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} 
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors" 
                />
                <input 
                  placeholder="Duration" 
                  value={form.duration} 
                  onChange={e => setForm(prev => ({ ...prev, duration: e.target.value }))} 
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors" 
                />
                <input 
                  placeholder="Number of Seats" 
                  type="number"
                  value={form.seats} 
                  onChange={e => setForm(prev => ({ ...prev, seats: e.target.value }))} 
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors" 
                />
                <textarea 
                  placeholder="Course Description" 
                  rows={4}
                  value={form.description} 
                  onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))} 
                  className="w-full px-4 py-3 rounded-xl bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary outline-none transition-colors resize-none" 
                />
                <motion.button 
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }} 
                  onClick={save} 
                  className="w-full gradient-primary-bg text-primary-foreground py-3 rounded-xl font-semibold"
                >
                  {modal.editing ? 'Update' : 'Add'} Course
                </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default AdminCourses;
