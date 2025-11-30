import React from 'react';
import BlogCard from './BlogCard';
import Loader from '../common/Loader';

const BlogList = ({ blogs, loading, error }) => {
  if (loading) {
    return <Loader text="Loading blogs..." />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto">
          {error}
        </div>
      </div>
    );
  }

  if (!blogs || blogs.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">No blogs found</div>
        <p className="text-gray-400 mt-2">Be the first to write a blog post!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map((blog) => (
        <BlogCard key={blog._id} blog={blog} />
      ))}
    </div>
  );
};

export default BlogList;