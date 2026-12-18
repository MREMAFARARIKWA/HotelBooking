import { useEffect, useState } from 'react';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    fetch('http://localhost:8081/api/users')
        .then(res => {
            console.log('STATUS:', res.status);
            return res.json();
        })
        .then(data => {
            console.log('DATA FROM BACKEND:', data);
            setUsers(data);
            setLoading(false);
        })
        .catch((err) => {
            console.log('FETCH FAILED:', err);
            setLoading(false);
        });
}, []);
if (loading) return <p>Loading users...</p>;
if (users.length === 0) return <p>No users found.</p>;
    return (
        <div>
            <h2>Users</h2>
            <p>Total: {users.length}</p>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Name</th>
                        <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Email</th>
                        <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                                {u.firstName} {u.lastName}
                            </td>
                            <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{u.email}</td>
                            <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{u.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

