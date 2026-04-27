const mongoose = require('mongoose');

// Define the schema directly in the test script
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

async function testTestimonialFlow() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/karyon-college');
    console.log('Connected to MongoDB');

    // Step 1: Create a pending testimonial
    console.log('\n=== Step 1: Creating pending testimonial ===');
    const newTestimonial = await Testimonial.create({
      name: 'Test Student',
      course: 'BMLT',
      year: '2023',
      text: 'This is a test testimonial for the approval flow.',
      rating: 5,
      avatar: 'TS'
    });
    console.log('Created testimonial:', newTestimonial);

    // Step 2: Test GET all testimonials (admin endpoint)
    console.log('\n=== Step 2: Testing admin endpoint (all testimonials) ===');
    const allTestimonials = await Testimonial.find({}).sort({ createdAt: -1 });
    console.log(`Found ${allTestimonials.length} total testimonials`);
    allTestimonials.forEach(t => {
      console.log(`- ${t.name} (${t.status}): ${t.text.substring(0, 30)}...`);
    });

    // Step 3: Test GET approved testimonials only (public endpoint)
    console.log('\n=== Step 3: Testing public endpoint (approved only) ===');
    const approvedTestimonials = await Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 });
    console.log(`Found ${approvedTestimonials.length} approved testimonials`);
    approvedTestimonials.forEach(t => {
      console.log(`- ${t.name} (${t.status}): ${t.text.substring(0, 30)}...`);
    });

    // Step 4: Approve the testimonial
    console.log('\n=== Step 4: Approving testimonial ===');
    const approvedTestimonial = await Testimonial.findByIdAndUpdate(
      newTestimonial._id,
      { status: 'approved' },
      { new: true }
    );
    console.log('Approved testimonial:', approvedTestimonial);

    // Step 5: Test GET approved testimonials again
    console.log('\n=== Step 5: Testing public endpoint after approval ===');
    const approvedAfter = await Testimonial.find({ status: 'approved' }).sort({ createdAt: -1 });
    console.log(`Found ${approvedAfter.length} approved testimonials after approval`);
    approvedAfter.forEach(t => {
      console.log(`- ${t.name} (${t.status}): ${t.text.substring(0, 30)}...`);
    });

    // Step 6: Clean up - delete the test testimonial
    console.log('\n=== Step 6: Cleaning up test data ===');
    await Testimonial.findByIdAndDelete(newTestimonial._id);
    console.log('Test testimonial deleted');

    console.log('\n✅ Test completed successfully!');
  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.disconnect();
  }
}

testTestimonialFlow();
