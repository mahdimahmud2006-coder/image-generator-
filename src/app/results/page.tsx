"use client";

import { motion } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Share2, Download, Copy, Check, ArrowLeft, RefreshCw, Sparkles } from "lucide-react";
import ImageGrid from "@/components/ImageGrid";

// Mock Images (using the ones I generated)
const MOCK_IMAGES = [
  "/images/1.png",
  "/images/2.png",
  "/images/3.png",
  "/images/4.png",
  "/images/5.png",
];

function ResultsContent() {
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "Unspecified Vision";
  const [images, setImages] = useState<string[]>([]);
  const [enhancedPrompt, setEnhancedPrompt] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [shortUrl, setShortUrl] = useState<string | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(`/api/generate?prompt=${encodeURIComponent(prompt)}`);
        const data = await res.json();
        setImages(data.images);
        setEnhancedPrompt(data.enhancedPrompt || "");
      } catch (error) {
        console.error("Failed to fetch images", error);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, [prompt]);

  const handleSelect = async (index: number) => {
    setSelectedIndex(index);
    // Generate short URL: 3 letters + 3 numbers
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    let code = "";
    for (let i = 0; i < 3; i++) code += letters.charAt(Math.floor(Math.random() * letters.length));
    for (let i = 0; i < 3; i++) code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}/${code}`;
    setShortUrl(fullUrl);

    // Persist to backend
    try {
      await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          imageUrl: images[index],
          prompt
        })
      });
    } catch (error) {
      console.error("Failed to persist share mapping", error);
    }
  };

  const copyToClipboard = () => {
    if (!shortUrl) return;
    navigator.clipboard.writeText(shortUrl);
    setIsCopying(true);
    setTimeout(() => setIsCopying(false), 2000);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-12 px-6">
      <div className="particles-overlay" />
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-16 relative">
        <button 
          onClick={() => router.push("/")}
          className="absolute -top-16 left-0 text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Generator
        </button>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
        >
          <div>
            <h2 className="text-sm uppercase tracking-[0.4em] text-cyan-400 mb-2">Results for</h2>
            <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter max-w-2xl mb-6">
              &ldquo;{prompt}&rdquo;
            </h1>
            
            {enhancedPrompt && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-4 rounded-xl border-cyan-500/20 max-w-2xl bg-cyan-500/5"
              >
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2 font-bold">
                  <Sparkles className="w-3 h-3" /> AI Enhanced Interpretation
                </div>
                <p className="text-sm text-white/60 leading-relaxed font-light italic">
                  &ldquo;{enhancedPrompt}&rdquo;
                </p>
              </motion.div>
            )}
          </div>

          {selectedIndex !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-6 rounded-2xl flex flex-col gap-4 min-w-[300px]"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/40">
                <span>Permanent Link</span>
                <span className="text-cyan-400">Ready</span>
              </div>
              <div className="flex items-center gap-3 bg-black/40 p-3 rounded-lg border border-white/5">
                <span className="text-sm font-mono text-cyan-100/60 truncate">{shortUrl}</span>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-md transition-colors"
                >
                  {isCopying ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-white text-black text-xs font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-3.5 h-3.5" /> DOWNLOAD
                </button>
                <button className="flex-1 bg-white/5 border border-white/10 text-xs font-bold py-3 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-3.5 h-3.5" /> SHARE
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-32 gap-6">
          <div className="w-16 h-16 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-[0_0_20px_rgba(0,242,255,0.4)]" />
          <p className="text-cyan-400 animate-pulse tracking-[0.3em] uppercase text-xs">Curating Masterpieces...</p>
        </div>
      ) : (
        <ImageGrid 
          images={images} 
          onSelect={handleSelect} 
          selectedIndex={selectedIndex} 
        />
      )}

      {/* Action Bar */}
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
      >
        <button 
          onClick={() => router.push("/")}
          className="glass-panel px-8 py-4 rounded-full flex items-center gap-3 hover:bg-white/10 transition-all active:scale-95 group"
        >
          <RefreshCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-700" />
          <span className="text-xs font-bold tracking-[0.2em] uppercase">Generate New Vision</span>
        </button>
      </motion.div>
    </main>
  );
}

export default function Results() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
