"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, Play, MapPin, Clock, Heart, 
  Users, Video, Calendar, Sparkles, ChevronRight 
} from "lucide-react";

// Components
import Hero from "@/components/home/Hero";
import FestivalCountdown from "@/components/home/FestivalCountdown";

// --- 1. Dynamic Banner Data ---
const BANNERS = [
  { id: 1, title: "महा शिवरात्रि 2026", subtitle: "अखंड दीप प्रज्वलन एवं विशेष रुद्राभिषेक", color: "from-orange-600 to-red-700", label: "Special Event" },
  { id: 2, title: "मंगलवार सुन्दरकाण्ड", subtitle: "सामूहिक हनुमान चालीसा एवं सुन्दरकाण्ड पाठ", color: "from-red-600 to-orange-800", label: "Weekly Path" },
  { id: 3, title: "डिजिटल अन्न-दान", subtitle: "भंडारे में अपना योगदान देकर पुण्य प्राप्त करें", color: "from-orange-500 to-yellow-600", label: "Seva" },
];

export default function LandingPage() {
  const [current, setCurrent] = useState(0);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Auto-play for banners
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === BANNERS.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="bg-[#fffaf5] min-h-screen">
      
      {/* 1. HERO SECTION with Parallax */}
      <motion.div style={{ opacity }}>
        <Hero />
      </motion.div>

      {/* 🚀 2. ADVANCED INTERACTIVE BANNER SLIDER */}
      <section className="relative -mt-16 z-20 container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto h-32 md:h-44 bg-white rounded-[3rem] p-2 shadow-2xl border border-orange-100/50">
          <div className="relative h-full w-full rounded-[2.8rem] overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.div
                key={BANNERS[current].id}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className={`absolute inset-0 bg-gradient-to-r ${BANNERS[current].color} flex items-center justify-between px-8 md:px-16 text-white`}
              >
                {/* Decorative Pattern inside banner */}
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] pointer-events-none" />
                
                <div className="relative z-10 flex items-center gap-6">
                  <motion.div 
                    initial={{ rotate: -20, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    className="bg-white/20 p-4 rounded-3xl backdrop-blur-xl hidden sm:block border border-white/30"
                  >
                    <Sparkles size={32} className="animate-pulse" />
                  </motion.div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-200">{BANNERS[current].label}</span>
                    <h4 className="font-black text-2xl md:text-4xl italic tracking-tighter leading-none">
                      {BANNERS[current].title}
                    </h4>
                    <p className="text-sm md:text-lg font-medium opacity-80">{BANNERS[current].subtitle}</p>
                  </div>
                </div>

                <Link href="/live" className="relative z-10 bg-white text-orange-700 px-8 py-3 rounded-full font-black text-xs md:text-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] transition-all flex items-center gap-2 group/btn">
                  JOIN NOW <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Slider Dots */}
            <div className="absolute bottom-4 left-8 flex gap-2">
              {BANNERS.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrent(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${current === i ? "w-10 bg-white" : "w-2 bg-white/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FESTIVAL COUNTDOWN (Smart Scroll Entrance) */}
      <section className="py-24 container mx-auto px-6">
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-orange-950/20 font-black text-6xl md:text-8xl absolute left-0 right-0 -translate-y-1/2 pointer-events-none select-none">FESTIVAL</h2>
            <h3 className="relative z-10 text-3xl md:text-5xl font-black text-orange-950 font-serif">Awaiting Celebration</h3>
          </div>
          <FestivalCountdown />
        </motion.div>
      </section>

      {/* 4. INTERACTIVE TEMPLE INTRO */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="relative"
          >
            {/* Soft Aura Effect */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-orange-200/50 rounded-full blur-[100px] animate-pulse" />
            <div className="relative group">
              <Image 
                src="/images/temple-intro.jpg" 
                alt="Temple Interior" 
                width={600} 
                height={750}
                className="rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.15)] object-cover border-[12px] border-[#fffaf5] transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="absolute -bottom-10 -right-10 bg-orange-950 text-white p-10 rounded-[3.5rem] shadow-2xl border-4 border-white"
              >
                <p className="text-5xl font-black italic text-orange-500">1985</p>
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">Legacy Established</p>
              </motion.div>
            </div>
          </motion.div>

          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 bg-orange-50 px-6 py-2.5 rounded-full text-orange-600 text-xs font-black uppercase tracking-widest border border-orange-100">
              <MapPin size={16} /> Hazuri, Wagle Estate, Thane
            </div>
            <h2 className="text-5xl md:text-8xl font-serif font-black text-orange-950 leading-[0.9] tracking-tighter">
              A Sacred Sanctuary <br/> <span className="text-orange-600 font-normal italic">for your Soul</span>
            </h2>
            <p className="text-xl text-gray-500 leading-relaxed max-w-xl font-medium">
              Join our community of devotees in Thane. We are committed to preserving the ancient rituals and Gita Press teachings for a modern spiritual life.
            </p>
            <div className="flex flex-wrap gap-6 pt-6">
              <Link href="/about" className="bg-orange-600 text-white px-10 py-5 rounded-full font-black flex items-center gap-3 hover:bg-orange-700 transition-all shadow-2xl shadow-orange-200 active:scale-95">
                OUR HISTORY <ArrowRight size={20} />
              </Link>
              <Link href="/live" className="group flex items-center gap-4 text-orange-950 font-black">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:bg-orange-600 group-hover:text-white transition-all">
                  <Play size={20} fill="currentColor" />
                </div>
                VIRTUAL DARSHAN
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES GRID (Advanced UX) */}
      <section className="py-32 bg-orange-50/50 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Live Aarti" 
              icon={<Video />} 
              link="/live" 
              desc="Daily morning and evening live streaming directly from the Garbhagriha."
            />
            <ServiceCard 
              title="Aarti Path" 
              icon={<Calendar />} 
              link="/aarti-schedule" 
              desc="Full Gita Press authorized aarti texts and weekly schedule."
            />
            <ServiceCard 
              title="Online Seva" 
              icon={<Heart />} 
              link="/donation" 
              special
              desc="Contribute to weekly Bhandara and temple renovation projects."
            />
          </div>
        </div>
      </section>

    </main>
  );
}

// Sub-component: ServiceCard with Hover UX
function ServiceCard({ title, icon, link, desc, special = false }: any) {
  return (
    <Link href={link}>
      <motion.div 
        whileHover={{ y: -15 }}
        className={`group p-10 rounded-[4rem] h-full flex flex-col transition-all duration-500 border-2 ${
          special 
          ? "bg-orange-950 text-white border-orange-800 shadow-[0_30px_60px_rgba(0,0,0,0.2)]" 
          : "bg-white text-orange-950 border-white hover:border-orange-200 shadow-xl shadow-orange-100/50"
        }`}
      >
        <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 transition-transform group-hover:rotate-12 duration-500 ${
          special ? "bg-orange-600" : "bg-orange-50 text-orange-600"
        }`}>
          {icon}
        </div>
        <h3 className="text-3xl font-black mb-4 italic tracking-tighter">{title}</h3>
        <p className={`text-sm leading-relaxed mb-8 flex-1 ${special ? "text-orange-200/70" : "text-gray-400"}`}>
          {desc}
        </p>
        <div className={`flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] ${special ? "text-orange-500" : "text-orange-600"}`}>
          Experience Now <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
        </div>
      </motion.div>
    </Link>
  );
}