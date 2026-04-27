'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Users, BookOpen, Building2, MessageSquare, TrendingUp, GraduationCap } from 'lucide-react';
import { AdminLayout } from '@/components/AdminLayout';
import { useRouter } from 'next/navigation';

const AdminDashboard = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [stats, setStats] = useState({ courses: 0, facilities: 0, enquiries: 0, testimonials: 0 });
  const [courseCount, setCourseCount] = useState(0);

  useEffect(() => {
    // Only check localStorage on client side
    const checkAuth = () => {
      const authenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
      setIsAuthenticated(authenticated);
      setIsLoading(false);
      
      if (!authenticated) {
        router.push('/admin/login');
      }
    };

    checkAuth();
  }, [router]);

  useEffect(() => {
    // Load enquiries from API (same as enquiries page)
    const loadEnquiries = async () => {
      try {
        const response = await fetch('/api/enquiries');
        if (response.ok) {
          const enquiriesData = await response.json();
          // Take only recent 5 enquiries for dashboard
          const recentEnquiries = enquiriesData.slice(0, 5);
          setEnquiries(recentEnquiries);
        } else {
          console.error('Failed to fetch enquiries');
          setEnquiries([]);
        }
      } catch (error) {
        console.error('Failed to load enquiries:', error);
        setEnquiries([]);
      }
    };

    // Fetch course count from dedicated API
    const fetchCourseCount = async () => {
      try {
        console.log('DEBUG: Fetching course count from /api/courses?action=count');
        const response = await fetch('/api/courses?action=count');
        console.log('DEBUG: Course count response status:', response.status);
        if (response.ok) {
          const data = await response.json();
          console.log('DEBUG: Course count received:', data.count);
          setCourseCount(data.count);
        } else {
          console.log('DEBUG: Failed to fetch course count, using fallback value');
          setCourseCount(0);
        }
      } catch (error) {
        console.error('Failed to fetch course count:', error);
        setCourseCount(0);
      }
    };

    // Fetch stats from API (excluding courses since we use dedicated endpoint)
    const fetchStats = async () => {
      try {
        console.log('DEBUG: Fetching user-specific stats from /api/dashboard/user-stats');
        const response = await fetch('/api/dashboard/user-stats');
        console.log('DEBUG: Response status:', response.status);
        if (response.ok) {
          const statsData = await response.json();
          console.log('DEBUG: Stats data received:', statsData);
          setStats(statsData);
        } else {
          console.log('DEBUG: Failed to fetch stats, using fallback values');
          setStats({ courses: 0, facilities: 0, enquiries: 0, testimonials: 0 });
        }
      } catch (error) {
        console.error('Failed to fetch user-specific stats:', error);
        setStats({ courses: 0, facilities: 0, enquiries: 0, testimonials: 0 });
      }
    };
    
    loadEnquiries();
    fetchCourseCount();
    fetchStats();
  }, []);

  const dashCards = [
    { label: 'Courses', value: courseCount.toString(), icon: BookOpen, change: '' },
    { label: 'Facilities', value: stats.facilities.toString(), icon: Building2, change: '' },
    { label: 'Testimonials', value: stats.testimonials.toString(), icon: GraduationCap, change: '' },
    { label: 'Enquiries', value: stats.enquiries.toString(), icon: MessageSquare, change: '' },
  ];

  // Show loading state while checking authentication
  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-bold gradient-text">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">Welcome to Karyon College Admin Panel</p>
      </div>

    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
      {dashCards.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -3, scale: 1.02 }}
          className="glass-panel rounded-2xl p-5"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl gradient-primary-bg flex items-center justify-center">
              <c.icon size={20} className="text-primary-foreground" />
            </div>
            {c.change && <span className="text-xs text-secondary font-medium">{c.change}</span>}
          </div>
          <p className="text-2xl font-display font-bold">{c.value}</p>
          <p className="text-xs text-muted-foreground">{c.label}</p>
        </motion.div>
      ))}
    </div>

    {/* Recent Enquiries */}
    <div className="glass-panel rounded-2xl p-6">
      <h3 className="font-display font-bold mb-4">Recent Enquiries</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 text-muted-foreground font-medium">Name</th>
              <th className="text-left py-2 text-muted-foreground font-medium hidden md:table-cell">Email</th>
              <th className="text-left py-2 text-muted-foreground font-medium hidden sm:table-cell">Source</th>
              <th className="text-left py-2 text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {enquiries.map(e => (
              <tr key={e.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-3 font-medium">{e.name}</td>
                <td className="py-3 text-muted-foreground hidden md:table-cell">{e.email}</td>
                <td className="py-3 text-muted-foreground hidden sm:table-cell">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    e.source === 'contact' 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {e.source === 'contact' ? 'Contact Form' : 'Quick Enquiry'}
                  </span>
                </td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    e.status === 'New' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                  }`}>
                    {e.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
