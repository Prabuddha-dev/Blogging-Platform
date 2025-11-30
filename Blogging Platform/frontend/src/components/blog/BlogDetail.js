import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogById, likeBlog } from '../../redux/slices/blogSlice';
import { Calendar, Clock, Heart, MessageCircle, User, ArrowLeft } from 'lucide-react';
import { formatDate, getReadingTime } from '../../utils/helpers';
import Loader from '../common/Loader';

const BlogDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentBlog: blog, loading, error } = useSelector((state) => state.blogs);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (id) {
      dispatch(fetchBlogById(id));
    }
  }, [id, dispatch]);

  const handleLike = () => {
    if (userInfo && blog) {
      dispatch(likeBlog(blog._id));
    }
  };

  if (loading) {
    return <Loader text="Loading blog..." />;
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">Blog not found</div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto bg-white">
      {/* Back Button */}
      <div className="p-6">
        <Link
          to="/blogs"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Blogs
        </Link>
      </div>

      {/* Featured Image */}
      {blog.featuredImage && (
        <div className="px-6">
          <img
            src={blog.featuredImage}
            alt={blog.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Blog Content */}
      <div className="p-6">
        {/* Categories */}
        {blog.categories && blog.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.categories.map((category, index) => (
              <span
                key={index}
                className="inline-block bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {blog.title}
        </h1>

        {/* Excerpt */}
        {blog.excerpt && (
          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            {blog.excerpt}
          </p>
        )}

        {/* Meta Information */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 py-4 border-y border-gray-200">
          {/* Author Info */}
          <div className="flex items-center space-x-3">
            {blog.author?.profilePicture ? (
              <img
                src={blog.author.profilePicture}
                alt={blog.author.username}
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <User size={20} className="text-white" />
              </div>
            )}
            <div>
              <p className="font-medium text-gray-900">{blog.author?.username}</p>
              <p className="text-sm text-gray-500">Author</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center space-x-6 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar size={16} />
              <span>{formatDate(blog.createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>{getReadingTime(blog.content)} min read</span>
            </div>
            <button
              onClick={handleLike}
              disabled={!userInfo}
              className={`flex items-center space-x-1 ${
                userInfo ? 'hover:text-red-600 cursor-pointer' : 'cursor-not-allowed'
              }`}
            >
              <Heart size={16} />
              <span>{blog.likesCount || 0}</span>
            </button>
            <div className="flex items-center space-x-1">
              <MessageCircle size={16} />
              <span>{blog.commentsCount || 0}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        {/* Tags */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};

export default BlogDetail;