import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import BlogForm from '../components/blog/BlogForm';

const CreateBlog = () => {
  const { userInfo } = useSelector((state) => state.auth);

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <BlogForm />
    </div>
  );
};

export default CreateBlog;