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
  },
  department: {
    type: String,
    required: true,
    enum: ['Paramedical Science', 'Degree Science'],
    default: 'Degree Science'
  },
  backgroundImage: {
    type: String,
    required: false,
    default: null
  }
}, {
  timestamps: true
});

export default mongoose.models.CourseSection || mongoose.model('CourseSection', CourseSectionSchema);
