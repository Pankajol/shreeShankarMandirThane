"use client";
import { motion } from 'framer-motion';
import { Sparkles, Flower2, ArrowRight, Music, BookOpen } from 'lucide-react';
import Link from 'next/link';

const DEITIES = [
  {
    id: 'shiva',
    name: "भगवान शिव",
    title: "देवों के देव महादेव",
    mantra: "ॐ नमः शिवाय",
    description: "Shree Sankar Mandir is primarily dedicated to Lord Shiva, the destroyer of ego and the embodiment of pure consciousness.",
    image: "🔱",
    color: "from-blue-600 to-indigo-900",
    link: "/live?aarti=shiva"
  },
  {
    id: 'ganesh',
    name: "भगवान गणेश",
    title: "विघ्नहर्ता",
    mantra: "ॐ गं गणपतये नमः",
    description: "The Lord of beginnings and the remover of obstacles. Every ritual at our temple starts with His divine blessing.",
    image: "🐘",
    color: "from-orange-500 to-red-700",
    link: "/live?aarti=ganesh"
  },
  {
    id: 'hanuman',
    name: "हनुमान लला",
    title: "संकट मोचन",
    mantra: "ॐ हनुमते नमः",
    description: "The eternal devotee of Lord Rama. Our temple hosts special Sundar Kand paths every Tuesday and Saturday in His honor.",
    image: "🌅",
    color: "from-orange-600 to-red-600",
    link: "/live?aarti=hanuman"
  },
  {
    id: 'ambe',
    name: "माँ अम्बे",
    title: "शक्ति स्वरूपा",
    mantra: "जय माता दी",
    description: "The divine mother who protects her devotees. Her presence fills the temple with compassion and strength.",
    image: "🦁",
    color: "from-red-600 to-pink-800",
    link: "/live?aarti=ambe"
  },
  {
    id: 'vishnu',
    name: "भगवान विष्णु",
    title: "जगत पालक",
    mantra: "ॐ नमो भगवते वासुदेवाय",
    description: "The preserver of the universe. He guides us towards righteousness and maintains the cosmic order.",
    image: "🪷",
    color: "from-purple-600 to-blue-800",
    link: "/live?aarti=vishnu"
  },
  {
    id: 'ram',
    name: "प्रभु श्री राम",
    title: "मर्यादा पुरुषोत्तम",
    mantra: "जय श्री राम",
    description: "The symbol of truth and virtue. Our temple follows the sacred Ramcharitmanas traditions of Gita Press.",
    image: "🏹",
    color: "from-orange-400 to-orange-700",
    link: "/live?aarti=ramlalla"
  }
];

export default function DeitiesPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] pt-32 pb-20 overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-orange-100 px-4 py-2 rounded-full text-orange-700 font-black text-[10px] uppercase tracking-[0.3em] mb-6"
          >
            <Flower2 size={14} /> Divine Presence
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-orange-950 font-serif mb-6"
          >
            Sacred <span className="text-orange-600">Deities</span>
          </motion.h1>
          <p className="text-gray-600 text-lg leading-relaxed italic">
            "Experience the divine energy of the deities residing at Shree Sankar Mandir, Thane."
          </p>
        </div>

        {/* Deities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {DEITIES.map((deity, idx) => (
            <motion.div
              key={deity.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -12 }}
              className="relative group h-full"
            >
              {/* Card Container */}
              <div className="bg-white h-full rounded-[4rem] p-10 border border-orange-50 shadow-2xl shadow-orange-100/50 flex flex-col items-center text-center overflow-hidden transition-all group-hover:border-orange-200">
                
                {/* Spiritual Aura Background (Hover effect) */}
                <div className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${deity.color} opacity-0 group-hover:opacity-10 rounded-full blur-3xl transition-opacity duration-500`} />

                {/* Deity Image/Emoji Placeholder */}
                <div className={`w-24 h-24 rounded-[2.5rem] bg-gradient-to-br ${deity.color} flex items-center justify-center text-5xl shadow-xl mb-8 group-hover:scale-110 transition-transform duration-500`}>
                  {deity.image}
                </div>

                <div className="space-y-2 mb-6">
                  <h3 className="text-3xl font-black text-orange-950">{deity.name}</h3>
                  <p className="text-orange-600 font-bold text-xs uppercase tracking-[0.2em]">{deity.title}</p>
                </div>

                {/* Mantra Badge */}
                <div className="bg-orange-50 px-6 py-2 rounded-2xl mb-6 border border-orange-100 group-hover:bg-orange-100 transition-colors">
                  <p className="text-orange-900 font-black text-sm">{deity.mantra}</p>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1">
                  {deity.description}
                </p>

                {/* Actions */}
                <div className="w-full pt-8 border-t border-orange-50 flex gap-3">
                  <Link href={deity.link} className="flex-1 bg-orange-600 text-white py-4 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-200">
                    <Music size={14} /> Aarti
                  </Link>
                  <Link href="/live" className="flex-1 bg-gray-50 text-gray-700 py-4 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 hover:bg-orange-50 transition-all border border-orange-100">
                    <BookOpen size={14} /> Path
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Special Footer Section */}
        <motion.div 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          className="mt-32 bg-orange-950 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-mandir-pattern pointer-events-none" />
          <div className="relative z-10">
            <Sparkles size={48} className="text-orange-500 mx-auto mb-8" />
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 font-serif">Visit Hazuri Temple for Live Darshan</h2>
            <p className="text-orange-200/70 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience the peaceful vibrations and ancient Vedic chants in person. Join us for the Morning and Evening Mangala Aartis.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-orange-950 px-12 py-5 rounded-full font-black text-lg hover:bg-orange-50 transition-all shadow-2xl active:scale-95">
              Get Directions <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>

      </div>
    </main>
  );
}