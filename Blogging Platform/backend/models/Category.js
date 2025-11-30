const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    maxlength: 50
  },
  description: {
    type: String,
    maxlength: 200
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  blogCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Generate slug from name before saving
categorySchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '') // remove invalid chars
      .replace(/\s+/g, '-') // replace spaces with -
      .replace(/-+/g, '-'); // replace multiple - with single -
  }
  next();
});

// Static method to get categories with blog counts
categorySchema.statics.getCategoriesWithCounts = async function() {
  return await this.aggregate([
    {
      $lookup: {
        from: 'blogs',
        localField: 'name',
        foreignField: 'categories',
        as: 'blogs'
      }
    },
    {
      $project: {
        name: 1,
        description: 1,
        slug: 1,
        isActive: 1,
        blogCount: { $size: '$blogs' },
        createdAt: 1,
        updatedAt: 1
      }
    },
    {
      $sort: { blogCount: -1 }
    }
  ]);
};

module.exports = mongoose.model('Category', categorySchema);