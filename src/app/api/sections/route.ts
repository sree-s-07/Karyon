import { NextRequest, NextResponse } from 'next/server';

import connectDB from '@/lib/mongodb';

import CourseSection from '@/models/CourseSection';
import Course from '@/models/Course';


export async function GET(request: NextRequest) {

  try {

    console.log('DEBUG: GET /api/sections called');

    await connectDB();

    const sections = await CourseSection.find().sort({ createdAt: -1 });

    console.log('DEBUG: Sections fetched from MongoDB:', sections.length, 'sections');
    
    // Log each section's backgroundImage data
    sections.forEach((section, index) => {
      console.log(`DEBUG: Section ${index + 1}:`, {
        name: section.name,
        hasBackgroundImage: !!section.backgroundImage,
        backgroundImageLength: section.backgroundImage ? section.backgroundImage.length : 0
      });
    });

    return NextResponse.json(sections);

  } catch (error) {

    console.error('Error fetching sections:', error);

    return NextResponse.json({ error: 'Failed to fetch sections' }, { status: 500 });

  }

}



export async function POST(request: NextRequest) {

  try {

    console.log('DEBUG: POST /api/sections called');

    await connectDB();

    // Handle FormData (for file uploads) or JSON (for backward compatibility)
    let formData: FormData;
    let name: string;
    let department: string;
    let title: string | undefined;
    let color: string | undefined;
    let imageFile: File | null = null;

    const contentType = request.headers.get('content-type');
    
    if (contentType && contentType.includes('multipart/form-data')) {
      // Handle FormData with file upload
      formData = await request.formData();
      
      name = formData.get('name') as string;
      department = formData.get('department') as string;
      title = formData.get('title') as string || undefined;
      color = formData.get('color') as string || undefined;
      imageFile = formData.get('image') as File || null;
      
      console.log('DEBUG: FormData received:', { name, department, hasImage: !!imageFile });
      
      if (imageFile) {
        console.log('DEBUG: Image file details:', {
          name: imageFile.name,
          type: imageFile.type,
          size: imageFile.size
        });
      }
    } else {
      // Handle JSON (backward compatibility)
      const body = await request.json();
      console.log('DEBUG: Request body received:', body);

      name = body.name;
      department = body.department;
      title = body.title;
      color = body.color;
    }

    // Validate required fields
    if (!name || !department) {
      console.log('DEBUG: Missing required fields:', { name, department });
      return NextResponse.json({ error: 'Missing required fields: name, department' }, { status: 400 });
    }

    // Validate department enum
    if (!['Paramedical Science', 'Degree Science'].includes(department)) {
      return NextResponse.json({ error: 'Invalid department. Must be "Paramedical Science" or "Degree Science"' }, { status: 400 });
    }

    // Handle image upload if present
    let imagePath: string | null = null;
    
    if (imageFile) {
      try {
        // Create a unique filename
        const timestamp = Date.now();
        const originalName = imageFile.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const filename = `section_${timestamp}_${originalName}`;
        
        // In a real application, you would:
        // 1. Save to cloud storage (AWS S3, Cloudinary, etc.)
        // 2. Or save to local filesystem with proper path management
        // For now, we'll simulate this by storing a placeholder path
        
        // For demonstration, we'll use a data URL approach or simulate file storage
        const bytes = await imageFile.arrayBuffer();
        const buffer = Buffer.from(bytes);
        
        // Create uploads directory if it doesn't exist (in real implementation)
        // For now, we'll store the image info in the database as a base64 or reference
        
        // Convert to base64 for storage (simplified approach)
        const base64 = buffer.toString('base64');
        imagePath = `data:${imageFile.type};base64,${base64}`;
        
        console.log('DEBUG: Image processed and stored as data URL');
      } catch (error) {
        console.error('DEBUG: Error processing image:', error);
        return NextResponse.json({ error: 'Failed to process image' }, { status: 500 });
      }
    }

    // Check if section already exists
    const searchConditions: any[] = [
      { name: name.trim().toUpperCase() }
    ];

    // Only check title if it's provided
    if (title && typeof title === 'string' && title.trim()) {
      searchConditions.push({ title: title.trim() });
    }

    const existingSection = await CourseSection.findOne({ 
      $or: searchConditions
    });

    if (existingSection) {
      console.log('DEBUG: Section already exists:', existingSection);
      return NextResponse.json({ error: 'Section already exists' }, { status: 409 });
    }

    const sectionData: any = {
      name: name.trim().toUpperCase(),
      title: title || name.trim(), // Use name as title if not provided
      color: color || '#3B82F6', // Default blue color
      department: department.trim()
    };

    // Add image path if available
    if (imagePath) {
      sectionData.backgroundImage = imagePath;
      console.log('DEBUG: Adding backgroundImage to sectionData:', imagePath.substring(0, 50) + '...');
    } else {
      console.log('DEBUG: No imagePath to add to sectionData');
    }

    console.log('DEBUG: Section data to be saved:', sectionData);

    const section = await CourseSection.create(sectionData);

    console.log('DEBUG: Section saved successfully:', section);

    return NextResponse.json(section, { status: 201 });

  } catch (error) {

    console.error('DEBUG: Error in POST /api/sections:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );

  }

}



export async function DELETE(request: NextRequest) {

  try {

    console.log('DEBUG: DELETE /api/sections called');

    await connectDB();

    const { searchParams } = new URL(request.url);

    const id = searchParams.get('id');

    console.log('DEBUG: Deleting section with ID:', id);

    if (!id) {

      return NextResponse.json({ error: 'Section ID is required' }, { status: 400 });

    }

    const section = await CourseSection.findById(id);

    if (!section) {

      console.log('DEBUG: Section not found for deletion, ID:', id);

      return NextResponse.json({ error: 'Section not found' }, { status: 404 });

    }

    // Cascade delete: Delete all courses in this section
    const deletedCourses = await Course.deleteMany({ category: section.name });
    console.log('DEBUG: Cascade deleted courses:', deletedCourses.deletedCount, 'courses from section:', section.name);

    // Delete the section
    await CourseSection.findByIdAndDelete(id);

    console.log('DEBUG: Section deleted successfully:', section);

    return NextResponse.json({ 
      message: 'Section deleted successfully',
      deletedCourses: deletedCourses.deletedCount
    });

  } catch (error) {

    console.error('Error deleting section:', error);

    return NextResponse.json({ error: 'Failed to delete section' }, { status: 500 });

  }

}
