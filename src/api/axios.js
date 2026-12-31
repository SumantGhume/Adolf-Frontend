import axios from 'axios';

// Normalize base URL: strip trailing slashes and accidental trailing `/api`
// so paths like `/api/products` never resolve to `/api/api/products`
const RAW_API_URL = (import.meta.env.VITE_API_URL || '').trim();
const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '').replace(/\/api$/i, '');

if (import.meta.env.PROD && !API_BASE_URL) {
  console.error(
    '[ADOLF Solutions] VITE_API_URL is not configured. Set it in your Vercel frontend project environment variables.'
  );
}

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adolf_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
