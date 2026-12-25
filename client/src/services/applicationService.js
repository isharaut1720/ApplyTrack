import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

export async function getApplications(filters = {}) {
  const response = await api.get('/applications', { params: filters });
  return response.data;
}

export async function createApplication(application) {
  const response = await api.post('/applications', application);
  return response.data;
}

export async function updateApplication(id, changes) {
  const response = await api.put(`/applications/${id}`, changes);
  return response.data;
}

export async function deleteApplication(id) {
  const response = await api.delete(`/applications/${id}`);
  return response.data;
}
