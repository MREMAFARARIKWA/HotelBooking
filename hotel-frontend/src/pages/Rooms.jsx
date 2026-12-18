import { useEffect, useState } from 'react';
import { getRooms } from '../services/hotelServices';
import { Link, useNavigate } from 'react-router-dom';

export default function Rooms() {
    const navigate = useNavigate();
    const [rooms, setRooms] = useState([]);
    useEffect(()=>{
        getRooms().then(res=>setRooms(res.data))
            .catch(err=>console.log(err))
    },[]);

    return (
        <div style={{padding:20}}>
            <h2>Our Rooms - Book Your Stay</h2>
            <Link to="/dashboard">Back to Dashboard</Link>
            <div style={{display:'flex', gap:20, flexWrap:'wrap', marginTop:20}}>
                {rooms.map(r=>(
                    <div key={r.id}
                         onClick={() => navigate('/rooms/'+r.id)}
                         style={{border:'1px solid #ddd', borderRadius:8, padding:15, width:280, cursor:'pointer'}} >
                        <img src={r.imageURL} alt="room" style={{width:'100%', height:150, objectFit:'cover', borderRadius:5}} />
                        <h3>Room {r.roomNumber} - {r.roomType}</h3>
                        <p>{r.description}</p>
                        <p><b>Capacity:</b> {r.capacity} guests</p>
                        <p><b>R{r.pricePerNight}</b> / night</p>
                        <button
                            style={{background:'green', color:'white', padding:'8px 15px', border:'none', borderRadius:4}}
                            onClick={(e) => {
                                e.stopPropagation(); // prevents card click
                                navigate(`/book-room/${r.id}`);
                            }}>
                            Book Now
                        </button>
                    </div>
                ))}
            </div>
            {rooms.length===0 && <p>Loading rooms...</p>}
        </div>
    );
}