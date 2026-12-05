/**
 * Axios API Instance
 * Pre-configured with base URL and JWT auth interceptor
 */

import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request Interceptor: attach JWT token ─────────────────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ic_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response Interceptor: handle 401 globally ─────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ic_token');
      localStorage.removeItem('ic_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ── API service functions ─────────────────────────────────────────────────────

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data),
};

// Interview
export const interviewAPI = {
  generate: (data) => api.post('/interviews/generate', data),
  evaluate: (data) => api.post('/interviews/evaluate', data),
  complete: (data) => api.post('/interviews/complete', data),
  getHistory: (params) => api.get('/interviews/history', { params }),
  getById: (id) => api.get(`/interviews/${id}`),
};

// Resume
export const resumeAPI = {
  upload: (formData) => api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60000, // PDF parsing can be slow
  }),
  getHistory: () => api.get('/resume/history'),
  getById: (id) => api.get(`/resume/${id}`),
};

// Company
export const companyAPI = {
  getAll: () => api.get('/company/list'),
  getBySlug: (slug) => api.get(`/company/${slug}`),
};

// Dashboard
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// Mentor
export const mentorAPI = {
  chat: (data) => api.post('/mentor/chat', data),
};

// Coding
export const codingAPI = {
  getQuestions: (params) => api.get('/coding/questions', { params }),
  getById: (id) => api.get(`/coding/questions/${id}`),
  execute: (data) => api.post('/coding/execute', data),
};

// Admin
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/admin/users', { params }),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
};

export default api;
