"use client";
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] pt-32 pb-20">
      <div className="container mx-auto px-6">
        
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <h2 className="text-4xl font-black text-orange-950 font-serif mb-8">Get in <span className="text-orange-600">Touch</span></h2>
            
            <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex items-center gap-6">
              <div className="bg-orange-50 p-4 rounded-2xl text-orange-600"><Phone size={24}/></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Call Us</p>
                <p className="font-bold text-gray-800">+91 70397 31268</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex items-center gap-6">
              <div className="bg-orange-50 p-4 rounded-2xl text-orange-600"><Mail size={24}/></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Email Us</p>
                <p className="font-bold text-gray-800">info@shankarmandir.com</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-orange-100 shadow-sm flex items-center gap-6">
              <div className="bg-orange-50 p-4 rounded-2xl text-orange-600"><MapPin size={24}/></div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Location</p>
                <p className="font-bold text-gray-800">Hazuri, Wagle Estate, Thane (W)</p>
              </div>
            </div>

            <button className="w-full bg-green-600 text-white p-6 rounded-[2.5rem] font-bold flex items-center justify-center gap-3 shadow-lg hover:bg-green-700 transition-all">
              <MessageCircle size={24} /> Chat on WhatsApp
            </button>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-[4rem] p-10 md:p-16 border border-orange-100 shadow-2xl shadow-orange-100">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase ml-2">Your Name</label>
                  <input type="text" placeholder="Sachin Yadav" className="w-full p-5 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-gray-700 uppercase ml-2">Email Address</label>
                  <input type="email" placeholder="example@mail.com" className="w-full p-5 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 uppercase ml-2">Select Service</label>
                <select className="w-full p-5 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Booking a Pooja</option>
                  <option>Donation Information</option>
                  <option>Volunteer with Us</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-black text-gray-700 uppercase ml-2">Your Message</label>
                <textarea rows={5} placeholder="Write your message here..." className="w-full p-5 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all resize-none"></textarea>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full bg-orange-600 text-white p-6 rounded-full font-black text-xl flex items-center justify-center gap-3 shadow-xl shadow-orange-200"
              >
                Send Message <Send size={24} />
              </motion.button>
            </form>
          </div>

        </div>

      </div>
    </main>
  );
}