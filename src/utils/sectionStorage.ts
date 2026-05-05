interface CourseSection {
  _id?: string;
  id?: number;
  name: string;
  title: string;
  color: string;
  department: string;
  backgroundImage?: string;
  createdAt?: string;
  updatedAt?: string;
}

class SectionStorage {
  private readonly API_BASE = '/api/sections';

  async getSections(): Promise<CourseSection[]> {
    if (typeof window === 'undefined') return [];
    
    try {
      console.log('DEBUG: sectionStorage.getSections() called');
      const response = await fetch(this.API_BASE);
      if (!response.ok) throw new Error('Failed to fetch sections');
      const sections = await response.json();
      
      console.log('DEBUG: Sections fetched from API:', sections.length, 'sections');
      console.log('DEBUG: Section data:', sections);
      
      // Log each section's backgroundImage specifically
      sections.forEach((section: any, index: number) => {
        console.log(`DEBUG: Section ${index + 1} (${section.name}):`, {
          hasBackgroundImage: !!section.backgroundImage,
          backgroundImageLength: section.backgroundImage ? section.backgroundImage.length : 0,
          backgroundImageStart: section.backgroundImage ? section.backgroundImage.substring(0, 50) + '...' : 'none'
        });
      });
      
      // Convert MongoDB sections to frontend format
      const formattedSections = sections.map((section: any) => ({
        ...section,
        id: section._id || section.id,
      }));
      
      console.log('DEBUG: Formatted sections:', formattedSections);
      return formattedSections;
    } catch (error) {
      console.error('Error loading sections:', error);
      return [];
    }
  }

  async addSection(section: Omit<CourseSection, 'id' | '_id' | 'createdAt' | 'updatedAt'>): Promise<CourseSection> {
    try {
      console.log('DEBUG: sectionStorage.addSection() called with:', section);
      const response = await fetch(this.API_BASE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(section),
      });
      
      console.log('DEBUG: API response status:', response.status);
      if (!response.ok) {
        const errorData = await response.json();
        console.log('DEBUG: API error response:', errorData);
        throw new Error(errorData.error || 'Failed to add section');
      }
      const newSection = await response.json();
      
      console.log('DEBUG: New section created:', newSection);
      
      return {
        ...newSection,
        id: newSection._id || newSection.id,
      };
    } catch (error) {
      console.error('Error adding section:', error);
      throw error;
    }
  }

  async getSection(id: string | number): Promise<CourseSection | null> {
    try {
      const sections = await this.getSections();
      return sections.find(s => (s.id === id || s._id === id)) || null;
    } catch (error) {
      console.error('Error getting section:', error);
      return null;
    }
  }

  async deleteSection(id: string | number): Promise<boolean> {
    try {
      console.log('DEBUG: sectionStorage.deleteSection() called with ID:', id);
      const response = await fetch(`${this.API_BASE}?id=${id}`, {
        method: 'DELETE',
      });
      
      console.log('DEBUG: Delete API response status:', response.status);
      if (!response.ok) {
        const errorData = await response.json();
        console.log('DEBUG: Delete API error response:', errorData);
        throw new Error(errorData.error || 'Failed to delete section');
      }
      console.log('DEBUG: Section deleted successfully');
      return true;
    } catch (error) {
      console.error('Error deleting section:', error);
      throw error;
    }
  }
}

export const sectionStorage = new SectionStorage();
