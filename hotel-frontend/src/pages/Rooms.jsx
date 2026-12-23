import { useEffect, useState } from 'react';
import { getRooms } from '../services/hotelServices';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';

export default function Rooms() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [rooms, setRooms] = useState([]);
    const selectedType = searchParams.get('type') || 'ALL';

    useEffect(()=>{
        getRooms().then(res=>setRooms(res.data))
            .catch(err=>console.log(err))
    },[]);

    const filtered = selectedType === 'ALL'
        ? rooms
        : rooms.filter(r => r.roomType === selectedType);

    const filters = ['ALL','SINGLE','DOUBLE','SUITE','TRIPLE','FAMILY'];

    return (
        <div style={{padding:20}}>
            <h2>Our Rooms - Book Your Stay</h2>
            <Link to="/dashboard">Back to Dashboard</Link>

            <div style={{display:'flex', gap:10, marginTop:20, flexWrap:'wrap'}}>
                {filters.map(f => (
                    <button key={f}
                        onClick={() => f === 'ALL' ? setSearchParams({}) : setSearchParams({type: f})}
                        style={{padding:'8px 16px', borderRadius:20, border:'1px solid #ddd', cursor:'pointer', background: selectedType===f ? '#EA580C' : 'white', color: selectedType===f ? 'white' : 'black', fontWeight:'bold'}}>
                        {f === 'ALL' ? 'All Rooms' : f === 'SUITE' ? 'Luxury Suites' : f.charAt(0)+f.slice(1).toLowerCase()+' Rooms'}
                    </button>
                ))}
            </div>
            <p style={{marginTop:10}}>{filtered.length} room(s) found {selectedType !== 'ALL' && `for ${selectedType}`}</p>

            <div style={{display:'flex', gap:20, flexWrap:'wrap', marginTop:10}}>
                {filtered.map(r=>(
                    <div key={r.id}
                         onClick={() => navigate('/rooms/'+r.id)}
                         style={{border:'1px solid #ddd', borderRadius:8, padding:15, width:280, cursor:'pointer'}} >
                        <img src={r.imageURL} alt="room"
                            onError={(e)=>{ e.target.onerror=null; e.target.src='https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'; }}
                            style={{width:'100%', height:150, objectFit:'cover', borderRadius:5}} />
                        <h3>Room {r.roomNumber} - {r.roomType}</h3>
                        <p>{r.description}</p>
                        <p><b>Capacity:</b> {r.capacity} guests</p>
                        <p><b>R{r.pricePerNight}</b> / night</p>
                        <button
                            style={{background:'green', color:'white', padding:'8px 15px', border:'none', borderRadius:4}}
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/book-room/${r.id}`);
                            }}>
                            Book Now
                        </button>
                    </div>
                ))}
            </div>
            {filtered.length===0 && rooms.length>0 && <p>No rooms found for this type.</p>}
            {rooms.length===0 && <p>Loading rooms...</p>}
        </div>
    );
}