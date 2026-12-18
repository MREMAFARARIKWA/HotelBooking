import { useSearchParams, Link } from 'react-router-dom';

export default function BookingSuccess() {
    const [params] = useSearchParams();
    const ref = params.get('ref');

    return (
        <div style={{minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', padding:20}}>
            <div style={{maxWidth:500, width:'100%', border:'1px solid #ddd', borderRadius:16, padding:30, textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.1)'}}>

                <div style={{width:70, height:70, background:'#22c55e', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', fontSize:35, color:'white'}}>✓</div>

                <h1 style={{margin:0}}>Payment Successful!</h1>
                <p style={{color:'#666'}}>Your room is confirmed.</p>

                <div style={{background:'#f9f9f9', borderRadius:12, padding:20, margin:'20px 0', textAlign:'left'}}>
                    <div style={{display:'flex', justifyContent:'space-between', marginBottom:10}}>
                        <span style={{color:'#666'}}>Booking Reference</span>
                        <b>{ref}</b>
                    </div>
                    <div style={{display:'flex', justifyContent:'space-between', marginBottom:10}}>
                        <span style={{color:'#666'}}>Status</span>
                        <b style={{color:'#22c55e'}}>CONFIRMED & PAID</b>
                    </div>
                    <div style={{display:'flex', justifyContent:'space-between'}}>
                        <span style={{color:'#666'}}>Receipt</span>
                        <b>Sent to email (MOCK)</b>
                    </div>
                </div>

                <p style={{fontSize:13, color:'#999'}}>Show this reference at check-in: <b>{ref}</b></p>

                <div style={{display:'flex', gap:10, marginTop:20}}>
                    <Link to="/" style={{flex:1, padding:12, border:'1px solid #ddd', borderRadius:8, textDecoration:'none', color:'black', textAlign:'center'}}>Home</Link>
                    <Link to="/my-bookings" style={{flex:1, padding:12, background:'black', color:'white', borderRadius:8, textDecoration:'none', textAlign:'center'}}>My Bookings</Link>
                </div>
            </div>
        </div>
    );
}