'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit, Trash2, X, Building, GraduationCap } from 'lucide-react';
import { AdminLayout } from '@/components/AdminLayout';
import { toast } from 'sonner';
import { Section, SectionsByDepartment } from '@/types/section';

const AdminSections = () => {
  const [sections, setSections] = useState<Section[]>([]);
  const [modal, setModal] = useState<{ open: boolean; editing: Section | null }>({ open: false, editing: null });
  const [form, setForm] = useState({ name: '', department: 'Degree Science' });

  useEffect(() => {
    const loadSections = async () => {
      try {
        const response = await fetch('/api/sections');
        if (response.ok) {
          const sectionsData = await response.json();
          setSections(sectionsData);
        }
      } catch (error) {
        console.error('Error loading sections:', error);
      }
    };
    
    loadSections();
  }, []);

  const openEdit = (section: Section) => {
    setForm({ 
      name: section.name, 
      department: section.department
    });
    setModal({ open: true, editing: section });
  };

  const openNew = () => {
    setForm({ name: '', department: 'Degree Science' });
    setModal({ open: true, editing: null });
  };

  const save = async () => {
    try {
      if (!form.name || !form.department) {
        toast.error('Please fill all required fields');
        return;
      }

      const response = await fetch('/api/sections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        const newSection = await response.json();
        setSections(prev => [newSection, ...prev]);
        toast.success('Section added successfully');
        setModal({ open: false, editing: null });
        setForm({ name: '', department: 'Degree Science' });
      } else {
        const error = await response.json();
        toast.error(error.error || 'Failed to add section');
      }
    } catch (error) {
      console.error('Error saving section:', error);
      toast.error('Failed to save section');
    }
  };

  const deleteItem = async (id: string) => {
    try {
      const response = await fetch(`/api/sections?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setSections(prev => prev.filter(section => section._id !== id));
        toast.success('Section deleted successfully');
      } else {
        toast.error('Failed to delete section');
      }
    } catch (error) {
      console.error('Error deleting section:', error);
      toast.error('Failed to delete section');
    }
  };

  const getDepartmentIcon = (department: string) => {
    return department === 'Paramedical Science' ? 
      <Building size={16} className="text-primary" /> : 
      <GraduationCap size={16} className="text-primary" />;
  };

  const getDepartmentColor = (department: string) => {
    return department === 'Paramedical Science' ? 
      'bg-blue-100 text-blue-800' : 
      'bg-green-100 text-green-800';
  };

  // Group sections by department
  const sectionsByDepartment = sections.reduce((acc: SectionsByDepartment, section) => {
    const dept = section.department || 'Uncategorized';
    if (!acc[dept]) {
      acc[dept] = [];
    }
    acc[dept].push(section);
    return acc;
  }, {} as SectionsByDepartment);

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gradient-text">Manage Course Sections</h1>
        <motion.button 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }} 
          onClick={openNew} 
          className="gradient-primary-bg text-primary-foreground px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
        >
          <Plus size={16} /> Create Section
        </motion.button>
      </div>

      {Object.entries(sectionsByDepartment).map(([department, deptSections]) => (
        <div key={department} className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-xl font-display font-bold">{department}</h2>
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground">
              {deptSections.length} {deptSections.length === 1 ? 'Section' : 'Sections'}
            </span>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {deptSections.map((section, i) => (
              <motion.div
                key={section._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel rounded-xl p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 flex items-center justify-center">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: section.color }}
                    >
                      {getDepartmentIcon(section.department)}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDepartmentColor(section.department)}`}>
                      {section.department}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-lg mb-2">{section.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">Section: {section.name}</p>
                
                <div className="flex gap-2">
                  <motion.button 
                    whileHover={{ scale: 1.1 }} 
                    whileTap={{ scale: 0.9 }} 
                    onClick={() => openEdit(section)} 
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Edit size={16} />
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.1 }} 
                    whileTap={{ scale: 0.9 }} 
                    onClick={() => deleteItem(section._id)} 
                    className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
        
        {sections.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <GraduationCap size={24} className="text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No sections added yet.</p>
            <p className="text-sm text-muted-foreground mt-1">Click "Create Section" to create your first course section.</p>
          </div>
        )}

      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/95 backdrop-blur-sm"
            onClick={() => setModal({ open: false, editing: null })}
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, rotateX: 15 }} 
              animate={{ scale: 1, opacity: 1, rotateX: 0 }} 
              exit={{ scale: 0.8, opacity: 0, rotateX: 15 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()} 
              className="relative bg-background/95 backdrop-blur-xl rounded-2xl p-6 max-w-md w-full border border-border/50 shadow-2xl"
            >
              {/* Decorative gradient border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 -z-10" />
              <div className="absolute inset-[1px] rounded-3xl bg-background -z-10" />
              
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 400 }}
                    className="w-10 h-10 rounded-xl gradient-primary-bg flex items-center justify-center shadow-lg"
                  >
                    <GraduationCap size={18} className="text-primary-foreground" />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-display font-bold gradient-text">
                      {modal.editing ? 'Edit Section' : 'Add Section'}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      {modal.editing ? 'Update section information' : 'Create a new course section'}
                    </p>
                  </div>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 90 }} 
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setModal({ open: false, editing: null })} 
                  className="w-8 h-8 rounded-lg bg-muted/50 hover:bg-muted flex items-center justify-center transition-all"
                >
                  <X size={16} />
                </motion.button>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="space-y-2"
                >
                  <label className="text-xs font-medium text-foreground">Section Name</label>
                  <input 
                    placeholder="Enter section name" 
                    value={form.name} 
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))} 
                    className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-muted-foreground/50" 
                  />
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <label className="text-xs font-medium text-foreground">Select Department</label>
                  <select 
                    value={form.department}
                    onChange={e => setForm(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  >
                    <option value="Degree Science">Degree Science</option>
                    <option value="Paramedical Science">Paramedical Science</option>
                  </select>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-2 pt-3"
                >
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setModal({ open: false, editing: null })}
                    className="flex-1 px-4 py-2 rounded-lg bg-muted/50 hover:bg-muted text-foreground font-medium transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }}
                    onClick={save} 
                    className="flex-1 gradient-primary-bg text-primary-foreground py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  >
                    {modal.editing ? 'Update Section' : 'Add Section'}
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
};

export default AdminSections;
