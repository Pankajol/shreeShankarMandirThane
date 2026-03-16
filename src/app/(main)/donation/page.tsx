"use client";
import { motion } from 'framer-motion';
import DonationForm from '@/components/donation/DonationForm';
import { Heart, ShieldCheck, Zap } from 'lucide-react';

export default function DonationPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7] pt-32 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Context & Trust Building */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <h1 className="text-5xl md:text-7xl font-black text-orange-900 leading-tight">
              Support the <span className="text-orange-500">Divine</span> Cause
            </h1>
            <p className="text-xl text-orange-800/70 leading-relaxed">
              Your contribution helps us maintain the temple, organize bhandaras, and support our community's spiritual growth. Every "Daan" is a step towards spiritual prosperity.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: <Heart className="text-orange-500" />, title: "Anna Seva", desc: "Supports daily bhandara for the needy." },
                { icon: <ShieldCheck className="text-orange-500" />, title: "Maintenance", desc: "Temple restoration and upkeep." },
                { icon: <Zap className="text-orange-500" />, title: "Fast Seva", desc: "Instant digital receipts via email." }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-white rounded-3xl shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                  <div className="mb-4">{item.icon}</div>
                  <h4 className="font-bold text-orange-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Advanced UI Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            {/* Decorative Background Glow */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-30"></div>
            <div className="relative z-10">
              <DonationForm />
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}