import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBlogs } from '../redux/slices/blogSlice';
import { BookOpen, Users, TrendingUp, ArrowRight } from 'lucide-react';
import BlogList from '../components/blog/BlogList';

const Home = () => {
  const dispatch = useDispatch();
  const { blogs, loading } = useSelector((state) => state.blogs);
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchBlogs({ limit: 6, sortBy: 'createdAt', sortOrder: 'desc' }));
  }, [dispatch]);

  const featuredBlogs = blogs.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Share Your Story with the World
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              A modern blogging platform where writers connect, share knowledge, and inspire millions of readers worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {userInfo ? (
                <Link
                  to="/blogs/create"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors inline-flex items-center justify-center"
                >
                  Write Your First Blog
                  <ArrowRight size={20} className="ml-2" />
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors"
                >
                  Start Writing Now
                </Link>
              )}
              <Link
                to="/blogs"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Explore Blogs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <BookOpen className="mx-auto h-12 w-12 text-blue-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">1,000+</div>
              <div className="text-gray-600">Blogs Published</div>
            </div>
            <div className="p-6">
              <Users className="mx-auto h-12 w-12 text-blue-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Active Writers</div>
            </div>
            <div className="p-6">
              <TrendingUp className="mx-auto h-12 w-12 text-blue-600 mb-4" />
              <div className="text-3xl font-bold text-gray-900 mb-2">50K+</div>
              <div className="text-gray-600">Monthly Readers</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Blogs */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Blogs
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover the latest and most popular stories from our community of writers
            </p>
          </div>

          <BlogList blogs={featuredBlogs} loading={loading} />

          <div className="text-center mt-12">
            <Link
              to="/blogs"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg"
            >
              View All Blogs
              <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Start Your Blogging Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of writers who are already sharing their stories and building their audience.
          </p>
          {!userInfo && (
            <Link
              to="/register"
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors inline-block"
            >
              Create Your Account
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;