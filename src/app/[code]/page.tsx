import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Share2, Download, Sparkles } from "lucide-react";

interface SharePageProps {
  params: { code: string };
}

async function getShareData(code: string) {
  // We use the full URL to fetch from our own API
  // In Next.js App Router, we can also read the file directly since it's a server component
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/share?code=${code}`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export default async function SharePage({ params }: SharePageProps) {
  const { code } = params;
  const share = await getShareData(code);

  if (!share) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-6">
        <h1 className="text-4xl font-black mb-4">404 — VISION NOT FOUND</h1>
        <p className="text-white/40 mb-8 uppercase tracking-widest">This memory has been lost in the neural void.</p>
        <Link href="/" className="px-8 py-4 bg-white text-black rounded-xl font-bold hover:bg-cyan-400 transition-all">
          RETURN TO IMAGINEX
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white pt-24 pb-12 px-6 overflow-hidden">
      <div className="particles-overlay" />
      <div className="cinematic-vignette" />

      <div className="max-w-5xl mx-auto relative z-10">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 text-sm uppercase tracking-widest"
        >
          <ArrowLeft className="w-4 h-4" /> Start Your Own Vision
        </Link>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Image Container */}
          <div className="flex-1 w-full relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur-xl opacity-20" />
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 glass-panel shadow-2xl">
              <Image 
                src={share.imageUrl} 
                alt={share.prompt} 
                fill 
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details Container */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-sm uppercase tracking-[0.4em] text-cyan-400 mb-2">Original Prompt</h2>
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter leading-tight italic">
                &ldquo;{share.prompt}&rdquo;
              </h1>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-cyan-500/20 bg-cyan-500/5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-400 mb-3 font-bold">
                <Sparkles className="w-3 h-3" /> Unique Identification: {code}
              </div>
              <p className="text-sm text-white/40 leading-relaxed font-light italic">
                This vision has been permanently etched into the ImagineX neural archive.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="flex-1 bg-white text-black font-bold py-4 rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center gap-2 active:scale-95">
                <Download className="w-5 h-5" /> DOWNLOAD VISION
              </button>
              <button className="flex-1 bg-white/5 border border-white/10 font-bold py-4 rounded-xl hover:bg-white/10 transition-all flex items-center justify-center gap-2 active:scale-95">
                <Share2 className="w-5 h-5" /> SHARE ARCHIVE
              </button>
            </div>

            <div className="pt-12 text-[10px] text-white/20 tracking-[0.4em] uppercase">
              Authenticated by ImagineX Neural Network
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
