import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Payment() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const bookingRef = searchParams.get("ref");
    const amount = searchParams.get("amount");

    const [method, setMethod] = useState("CARD");
    const [gateway, setGateway] = useState("MOCK");
    const [loading, setLoading] = useState(false);
    const [result] = useState(null);

    const pay = async () => {
        setLoading(true);
        try {
            await axios.post(`http://localhost:8081/api/payments/pay`, {
                bookingReference: bookingRef,
                amount: amount, // or String(amount)
                paymentMethod: "CARD", // must match your PaymentMethod enum: CARD, CASH, EFT
                paymentGateway: "MOCK" // must match your PaymentGateway enum: MOCK, PAYSTACK...
            });
            alert("Payment SUCCESS!");
            navigate(`/booking-success?ref=${bookingRef}`);
        } catch(e){
            console.log(e.response);
            alert("Payment failed: " + JSON.stringify(e.response?.data));
        } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
                <h1 className="text-2xl font-bold mb-2">Complete Payment</h1>
                <p className="text-gray-500 mb-6">Booking Ref: <span className="font-mono font-bold text-black">{bookingRef}</span></p>

                <div className="bg-gray-100 rounded-lg p-4 mb-6">
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="text-3xl font-bold">R {amount}</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Payment Method</label>
                        <select value={method} onChange={(e) => setMethod(e.target.value)} className="w-full mt-1 p-3 border rounded-lg">
                            <option value="CARD">Card</option>
                            <option value="CASH">Cash at Hotel</option>
                            <option value="EFT">EFT Transfer</option>
                            <option value="PAYPAL_BALANCE">PayPal</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-sm font-medium">Gateway (Mock)</label>
                        <select value={gateway} onChange={(e) => setGateway(e.target.value)} className="w-full mt-1 p-3 border rounded-lg">
                            <option value="MOCK">MOCK - Demo Payment</option>
                            <option value="PAYSTACK">Paystack</option>
                            <option value="PAYPAL">PayPal</option>
                            <option value="STRIPE">Stripe</option>
                            <option value="FLUTTERWAVE">Flutterwave</option>
                        </select>
                    </div>

                    <button
                        onClick={pay}
                        disabled={loading}
                        className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 disabled:bg-gray-400"
                    >
                        {loading? "Processing..." : `Pay R ${amount}`}
                    </button>
                </div>

                {result && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-700 font-medium">✓ Payment Successful!</p>
                        <p className="text-sm font-mono">Transaction: {result.transactionId}</p>
                        <p className="text-sm">Status: {result.paymentStatus}</p>
                    </div>
                )}

                <p className="text-xs text-gray-400 mt-4 text-center">
                    This is a MOCK payment for demo purposes. No real money is charged.
                </p>
            </div>
        </div>
    );
}