import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (email: string, password: string) =>
    api.post('/auth/sign_up', {
      user: { email, password, password_confirmation: password },
    }),
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
};

export const timesheetsAPI = {
  getAll: () => api.get('/timesheets'),
  create: (description: string, rate: number) =>
    api.post('/timesheets', {
      time_sheet: { description, rate },
    }),
  getOne: (id: string) => api.get(`/timesheets/${id}`),
  delete: (id: string) => api.delete(`/timesheets/${id}`),
  createLineItem: (timeSheetId: string, date: string, minutes: number) =>
    api.post(`/timesheets/${timeSheetId}/line_items`, {
      line_item: { date, minutes },
    })
};

export default api;
