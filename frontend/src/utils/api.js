import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000' });
export const checkIn = async fd => (await api.post('/attendance/checkin', fd, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const checkOut = async fd => (await api.post('/attendance/checkout', fd, { headers: { 'Content-Type': 'multipart/form-data' } })).data;
export const getHistory = async id => (await api.get(`/attendance/user/${id}`)).data;
export const getImageUrl = p => p ? `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}${p}` : '';
