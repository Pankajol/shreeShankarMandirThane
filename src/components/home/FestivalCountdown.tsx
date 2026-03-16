"use client";
import { useState, useEffect } from 'react';

const FESTIVALS = [
  { name: "Maha Shivratri", date: "2026-02-15T00:00:00" },
  { name: "Ganesh Chaturthi", date: "2026-09-14T00:00:00" },
  { name: "Janmashtami", date: "2026-08-04T00:00:00" },
];

export default function FestivalCountdown() {
  const [activeFestival, setActiveFestival] = useState(FESTIVALS[0]);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(activeFestival.date).getTime();
      const diff = target - now;

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / 1000 / 60) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeFestival]);

  return (
    <div className="bg-gradient-to-br from-orange-500 to-red-600 p-1 rounded-[2.5rem] shadow-2xl">
      <div className="bg-white/10 backdrop-blur-md rounded-[2.4rem] p-10 text-white text-center">
        <h3 className="text-accent text-lg font-bold tracking-widest uppercase mb-2">Coming Soon</h3>
        <h2 className="text-4xl font-bold mb-8">{activeFestival.name}</h2>
        <div className="grid grid-cols-4 gap-4">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="bg-white/20 p-4 rounded-2xl border border-white/30">
              <span className="text-3xl font-black block">{value}</span>
              <span className="text-[10px] uppercase font-bold opacity-80">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}