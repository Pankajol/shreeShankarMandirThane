"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Chrome, Github, ArrowRight, Eye, EyeOff, Sparkles,User, } from 'lucide-react';
import Link from 'next/link';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Supabase logic yahan aayega
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#fffaf5] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 opacity-50" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[1100px] bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-orange-50 relative z-10"
      >
        {/* Left Side: Branding & Info */}
        <div className="md:w-1/2 bg-orange-600 p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-mandir-pattern opacity-10 pointer-events-none" />
          
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2 mb-12 group">
              <div className="bg-white p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <div className="w-6 h-6 bg-orange-600 rounded-sm" />
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase">Sankar Mandir</span>
            </Link>
            
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              {isLogin ? "Welcome Back to Darshan Portal" : "Join Our Spiritual Community"}
            </h2>
            <p className="text-orange-100 text-lg">
              {isLogin 
                ? "Access your personalized aarti schedule and donation history." 
                : "Create an account to track your seva and stay updated with festivals."}
            </p>
          </div>

          <div className="relative z-10 mt-12 flex items-center gap-4 bg-orange-700/30 p-4 rounded-3xl border border-orange-400/20 backdrop-blur-sm">
            <div className="bg-orange-500 p-3 rounded-2xl">
              <Sparkles size={24} />
            </div>
            <p className="text-sm font-medium italic">
              "Experience the divine grace of Shree Sankar Mandir through our digital portal."
            </p>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="md:w-1/2 p-12 bg-white flex flex-col justify-center">
          <div className="max-w-sm mx-auto w-full">
            <div className="mb-10">
              <h3 className="text-3xl font-black text-gray-900 mb-2">
                {isLogin ? "Log In" : "Sign Up"}
              </h3>
              <p className="text-gray-500">Enter your details to continue</p>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-100 rounded-2xl hover:bg-gray-50 hover:border-orange-200 transition-all font-bold text-gray-700 text-sm">
                <Chrome size={18} className="text-red-500" /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border-2 border-gray-100 rounded-2xl hover:bg-gray-50 hover:border-orange-200 transition-all font-bold text-gray-700 text-sm">
                <Github size={18} /> GitHub
              </button>
            </div>

            <div className="relative mb-8 text-center">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <span className="relative bg-white px-4 text-xs font-black text-gray-400 uppercase tracking-widest">Or email</span>
            </div>

            <form onSubmit={handleAuth} className="space-y-5">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input type="text" placeholder="Full Name" className="w-full p-4 pl-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all" required />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="email" placeholder="Email Address" className="w-full p-4 pl-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all" required />
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  className="w-full p-4 pl-12 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white outline-none transition-all" 
                  required 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {isLogin && (
                <div className="text-right">
                  <Link href="/forgot-password"  className="text-sm  font-bold text-orange-600 hover:underline">Forgot password?</Link>
                </div>
              )}

              <button 
                disabled={loading}
                className="w-full bg-gray-900 text-white p-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-orange-600 transition-all shadow-lg active:scale-[0.98]"
              >
                {loading ? "Processing..." : (isLogin ? "Log In" : "Create Account")}
                {!loading && <ArrowRight size={20} />}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-gray-500 text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-orange-600 font-black hover:underline"
                >
                  {isLogin ? "Sign Up Now" : "Log In Here"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}