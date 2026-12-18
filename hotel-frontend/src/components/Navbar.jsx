import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const storedUser = JSON.parse(localStorage.getItem('user') || 'null');

    // Don't show navbar on Login / Register pages
    if (location.pathname === '/' || location.pathname === '/register' || location.pathname.startsWith('/admin-dashboard')){
        return null;
    }

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <nav style={{ display: 'flex', gap: 15, alignItems: 'center', padding: '12px 20px', background: '#222', color: 'white' }}>
            <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Hotel App</Link>
            <Link to="/rooms" style={{ color: 'white', textDecoration: 'none' }}>Rooms</Link>
            <Link to="/my-bookings" style={{ color: 'white', textDecoration: 'none' }}>My Bookings</Link>

            <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
                {storedUser && <span>Hi, {storedUser.firstName}</span>}
                {storedUser && <button onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</button>}
            </div>
        </nav>
    );
}
