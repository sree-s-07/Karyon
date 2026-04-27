import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Course from '@/models/Course';



export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const action = searchParams.get('action');
    
    // Handle count action
    if (action === 'count') {
      const count = await Course.countDocuments({});
      return NextResponse.json({ count });
    }
    
    // Handle regular course fetch
    let filter = {};
    if (category) {
      filter = { category };
    }
    
    const courses = await Course.find(filter).sort({ createdAt: -1 });
    return NextResponse.json(courses);
    
  } catch (error) {
    console.error('Error fetching courses:', error);
    return NextResponse.json({ error: 'Failed to fetch courses' }, { status: 500 });
  }
}



export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    
    // Validate required fields
    const { name, description, duration, seats, category } = body;
    
    if (!name || !description || !duration || !category) {
      return NextResponse.json({ 
        error: 'Missing required fields: name, description, duration, category' 
      }, { status: 400 });
    }

    const courseData = {
      name: name.trim(),
      description: description.trim(),
      duration: duration.trim(),
      seats: parseInt(seats) || 0,
      category,
      icon: 'BookOpen',
      addedBy: 'admin',
      image: body.image || null
    };

    const course = await Course.create(courseData);
    return NextResponse.json(course, { status: 201 });
  } catch (error) {
    console.error('Error creating course:', error);
    return NextResponse.json({ error: 'Failed to create course' }, { status: 500 });
  }
}



export async function PUT(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { id, ...updateData } = body;
    
    if (updateData.seats !== undefined) {
      updateData.seats = parseInt(updateData.seats) || 0;
    }

    const course = await Course.findByIdAndUpdate(id, updateData, { new: true });
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json(course);
  } catch (error) {
    console.error('Error updating course:', error);
    return NextResponse.json({ error: 'Failed to update course' }, { status: 500 });
  }
}



export async function DELETE(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const action = searchParams.get('action');
    
    // Handle clear all action
    if (action === 'clear') {
      const result = await Course.deleteMany({});
      return NextResponse.json({ 
        message: 'All courses deleted successfully',
        deletedCount: result.deletedCount 
      });
    }
    
    // Handle single course deletion
    if (!id) {
      return NextResponse.json({ error: 'Course ID is required' }, { status: 400 });
    }

    const course = await Course.findByIdAndDelete(id);
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Course deleted successfully' });

  } catch (error) {
    console.error('Error deleting course:', error);
    return NextResponse.json({ error: 'Failed to delete course' }, { status: 500 });
  }
}
