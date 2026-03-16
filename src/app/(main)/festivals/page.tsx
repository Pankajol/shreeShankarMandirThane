"use client";
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Bell, MapPin, Sparkles, Clock, 
  ChevronRight, Users, MessageCircle, Phone, ShieldCheck 
} from 'lucide-react';

const ALL_FESTIVALS = [
  {
    id: 1,
    name: "Maha Shivratri",
    date: "2026-02-15",
    tithi: "Phalguna Krishna Chaturdashi",
    description: "The great night of Lord Shiva. Special Rudrabhishek and night-long bhajans.",
    color: "from-purple-600 to-indigo-600",
    image: "🔱"
  },
  {
    id: 2,
    name: "Holi (Dhulandi)",
    date: "2026-03-04",
    tithi: "Phalguna Purnima",
    description: "Festival of colors. Marking the victory of good over evil.",
    color: "from-pink-500 to-orange-400",
    image: "🎨"
  },
  {
    id: 3,
    name: "Gudi Padwa",
    date: "2026-03-19",
    tithi: "Chaitra Shukla Pratipada",
    description: "Marathi New Year. Grand Gudi hoisting and Shobha Yatra in Thane.",
    color: "from-orange-500 to-yellow-500",
    image: "🚩"
  },
  {
    id: 4,
    name: "Ram Navami",
    date: "2026-03-27",
    tithi: "Chaitra Shukla Navami",
    description: "Birth of Lord Rama. Continuous Sundar Kand path and Mahaprasad.",
    color: "from-orange-600 to-red-600",
    image: "🏹"
  },
  {
    id: 5,
    name: "Hanuman Jayanti",
    date: "2026-04-02",
    tithi: "Chaitra Purnima",
    description: "Celebrating the birth of Hanuman ji with grand Shringaar and Aarti.",
    color: "from-red-600 to-orange-700",
    image: "🌅"
  },
  {
    id: 8,
    name: "Janmashtami",
    date: "2026-08-04",
    tithi: "Shravana Krishna Ashtami",
    description: "Krishna Janmotsav. Midnight celebrations and Dahi Handi events.",
    color: "from-indigo-600 to-blue-700",
    image: "🪈"
  },
  {
    id: 9,
    name: "Ganesh Chaturthi",
    date: "2026-09-14",
    tithi: "Bhadrapada Shukla Chaturthi",
    description: "Arrival of Ganpati Bappa. 10 days of divine festivities.",
    color: "from-orange-500 to-red-500",
    image: "🐘"
  },
  {
    id: 11,
    name: "Diwali (Lakshmi Pujan)",
    date: "2026-11-08",
    tithi: "Ashvin Amavasya",
    description: "Festival of Lights. Grand Deepotsav at Shree Sankar Mandir.",
    color: "from-yellow-500 to-orange-600",
    image: "🪔"
  }
];

const COMMITTEE = [
  { name: "Shri. Sachin B. Yadav", role: "Committee Head", contact: "7039731268" },
  { name: "Shri. Pankaj D. Yadav", role: "General Secretary", contact: "7738961799" }
];

export default function FestivalsPage() {
  // --- Dynamic Logic Start ---
  
  // 1. आज के बाद आने वाले त्यौहारों को फ़िल्टर करें और सॉर्ट करें
  const sortedUpcoming = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return ALL_FESTIVALS
      .filter(f => new Date(f.date) >= today)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, []);

  // 2. सबसे पहले आने वाले त्यौहार को डिफ़ॉल्ट सेट करें
  const [activeFest, setActiveFest] = useState(sortedUpcoming[0] || ALL_FESTIVALS[0]);
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  // 3. Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(activeFest.date).getTime();
      const diff = target - now;

      if (diff > 0) {
        setTimeLeft({
          d: Math.floor(diff / (1000 * 60 * 60 * 24)),
          h: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          s: Math.floor((diff % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ d: 0, h: 0, m: 0, s: 0 });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [activeFest]);

  // --- UI Start ---

  return (
    <main className="min-h-screen bg-[#fffaf5] pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center items-center gap-2 text-orange-600 font-black uppercase tracking-[0.3em] text-xs mb-4">
            <Sparkles size={16} /> Vedic Calendar
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-orange-950 font-serif leading-tight">
            Upcoming <span className="text-orange-600">Events</span>
          </h1>
        </div>

        {/* 🚀 Top Dynamic Countdown Card */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeFest.id}
            initial={{ y: 30, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`w-full bg-gradient-to-r ${activeFest.color} rounded-[4rem] p-10 md:p-16 text-white shadow-2xl relative overflow-hidden mb-24`}
          >
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6 border border-white/30">
                  {new Date(activeFest.date).getTime() === new Date(sortedUpcoming[0]?.date).getTime() ? "Happening Soon" : "Festival Detail"}
                </div>
                <h2 className="text-5xl md:text-6xl font-black mb-4 italic leading-tight">{activeFest.name}</h2>
                <p className="text-lg opacity-90 max-w-md mb-8 leading-relaxed">{activeFest.description}</p>
                <div className="flex gap-8">
                  <div><p className="text-[10px] font-black uppercase opacity-60">Date</p><p className="text-xl font-bold">{new Date(activeFest.date).toDateString()}</p></div>
                  <div><p className="text-[10px] font-black uppercase opacity-60">Tithi</p><p className="text-xl font-bold">{activeFest.tithi}</p></div>
                </div>
              </div>

              {/* Dynamic Timer Box */}
              <div className="bg-black/20 backdrop-blur-xl rounded-[3rem] p-8 border border-white/20 grid grid-cols-4 gap-4 text-center">
                {[{ l: "Days", v: timeLeft.d }, { l: "Hrs", v: timeLeft.h }, { l: "Min", v: timeLeft.m }, { l: "Sec", v: timeLeft.s }].map((t, i) => (
                  <div key={i}>
                    <p className="text-4xl md:text-5xl font-black">{t.v}</p>
                    <p className="text-[10px] uppercase opacity-60 font-bold">{t.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Remaining Festivals List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {sortedUpcoming.map((fest) => (
            <motion.div 
              key={fest.id} 
              whileHover={{ y: -8 }}
              onClick={() => setActiveFest(fest)}
              className={`p-8 rounded-[3.5rem] border-2 cursor-pointer transition-all flex flex-col ${
                activeFest.id === fest.id ? 'bg-orange-600 text-white border-orange-700 shadow-xl scale-105' : 'bg-white border-orange-50 hover:border-orange-500 shadow-lg'
              }`}
            >
              <div className="text-5xl mb-6">{fest.image}</div>
              <p className={`text-[10px] font-black uppercase tracking-widest mb-2 ${activeFest.id === fest.id ? 'text-orange-200' : 'text-orange-600'}`}>
                {fest.tithi}
              </p>
              <h3 className={`text-2xl font-black mb-4 ${activeFest.id === fest.id ? 'text-white' : 'text-orange-950'}`}>
                {fest.name}
              </h3>
              <div className="mt-auto pt-6 border-t border-orange-50/20 flex justify-between items-center">
                <span className={`text-sm font-bold ${activeFest.id === fest.id ? 'text-white/80' : 'text-gray-400'}`}>
                  {new Date(fest.date).toLocaleDateString('hi-IN', { day: 'numeric', month: 'long' })}
                </span>
                <ChevronRight size={20} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Committee Section */}
        <div className="bg-orange-950 rounded-[4rem] p-12 text-white">
           <div className="flex flex-col md:flex-row justify-between items-center gap-10">
              <div className="max-w-md">
                 <h2 className="text-4xl font-black mb-4 flex items-center gap-3"><Users /> Committee</h2>
                 <p className="opacity-60 italic">Connect with us for seva coordination, donation receipts, and special pooja bookings.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                {COMMITTEE.map((m, i) => (
                  <div key={i} className="bg-white/10 p-6 rounded-3xl border border-white/10 backdrop-blur-md">
                    <p className="text-orange-400 text-[10px] font-black uppercase tracking-tighter mb-1">{m.role}</p>
                    <h4 className="font-bold text-lg mb-4">{m.name}</h4>
                    <div className="flex gap-2">
                       <a href={`tel:${m.contact}`} className="p-2 bg-orange-600 rounded-lg hover:bg-orange-500 transition-colors"><Phone size={16}/></a>
                       <a href={`https://wa.me/${m.contact}`} className="p-2 bg-green-600 rounded-lg hover:bg-green-500 transition-colors"><MessageCircle size={16}/></a>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>

      </div>
    </main>
  );
}