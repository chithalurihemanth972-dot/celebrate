"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import Button from "@/components/Button";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />

      <PageTransition className="relative z-10 w-full max-w-2xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase text-white/30">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
            Your Moment
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="mt-8 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.08]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="block">Something worth</span>
          <span className="block bg-gradient-to-r from-white via-white/90 to-white/60 bg-clip-text text-transparent">
            celebrating.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 text-base sm:text-lg text-white/40 max-w-md mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Your reel is ready to make its mark. Let&apos;s make this moment official.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            onClick={() => router.push("/details")}
            icon={<ArrowRight size={16} strokeWidth={2.5} />}
          >
            Get Started
          </Button>
        </motion.div>

        {/* Bottom accent */}
        <motion.div
          className="mt-24 flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/10" />
            <div className="w-1 h-1 rounded-full bg-white/10" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/10" />
          </div>
        </motion.div>
      </PageTransition>
    </main>
  );
}
