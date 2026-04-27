# Cloudinary Setup Guide for Course Image Upload

## 🚨 **URGENT: Environment Variables Missing**

The course image upload is failing because Cloudinary environment variables are not configured.

## 📋 **Required Environment Variables**

Add these to your `.env.local` file:

```env
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key  
CLOUDINARY_API_SECRET=your_api_secret
```

## 🔧 **How to Get Cloudinary Credentials**

1. **Sign up for Cloudinary**: [https://cloudinary.com/users/register/free](https://cloudinary.com/users/register/free)

2. **Get your credentials**:
   - Go to Cloudinary Dashboard
   - Click on your account name in top right
   - Go to "Dashboard" tab
   - Copy the values:
     - **Cloud name** → `CLOUDINARY_CLOUD_NAME`
     - **API Key** → `CLOUDINARY_API_KEY`  
     - **API Secret** → `CLOUDINARY_API_SECRET`

3. **Add to your project**:
   - Create/open `.env.local` file in project root
   - Add the three environment variables above
   - **Restart your development server** after adding variables

## ✅ **Testing the Setup**

After setting up environment variables, run this test:

```bash
cd "c:\Users\Admin\Desktop\Karyon Clg\Karyon"
node scripts/test-cloudinary.js
```

You should see:
- ✅ Environment variables check: All Set
- ✅ Cloudinary connection successful!
- ✅ Upload test successful!

## 🐛 **Debugging Steps**

If still getting errors:

1. **Check server logs** - Look for DEBUG messages in terminal
2. **Verify FormData** - Check if image file is being sent correctly
3. **Test without image** - Try submitting course without image first

## 📁 **Files Modified**

- ✅ Backend: `/src/app/api/courses/route.ts` - Added comprehensive error logging
- ✅ Frontend: `/src/app/admin/courses/page.tsx` - Fixed error message handling  
- ✅ Config: `/src/lib/cloudinary.ts` - Cloudinary configuration
- ✅ Test: `/scripts/test-cloudinary.js` - Configuration test script

## 🎯 **Expected Behavior After Fix**

1. **Admin Panel**: Add Course form with image upload works
2. **Backend**: Image uploads to Cloudinary successfully
3. **Database**: Course saved with Cloudinary image URL
4. **Frontend**: Course images display on main website
5. **Error Messages**: Specific error messages instead of generic "Failed to save course"

## 🔍 **Common Issues & Solutions**

| Issue | Solution |
|-------|----------|
| "Must supply cloud_name" | Add CLOUDINARY_CLOUD_NAME to .env.local |
| "Invalid credentials" | Check API key and secret values |
| "Failed to upload image" | Verify internet connection and Cloudinary account |
| "Failed to save course" | Check server console for detailed error messages |

## 🚀 **Next Steps**

1. Add the three environment variables to `.env.local`
2. Restart the development server (`npm run dev`)
3. Test the course upload functionality
4. Check browser console and server logs for any remaining issues

---

**Note**: The image upload feature will only work after properly configuring Cloudinary environment variables.
