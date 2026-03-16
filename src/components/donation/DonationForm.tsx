"use client";
import { useState } from 'react';

export default function DonationForm() {
  const [amount, setAmount] = useState('501');

  const handlePayment = async () => {
    // Razorpay logic here
    alert(`Redirecting to payment for ₹${amount}`);
  };

  return (
    <div className="max-w-md mx-auto bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-orange-100">
      <h2 className="text-3xl font-bold text-center text-orange-800 mb-8">Seva Donation</h2>
      
      <div className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 ring-orange-400 outline-none" />
        <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl border border-orange-200 focus:ring-2 ring-orange-400 outline-none" />
        
        <div className="grid grid-cols-3 gap-2 mt-4">
          {['101', '501', '1100'].map(val => (
            <button key={val} onClick={() => setAmount(val)} className={`py-2 rounded-lg border ${amount === val ? 'bg-orange-500 text-white' : 'border-orange-200 text-orange-600'}`}>
              ₹{val}
            </button>
          ))}
        </div>

        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-4 rounded-xl border-2 border-orange-500 text-center text-2xl font-bold" />
        
        <button onClick={handlePayment} className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-4 rounded-full text-xl font-bold shadow-xl hover:scale-[1.02] transition-transform">
          Donate via Razorpay
        </button>
      </div>
    </div>
  );
}