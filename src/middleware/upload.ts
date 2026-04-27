import multer from 'multer';
import { storage } from '@/lib/cloudinary';

// File filter to allow only images
const fileFilter = (req: any, file: any, cb: any) => {
  // Check if the file is an image
  if (file.mimetype.startsWith('image/')) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Only image files are allowed'), false); // Reject the file
  }
};

// Multer configuration for course image uploads
const uploadCourseImage = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB limit
  },
});

export { uploadCourseImage };
