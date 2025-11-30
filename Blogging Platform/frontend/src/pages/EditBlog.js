import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogById } from '../redux/slices/blogSlice';
import BlogForm from '../components/blog/BlogForm';
import Loader from '../components/common/Loader';

const EditBlog = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const { currentBlog: blog, loading } = useSelector((state) => state.blogs);

  useEffect(() => {
    if (id) {
      dispatch(fetchBlogById(id));
    }
  }, [id, dispatch]);

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return <Loader text="Loading blog..." />;
  }

  if (blog && blog.author._id !== userInfo._id && userInfo.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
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
    <div className="bg-gray-50 min-h-screen py-8">
      <BlogForm blog={blog} />
    </div>
  );
};

export default EditBlog;