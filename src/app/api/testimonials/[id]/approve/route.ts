import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Testimonial from '@/models/Testimonial';

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const { id } = params;
    
    const testimonial = await Testimonial.findByIdAndUpdate(
      id, 
      { status: 'approved' }, 
      { new: true }
    );
    
    if (!testimonial) {
      return NextResponse.json({ error: 'Testimonial not found' }, { status: 404 });
    }
    
    return NextResponse.json(testimonial);
  } catch (error) {
    console.error('Error approving testimonial:', error);
    return NextResponse.json({ error: 'Failed to approve testimonial' }, { status: 500 });
  }
}
