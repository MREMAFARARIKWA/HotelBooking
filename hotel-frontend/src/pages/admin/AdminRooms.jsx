import { useEffect, useState } from "react";
import api from "../../services/api";

export default function AdminRooms() {
    const [rooms, setRooms] = useState([]);
    const [form, setForm] = useState({ roomNumber: "", roomType: "DOUBLE", pricePerNight: "", capacity: "", description: "", imageURL: "" });
    const [error, setError] = useState("");

    const load = async () => {
        const res = await api.get("/rooms");
        setRooms(res.data);
    };
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await api.post("/rooms", {
                ...form,
                roomNumber: parseInt(form.roomNumber),
                capacity: parseInt(form.capacity),
                pricePerNight: parseFloat(form.pricePerNight),
            });
            setForm({ roomNumber: "", roomType: "DOUBLE", pricePerNight: "", capacity: "", description: "", imageURL: "" });
            load();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to add room. Check room number is unique.");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this room?")) return;
        await api.delete(`/rooms/${id}`);
        load();
    };

    return (
        <div>
            <h2>Manage Rooms</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 400, marginBottom: 30 }}>
                <input type="number" placeholder="Room Number e.g. 101" value={form.roomNumber} onChange={(e) => setForm({ ...form, roomNumber: e.target.value })} required />
                <select value={form.roomType} onChange={(e) => setForm({ ...form, roomType: e.target.value })}>
                    <option value="SINGLE">SINGLE</option>
                    <option value="DOUBLE">DOUBLE</option>
                    <option value="SUITE">SUITE</option>
                    <option value="TRIPLE">TRIPLE</option>
                    <option value="FAMILY">FAMILY</option>
                </select>
                <input type="number" step="0.01" placeholder="Price Per Night e.g. 1200" value={form.pricePerNight} onChange={(e) => setForm({ ...form, pricePerNight: e.target.value })} required />
                <input type="number" placeholder="Capacity e.g. 2" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} required />
                <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                <input placeholder="Image URL" value={form.imageURL} onChange={(e) => setForm({ ...form, imageURL: e.target.value })} />
                <button type="submit">Add Room</button>
            </form>

            <table border="1" cellPadding="8" style={{ width: "100%" }}>
                <thead><tr><th>Room</th><th>Type</th><th>Price</th><th>Capacity</th><th>Action</th></tr></thead>
                <tbody>
                {rooms.map((r) => (
                    <tr key={r.id}>
                        <td>{r.roomNumber}</td><td>{r.roomType}</td><td>R{r.pricePerNight}</td><td>{r.capacity}</td>
                        <td><button onClick={() => handleDelete(r.id)}>Delete</button></td>
                    </tr>
                ))}
                </tbody>
            </table>
            {rooms.length === 0 && <p>No rooms yet. Add one above.</p>}
        </div>
    );
}