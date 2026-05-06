const mongoose = require('mongoose');
const CourseSection = require('./src/models/CourseSection.js');

async function fixDepartmentNames() {
  try {
    await mongoose.connect('mongodb://localhost:27017/karyon-college');
    console.log('Connected to MongoDB');
    
    // Update sections with incorrect department name
    const result = await CourseSection.updateMany(
      { department: 'Degree College' },
      { department: 'Degree Science' }
    );
    
    console.log('Updated', result.modifiedCount, 'sections');
    
    // Verify the update
    const sections = await CourseSection.find({ department: 'Degree Science' });
    console.log('Sections now in Degree Science:', sections.map(s => ({ name: s.name, department: s.department })));
    
    // Also check if there are any sections with "Degree Science" already
    const allDegreeSections = await CourseSection.find({ 
      department: { $in: ['Degree Science', 'Degree College'] }
    });
    console.log('All degree-related sections:', allDegreeSections.map(s => ({ name: s.name, department: s.department })));
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixDepartmentNames();
