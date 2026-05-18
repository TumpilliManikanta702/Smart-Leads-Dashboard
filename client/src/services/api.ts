import axios from 'axios';
import { useAuthStore } from '../store/authStore';

let API_URL = import.meta.env.VITE_API_URL || '';

// Ensure the URL always ends with /api
if (API_URL && !API_URL.endsWith('/api')) {
  if (API_URL.endsWith('/')) {
    API_URL = API_URL.slice(0, -1);
  }
  API_URL += '/api';
}

if (!API_URL) {
  API_URL = '/api';
}

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
