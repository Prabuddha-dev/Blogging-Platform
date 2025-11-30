const express = require('express');
const {
  getUserProfile,
  updateProfile,
  getUserBlogs,
  getAllUsers,
  updateUserStatus
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');
const { upload, handleUploadErrors } = require('../middleware/uploadMiddleware');

const router = express.Router();

// Public routes
router.get('/profile/:id', getUserProfile);
router.get('/:userId/blogs', getUserBlogs);

// Protected routes
router.put('/profile', protect, updateProfile);

// Admin routes
router.get('/', protect, admin, getAllUsers);
router.put('/:id/status', protect, admin, updateUserStatus);

// Upload profile picture route
router.post(
  '/upload-profile',
  protect,
  upload.single('profilePicture'),
  handleUploadErrors,
  (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    // For local storage, return the file path
    // In production, you'd want to upload to Cloudinary or AWS S3
    const fileUrl = `/uploads/${req.file.filename}`;
    
    res.json({
      message: 'File uploaded successfully',
      imageUrl: fileUrl,
      filename: req.file.filename
    });
  }
);

module.exports = router;