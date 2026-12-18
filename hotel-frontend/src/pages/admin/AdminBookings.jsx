import { useEffect, useState } from "react";

export default function AdminBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8081/api/bookings')
            .then(res => res.json())
            .then(data => {
                console.log('BOOKINGS:', data);
                setBookings(data);
                setLoading(false);
            })
            .catch(err => {
                console.log('FETCH FAILED:', err);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading bookings...</p>;
    if (bookings.length === 0) return <p>No bookings found.</p>;

    return (
        <div>
            <h1>Bookings</h1>
            <p>Total: {bookings.length}</p>

            <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                    <tr>
                        <th>Ref</th>
                        <th>Guest</th>
                        <th>Email</th>
                        <th>Room</th>
                        <th>Check-In</th>
                        <th>Check-Out</th>
                        <th>Price</th>
                        <th>Booking Status</th>
                        <th>Payment</th>
                    </tr>
                </thead>
                <tbody>
                    {bookings.map(b => (
                        <tr key={b.id}>
                            <td>{b.bookingReference}</td>
                            <td>{b.user.firstName} {b.user.lastName}</td>
                            <td>{b.user.email}</td>
                            <td>{b.room.roomNumber} ({b.room.roomType})</td>
                            <td>{b.checkInDate}</td>
                            <td>{b.checkOutDate}</td>
                            <td>R {b.totalPrice}</td>
                            <td>{b.bookingStatus}</td>
                            <td>{b.paymentStatus}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}