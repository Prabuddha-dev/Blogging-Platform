import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogs } from '../../redux/slices/blogSlice';
import BlogList from '../blog/BlogList';

const UserBlogs = ({ userId }) => {
  const dispatch = useDispatch();
  const { blogs, loading, error } = useSelector((state) => state.blogs);

  useEffect(() => {
    dispatch(fetchBlogs({ author: userId }));
  }, [dispatch, userId]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Blogs</h2>
      <BlogList blogs={blogs} loading={loading} error={error} />
    </div>
  );
};

export default UserBlogs;