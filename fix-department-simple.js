const mongoose = require('mongoose');

// Direct MongoDB connection without models
async function fixDepartmentNames() {
  try {
    await mongoose.connect('mongodb://localhost:27017/karyon-college');
    console.log('Connected to MongoDB');
    
    // Access the database and list all collections
    const db = mongoose.connection.db;
    console.log('Database name:', db.databaseName);
    
    // List all collections
    const collections = await db.listCollections().toArray();
    console.log('Available collections:', collections.map(c => c.name));
    
    // Try different possible collection names
    const possibleNames = ['coursesections', 'course_sections', 'course-sections', 'sections'];
    let collection = null;
    
    for (const name of possibleNames) {
      const coll = db.collection(name);
      const count = await coll.countDocuments();
      console.log(`Collection '${name}' has ${count} documents`);
      if (count > 0) {
        collection = coll;
        break;
      }
    }
    
    if (!collection) {
      console.log('No sections found in any collection');
      await mongoose.connection.close();
      return;
    }
    
    // Find ALL sections to see what's in the database
    const allSections = await collection.find({}).toArray();
    console.log('All sections in database:', allSections.map(s => ({ name: s.name, department: s.department })));
    
    // Find sections with incorrect department name
    const wrongSections = await collection.find({ department: 'Degree College' }).toArray();
    console.log('Found sections with wrong department name:', wrongSections.map(s => ({ name: s.name, department: s.department })));
    
    // Update sections with incorrect department name
    const result = await collection.updateMany(
      { department: 'Degree College' },
      { $set: { department: 'Degree Science' } }
    );
    
    console.log('Updated', result.modifiedCount, 'sections');
    
    // Verify the update
    const updatedSections = await collection.find({ department: 'Degree Science' }).toArray();
    console.log('Sections now in Degree Science:', updatedSections.map(s => ({ name: s.name, department: s.department })));
    
    mongoose.connection.close();
    console.log('Database connection closed');
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixDepartmentNames();
