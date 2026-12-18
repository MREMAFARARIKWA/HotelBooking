import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllUsers, getAllRooms, getAllBookings } from '../../services/adminService';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ users: 0, rooms: 0, bookings: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const load = async () => {
            try {
                const [usersRes, roomsRes, bookingsRes] = await Promise.all([
                    getAllUsers(),
                    getAllRooms(),
                    getAllBookings(),
                ]);
                setStats({
                    users: usersRes.data.length,
                    rooms: roomsRes.data.length,
                    bookings: bookingsRes.data.length,
                });
            } catch (err) {
                console.log(err);
                setError('Failed to load stats. Check backend endpoints / console.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) return <p>Loading stats...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;

    const cardStyle = {
        border: '1px solid #eee',
        padding: 20,
        borderRadius: 12,
        flex: 1,
        cursor: 'pointer',
        transition: 'all 0.2s',
    };

    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, Admin.</p>
            <p style={{ color: '#666', fontSize: 14 }}>Click a card to view details →</p>

            <div style={{ display: 'flex', gap: 16, marginTop: 20 }}>
                {/* USERS CARD */}
                <div
                    style={cardStyle}
                    onClick={() => navigate('/admin-dashboard/users')}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                    <h3>Total Users</h3><h2>{stats.users}</h2>
                    <p style={{ color: '#666', fontSize: 13 }}>View all users →</p>
                </div>

                {/* ROOMS CARD */}
                <div
                    style={cardStyle}
                    onClick={() => navigate('/admin-dashboard/rooms')}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                    <h3>Total Rooms</h3><h2>{stats.rooms}</h2>
                    <p style={{ color: '#666', fontSize: 13 }}>View all rooms →</p>
                </div>

                {/* BOOKINGS CARD */}
                <div
                    style={cardStyle}
                    onClick={() => navigate('/admin-dashboard/bookings')}
                    onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                    <h3>Total Bookings</h3><h2>{stats.bookings}</h2>
                    <p style={{ color: '#666', fontSize: 13 }}>View all bookings →</p>
                </div>
            </div>
        </div>
    );
}