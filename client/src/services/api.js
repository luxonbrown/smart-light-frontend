import axios from 'axios';
import toast from 'react-hot-toast';
import { clearSession } from '../utils/session';

const base = import.meta.env.VITE_API_URL;
const api = axios.create({ baseURL: base ? `${base}/api` : '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      clearSession();
      toast.error('Session expired. Redirecting to login...');
      setTimeout(() => { window.location.href = '/login'; }, 1000);
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  block: (id) => api.put(`/users/block/${id}`),
  remove: (id) => api.delete(`/users/${id}`),
  resetPassword: (id) => api.put(`/users/reset-password/${id}`),
};

export const housesAPI = {
  getAll: () => api.get('/houses'),
  getMine: () => api.get('/houses/mine'),
  create: (data) => api.post('/houses', data),
  update: (id, data) => api.put(`/houses/${id}`, data),
  delete: (id) => api.delete(`/houses/${id}`),
};

export const roomsAPI = {
  getAll: (params) => api.get('/rooms', { params }),
  getActive: () => api.get('/rooms/active'),
  create: (data) => api.post('/rooms', data),
  update: (id, data) => api.put(`/rooms/${id}`, data),
  delete: (id) => api.delete(`/rooms/${id}`),
  toggle: (id) => api.patch(`/rooms/toggle/${id}`),
};

export const feedbackAPI = {
  send: (data) => api.post('/feedback', data),
  getAll: () => api.get('/feedback'),
  respond: (id, data) => api.put(`/feedback/respond/${id}`, data),
  markReviewed: (id) => api.put(`/feedback/review/${id}`),
  delete: (id) => api.delete(`/feedback/${id}`),
};

export const logsAPI = {
  getAll: () => api.get('/logs'),
  getByUser: (id) => api.get(`/logs/user/${id}`),
  getStats: () => api.get('/logs/stats'),
};

export const settingsAPI = {
  updateUsername: (data) => api.put('/settings/username', data),
  updatePassword: (data) => api.put('/settings/password', data),
};

export const notificationsAPI = {
  getMine: () => api.get('/notifications'),
  getUnreadCount: () => api.get('/notifications/unread-count'),
  markRead: (id) => api.put(`/notifications/read/${id}`),
  markAllRead: () => api.put('/notifications/read-all'),
};

export default api;
