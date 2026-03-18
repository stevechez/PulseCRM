"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Activity, Moon, Sun } from "lucide-react";

export function HeaderNav() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Hydration safety for the theme toggle icon
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="fixed top-2 inset-x-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between w-full max-w-7xl px-6 py-3 rounded-full border border-white/10 bg-white/70 dark:bg-black/50 backdrop-blur-xl shadow-2xl">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg transition-transform group-hover:scale-105">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter italic">PULSE</span>
        </Link>
        
        {/* Desktop Links */}
        {/* <div className="hidden md:flex items-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Platform</Link>
          <Link href="#mobile" className="hover:text-primary transition-colors">Mobile</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
        </div> */}
        
        {/* Actions */}
        // Inside HeaderNav.tsx
<div className="flex items-center gap-3">
  <Button 
    variant="ghost" 
    size="icon" 
    onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
    className="rounded-full"
  >
    {mounted && theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
  </Button>
  
  {/* Link to your login or signup page */}
  <Link href="/login">
    <Button className="rounded-full px-6 bg-foreground text-background font-bold hover:scale-105 transition-all">
      Get Started
    </Button>
  </Link>
</div>

      </nav>
    </header>
  );
}