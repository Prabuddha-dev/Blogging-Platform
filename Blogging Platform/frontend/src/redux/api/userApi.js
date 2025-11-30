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

export const userApi = {
  getProfile: () => API.get('/auth/profile'),
  updateProfile: (userData) => API.put('/users/profile', userData),
  getUserBlogs: (userId, params = {}) => API.get(`/users/${userId}/blogs`, { params }),
  uploadAvatar: (formData) => API.post('/users/upload-profile', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};