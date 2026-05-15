"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const loadingTexts = [
  "Analyzing semantic structures...",
  "Enhancing prompt patterns...",
  "Gathering visual references...",
  "Synthesizing neural variations...",
  "Applying cinematic lighting...",
  "Filtering quality layers...",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [countdown, setCountdown] = useState(5);
  const [particles, setParticles] = useState<{x: string, y: string, delay: number}[]>([]);

  useEffect(() => {
    // Generate particles only on the client to avoid hydration mismatch
    const p = [...Array(20)].map(() => ({
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      delay: Math.random() * 2
    }));
    setParticles(p);

    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        // Intelligent progress: slower towards the end to feel more "calculative"
        const increment = oldProgress < 70 ? (100 / (5000 / 50)) : (100 / (10000 / 50));
        return oldProgress + increment;
      });
    }, 50);

    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 1500);

    const countdownTimer = setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearInterval(timer);
      clearInterval(textTimer);
      clearInterval(countdownTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-3xl"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
      
      {/* Progress Ring */}
      <div className="relative w-64 h-64 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            className="text-white/5"
          />
          <motion.circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="3"
            fill="transparent"
            strokeDasharray={754}
            strokeDashoffset={754 - (754 * progress) / 100}
            className="text-cyan-400 drop-shadow-[0_0_15px_rgba(0,242,255,0.8)]"
          />
        </svg>

        {/* Countdown Timer */}
        <div className="absolute flex flex-col items-center">
          <motion.span
            key={countdown}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl font-bold font-mono text-white"
          >
            {countdown}
          </motion.span>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40 mt-2">seconds</span>
        </div>
      </div>

      {/* Loading Text */}
      <div className="mt-12 h-8 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={textIndex}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="text-cyan-100/60 text-lg tracking-widest font-light"
          >
            {loadingTexts[textIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Particle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            initial={{ x: p.x, y: p.y, opacity: 0 }}
            animate={{ 
              y: [p.y, `${parseFloat(p.y) - 10}%`],
              opacity: [0, 0.4, 0] 
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              delay: p.delay 
            }}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full"
          />
        ))}
      </div>
    </motion.div>
  );
}
