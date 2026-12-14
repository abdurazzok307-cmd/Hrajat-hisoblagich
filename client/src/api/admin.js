import { api } from './client';

export const adminApi = {
  overview: () => api.get('/admin/overview').then((r) => r.data),
  users: ({ search = '', page = 1 } = {}) =>
    api.get('/admin/users', { params: { page, ...(search && { search }) } }).then((r) => r.data),
};
