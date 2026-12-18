import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getRoomById, createBooking } from '../services/hotelServices';

export default function BookRoom() {
    const { id } = useParams();
    const navigate = useNavigate();

    // Guest allowed - don't crash if user is null
    const storedUser = localStorage.getItem('user')? JSON.parse(localStorage.getItem('user')) : null;
    const userId = storedUser?.id || storedUser?.userId || storedUser?.user?.id || null;

    const [room, setRoom] = useState(null);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [nights, setNights] = useState(0);

    useEffect(()=>{
        getRoomById(id).then(res=>setRoom(res.data));
    },[id]);

    useEffect(()=>{
        if(checkIn && checkOut){
            const d1 = new Date(checkIn);
            const d2 = new Date(checkOut);
            const diff = (d2 - d1)/(1000*60*60*24);
            setNights(diff > 0? diff : 0);
        }
    },[checkIn, checkOut]);

    const handleBook = async () => {
        if(!checkIn ||!checkOut) return alert("Select dates");
        if(nights <=0) return alert("Check-out must be after Check-in");
        try{
            // userId can be null now - backend will handle as guest
            const res = await createBooking(room.id, userId, checkIn, checkOut);
            const booking = res.data;
            alert(`BOOKED! Ref: ${booking.bookingReference} - Total R${booking.totalPrice}`);
            // Go to payment page we created
            navigate(`/payment?ref=${booking.bookingReference}&amount=${booking.totalPrice}`);
        }catch(err){
            console.log("FULL ERROR:", err.response);
            const msg = err.response?.data?.message || err.response?.data?.error || JSON.stringify(err.response?.data) || err.message;
            alert("Booking failed: " + msg);
        }
    };

    if(!room) return <p style={{padding:20}}>Loading...</p>;

    const displayName = storedUser?.firstName
        ? `${storedUser.firstName} ${storedUser.lastName || ''}`.trim()
        : storedUser?.name || storedUser?.email || null;

    const isAdmin = storedUser?.role === 'ADMIN' || storedUser?.role === 'admin';
    return (
        <div style={{padding:20, maxWidth:600, margin:'0 auto'}}>
            <Link to={`/rooms/${room.id}`}>← Back</Link>
            <h2>Book {room.roomNumber} - {room.roomType}</h2>
            <p>R{room.pricePerNight} / night</p>
            <p style={{color: userId ? 'green' : '#666', fontSize: 14}}>
                {userId ? (
                    isAdmin ? <>Booking as: <b>ADMIN - {displayName}</b></>
                        : <>Booking as: <b>{displayName}</b></>
                ) : (
                    <>Booking as: <b>GUEST</b> (No login needed)</>
                )}
            </p>

            <label>Check-In</label><br/>
            <input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)} style={{width:'100%', padding:10, marginBottom:10}} />

            <label>Check-Out</label><br/>
            <input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)} style={{width:'100%', padding:10, marginBottom:10}} />

            {nights>0 && (
                <div style={{background:'#f0f0f0', padding:15, marginTop:10, borderRadius:8}}>
                    <p>{nights} night(s) x R{room.pricePerNight} = <b>R{nights * room.pricePerNight}</b></p>
                </div>
            )}

            <button onClick={handleBook} style={{width:'100%', marginTop:20, padding:15, background:'black', color:'white', border:'none', borderRadius:5, fontSize:18}}>
                Confirm & Pay R{nights>0? nights * room.pricePerNight : room.pricePerNight}
            </button>
        </div>
    );
}