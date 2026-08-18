"use client";

import { motion } from "framer-motion";

export default function SuccessAnimation() {
  return (
    <div className="relative w-28 h-28 mx-auto" role="img" aria-label="Success checkmark">
      {/* Outer pulse rings */}
      <motion.div
        className="absolute inset-0 rounded-full border border-emerald-500/20"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.6, 1.6], opacity: [0.5, 0.2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border border-emerald-500/15"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.8, 1.8], opacity: [0.4, 0.1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
      />

      {/* Glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Circle background */}
      <motion.div
        className="absolute inset-2 rounded-full bg-emerald-500/10 border border-emerald-500/20"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      />

      {/* Checkmark SVG */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <motion.path
          d="M30 52 L44 66 L70 38"
          fill="none"
          stroke="#10b981"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        />
      </motion.svg>
    </div>
  );
}
