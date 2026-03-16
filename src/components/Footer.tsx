"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Youtube, 
  ArrowUpRight 
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-orange-950 text-white pt-20 pb-10 overflow-hidden relative">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('/images/mandir-pattern.png')] bg-repeat bg-center"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. Temple Identity */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-primary tracking-tighter">
              SHREE SANKAR<br/><span className="text-white">MANDIR</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              A sacred sanctuary dedicated to spiritual growth and the preservation 
              of Sanatan Dharma in the heart of Thane.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/kashi_vishwanath_trust/" target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* 2. Quick Navigation */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/10 pb-2">Divine Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['About Temple', 'Deity Darshan', 'Aarti Schedule', 'Temple Gallery', 'Donation'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(" ", "-")}`} className="hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" /> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Contact Information */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/10 pb-2">Reach Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                <span>Hazuri, Wagle Estate, Thane (W),<br/> Maharashtra, India - 400604</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <a href="tel:+91XXXXXXXXXX" className="hover:text-white">+91 22 2580 XXXX</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <a href="mailto:info@shreesankarmandir.com" className="hover:text-white">info@shreesankarmandir.com</a>
              </li>
            </ul>
          </div>

          {/* 4. Live Map Integration */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/10 pb-2">Location Map</h4>
            <div className="h-40 rounded-2xl overflow-hidden border border-white/10 grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.927453488!2d72.9463!3d19.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzI0LjAiTiA3MsKwNTYnNDYuNyJF!5e0!3m2!1sen!2sin!4v1710000000000" 
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {currentYear} Shree Sankar Mandir Trust. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Seva</Link>
          </div>
          <p className="flex items-center gap-1">
            Developed with <span className="text-primary">❤️</span> by <a href="#" className="text-white font-bold">Pankaj Yadav</a>
          </p>
        </div>
      </div>
    </footer>
  );
}