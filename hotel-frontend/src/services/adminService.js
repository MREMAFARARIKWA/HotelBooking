import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:8081/api' });

// Attach token automatically to every admin request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const getAllUsers = () => API.get('/users');
export const getAllRooms = () => API.get('/rooms');
export const getAllBookings = () => API.get('/bookings');