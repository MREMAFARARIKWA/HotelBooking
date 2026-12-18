import { useState } from 'react';
import { loginUser } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [msg, setMsg] = useState('');
    const nav = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await loginUser({ email, password });
            const userData = res.data.user || res.data; // Adjust based on your API response structure

            const normalizedUser = {
                id: userData.id || userData.userId,
                ...userData
            };

            localStorage.setItem('user', JSON.stringify(normalizedUser));
            localStorage.setItem('token', res.data.token);
            setMsg('Success!');
            if (normalizedUser.role === 'ADMIN') {
                nav('/admin-dashboard');
            } else {
                nav('/dashboard');
            }
        } catch (err) { setMsg(err.response?.data?.message ||  err.response?.data?.error || 'Failed to fetch'); }
    };
    return (
        <div style={{maxWidth:400, margin:'50px auto'}}>
            <h2>Hotel Login</h2>
            <form onSubmit={handleLogin}>
                <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" required /><br/><br/>
                <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" required /><br/><br/>
                <button type="submit">Login</button>
            </form>
            <p>{msg}</p>
            <Link to="/register">No account? Register</Link>
        </div>
    );
}