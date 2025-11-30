import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Heart, MessageCircle, User } from 'lucide-react';
import { formatDate, truncateText, getReadingTime } from '../../utils/helpers';

const BlogCard = ({ blog }) => {
  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {blog.featuredImage && (
        <Link to={`/blogs/${blog._id}`}>
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full h-48 object-cover"
          />
        </Link>
      )}
      
      <div className="p-6">
        {/* Categories */}
        {blog.categories && blog.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {blog.categories.slice(0, 2).map((category, index) => (
              <span
                key={index}
                className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <Link to={`/blogs/${blog._id}`}>
          <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-3 line-clamp-2">
            {blog.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {blog.excerpt || truncateText(blog.content, 120)}
        </p>

        {/* Meta Information */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {/* Author */}
            <div className="flex items-center space-x-2">
              {blog.author?.profilePicture ? (
                <img
                  src={blog.author.profilePicture}
                  alt={blog.author.username}
                  className="w-6 h-6 rounded-full"
                />
              ) : (
                <User size={16} className="text-gray-400" />
              )}
              <span>{blog.author?.username}</span>
            </div>

            {/* Date */}
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-4">
            {/* Reading Time */}
            <div className="flex items-center space-x-1">
              <Clock size={14} />
              <span>{getReadingTime(blog.content)} min read</span>
            </div>

            {/* Likes */}
            <div className="flex items-center space-x-1">
              <Heart size={14} />
              <span>{blog.likesCount || 0}</span>
            </div>

            {/* Comments */}
            <div className="flex items-center space-x-1">
              <MessageCircle size={14} />
              <span>{blog.commentsCount || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;