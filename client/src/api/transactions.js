import { api } from './client';

/** Bo'sh qiymatli parametrlarni olib tashlaydi */
const clean = (params) => Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null));

export const transactionsApi = {
  list: (params = {}) => api.get('/transactions', { params: clean(params) }).then((r) => r.data.transactions),
  stats: (month) => api.get('/transactions/stats', { params: { month } }).then((r) => r.data),
  create: (payload) => api.post('/transactions', payload).then((r) => r.data.transaction),
  update: (id, payload) => api.put(`/transactions/${id}`, payload).then((r) => r.data.transaction),
  remove: (id) => api.delete(`/transactions/${id}`).then((r) => r.data),
};
