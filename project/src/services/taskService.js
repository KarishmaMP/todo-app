import api from './api';

const buildQuery = (params = {}) => {
  const query = {};
  Object.keys(params).forEach((key) => {
    const value = params[key];
    if (value !== '' && value !== null && value !== undefined) {
      query[key] = value;
    }
  });
  return query;
};

export const taskService = {
  getTasks: (params = {}) => api.get('/tasks', { params: buildQuery(params) }),
  getTask: (id) => api.get(`/tasks/${id}`),
  createTask: (data) => api.post('/tasks', data),
  updateTask: (id, data) => api.put(`/tasks/${id}`, data),
  deleteTask: (id) => api.delete(`/tasks/${id}`),
  getStats: () => api.get('/tasks/stats'),
};
