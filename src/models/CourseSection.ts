import mongoose from 'mongoose';

const CourseSectionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    unique: true // Prevent duplicate sections
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  color: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.models.CourseSection || mongoose.model('CourseSection', CourseSectionSchema);
