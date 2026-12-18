import { useState } from 'react';
import { registerUser } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', phone: '' });
    const [msg, setMsg] = useState('');
    const nav = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await registerUser(form);
            setMsg('Registered! Please login');
            setTimeout(()=> nav('/'), 1000);
        } catch (err) { setMsg(err.response?.data?.message || err.message || 'Failed'); }
    };
    return (
        <div style={{maxWidth:400, margin:'50px auto'}}>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="First Name" required onChange={e=>setForm({...form, firstName:e.target.value})} /><br/><br/>
                <input placeholder="Last Name" required onChange={e=>setForm({...form, lastName:e.target.value})} /><br/><br/>
                <input placeholder="Email" required onChange={e=>setForm({...form, email:e.target.value})} /><br/><br/>
                <input placeholder="Phone" onChange={e=>setForm({...form, phone:e.target.value})} /><br/><br/>
                <input type="password" placeholder="Password" required onChange={e=>setForm({...form, password:e.target.value})} /><br/><br/>
                <button type="submit">Register</button>
            </form>
            <p>{msg}</p>
            <Link to="/">Already have account? Login</Link>
        </div>
    );
}