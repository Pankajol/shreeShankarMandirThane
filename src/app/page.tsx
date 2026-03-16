"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/home/Hero";
import FestivalCountdown from "@/components/home/FestivalCountdown";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, MapPin, Clock, Heart, Users, Video, Calendar, Sparkles, ChevronRight } from "lucide-react";

// --- 1. बैनर डेटा (Dynamic Banners) ---
const BANNERS = [
  { 
    id: 1, 
    title: "महा शिवरात्रि महोत्सव", 
    subtitle: "अखंड रुद्राभिषेक और महाप्रसाद में शामिल हों", 
    color: "from-orange-600 to-red-700",
    link: "/festivals"
  },
  { 
    id: 2, 
    title: "मंगलवार सुन्दरकाण्ड पाठ", 
    subtitle: "शाम 6:00 बजे से विशेष सामूहिक गान", 
    color: "from-red-600 to-orange-800",
    link: "/live"
  },
  { 
    id: 3, 
    title: "डिजिटल दान सेवा", 
    subtitle: "मंदिर के विकास में अपना योगदान दें", 
    color: "from-orange-500 to-yellow-600",
    link: "/donation"
  },
];

export default function LandingPage() {
  const [current, setCurrent] = useState(0);

  // ऑटो-प्ले लॉजिक
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === BANNERS.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="bg-[#fffaf5] min-h-screen overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. DYNAMIC NEWS BANNERS (Advanced Slider) */}
      <section className="py-10 container mx-auto px-6">
        <div className="relative h-32 md:h-40 w-full max-w-6xl mx-auto rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={BANNERS[current].id}
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className={`absolute inset-0 bg-gradient-to-r ${BANNERS[current].color} flex items-center justify-between px-8 md:px-16`}
            >
              <div className="flex items-center gap-6">
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md hidden sm:block">
                  <Sparkles className="text-white animate-pulse" size={28} />
                </div>
                <div className="text-white">
                  <h4 className="font-black text-xl md:text-3xl uppercase italic tracking-tighter">
                    {BANNERS[current].title}
                  </h4>
                  <p className="text-orange-100 text-sm md:text-base font-medium opacity-90">
                    {BANNERS[current].subtitle}
                  </p>
                </div>
              </div>
              <Link href={BANNERS[current].link} className="bg-white text-orange-700 px-6 py-2.5 rounded-full font-black text-xs md:text-sm hover:scale-105 transition-all shadow-lg active:scale-95">
                विवरण देखें
              </Link>
            </motion.div>
          </AnimatePresence>
          
          {/* Slider Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {BANNERS.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${current === i ? "w-8 bg-white" : "w-2 bg-white/40"}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. FESTIVAL COUNTDOWN */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-12 container mx-auto px-6"
      >
        <div className="max-w-5xl mx-auto">
          <FestivalCountdown />
        </div>
      </motion.section>

      {/* 4. TEMPLE INTRODUCTION (Interactive Image Reveal) */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-6 bg-orange-100 rounded-[4rem] blur-2xl group-hover:bg-orange-200 transition-all"></div>
            <div className="relative">
              <Image 
                src="/images/temple-intro.jpg" 
                alt="Temple Interior" 
                width={600} 
                height={700}
                className="rounded-[3.5rem] shadow-2xl object-cover aspect-[4/5] border-8 border-white"
              />
              <div className="absolute -bottom-6 -right-6 bg-orange-600 p-8 rounded-[2.5rem] text-white shadow-2xl hidden md:block">
                <p className="text-4xl font-black italic">40+</p>
                <p className="text-[10px] font-bold uppercase tracking-widest">Years of Tradition</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full text-orange-600 text-xs font-black uppercase tracking-widest border border-orange-100">
              <MapPin size={14} /> Hazuri, Thane (W)
            </div>
            <h2 className="text-5xl md:text-7xl font-serif font-black text-orange-900 leading-tight">
              A Spiritual Legacy <br/> <span className="text-orange-600 italic">Since 1985</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Shree Sankar Mandir stands as a beacon of devotion in Thane. We strictly follow the Gita Press spiritual guidelines and preserve the timeless traditions of Sanatan Dharma for our community.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="bg-orange-600 text-white px-8 py-4 rounded-full font-black flex items-center gap-3 hover:bg-orange-700 transition-all shadow-xl active:scale-95">
                Read History <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. ADVANCED SERVICE GRID (Interactive Cards) */}
      <section className="py-24 bg-spiritual relative overflow-hidden">
        <div className="absolute inset-0 bg-mandir-pattern opacity-5 pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-5xl font-black text-orange-950">Divine Services</h2>
            <p className="text-orange-800/60 font-bold uppercase tracking-[0.3em]">Direct Path to Devotion</p>
            <div className="w-24 h-1.5 bg-orange-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Live Darshan" 
              desc="Experience the divine presence in real-time. Join our daily live stream for path and aarti." 
              icon={<Video />} 
              link="/live" 
            />
            <ServiceCard 
              title="Aarti Schedule" 
              desc="View timings for all 5 daily rituals. Strictly following the Vedic Samay." 
              icon={<Calendar />} 
              link="/aarti-schedule" 
            />
            <ServiceCard 
              title="Online Seva" 
              desc="Support our weekly bhandara and temple development. Anna-Daan is the highest seva." 
              icon={<Heart />} 
              link="/donation"
              special 
            />
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE MAP SECTION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-5xl font-black text-orange-950 mb-12">Visit the Temple</h2>
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="group relative h-[500px] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-[#fffaf5]"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.92543950625!2d72.9515!3d19.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzI0LjAiTiA3MsKwNTcnMDUuNCJF!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin" 
              className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            ></iframe>
            <div className="absolute top-8 right-8 bg-white p-6 rounded-3xl shadow-xl border border-orange-50 text-left hidden md:block">
              <p className="text-xs font-black text-orange-600 uppercase tracking-widest mb-1">Our Location</p>
              <h4 className="font-bold text-orange-950">Hazuri, Thane (W)</h4>
              <p className="text-xs text-gray-500">Maharashtra - 400604</p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

// Custom Service Card Component
function ServiceCard({ title, desc, icon, link, special = false }: any) {
  return (
    <Link href={link}>
      <motion.div 
        whileHover={{ y: -10 }}
        className={`p-10 rounded-[3.5rem] h-full transition-all border-2 flex flex-col ${
          special 
          ? "bg-orange-600 text-white border-orange-500 shadow-2xl" 
          : "bg-white text-orange-950 border-orange-50 hover:border-orange-500 shadow-xl"
        }`}
      >
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${special ? "bg-white/20" : "bg-orange-100 text-orange-600"}`}>
          {icon}
        </div>
        <h3 className="text-2xl font-black mb-4">{title}</h3>
        <p className={`text-sm leading-relaxed mb-8 flex-1 ${special ? "opacity-80" : "text-gray-500"}`}>{desc}</p>
        <div className={`inline-flex items-center gap-2 font-black text-xs uppercase tracking-widest ${special ? "text-white" : "text-orange-600"}`}>
          Explore <ChevronRight size={16} />
        </div>
      </motion.div>
    </Link>
  );
}