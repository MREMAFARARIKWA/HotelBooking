import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CustomerDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: "", email: "" });

    useEffect(() => {
        const saved = localStorage.getItem("user");
        if (saved) setUser(JSON.parse(saved));
    }, []);

    const firstName = user.name?.split(" ")[0] || user.email?.split("@")[0] || "Traveller";

    return (
        <div style={styles.page}>
            {/* HERO */}
            <div style={styles.hero}>
                <p style={styles.eyebrow}>✦ CAPE TOWN • YOUR STAY AWAITS</p>
                <h1 style={styles.title}>
                    Welcome back, {firstName}! <br />
                    <span style={{ color: "#F59E0B" }}>Where will you stay tonight?</span>
                </h1>
                <p style={styles.subtitle}>
                    Cozy rooms, great prices, and instant booking.
                    No queues. No paperwork. Just pick your room and relax.
                </p>

                <div style={styles.ctaRow}>
                    <button style={styles.primaryBtn} onClick={() => navigate("/rooms")}>
                        View Rooms →
                    </button>
                    <button style={styles.secondaryBtn} onClick={() => navigate("/my-bookings")}>
                        My Bookings
                    </button>
                </div>

                <div style={styles.statsRow}>
                    <div style={styles.stat}><b>4.9 ★</b><span>Rated by guests</span></div>
                    <div style={styles.stat}><b>100+</b><span>Happy guests</span></div>
                    <div style={styles.stat}><b>Instant</b><span>Confirmation</span></div>
                </div>
            </div>

            {/* 3 CARDS */}
            <div style={styles.cards}>
                <div style={styles.card} onClick={() => navigate("/rooms?type=SNGLE")}>
                    <div style={{ fontSize: 32 }}>🛏️</div>
                    <h3>Single Rooms</h3>
                    <p>Perfect for solo trips. From R700 / night.</p>
                    <span style={styles.link}>Explore →</span>
                </div>
                <div style={styles.card} onClick={() => navigate("/rooms?type=DOUBLE")}>
                    <div style={{ fontSize: 32 }}>💑</div>
                    <h3>Double Rooms</h3>
                    <p>Great for couples & friends. From R1100 / night.</p>
                    <span style={styles.link}>Explore →</span>
                </div>
                <div style={styles.card} onClick={() => navigate("/rooms?type=SUITE")}>
                    <div style={{ fontSize: 32 }}>✨</div>
                    <h3>Luxury Suites</h3>
                    <p>Treat yourself. Balcony, lounge & more. From R2500 / night.</p>
                    <span style={styles.link}>Explore →</span>
                </div>
            </div>

            {/* BOTTOM BANNER */}
            <div style={styles.banner}>
                <h3 style={{ margin: 0 }}>Weekend plans? Rooms fill up fast.</h3>
                <p style={{ margin: "5px 0 15px" }}>Book today and secure your room in under 2 minutes.</p>
                <button style={styles.bannerBtn} onClick={() => navigate("/rooms?type=SUITE")}>
                    Book Your Stay Nows
                </button>
            </div>
        </div>
    );
}

const styles = {
    page: { background: "#FFF7ED", minHeight: "100vh", padding: "20px", fontFamily: "Arial, sans-serif" },
    hero: { background: "#1E293B", color: "white", borderRadius: 20, padding: "40px 25px", textAlign: "center" },
    eyebrow: { color: "#FBBF24", letterSpacing: 2, fontSize: 12, fontWeight: "bold" },
    title: { fontSize: 32, lineHeight: 1.2, margin: "15px 0" },
    subtitle: { color: "#CBD5E1", maxWidth: 550, margin: "0 auto 25px", lineHeight: 1.6 },
    ctaRow: { display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" },
    primaryBtn: { background: "#F59E0B", color: "#1E293B", border: "none", padding: "14px 28px", borderRadius: 30, fontWeight: "bold", fontSize: 16, cursor: "pointer" },
    secondaryBtn: { background: "white", color: "#1E293B", border: "none", padding: "14px 28px", borderRadius: 30, fontWeight: "bold", fontSize: 16, cursor: "pointer" },
    statsRow: { display: "flex", gap: 20, justifyContent: "center", marginTop: 30, flexWrap: "wrap" },
    stat: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2, fontSize: 14, color: "#E2E8F0" },
    cards: { display: "flex", gap: 15, marginTop: 20, flexWrap: "wrap" },
    card: { background: "white", flex: 1, minWidth: 220, padding: 20, borderRadius: 16, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" },
    link: { color: "#EA580C", fontWeight: "bold" },
    banner: { background: "#EA580C", color: "white", borderRadius: 16, padding: 25, marginTop: 20, textAlign: "center" },
    bannerBtn: { background: "white", color: "#EA580C", border: "none", padding: "12px 24px", borderRadius: 30, fontWeight: "bold", cursor: "pointer" },
};