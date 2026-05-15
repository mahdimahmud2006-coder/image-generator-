"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Share2, Download, Copy, Check, ArrowLeft, RefreshCw, Sparkles } from "lucide-react";
import ImageGrid from "@/components/ImageGrid";
import LoadingScreen from "@/components/LoadingScreen";

function ResultsContent() {
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") || "Unspecified Vision";
  const [images, setImages] = useState<string[]>([]);
  const [enhancedPrompt, setEnhancedPrompt] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);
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

  const onLoadingComplete = () => {
    setShowLoadingScreen(false);
  };

  const handleSelect = async (index: number) => {
    setSelectedIndex(index);
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    let code = "";
    for (let i = 0; i < 3; i++) code += letters.charAt(Math.floor(Math.random() * letters.length));
    for (let i = 0; i < 3; i++) code += numbers.charAt(Math.floor(Math.random() * numbers.length));
    
    const baseUrl = window.location.origin;
    const fullUrl = `${baseUrl}/${code}`;
    setShortUrl(fullUrl);

    try {
      await fetch("/api/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, imageUrl: images[index], prompt })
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
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-12 px-6 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {showLoadingScreen && (
          <LoadingScreen onComplete={onLoadingComplete} />
        )}
      </AnimatePresence>

      <div className="particles-overlay" />
      <div className="cinematic-vignette" />
      
      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: showLoadingScreen ? 0 : 1 }}
        transition={{ duration: 1 }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <button 
          onClick={() => router.push("/")}
          className="absolute -top-16 left-0 text-white/40 hover:text-white transition-colors flex items-center gap-2 text-sm uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Generator
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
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
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="glass-panel p-6 rounded-2xl flex flex-col gap-4 min-w-[320px] border-cyan-500/20 shadow-[0_0_30px_rgba(0,242,255,0.1)]"
            >
              <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-white/40 font-bold">
                <span>Permanent Short URL</span>
                <span className="text-cyan-400">Generated</span>
              </div>
              <div className="flex items-center gap-3 bg-black/40 p-3 rounded-xl border border-white/5">
                <span className="text-xs font-mono text-cyan-100/60 truncate flex-1">{shortUrl}</span>
                <button 
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isCopying ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-white text-black text-[10px] font-black py-3 rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 uppercase tracking-widest active:scale-95">
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button className="flex-1 bg-white/5 border border-white/10 text-[10px] font-black py-3 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 uppercase tracking-widest active:scale-95">
                  <Share2 className="w-3.5 h-3.5" /> Share
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Grid or Waiting Box */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-8">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin shadow-[0_0_40px_rgba(0,242,255,0.4)]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-cyan-400 animate-pulse tracking-[0.5em] uppercase text-sm font-bold">Waiting for Neural Response...</p>
              <p className="text-white/20 text-xs uppercase tracking-widest font-mono">
                The generation is taking longer than expected. Please maintain connection.
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl max-w-md text-center border-white/5 bg-white/[0.02]">
               <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-wider">
                 Neural networks are currently synthesizing complex textures and cinematic lighting for your unique vision.
               </p>
            </div>
          </div>
        ) : (
          <ImageGrid 
            images={images} 
            onSelect={handleSelect} 
            selectedIndex={selectedIndex} 
          />
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-24 text-center text-white/10 text-[10px] tracking-[0.6em] uppercase font-mono"
        >
          ImagineX Neural Archive • Protocol v2.4
        </motion.div>
      </motion.div>
    </main>
  );
}

export default function Results() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
      <ResultsContent />
    </Suspense>
  );
}
