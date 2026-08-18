"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, ArrowLeft } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";
import InputField from "@/components/InputField";
import Button from "@/components/Button";
import { sendCongratulations } from "@/lib/api";
import { validateName, validateEmail } from "@/lib/validation";

export default function DetailsPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = useCallback(() => {
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const newErrors: { name?: string; email?: string } = {};
    if (nameError) newErrors.name = nameError;
    if (emailError) newErrors.email = emailError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [name, email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError("");

    if (!validate()) return;

    setLoading(true);
    try {
      const result = await sendCongratulations({
        name: name.trim(),
        email: email.trim(),
      });

      if (result.success) {
        if (typeof window !== "undefined") {
          sessionStorage.setItem("celebrateName", result.name || name.trim());
        }
        router.push("/success");
      } else {
        setApiError(result.message);
      }
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />

      <PageTransition className="relative z-10 w-full max-w-md mx-auto px-6">
        {/* Back button */}
        <motion.button
          onClick={() => router.push("/")}
          className="group flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors mb-12"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          aria-label="Back to home"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          Back
        </motion.button>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Let&apos;s make it official.
          </h1>
          <p className="mt-3 text-white/40 text-base">
            Tell us who deserves the congratulations.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 space-y-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <InputField
            label="Name"
            name="name"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) {
                const err = validateName(e.target.value);
                setErrors((prev) => ({ ...prev, name: err || undefined }));
              }
            }}
            onBlur={() => {
              if (name) {
                const err = validateName(name);
                if (err) setErrors((prev) => ({ ...prev, name: err }));
              }
            }}
            error={errors.name}
            icon={<User size={16} />}
            autoComplete="given-name"
            required
            aria-required="true"
          />

          <InputField
            label="Email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                const err = validateEmail(e.target.value);
                setErrors((prev) => ({ ...prev, email: err || undefined }));
              }
            }}
            onBlur={() => {
              if (email) {
                const err = validateEmail(email);
                if (err) setErrors((prev) => ({ ...prev, email: err }));
              }
            }}
            error={errors.email}
            icon={<Mail size={16} />}
            autoComplete="email"
            required
            aria-required="true"
          />

          {/* API Error */}
          <AnimatePresence mode="wait">
            {apiError && (
              <motion.div
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                className="rounded-xl bg-red-500/[0.08] border border-red-500/20 px-4 py-3"
                role="alert"
              >
                <p className="text-sm text-red-400/90 flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {apiError}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-3">
            <Button
              type="submit"
              loading={loading}
              className="w-full"
            >
              {loading ? "Sending..." : "Upload the reel"}
            </Button>
          </div>
        </motion.form>

        {/* Footer */}
        <motion.p
          className="mt-10 text-center text-xs text-white/15"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Your details are used only to personalize your experience.
        </motion.p>
      </PageTransition>
    </main>
  );
}

