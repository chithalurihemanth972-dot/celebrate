"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import SuccessAnimation from "@/components/SuccessAnimation";
import Confetti from "@/components/Confetti";
import Button from "@/components/Button";

export default function SuccessPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("celebrateName");
    if (stored) {
      setName(stored);
    } else {
      setName("Champion");
    }
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <Confetti />

      <div className="relative z-10 w-full max-w-lg mx-auto px-6 text-center">
        {/* Success icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <SuccessAnimation />
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="mt-8 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Congratulations, {name}!{" "}
          <span className="inline-block" role="img" aria-label="celebration">
            🎉
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-4 text-lg text-white/45 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Your reel was posted successfully.
        </motion.p>

        {/* Email confirmation */}
        <motion.div
          className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.06]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400/60" aria-hidden="true">
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span className="text-sm text-white/35">
            Your confirmation has been sent to your email.
          </span>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            variant="secondary"
            onClick={() => {
              sessionStorage.removeItem("celebrateName");
              router.push("/");
            }}
            icon={<ArrowLeft size={15} />}
          >
            Back to Home
          </Button>
        </motion.div>

        {/* Bottom tagline */}
        <motion.p
          className="mt-16 text-xs text-white/15 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          Made for moments worth remembering.
        </motion.p>
      </div>
    </main>
  );
}
