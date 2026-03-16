"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-spiritual">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-200 rounded-full blur-[150px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <span className="px-6 py-2 rounded-full bg-orange-100 text-orange-600 text-sm font-black uppercase tracking-[0.4em]">
              Om Namah Shivaya
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-9xl font-serif font-black text-orange-950 leading-none mb-8"
          >
            Divine <span className="text-primary italic">Peace</span> <br />
            Awaits You
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-2xl text-xl md:text-2xl text-orange-900/70 mb-12 font-light leading-relaxed"
          >
            Shree Sankar Mandir is a sacred space dedicated to the preservation of 
            Sanatan Dharma and the celebration of Vedic spirituality since 1985.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
          >
            <Link href="/deities" className="saffron-btn px-12 py-5 rounded-full text-lg font-bold">
              Explore Deities
            </Link>
            <Link href="/live-aarti" className="px-12 py-5 rounded-full text-lg font-bold border-2 border-orange-200 text-orange-800 hover:bg-orange-50 transition-all">
              Watch Live Aarti
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Modern Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-orange-400 font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-400 to-transparent"></div>
      </motion.div>
    </section>
  );
}