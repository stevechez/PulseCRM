"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Zap, Globe, Lock, Cpu, MousePointer2, TrendingUp } from "lucide-react";

// --- SUB-COMPONENT: GLOW CARD ---
const GlowCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Create motion values for mouse X and Y
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    // Calculate mouse position relative to the card's center
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      ref={cardRef}
      whileHover={{ scale: 1.02 }}
      onMouseMove={onMouseMove}
      className={`rounded-[2.5rem] border bg-card p-10 flex flex-col justify-between group transition-all hover:shadow-2xl hover:shadow-primary/5 relative overflow-hidden ${className}`}
    >
      {/* The Dynamic Glow Layer */}
      <motion.div 
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(var(--primary-rgb),0.1), transparent 80%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
};

// --- DATA: BENTO ITEMS ---
const bentoItems = [
  { id: 1, span: "md:col-span-4", icon: Zap, color: "text-primary", title: "Real-time Sync", desc: "Instantly updates. No refresh required.", Visual: () => ( <div className="absolute top-6 right-6 w-32 h-32 bg-primary/10 rounded-full blur-[80px]" /> )},
  { id: 2, span: "md:col-span-2", icon: Globe, color: "text-blue-500", title: "Global Speed", desc: "Lag-free anywhere. 250+ locations." },
  { id: 3, span: "md:col-span-2", icon: Lock, color: "text-emerald-500", title: "Secure", desc: "AES-256 encryption. Enterprise grade." },
  { id: 4, span: "md:col-span-4", icon: Cpu, color: "text-indigo-500", title: "Neural Prediction", desc: "AI that learns your workflow to automate scheduling." },
  { id: 5, span: "md:col-span-3", icon: MousePointer2, color: "text-orange-500", title: "One-Click Dispatch", desc: "Send jobs to techs in a single tap." },
  { id: 6, span: "md:col-span-3", icon: TrendingUp, color: "text-amber-500", title: "Revenue Insights", desc: "Real-time stats on your daily margins." },
];

export default function BentoGrid() {
  return (
    <section id="features" className="py-24 container mx-auto px-6 max-w-7xl relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 auto-rows-[240px]">
        {bentoItems.map((item) => (
          <GlowCard key={item.id} className={item.span}>
            <div className="flex justify-between items-start z-10">
              <item.icon className={`w-10 h-10 ${item.color} mb-4`} />
              {item.id === 4 && <div className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-500 text-[10px] font-black uppercase tracking-widest">AI Beta</div>}
            </div>
            {item.Visual && item.Visual()}
            <div className="z-10">
              <h3 className={`font-bold tracking-tight mb-2 ${item.span.includes('col-span-4') ? 'text-3xl' : 'text-2xl'}`}>{item.title}</h3>
              <p className="text-muted-foreground text-sm font-medium">{item.desc}</p>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}