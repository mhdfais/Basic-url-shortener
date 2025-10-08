import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const shortenUrl = async (originalUrl) => {
  const response = await api.post('/api/shorten', { originalUrl });
  return response.data;
};

export const getAllUrls = async () => {
  const response = await api.get('/api/urls');
  return response.data;
};

export default api;