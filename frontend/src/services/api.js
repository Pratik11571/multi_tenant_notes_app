import axios from 'axios';

// API URL configuration - automatically uses production URL when deployed
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';
console.log('API_URL:', API_URL);
console.log('Environment:', import.meta.env.MODE);

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 second timeout
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;