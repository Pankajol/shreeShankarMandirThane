"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, BookOpen, X, Calendar, ToggleLeft, ToggleRight, MapPin, Sun, Moon } from 'lucide-react';

export default function AartiStreamer() {
  const [viewType, setViewType] = useState<'weekly' | 'day'>('weekly');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedText, setSelectedText] = useState<{ title: string, content: string } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const currentDayIndex = currentTime.getDay();
  const isTuesday = currentDayIndex === 2;

  // Dynamic Shayan Aarti: Monday 8 PM, Others 9 PM
  const getShayanTime = (dayIdx: number) => (dayIdx === 1 ? "08:00 PM" : "09:00 PM");

  const DAILY_AARTIES = [
    { id: 1, name: "श्री गणेश जी की आरती", time: "07:30 AM", content: "जय गणेश जय गणेश जय गणेश देवा, माता जाकी पार्वती पिता महादेवा..." },
    { id: 2, name: "शिव जी की आरती", time: "08:00 AM", content: "ॐ जय शिव ओंकारा, प्रभु हर शिव ओंकारा..." },
    { id: 3, name: "भगवान विष्णु जी की आरती", time: "08:30 AM", content: "ॐ जय जगदीश हरे, स्वामी जय जगदीश हरे..." },
    { id: 4, name: "अम्बे जी की आरती", time: "07:00 PM", content: "जय अम्बे गौरी, मैया जय श्यामा गौरी..." },
    { id: 5, name: "माँ काली जी की आरती", time: "07:30 PM", content: "मंगल की सेवा सुन मेरी देवा, हाथ जोड़ तेरे द्वार खड़े..." },
    { id: 6, name: "हनुमान लला की आरती", time: "08:00 PM", content: "आरती कीजै हनुमान लला की, दुष्ट दलन रघुनाथ कला की..." },
    { id: 7, name: "शयन आरती", time: getShayanTime(currentDayIndex), content: "शांताकारं भुजगशयनं पद्मनाभं सुरेशं..." }
  ];

  const SUNDAR_KAND = {
    title: "॥ सुन्दरकाण्ड ॥",
    content: `शान्तं शाश्वतमप्रमेयमनघं निर्वाणशान्तिप्रदं
ब्रह्माशम्भुफणीन्द्रसेव्यमनिशं वेदान्तवेद्यं विभुम् ।
रामाख्यं जगदीश्वरं सुरगुरुं मायामनुष्यं हरिं
वन्देऽहं करुणाकरं रघुवरं भूपालचूडामणिम् ॥

जामवंत के बचन सुहाए। सुनि हनुमंत हृदय अति भाए॥
तब लगि मोहि परिखेहु तुम्ह भाई। सहि दुख कंद मूल फल खाई॥`
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4">
      {/* 1. Toggle Header */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-white/80 backdrop-blur-md p-6 rounded-[2.5rem] border border-orange-100 shadow-xl">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="bg-orange-600 p-3 rounded-2xl text-white shadow-lg">
            <Calendar size={24} />
          </div>
          <div>
            <h4 className="text-orange-950 font-black text-xl">{dayNames[currentDayIndex]}</h4>
            <div className="flex items-center gap-1 text-orange-600 text-xs font-bold uppercase tracking-widest">
              <MapPin size={12} /> Thane, Maharashtra
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-orange-50 p-2 rounded-2xl border border-orange-100">
          <span className={`text-sm font-bold px-4 ${viewType === 'day' ? 'text-orange-600' : 'text-gray-400'}`}>Day View</span>
          <button onClick={() => setViewType(viewType === 'day' ? 'weekly' : 'day')} className="text-orange-500 transition-all active:scale-90">
            {viewType === 'weekly' ? <ToggleRight size={48} /> : <ToggleLeft size={48} />}
          </button>
          <span className={`text-sm font-bold px-4 ${viewType === 'weekly' ? 'text-orange-600' : 'text-gray-400'}`}>Weekly View</span>
        </div>
      </div>

      {/* 2. Tuesday Special: Sundar Kand Path */}
      {isTuesday && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-orange-600 to-red-700 p-1 rounded-[2.5rem] shadow-2xl">
          <div className="bg-white/10 backdrop-blur-md rounded-[2.4rem] p-8 flex flex-col md:flex-row items-center justify-between text-white">
            <div className="flex items-center gap-6">
              <div className="bg-white/20 p-5 rounded-3xl"><BookOpen size={40} /></div>
              <div>
                <h2 className="text-3xl font-black italic">॥ सुन्दरकाण्ड पाठ ॥</h2>
                <p className="opacity-80 font-bold uppercase text-xs">Today's Special Devotion</p>
              </div>
            </div>
            <button onClick={() => setSelectedText({ title: SUNDAR_KAND.title, content: SUNDAR_KAND.content })} className="bg-white text-orange-700 px-10 py-4 rounded-full font-black shadow-xl hover:bg-orange-50 transition-all">READ NOW</button>
          </div>
        </motion.div>
      )}

      {/* 3. Main Content Grid */}
      <AnimatePresence mode="wait">
        {viewType === 'day' ? (
          <motion.div key="day" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DAILY_AARTIES.map((aarti) => (
              <div key={aarti.id} className="bg-white p-8 rounded-[3rem] border-2 border-orange-50 hover:border-orange-500 transition-all group">
                <h3 className="text-xl font-black text-orange-950 mb-4">{aarti.name}</h3>
                <div className="flex items-center gap-2 text-orange-600 font-mono font-bold mb-6">
                  <Clock size={18} /> {aarti.time}
                </div>
                <button onClick={() => setSelectedText({ title: aarti.name, content: aarti.content })} className="w-full py-4 bg-orange-100 text-orange-700 rounded-2xl font-bold hover:bg-orange-500 hover:text-white transition-all">Read Aarti</button>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div key="week" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {dayNames.map((day, idx) => (
              <div key={day} className={`p-6 rounded-[2.5rem] border-2 text-center transition-all ${idx === currentDayIndex ? 'bg-orange-500 text-white border-orange-600 shadow-xl' : 'bg-white border-orange-50'}`}>
                <span className="text-[10px] font-black uppercase opacity-60">{day.substring(0, 3)}</span>
                <p className="text-lg font-black">{day}</p>
                <div className="mt-4 pt-4 border-t border-white/20">
                  <p className="text-[9px] font-bold uppercase opacity-70 mb-1">Shayan</p>
                  <p className="text-sm font-black">{getShayanTime(idx)}</p>
                </div>
                {idx === 2 && <div className="mt-2 text-[8px] font-black bg-white/20 py-1 rounded-full">SUNDAR KAND</div>}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Reading Modal */}
      <AnimatePresence>
        {selectedText && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-orange-950/95 backdrop-blur-xl flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 100 }} animate={{ scale: 1, y: 0 }} className="bg-white w-full max-w-4xl max-h-[85vh] rounded-[4rem] overflow-hidden shadow-2xl relative p-12 overflow-y-auto">
              <button onClick={() => setSelectedText(null)} className="absolute top-8 right-8 p-3 bg-orange-50 text-orange-600 rounded-full"><X size={24} /></button>
              <h2 className="text-4xl font-black text-orange-900 mb-8 text-center">{selectedText.title}</h2>
              <div className="text-xl text-gray-800 leading-[3rem] whitespace-pre-wrap font-serif text-center">{selectedText.content}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}