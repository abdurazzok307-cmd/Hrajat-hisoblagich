import axios from 'axios';

export const TOKEN_KEY = 'xh-token';

const baseURL = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api`;

export const api = axios.create({
  baseURL,
  // Render bepul tarifida server "uyg'onishi" ~50 soniya olishi mumkin
  timeout: 60_000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    let message = error.response?.data?.message;

    if (!message) {
      if (error.code === 'ECONNABORTED') message = 'Server javob bermadi. Birozdan soʻng qayta urinib koʻring';
      else if (!error.response) message = 'Server bilan bogʻlanib boʻlmadi. Internet aloqasini tekshiring';
      else message = 'Kutilmagan xatolik yuz berdi';
    }

    // Token eskirgan bo'lsa — butun ilovaga xabar beramiz (AuthContext tinglaydi)
    if (status === 401 && !error.config?.url?.startsWith('/auth/')) {
      window.dispatchEvent(new CustomEvent('auth:expired'));
    }

    const normalized = new Error(message);
    normalized.status = status;
    normalized.fields = error.response?.data?.errors;
    return Promise.reject(normalized);
  },
);
