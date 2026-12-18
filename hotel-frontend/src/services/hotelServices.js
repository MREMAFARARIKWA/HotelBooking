import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8081/api', // make sure this matches your backend port (8080 or 8081?)
});

// Add token ONLY if it exists
API.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token && token !== "null" && token !== "undefined") {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete config.headers.Authorization; // Don't send Bearer null
    }
    return config;
});

export const getRooms = () => {
    return API.get('/rooms');
};

export const getRoomById = (id) => {
    return API.get(`/rooms/${id}`);
};

// UPDATED - userId is now optional for guest booking
export const createBooking = (roomId, userId, checkIn, checkOut) => {
    // If no userId (guest), send 0 or don't send userId
    const params = new URLSearchParams();
    params.append("roomId", roomId);
    if (userId) params.append("userId", userId);
    params.append("checkInDate", checkIn);
    params.append("checkOutDate", checkOut);

    return API.post(`/bookings?${params.toString()}`);
};



export const getMyBookings = (userId) => {
    if (!userId) return Promise.resolve({ data: [] }); // return empty if not logged in
    return API.get(`/bookings/user/${userId}`);
};