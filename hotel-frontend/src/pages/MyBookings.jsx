import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getMyBookings } from '../services/hotelServices';
import axios from 'axios';

export default function MyBookings() {
    const [user] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));
    const [bookings, setBookings] = useState([]);

    const load = useCallback(() => {
        if (!user?.id) return;
        getMyBookings(user.id).then(res => setBookings(res.data)).catch(console.log);
    }, [user?.id]);

    useEffect(() => {
        load();
    }, [load]);

    // ONLY ONE cancel - this is the fixed one
    const cancel = async (id) => {
        if (!window.confirm("Cancel this booking?")) return;
        try {
            await axios.delete(`http://localhost:8081/api/bookings/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            load();
        } catch (error) {
            console.error("Error canceling booking:", error);
        }
    };

    const statusColor = (s) => {
        if (s === 'CONFIRMED') return 'green';
        if (s === 'PENDING') return 'orange';
        if (s === 'CANCELLED') return 'red';
        return 'gray';
    };

    if (!user) {
        return <div style={{ padding: 20 }}><p>Please login <Link to="/login">Login</Link></p></div>;
    }

    return (
        <div style={{ padding: 20 }}>
            <Link to="/dashboard">← Dashboard</Link>
            <h1>My Bookings - {user.firstName}</h1>

            {bookings.length === 0 ? (
                <p>No bookings yet. <Link to="/rooms">Book a room</Link></p>
            ) : (
                <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20 }}>
                    <thead>
                    <tr style={{ background: '#eee' }}>
                        <th>Ref</th>
                        <th>Room</th>
                        <th>Check-In</th>
                        <th>Check-Out</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                    {bookings.map(b => (
                        <tr key={b.id}>
                            <td><b>{b.bookingReference}</b></td>
                            <td>{b.room?.roomNumber} ({b.room?.roomType})</td>
                            <td>{b.checkInDate}</td>
                            <td>{b.checkOutDate}</td>
                            <td>R{b.totalPrice}</td>
                            <td style={{ color: statusColor(b.status), fontWeight: 'bold' }}>{b.status}</td>
                            <td>
                                {b.status !== 'CANCELLED' && (
                                    <button onClick={() => cancel(b.id)} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px' }}>Cancel</button>
                                )}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}