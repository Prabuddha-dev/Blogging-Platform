const express = require('express');
const {
  createComment,
  getBlogComments,
  updateComment,
  deleteComment,
  likeComment,
  getCommentReplies
} = require('../controllers/commentController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/blog/:blogId', optionalAuth, getBlogComments);
router.get('/:commentId/replies', getCommentReplies);

// Protected routes
router.post('/blog/:blogId', protect, createComment);
router.put('/:commentId', protect, updateComment);
router.delete('/:commentId', protect, deleteComment);
router.post('/:commentId/like', protect, likeComment);

module.exports = router;