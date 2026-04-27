const { v2: cloudinary } = require('cloudinary');

// Test Cloudinary configuration
console.log('Testing Cloudinary configuration...');

// Check environment variables
console.log('Environment variables check:');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '✅ Set' : '❌ Missing');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '✅ Set' : '❌ Missing');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '✅ Set' : '❌ Missing');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Test configuration by checking if we can access the API
async function testCloudinaryConnection() {
  try {
    console.log('\nTesting Cloudinary API connection...');
    
    // Try to list resources (this will test if credentials work)
    const result = await cloudinary.api.resources({ max_results: 1, type: 'upload' });
    console.log('✅ Cloudinary connection successful!');
    console.log('Cloudinary is properly configured and working.');
    
  } catch (error) {
    console.error('❌ Cloudinary connection failed:', error.message);
    
    if (error.message.includes('credentials')) {
      console.error('🔧 Fix: Check your Cloudinary environment variables');
    } else if (error.message.includes('cloud_name')) {
      console.error('🔧 Fix: CLOUDINARY_CLOUD_NAME is missing or incorrect');
    } else if (error.message.includes('api_key')) {
      console.error('🔧 Fix: CLOUDINARY_API_KEY is missing or incorrect');
    } else if (error.message.includes('api_secret')) {
      console.error('🔧 Fix: CLOUDINARY_API_SECRET is missing or incorrect');
    }
  }
}

// Test upload function
async function testUpload() {
  try {
    console.log('\nTesting Cloudinary upload...');
    
    // Create a simple test image buffer (1x1 pixel PNG)
    const testImageBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
    
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'test',
          public_id: `test_${Date.now()}`,
          resource_type: 'image'
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(testImageBuffer);
    });
    
    console.log('✅ Upload test successful!');
    console.log('Uploaded image URL:', uploadResult.secure_url);
    
    // Clean up - delete the test image
    await cloudinary.uploader.destroy(uploadResult.public_id);
    console.log('✅ Test image cleaned up');
    
  } catch (error) {
    console.error('❌ Upload test failed:', error.message);
  }
}

// Run tests
testCloudinaryConnection().then(() => {
  testUpload();
});
