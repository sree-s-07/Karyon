import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import mongoose from 'mongoose';

// Define the feedback schema
const feedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  feedback: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Feedback = mongoose.models.Feedback || mongoose.model('Feedback', feedbackSchema);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, feedback } = body;

    // Validate required fields
    if (!name || !email || !feedback) {
      return NextResponse.json(
        { error: 'Name, email, and feedback are required' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Validate field lengths
    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: 'Name must be between 2 and 100 characters' },
        { status: 400 }
      );
    }

    if (feedback.length < 10 || feedback.length > 1000) {
      return NextResponse.json(
        { error: 'Feedback must be between 10 and 1000 characters' },
        { status: 400 }
      );
    }

    // Connect to database
    await connectDB();

    // Create new feedback entry
    const newFeedback = new Feedback({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      feedback: feedback.trim()
    });

    // Save to database
    await newFeedback.save();

    return NextResponse.json(
      { message: 'Feedback submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error submitting feedback:', error);
    return NextResponse.json(
      { error: 'Failed to submit feedback. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // Connect to database
    await connectDB();

    // Fetch all feedback (sorted by newest first)
    const feedbacks = await Feedback.find({})
      .sort({ createdAt: -1 })
      .select('name email feedback createdAt');

    return NextResponse.json(feedbacks, { status: 200 });

  } catch (error) {
    console.error('Error fetching feedback:', error);
    return NextResponse.json(
      { error: 'Failed to fetch feedback' },
      { status: 500 }
    );
  }
}
