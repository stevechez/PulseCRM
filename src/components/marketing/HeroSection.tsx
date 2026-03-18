"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

// --- ANIMATION VARIANTS ---
// Kept inside the component so it's fully self-contained
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

export function HeroSection() {
  return (
    <section className="relative pt-48 pb-20 flex flex-col items-center text-center px-6 ">
      <motion.div 
        initial="hidden" 
        animate="visible" 
        variants={staggerContainer} 
        className="max-w-5xl"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="px-4 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-[10px] font-black uppercase tracking-widest text-primary inline-flex items-center gap-2">
            <Sparkles className="w-3 h-3" /> Pulse v3.0 is live
          </span>
        </motion.div>
        
        <motion.h1 variants={fadeInUp} className="text-6xl md:text-[7.5rem] font-black tracking-tighter leading-[0.85] mb-8">
          Sell faster. <br />
          <span className="text-primary/60">Work smarter.</span>
        </motion.h1>
        
        <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-medium">
          The high-performance CRM built for teams that move at light speed.
        </motion.p>
        
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
  <Link href="/login">
    <Button size="lg" className="h-16 px-10 rounded-2xl bg-primary text-xl font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">
      Start Free Trial
    </Button>
  </Link>
  <Button size="lg" variant="outline" className="h-16 px-10 rounded-2xl text-xl font-bold hover:bg-muted/50 transition-colors">
    Watch Demo
  </Button>
</motion.div>
      </motion.div>
    </section>
  );
}