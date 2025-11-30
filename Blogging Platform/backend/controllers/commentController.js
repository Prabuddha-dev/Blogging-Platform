const Comment = require('../models/Comment');
const Blog = require('../models/Blog');

// Create a new comment
exports.createComment = async (req, res) => {
  try {
    const { content, parentComment } = req.body;
    const blogId = req.params.blogId;

    // Check if blog exists
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }

    const comment = await Comment.create({
      content,
      author: req.user._id,
      blog: blogId,
      parentComment: parentComment || null
    });

    // Update blog comments count
    await Blog.findByIdAndUpdate(blogId, {
      $inc: { commentsCount: 1 }
    });

    await comment.populate('author', 'username profilePicture');

    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get comments for a blog
exports.getBlogComments = async (req, res) => {
  try {
    const { blogId } = req.params;
    
    const comments = await Comment.find({ blog: blogId, parentComment: null })
      .populate('author', 'username profilePicture')
      .populate({
        path: 'replies',
        populate: {
          path: 'author',
          select: 'username profilePicture'
        }
      })
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a comment
exports.updateComment = async (req, res) => {
  try {
    const { content } = req.body;

    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user owns the comment or is admin
    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this comment' });
    }

    comment.content = content;
    comment.isEdited = true;
    await comment.save();

    await comment.populate('author', 'username profilePicture');

    res.json(comment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a comment
exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    // Check if user owns the comment or is admin
    if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this comment' });
    }

    // Delete comment and its replies
    await Comment.deleteMany({
      $or: [
        { _id: comment._id },
        { parentComment: comment._id }
      ]
    });

    // Update blog comments count
    await Blog.findByIdAndUpdate(comment.blog, {
      $inc: { commentsCount: -1 }
    });

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Like/unlike a comment
exports.likeComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({ message: 'Comment not found' });
    }

    const hasLiked = comment.likes.includes(req.user._id);

    if (hasLiked) {
      comment.likes = comment.likes.filter(like => like.toString() !== req.user._id.toString());
    } else {
      comment.likes.push(req.user._id);
    }

    await comment.save();
    res.json({ likesCount: comment.likes.length, hasLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get comment replies
exports.getCommentReplies = async (req, res) => {
  try {
    const replies = await Comment.find({ parentComment: req.params.commentId })
      .populate('author', 'username profilePicture')
      .sort({ createdAt: 1 });

    res.json(replies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};