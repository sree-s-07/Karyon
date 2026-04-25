import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Course from '@/models/Course';

export async function DELETE() {
  try {
    await connectDB();
    
    // Delete all courses
    const result = await Course.deleteMany({});
    
    console.log('Cleared all courses:', result);
    
    return NextResponse.json({ 
      message: 'All courses deleted successfully',
      deletedCount: result.deletedCount 
    });
  } catch (error) {
    console.error('Error clearing courses:', error);
    return NextResponse.json(
      { error: 'Failed to clear courses' }, 
      { status: 500 }
    );
  }
}
