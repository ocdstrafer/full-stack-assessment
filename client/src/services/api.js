import axios from 'axios';

const API = axios.create({
    baseURL: '/api'
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 responses (expired/invalid token)
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
        return Promise.reject(error);
    }
);

// Auth API
export const loginUser = (formData) => API.post('/auth/login', formData);
export const registerUser = (formData) => API.post('/auth/register', formData);
export const getCurrentUser = () => API.get('/auth/me');

// Events API
export const getEvents = (params) => API.get('/events', { params });
export const getEvent = (id) => API.get(`/events/${id}`);
export const getEventStats = () => API.get('/events/stats');
export const createEvent = (data) => API.post('/events', data);
export const updateEvent = (id, data) => API.put(`/events/${id}`, data);
export const deleteEvent = (id) => API.delete(`/events/${id}`);
export const registerForEvent = (id) => API.post(`/events/${id}/register`);
export const unregisterFromEvent = (id) => API.post(`/events/${id}/unregister`);

// Goals API
export const getGoals = () => API.get('/goals');
export const getGoal = (number) => API.get(`/goals/${number}`);

export default API;
