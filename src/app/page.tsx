"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Rocket, 
  GraduationCap,
  Activity,
  Cpu,
  Layers,
  MousePointer2
} from "lucide-react";

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth but "Step-like" spring to mimic frame-by-frame sequence
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001
  });

  // Hero Section - Disappears immediately
  const heroOpacity = useTransform(smoothProgress, [0, 0.05], [1, 0]);
  const heroScale = useTransform(smoothProgress, [0, 0.1], [1, 0.85]);

  // Framed.academy Style "Digital Sequence"
  // Instead of a simple zoom, we use a series of 3D perspective "Snapshots"
  const dashRotateX = useTransform(smoothProgress, [0.1, 0.3, 0.5, 0.7, 0.9], [25, 10, 0, -10, -25]);
  const dashRotateY = useTransform(smoothProgress, [0.1, 0.3, 0.5, 0.7, 0.9], [-15, -5, 0, 5, 15]);
  const dashScale = useTransform(smoothProgress, [0.1, 0.5, 0.9], [0.8, 1.1, 0.8]);
  const dashZ = useTransform(smoothProgress, [0.1, 0.5, 0.9], [-300, 0, -300]);
  const dashOpacity = useTransform(smoothProgress, [0.05, 0.15, 0.85, 0.95], [0, 1, 1, 0]);

  // The "Live" Scanning Beam (Frame-by-frame movement)
  const scanY = useTransform(smoothProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative bg-white text-black selection:bg-[#ed1e28] selection:text-white overflow-x-hidden font-sans">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:40px_40px] opacity-10" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#ed1e28]/5 rounded-full blur-[150px] -mr-96 -mt-96" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-8 sm:px-16 flex justify-between items-center bg-white/20 backdrop-blur-xl border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#ed1e28] rounded-[14px] flex items-center justify-center shadow-lg shadow-[#ed1e28]/20">
            <GraduationCap className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter">EduBridge</span>
        </div>
        <Link 
          href="/login" 
          className="group flex items-center gap-3 bg-black text-white px-8 py-3 rounded-full font-black text-sm hover:bg-[#ed1e28] transition-all"
        >
          LOG IN
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </nav>

      {/* Frame-by-Frame Digital Sequence Layer */}
      <div className="fixed inset-0 z-10 flex items-center justify-center pointer-events-none perspective-2000">
        <motion.div 
          style={{ 
            opacity: dashOpacity,
            rotateX: dashRotateX,
            rotateY: dashRotateY,
            scale: dashScale,
            z: dashZ,
          }}
          className="relative w-full max-w-6xl px-12"
        >
          {/* Main Dashboard Frame */}
          <div className="relative rounded-[60px] overflow-hidden shadow-[0_80px_160px_-40px_rgba(0,0,0,0.25)] border-[10px] border-white bg-white">
            <Image 
              src="/assets/advanced_hero.png" 
              alt="Digital Analysis Sequence" 
              width={1600} 
              height={1000}
              className="w-full h-auto rounded-[50px]"
              priority
            />
            
            {/* The "Video-like" Scanning Beam */}
            <motion.div 
              style={{ top: scanY }}
              className="absolute left-0 right-0 h-1 bg-[#ed1e28] shadow-[0_0_25px_#ed1e28] z-20"
            />
            <motion.div 
              style={{ top: scanY }}
              className="absolute left-0 right-0 h-40 bg-gradient-to-b from-[#ed1e28]/15 to-transparent z-10"
            />
          </div>

          {/* Exploding UI Elements (Framed style) */}
          <motion.div 
            style={{ 
              x: useTransform(smoothProgress, [0.1, 0.9], [100, -100]),
              y: useTransform(smoothProgress, [0.1, 0.9], [-60, 60]),
              rotateZ: useTransform(smoothProgress, [0.1, 0.9], [-8, 8])
            }}
            className="absolute -top-16 -right-16 w-72 bg-white/90 backdrop-blur-2xl border border-white/50 shadow-2xl p-10 rounded-[40px] hidden xl:block"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-[#ed1e28] rounded-2xl text-white mb-6">
              <Activity size={24} />
            </div>
            <div className="space-y-4">
              {[90, 75, 95].map((v, i) => (
                <div key={i} className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} className="h-full bg-gradient-to-r from-[#ed1e28] to-[#ff4b55]" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            style={{ 
              x: useTransform(smoothProgress, [0.1, 0.9], [-100, 100]),
              y: useTransform(smoothProgress, [0.1, 0.9], [60, -60]),
              rotateZ: useTransform(smoothProgress, [0.1, 0.9], [8, -8])
            }}
            className="absolute -bottom-16 -left-16 w-64 bg-black/95 backdrop-blur-2xl text-white p-10 rounded-[40px] shadow-2xl hidden xl:block"
          >
            <div className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-2xl mb-6">
               <Cpu className="text-[#ed1e28]" size={24} />
            </div>
            <div className="flex gap-2 justify-center">
               {[1,2,3,4].map(i => <motion.div key={i} animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: i*0.2 }} className="w-2.5 h-2.5 bg-[#ed1e28] rounded-full" />)}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Narrative & Scroll Layer */}
      <div className="relative z-20">
        
        {/* Section 1: Hero */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-6">
          <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gray-50 text-gray-400 text-[9px] font-black uppercase tracking-[0.4em] mb-10 border border-gray-100"
            >
              <Sparkles size={12} className="text-[#ed1e28]" />
              Digital Sequence Experience
            </motion.div>
            <h1 className="text-8xl md:text-[140px] font-black tracking-tighter leading-[0.8] mb-12">
              Edu<span className="text-[#ed1e28]">Bridge.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
              Teknologi analisis akademik masa depan <br className="hidden md:block"/> yang divisualisasikan secara <span className="text-black font-black uppercase tracking-widest text-sm">Frame-by-Frame</span>
            </p>
          </motion.div>
        </section>

        {/* Short & Punchy Animation Spacer (200vh) */}
        <div className="h-[200vh]" />

        {/* Final CTA Section */}
        <section className="relative min-h-screen flex items-center justify-center bg-black text-white px-8 overflow-hidden">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute w-full h-full bg-[#ed1e28] rounded-full blur-[200px] -top-1/2"
          />
          
          <div className="max-w-5xl text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <h2 className="text-7xl md:text-[130px] font-black tracking-tighter leading-[0.85]">
                Ready to <br/> <span className="text-[#ed1e28]">Activate?</span>
              </h2>
              <Link 
                href="/login" 
                className="inline-flex items-center gap-4 bg-[#ed1e28] text-white px-16 py-8 rounded-[44px] font-black text-3xl hover:scale-110 transition-all active:scale-95 shadow-[0_30px_60px_-15px_rgba(237,30,40,0.5)]"
              >
                Mulai Analisis
                <Rocket size={32} />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-16 px-8 bg-black flex justify-between items-center text-gray-700 border-t border-white/5">
          <div className="flex items-center gap-3 text-white/40">
             <div className="w-8 h-8 bg-[#ed1e28]/40 rounded-lg flex items-center justify-center">
                <GraduationCap size={18} />
             </div>
             <span className="text-lg font-black tracking-tighter">EduBridge</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.5em]">&copy; 2026 Telkom University</p>
        </footer>
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: white; }
        .perspective-2000 { perspective: 2000px; }
      `}</style>
    </div>
  );
}