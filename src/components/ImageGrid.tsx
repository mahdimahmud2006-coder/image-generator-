"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

interface ImageGridProps {
  images: string[];
  onSelect: (index: number) => void;
  selectedIndex: number | null;
}

export default function ImageGrid({ images, onSelect, selectedIndex }: ImageGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto px-4 py-12">
      {images.map((src, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -12, scale: 1.02 }}
          onClick={() => onSelect(index)}
          className={`relative group cursor-pointer aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-700 ease-out ${
            selectedIndex === index
              ? "border-cyan-400 shadow-[0_0_50px_rgba(0,242,255,0.4)] scale-105"
              : "border-white/10 hover:border-cyan-400/50"
          }`}
        >
          {/* Cinematic Scanline Effect */}
          <div className="absolute inset-0 z-20 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
          
          {/* Reflection Effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />
          
          {/* Glowing Animated Border */}
          <div className={`absolute inset-0 transition-opacity duration-700 ${
            selectedIndex === index ? "opacity-100" : "opacity-0 group-hover:opacity-40"
          }`}>
             <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 animate-pulse" />
          </div>

          <Image
            src={src}
            alt={`Generated variation ${index + 1}`}
            fill
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
          />

          {/* Selection Highlight */}
          {selectedIndex === index && (
            <motion.div
              layoutId="selection"
              className="absolute inset-0 border-4 border-cyan-400 z-20 pointer-events-none"
              initial={false}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}

          {/* Depth Overlay */}
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
        </motion.div>
      ))}
    </div>
  );
}
