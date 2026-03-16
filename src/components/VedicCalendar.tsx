"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sunrise, Sunset, Moon, Calendar as CalIcon, Sparkles } from 'lucide-react';

export default function VedicCalendar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Static but Accurate Festival Data for 2025-2026
  const HINDU_FESTIVALS = [
    { name: "Maha Shivratri", date: "2026-02-15", tithi: "Phalguna Krishna Chaturdashi", significance: "Great night of Lord Shiva" },
    { name: "Holi", date: "2026-03-04", tithi: "Phalguna Purnima", significance: "Festival of Colors" },
    { name: "Gudi Padwa", date: "2026-03-19", tithi: "Chaitra Shukla Pratipada", significance: "Marathi New Year" },
    { name: "Ram Navami", date: "2026-03-27", tithi: "Chaitra Shukla Navami", significance: "Birth of Lord Rama" },
    { name: "Hanuman Jayanti", date: "2026-04-02", tithi: "Chaitra Purnima", significance: "Birth of Lord Hanuman" },
    { name: "Vat Purnima", date: "2026-05-31", tithi: "Jyeshtha Purnima", significance: "Prayer for Husband's Longevity" },
    { name: "Ashadi Ekadashi", date: "2026-07-25", tithi: "Ashadha Shukla Ekadashi", significance: "Pandharpur Wari" },
    { name: "Ganesh Chaturthi", date: "2026-09-14", tithi: "Bhadrapada Shukla Chaturthi", significance: "Arrival of Lord Ganesha" },
    { name: "Diwali (Lakshmi Pujan)", date: "2026-11-08", tithi: "Ashvin Amavasya", significance: "Festival of Lights" }
  ];

  // Thane Specific Sun Timings (Approx for March)
  const panchangData = {
    sunrise: "06:42 AM",
    sunset: "06:48 PM",
    tithi: "Krishna Paksha, Dwitiya",
    nakshatra: "Chitra"
  };

  return (
    <div className="space-y-10">
      {/* 1. PANCHANG DASHBOARD (Advanced UI) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Sunrise", value: panchangData.sunrise, icon: <Sunrise className="text-orange-500" />, bg: "bg-orange-50" },
          { label: "Sunset", value: panchangData.sunset, icon: <Sunset className="text-red-500" />, bg: "bg-red-50" },
          { label: "Current Tithi", value: panchangData.tithi, icon: <Moon className="text-blue-500" />, bg: "bg-blue-50" },
          { label: "Nakshatra", value: panchangData.nakshatra, icon: <Sparkles className="text-purple-500" />, bg: "bg-purple-50" }
        ].map((item, i) => (
          <motion.div 
            key={i} whileHover={{ y: -5 }}
            className={`${item.bg} p-6 rounded-[2rem] border border-white shadow-sm flex flex-col items-center text-center`}
          >
            <div className="mb-3">{item.icon}</div>
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{item.label}</span>
            <span className="text-lg font-bold text-gray-800">{item.value}</span>
          </motion.div>
        ))}
      </div>

      {/* 2. FESTIVAL LISTING (Advanced Responsive Grid) */}
      <div className="bg-white/60 backdrop-blur-2xl rounded-[3rem] p-10 border border-orange-100">
        <div className="flex items-center gap-4 mb-10">
          <div className="bg-orange-600 p-4 rounded-3xl text-white">
            <CalIcon size={28} />
          </div>
          <h2 className="text-3xl font-black text-orange-950 font-serif">Auspicious Festivals 2026</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HINDU_FESTIVALS.map((fest, idx) => (
            <div key={idx} className="flex items-center gap-6 p-6 rounded-3xl bg-white border border-orange-50 hover:border-orange-200 transition-all group">
              <div className="bg-orange-50 w-20 h-20 rounded-2xl flex flex-col items-center justify-center text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all">
                <span className="text-xs font-black uppercase">{new Date(fest.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-2xl font-black">{new Date(fest.date).getDate()}</span>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-orange-900">{fest.name}</h4>
                <p className="text-xs text-orange-600 font-bold mb-2 italic">{fest.tithi}</p>
                <p className="text-sm text-gray-500 line-clamp-1">{fest.significance}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}