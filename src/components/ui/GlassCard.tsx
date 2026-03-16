"use client";
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react'; // Saare icons import karein

interface GlassCardProps {
  title?: string;
  description?: string;
  iconName?: keyof typeof Icons; // Icon ka naam as a string
  children?: React.ReactNode;
  className?: string;
  variant?: 'light' | 'dark' | 'orange';
}

export default function GlassCard({ 
  title, 
  description, 
  iconName, 
  children, 
  className = "", 
  variant = 'light' 
}: GlassCardProps) {
  
  // String se actual Icon component nikaalein
  const Icon = iconName ? (Icons[iconName] as Icons.LucideIcon) : null;

  const variants = {
    light: "bg-white/60 backdrop-blur-2xl border-white/40 text-orange-950",
    dark: "bg-orange-950/80 backdrop-blur-2xl border-white/10 text-white",
    orange: "bg-primary/90 backdrop-blur-2xl border-white/20 text-white"
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={`relative p-8 rounded-[2.5rem] border shadow-saffron-glow overflow-hidden ${variants[variant]} ${className}`}
    >
      {Icon && (
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg ${variant === 'orange' ? 'bg-white/20' : 'bg-orange-50'}`}>
          <Icon className={variant === 'orange' ? 'text-white' : 'text-primary'} size={28} />
        </div>
      )}

      {title && <h3 className="text-2xl font-black mb-3 leading-tight">{title}</h3>}
      {description && <p className={`text-sm leading-relaxed mb-6 opacity-80`}>{description}</p>}
      
      {children}
    </motion.div>
  );
}