const mongoose = require('mongoose');

// Define the schema directly in the migration script
const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  course: { type: String, required: true, trim: true },
  year: { type: String, required: true, trim: true },
  text: { type: String, required: true, trim: true },
  avatar: { type: String, trim: true },
  image: { type: String, trim: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  status: { type: String, enum: ['pending', 'approved'], default: 'pending' }
}, { timestamps: true });

const Testimonial = mongoose.model('Testimonial', TestimonialSchema);

async function migrateTestimonialStatus() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/karyon-college');
    console.log('Connected to MongoDB');

    // Update all existing testimonials with old status values
    const result = await Testimonial.updateMany(
      { 
        status: { $in: ['Active', 'Inactive'] }
      },
      { 
        $set: { status: 'approved' }
      }
    );

    console.log(`Updated ${result.modifiedCount} testimonials from old status to 'approved'`);

    // Check for any testimonials without status field
    const noStatusResult = await Testimonial.updateMany(
      { 
        status: { $exists: false }
      },
      { 
        $set: { status: 'approved' }
      }
    );

    console.log(`Updated ${noStatusResult.modifiedCount} testimonials without status to 'approved'`);

    console.log('Migration completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await mongoose.disconnect();
  }
}

migrateTestimonialStatus();
