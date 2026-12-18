import { useSearchParams, Link } from "react-router-dom";

export default function PaymentSuccess() {
    const [searchParams] = useSearchParams();
    const txn = searchParams.get("txn");

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-2">Your payment was successful.</p>
            <p className="font-mono bg-gray-100 px-4 py-2 rounded-lg mb-6">{txn}</p>
            <Link to="/" className="bg-black text-white px-6 py-3 rounded-lg">Back to Home</Link>
        </div>
    );
}