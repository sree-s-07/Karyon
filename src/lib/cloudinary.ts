import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create Cloudinary storage for multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: (req: any, file: any) => {
    return {
      folder: 'courses', // Store images in 'courses' folder
      format: file.originalname.split('.').pop() || 'jpg',
      public_id: `course_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`,
    };
  },
});

export { cloudinary, storage };
