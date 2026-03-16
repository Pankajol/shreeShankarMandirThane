"use client";
import { supabase } from '@/lib/supabase';
import { useState } from 'react';

export default function OtpForm() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'request' | 'verify'>('request');

  const handleRequestOtp = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email });
    if (!error) setStep('verify');
  };

  const handleVerifyOtp = async () => {
    const { error } = await supabase.auth.verifyOtp({ email, token: otp, type: 'magiclink' });
    if (!error) window.location.href = '/';
  };

  return (
    <div className="bg-white/90 p-8 rounded-3xl shadow-orange-100 shadow-2xl border border-orange-100 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-orange-800 text-center mb-6">Temple Login</h2>
      {step === 'request' ? (
        <div className="space-y-4">
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" className="w-full p-4 rounded-xl border border-orange-200 outline-none focus:border-orange-500" />
          <button onClick={handleRequestOtp} className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all">Send OTP</button>
        </div>
      ) : (
        <div className="space-y-4">
          <input value={otp} onChange={e => setOtp(e.target.value)} placeholder="Enter 6-digit OTP" className="w-full p-4 rounded-xl border border-orange-200 text-center text-2xl tracking-widest outline-none" />
          <button onClick={handleVerifyOtp} className="w-full bg-green-600 text-white py-4 rounded-xl font-bold">Verify & Enter</button>
        </div>
      )}
    </div>
  );
}