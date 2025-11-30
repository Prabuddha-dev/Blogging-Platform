import axios from 'axios';
import { API_BASE_URL } from '../../utils/constants';

const API = axios.create({
  baseURL: API_BASE_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const blogApi = {
  getBlogs: (params = {}) => API.get('/blogs', { params }),
  getBlogById: (id) => API.get(`/blogs/${id}`),
  createBlog: (blogData) => API.post('/blogs', blogData),
  updateBlog: (id, blogData) => API.put(`/blogs/${id}`, blogData),
  deleteBlog: (id) => API.delete(`/blogs/${id}`),
  likeBlog: (id) => API.post(`/blogs/${id}/like`),
};