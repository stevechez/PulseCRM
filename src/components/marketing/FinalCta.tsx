import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
export function FinalCta() {
  return (
    <section className="py-12 md:py-18 px-6 text-center relative overflow-hidden scroll-mt-32">
      {/* Subtle background wash */}
      <div className="absolute inset-0 bg-primary/5 -z-10" />
      
      <h2 className="text-4xl md:text-[6rem] font-black tracking-tighter leading-none mb-12">
        STOP WAITING.<br />
        <span className="text-primary">START CLOSING.</span>
      </h2>
      
      <Link href="/login">
  <Button 
    size="lg" 
    className="h-20 px-16 text-xl rounded-full font-black shadow-2xl shadow-primary/40 transition-transform hover:scale-105"
  >
    Deploy Pulse Today
        </Button>
</Link>
    </section>
  );
}