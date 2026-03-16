"use client";
import { motion } from 'framer-motion';
import { History, Target, Users, Landmark, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-orange-600 font-black uppercase tracking-[0.3em] text-xs"
          >
            Our Legacy & Journey
          </motion.span>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-black text-orange-950 mt-4 mb-6 font-serif"
          />
          <motion.p 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-gray-600 text-lg leading-relaxed"
          >About Shree Sankar <span className="text-orange-600">Mandir</span> </motion.p>
            
         
          <p className="text-gray-600 text-lg leading-relaxed">
            Established with a vision to preserve Vedic traditions and provide a sanctuary for spiritual seekers in the heart of Thane.
          </p>
        </div>

        {/* History & Future Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          {/* History */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-12 rounded-[4rem] shadow-xl shadow-orange-100 border border-orange-50"
          >
            <div className="w-16 h-16 bg-orange-100 rounded-3xl flex items-center justify-center text-orange-600 mb-8">
              <History size={32} />
            </div>
            <h3 className="text-3xl font-black text-orange-950 mb-6 font-serif">Our Sacred History</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                The foundations of Shree Sankar Mandir were laid decades ago by a community of devotees in Hazuri, Thane. What started as a small prayer hall has now transformed into a prominent spiritual landmark.
              </p>
              <p>
                Our temple has been a custodian of Gita Press traditions, ensuring that the pure essence of the Ramcharitmanas and Vedic shlokas are passed down to the next generation.
              </p>
            </div>
          </motion.div>

          {/* Future */}
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-orange-600 p-12 rounded-[4rem] shadow-xl shadow-orange-200 text-white"
          >
            <div className="w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center text-white mb-8 border border-orange-400">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-black mb-6 font-serif">Future Vision 2030</h3>
            <div className="space-y-4 opacity-90 leading-relaxed">
              <p>
                We are expanding our digital darshan services to reach devotees worldwide. Our future plans include a Vedic Research Center and an automated Annakshetra (Community Kitchen) to serve thousands daily.
              </p>
              <p>
                Infrastructure upgrades are underway to integrate modern amenities while preserving the ancient architectural aesthetics of our sanctuary.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="bg-orange-950 rounded-[5rem] p-12 md:p-20 text-white">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="flex justify-center text-orange-500"><Landmark size={48}/></div>
              <h4 className="text-xl font-bold">Vedic Integrity</h4>
              <p className="text-sm opacity-60">Following strict Sanatan rituals and authentic Gita Press scriptures.</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center text-orange-500"><Users size={48}/></div>
              <h4 className="text-xl font-bold">Community Seva</h4>
              <p className="text-sm opacity-60">Serving humanity through regular food drives and blood donation camps.</p>
            </div>
            <div className="space-y-4">
              <div className="flex justify-center text-orange-500"><ShieldCheck size={48}/></div>
              <h4 className="text-xl font-bold">Transparent Charity</h4>
              <p className="text-sm opacity-60">Every donation is accounted for and used directly for temple development.</p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}