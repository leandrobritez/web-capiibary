"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
  className?: string;
}

export default function FeatureCard({ 
  icon, 
  title, 
  description, 
  delay = 0,
  className 
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        y: -12, 
        scale: 1.03,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className={cn(
        "group relative bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500",
        "border border-yellow-100/60 hover:border-yellow-300/40",
        "overflow-hidden",
        className
      )}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-yellow-300 opacity-60"></div>
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-200/20 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-yellow-200/20 rounded-full blur-xl"></div>
      
      {/* Background solid effect */}
      <div className="absolute inset-0 bg-yellow-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10">
        <motion.div
          className="w-18 h-18 bg-yellow-200 rounded-3xl flex items-center justify-center mb-6 shadow-lg"
          whileHover={{ 
            rotate: [0, -10, 10, 0], 
            scale: 1.15,
            boxShadow: "0 20px 40px rgba(250, 204, 21, 0.3)"
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="text-gray-900 text-2xl drop-shadow-sm">
            {icon}
          </div>
        </motion.div>

        <motion.h3
          className="text-xl font-bold text-gray-800 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: delay + 0.2 }}
        >
          {title}
        </motion.h3>

        <motion.p
          className="text-gray-600 leading-relaxed text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: delay + 0.4 }}
        >
          {description}
        </motion.p>
      </div>

      {/* Modern hover effect border */}
      <div className="absolute inset-0 rounded-3xl bg-yellow-200/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
      <div className="absolute inset-[1px] rounded-3xl bg-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}
