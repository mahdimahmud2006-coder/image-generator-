"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight } from "lucide-react";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
  };

  const onLoadingComplete = () => {
    // Navigate to results page with prompt as query param
    router.push(`/results?prompt=${encodeURIComponent(prompt)}`);
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <AnimatePresence>
        {isGenerating && <LoadingScreen onComplete={onLoadingComplete} />}
      </AnimatePresence>

      {/* Cinematic Background */}
      <div className="particles-overlay" />
      <div className="cinematic-vignette" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 text-center">
        {/* Logo/Title */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-7xl md:text-8xl font-black tracking-tighter mb-4">
            IMAGINE<span className="text-cyan-400 neon-glow">X</span>
          </h1>
          <p className="text-white/40 text-lg md:text-xl font-light tracking-[0.2em] uppercase">
            Luxury AI Generation Suite
          </p>
        </motion.div>

        {/* Prompt Input Box */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative glass-panel rounded-2xl p-2 flex flex-col md:flex-row items-center gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="Describe your imagination..."
              className="w-full bg-transparent border-none focus:ring-0 text-xl px-6 py-4 placeholder:text-white/20 text-white font-light"
            />
            
            <button
              onClick={handleGenerate}
              className="w-full md:w-auto bg-white text-black px-8 py-4 rounded-xl font-bold tracking-tight hover:bg-cyan-400 transition-all duration-300 flex items-center justify-center gap-2 group/btn active:scale-95"
            >
              GENERATE
              <Sparkles className="w-5 h-5 group-hover/btn:animate-spin" />
            </button>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
             {["Neon Cyberpunk City", "Ethereal Forest", "Cosmic Voyager"].map((tag) => (
               <button
                 key={tag}
                 onClick={() => setPrompt(tag)}
                 className="px-4 py-1.5 rounded-full border border-white/5 bg-white/5 text-xs text-white/40 hover:bg-white/10 hover:text-white/60 transition-all"
               >
                 {tag}
               </button>
             ))}
          </div>
        </motion.div>

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-24 text-white/20 text-sm tracking-widest font-mono uppercase"
        >
          Powered by Advanced Neural Architecture • v2.0
        </motion.div>
      </div>
    </main>
  );
}
