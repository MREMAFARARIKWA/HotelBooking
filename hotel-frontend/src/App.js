import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import RoomDetails from './pages/RoomDetails'; // <-- ADD THIS
import BookRoom from './pages/BookRoom';
import MyBookings from './pages/MyBookings';
import PaymentSuccess from "./pages/PaymentSuccess";
import Payment from "./pages/Payment";
import BookingSuccess from './pages/BookingSuccess';
import AdminRoute from './routes/AdminRoutes';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminRooms from './pages/admin/AdminRooms';
import AdminBookings from './pages/admin/AdminBookings';
import Navbar from './components/Navbar'; // <-- ADD THIS


function App() {
    return (
        <BrowserRouter>
            <Navbar /> {/* <-- ADD THIS */}
            <Routes>
                <Route path="users" element={<AdminUsers />} />
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/rooms/:id" element={<RoomDetails />} /> {/* <-- ADD THIS */}
                <Route path="/book-room/:id" element={<BookRoom />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/booking-success" element={<BookingSuccess />} />
                <Route element={<AdminRoute />}>
                    <Route path="/admin-dashboard" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="users" element={<AdminUsers />} />
                        <Route path="rooms" element={<AdminRooms />} />
                        <Route path="bookings" element={<AdminBookings />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default App;