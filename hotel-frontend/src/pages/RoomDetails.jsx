import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getRoomById } from '../services/hotelServices';

export default function RoomDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);

    useEffect(() => {
        getRoomById(id)
            .then(res => setRoom(res.data))
            .catch(err => {
                console.log(err);
                alert("Room not found - check backend /rooms/"+id);
            });
    }, [id]);

    if (!room) return <p style={{padding:20}}>Loading room {id}...</p>;

    return (
        <div style={{padding:20, maxWidth:800, margin:'0 auto'}}>
            <Link to="/rooms">← Back to Rooms</Link>
            <h1>Room {room.roomNumber} - {room.roomType}</h1>
            <img src={room.imageURLL} alt="room" style={{width:'100%', height:350, objectFit:'cover', borderRadius:10}} />
            <p>{room.description}</p>
            <p><b>Capacity:</b> {room.capacity} guests</p>
            <p><b>Price:</b> R{room.pricePerNight} / night</p>
            <button
                onClick={() => navigate(`/book-room/${room.id}`)}
                style={{background:'green', color:'white', padding:'12px 25px', border:'none', borderRadius:5, fontSize:16, marginTop:15}}>
                Book This Room Now
            </button>
        </div>
    );
}