import axios from 'axios';

export const BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: BASE_URL,
});

export const getProfile = () => api.get('/portfolio');
export const getProjects = () => api.get('/projects');
export const getCertifications = () => api.get('/certifications');
export const sendContact = (data: { name: string, email: string, message: string }) => api.post('/contact', data);

export default api;
