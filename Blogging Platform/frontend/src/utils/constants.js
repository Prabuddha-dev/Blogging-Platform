export const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

export const BLOG_CATEGORIES = [
  'Technology',
  'Programming',
  'Web Development',
  'Mobile Development',
  'AI & Machine Learning',
  'Data Science',
  'DevOps',
  'Cloud Computing',
  'Cybersecurity',
  'Blockchain',
  'UI/UX Design',
  'Career',
  'Tutorials',
  'Personal',
  'Other'
];

export const BLOG_TAGS = [
  'react', 'javascript', 'nodejs', 'python', 'webdev',
  'beginners', 'tutorial', 'coding', 'programming',
  'frontend', 'backend', 'database', 'api', 'mobile'
];

export const USER_ROLES = {
  USER: 'user',
  ADMIN: 'admin'
};