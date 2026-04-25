import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Course from '@/models/Course';

export async function GET() {
  try {
    await connectDB();
    
    // Get count of all courses
    const count = await Course.countDocuments({});
    
    console.log('Courses count:', count);
    
    return NextResponse.json({ count });
  } catch (error) {
    console.error('Error fetching courses count:', error);
    return NextResponse.json(
      { count: 0 }, 
      { status: 500 }
    );
  }
}
