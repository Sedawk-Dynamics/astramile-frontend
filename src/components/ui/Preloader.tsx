"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.random() * 12 + 4;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "linear-gradient(145deg, #0a1628 0%, #0d1f3c 40%, #091322 70%, #060e1a 100%)" }}
        >
          {/* Subtle animated glow behind logo */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.15, 0.25, 0.15],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[300px] h-[300px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(74,144,217,0.2) 0%, rgba(74,144,217,0.05) 50%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          {/* Secondary warm glow */}
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.08, 0.15, 0.08],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute w-[200px] h-[200px] rounded-full translate-y-10"
            style={{
              background: "radial-gradient(circle, rgba(200,60,60,0.12) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
          />

          {/* Logo with scale + fade animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-10"
          >
            <Image
              src="/logos/astramlile png.png"
              alt="AstraMile"
              width={240}
              height={60}
              className="h-10 md:h-12 w-auto"
              priority
            />

            {/* Shimmer sweep across logo */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "200%" }}
              transition={{ delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
                width: "50%",
              }}
            />
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 192 }}
            transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-[1px] rounded-full overflow-hidden"
            style={{ background: "rgba(74,144,217,0.12)" }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(progress, 100)}%`,
                background: "linear-gradient(90deg, #4A90D9, #6aacef)",
              }}
              transition={{ duration: 0.15 }}
            />
          </motion.div>

          {/* Percentage */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-4 text-[10px] tracking-[0.3em] uppercase font-mono"
            style={{ color: "rgba(74,144,217,0.35)" }}
          >
            {Math.min(Math.round(progress), 100)}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
