"use client";

import React, { useEffect, useState, useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";

// --- MARKETING COMPONENTS ---
import { HeaderNav } from "@/components/marketing/HeaderNav";
import { HeroSection } from "@/components/marketing/HeroSection";
import BentoGrid from "@/components/marketing/BentoGrid";
import OfferingScroll from "@/components/marketing/OfferingScroll";
import PricingPage from "@/components/marketing/Pricing";
import { FinalCta } from "@/components/marketing/FinalCta";
import { Footer } from "@/components/marketing/Footer";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // --- WORLD-CLASS PARALLAX MATH ---
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 1000], ["0%", "15%"]);
  const noiseOpacity = useTransform(scrollY, [0, 500], [0.2, 0.05]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hydration Guard
  if (!mounted) {
    return <div ref={containerRef} className="min-h-screen bg-[#fafafa] dark:bg-[#050505]" />;
  }

  return (
    <TooltipProvider>
      {/* 1. REMOVED overflow-x-hidden from this div */}
      <div ref={containerRef} className="relative min-h-screen bg-[#fafafa] dark:bg-[#050505] text-foreground selection:bg-primary/30 font-sans antialiased">
        
        {/* Background Decor */}
        <motion.div style={{ y: backgroundY }} className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]" />
          <motion.div 
            style={{ opacity: noiseOpacity }} 
            className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay" 
          />
        </motion.div>
        {/* --- PAGE CONTENT --- */}
        <HeaderNav />
        <HeroSection />
        <BentoGrid />
        
        {/* 2. REMOVED the extra <section> wrapper. Just drop the component right in! */}
        <div className="border-t border-slate-200 dark:border-white/5">
          <OfferingScroll />
        </div>
        
        <PricingPage />
        <FinalCta />
        <Footer />
        
      </div>
    </TooltipProvider>
  );
}