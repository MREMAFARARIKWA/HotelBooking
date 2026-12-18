import { Outlet, NavLink, useNavigate } from 'react-router-dom';

export default function AdminLayout() {
    const navigate = useNavigate();
    const logout = () => {
        localStorage.clear();
        navigate('/'); // FIXED: Login is at '/', not '/login'
    };

    const linkStyle = ({ isActive }) => ({
        display: 'block', padding: '12px 16px', borderRadius: 8,
        textDecoration: 'none', color: isActive ? '#fff' : '#111',
        background: isActive ? '#111' : 'transparent',
        marginBottom: 6, fontWeight: isActive ? 600 : 400,
        boxSizing: 'border-box'
    });

    return (
        <div style={{ display: 'flex', height: '100vh', maxWidth: 800, overflow: 'hidden', boxSizing: 'border-box' }}>
            {/* LEFT SIDEBAR - fixed width, never shrinks */}
            <aside style={{ width: 240, flexShrink: 0, padding: 20, borderRight: '1px solid #eee', background: '#fafafa', boxSizing: 'border-box', overflowY: 'auto' }}>
                <h2 style={{ marginTop: 0 }}>Hotel Admin</h2>
                <NavLink to="/admin-dashboard" end style={linkStyle}>Dashboard</NavLink>
                <NavLink to="/admin-dashboard/users" style={linkStyle}>Users</NavLink>
                <NavLink to="/admin-dashboard/rooms" style={linkStyle}>Rooms</NavLink>
                <NavLink to="/admin-dashboard/bookings" style={linkStyle}>Bookings</NavLink>
                <button onClick={logout} style={{ marginTop: 20, width: '100%', padding: 10, cursor: 'pointer' }}>Logout</button>
            </aside>

            {/* RIGHT CONTENT - takes ALL remaining space, scrolls on its own */}
            <main style={{ flex: 1, padding: '24px', background: '#f4f4f5', overflowY: 'auto', boxSizing: 'border-box', minWidth: 0 }}>
                <div style={{ maxWidth: 800, width: '100%', margin: '0 auto', background: '#fff', padding: 24, borderRadius: 12, boxSizing: 'border-box' }}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
}