import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Add token to requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const courseAPI = {
  getAll: () => axios.get(`${API_BASE}/courses`),
  getById: (id) => axios.get(`${API_BASE}/courses/${id}`),
  create: (data) => axios.post(`${API_BASE}/courses`, data),
  update: (id, data) => axios.put(`${API_BASE}/courses/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/courses/${id}`),
};

export const lessonAPI = {
  getAll: () => axios.get(`${API_BASE}/lessons`),
  getByCourse: (courseId) => axios.get(`${API_BASE}/lessons/course/${courseId}`),
  getById: (id) => axios.get(`${API_BASE}/lessons/${id}`),
  create: (data) => axios.post(`${API_BASE}/lessons`, data),
  update: (id, data) => axios.put(`${API_BASE}/lessons/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/lessons/${id}`),
};

export const studentAPI = {
  getAll: () => axios.get(`${API_BASE}/students`),
  getById: (id) => axios.get(`${API_BASE}/students/${id}`),
  create: (data) => axios.post(`${API_BASE}/students`, data),
  update: (id, data) => axios.put(`${API_BASE}/students/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/students/${id}`),
};

export const enrollmentAPI = {
  getAll: () => axios.get(`${API_BASE}/enrollments`),
  getByStudent: (studentId) => axios.get(`${API_BASE}/enrollments/student/${studentId}`),
  getByCourse: (courseId) => axios.get(`${API_BASE}/enrollments/course/${courseId}`),
  create: (data) => axios.post(`${API_BASE}/enrollments`, data),
  markCompleted: (data) => axios.post(`${API_BASE}/enrollments/mark-completed`, data),
  update: (id, data) => axios.put(`${API_BASE}/enrollments/${id}`, data),
  delete: (id) => axios.delete(`${API_BASE}/enrollments/${id}`),
};
