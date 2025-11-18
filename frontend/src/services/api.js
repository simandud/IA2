import axios from 'axios';
import useAuthStore from '../store/useAuthStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - logout user
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/api/auth/register', userData),
  login: (credentials) => api.post('/api/auth/login', credentials),
  getMe: () => api.get('/api/auth/me'),
  updateProfile: (data) => api.put('/api/auth/profile', data),
  getUsers: () => api.get('/api/auth/users'),
  getUserById: (id) => api.get(`/api/auth/users/${id}`),
};

// Product APIs
export const productAPI = {
  getAll: (params) => api.get('/api/products', { params }),
  getById: (id) => api.get(`/api/products/${id}`),
  create: (data) => api.post('/api/products', data),
  update: (id, data) => api.put(`/api/products/${id}`, data),
  delete: (id) => api.delete(`/api/products/${id}`),
  getFeatured: () => api.get('/api/products/featured'),
};

// Post APIs
export const postAPI = {
  getAll: (params) => api.get('/api/posts', { params }),
  getById: (id) => api.get(`/api/posts/${id}`),
  create: (data) => api.post('/api/posts', data),
  update: (id, data) => api.put(`/api/posts/${id}`, data),
  delete: (id) => api.delete(`/api/posts/${id}`),
  like: (id) => api.post(`/api/posts/${id}/like`),
  comment: (id, content) => api.post(`/api/posts/${id}/comment`, { content }),
};

// Task APIs
export const taskAPI = {
  getAll: (params) => api.get('/api/tasks', { params }),
  getById: (id) => api.get(`/api/tasks/${id}`),
  create: (data) => api.post('/api/tasks', data),
  update: (id, data) => api.put(`/api/tasks/${id}`, data),
  delete: (id) => api.delete(`/api/tasks/${id}`),
  addComment: (id, content) => api.post(`/api/tasks/${id}/comment`, { content }),
};

// Order APIs
export const orderAPI = {
  create: (data) => api.post('/api/orders', data),
  getById: (id) => api.get(`/api/orders/${id}`),
  getMyOrders: () => api.get('/api/orders/myorders'),
  getAll: () => api.get('/api/orders'),
  updateToPaid: (id, data) => api.put(`/api/orders/${id}/pay`, data),
  updateToDelivered: (id) => api.put(`/api/orders/${id}/deliver`),
  updateStatus: (id, status) => api.put(`/api/orders/${id}/status`, { status }),
};

// AI APIs
export const aiAPI = {
  chat: (message, conversationHistory) =>
    api.post('/api/ai/chat', { message, conversationHistory }),
  getRecommendations: (preferences) =>
    api.post('/api/ai/recommendations', { preferences }),
  analyzeIntent: (message) =>
    api.post('/api/ai/analyze-intent', { message }),
};

export default api;
