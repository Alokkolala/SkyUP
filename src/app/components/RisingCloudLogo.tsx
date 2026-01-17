import React from "react";
import { motion } from "motion/react";

export const RisingCloudLogo = ({ className = "w-12 h-12" }: { className?: string }) => {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={className}
      initial="initial"
      whileHover="hover"
    >
      {/* Cloud Base */}
      <motion.path
        d="M 20 60 A 15 15 0 0 1 35 45 A 20 20 0 0 1 70 45 A 15 15 0 0 1 80 60 L 20 60 Z"
        fill="currentColor"
        className="text-cyan-500"
        initial={{ y: 0 }}
        variants={{
          hover: { y: 2 }
        }}
      />
      
      {/* Rising Arrow / Uplift Element */}
      <motion.path
        d="M 50 70 L 50 20 L 35 35 M 50 20 L 65 35"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-slate-900"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        variants={{
          hover: { y: -5 }
        }}
      />
      
      {/* Horizontal 'Speed' Lines for Industrial Feel */}
      <motion.rect x="15" y="70" width="70" height="4" className="text-slate-300" fill="currentColor" />
      <motion.rect x="25" y="78" width="50" height="4" className="text-slate-200" fill="currentColor" />
    </motion.svg>
  );
};
