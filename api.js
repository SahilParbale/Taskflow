import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Task API endpoints
export const taskAPI = {
    // Get all tasks with optional filters
    getTasks: (params = {}) => {
        return api.get('/tasks', { params });
    },

    // Get single task by ID
    getTask: (id) => {
        return api.get(`/tasks/${id}`);
    },

    // Create new task
    createTask: (taskData) => {
        return api.post('/tasks', taskData);
    },

    // Update task
    updateTask: (id, taskData) => {
        return api.put(`/tasks/${id}`, taskData);
    },

    // Delete task
    deleteTask: (id) => {
        return api.delete(`/tasks/${id}`);
    },
};

export default api;
