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

    const body = await request.json();

    console.log('DEBUG: Request body received:', body);

    // Validate required fields

    const { name, title, color } = body;

    if (!name || !title || !color) {

      console.log('DEBUG: Missing required fields:', { name, title, color });

      return NextResponse.json({ error: 'Missing required fields: name, title, color' }, { status: 400 });

    }

    // Check if section already exists

    const existingSection = await CourseSection.findOne({ 

      $or: [

        { name: name.trim().toUpperCase() },

        { title: title.trim() }

      ]

    });

    if (existingSection) {

      console.log('DEBUG: Section already exists:', existingSection);

      return NextResponse.json({ error: 'Section already exists' }, { status: 409 });

    }

    const sectionData = {

      name: name.trim().toUpperCase(),

      title: title.trim(),

      color: color.trim()

    };

    console.log('DEBUG: Section data to be saved:', sectionData);

    const section = await CourseSection.create(sectionData);

    console.log('DEBUG: Section saved successfully:', section);

    return NextResponse.json(section, { status: 201 });

  } catch (error) {

    console.error('Error creating section:', error);

    return NextResponse.json({ error: 'Failed to create section' }, { status: 500 });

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
