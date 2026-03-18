"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import { 
  Sparkles, PhoneCall, CalendarCheck, MapIcon, 
  TrendingUp, DollarSign, Smartphone, Zap, Activity
} from "lucide-react";

const offerings = [
  {
    id: "ai-call",
    title: 'AI Call Intercept',
    tag: 'AUTOMATION',
    description: "Pulse AI answers missed calls, quotes standard prices, and books the appointment directly onto your calendar while you're in the field.",
    color: 'text-indigo-500',
    Mockup: () => (
      <div className="flex h-full w-full flex-col items-center justify-center space-y-6 p-12">
        <div className="relative w-full max-w-xs rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/30">
              <PhoneCall size={18} className="text-white" />
            </div>
            <div className="h-3 w-24 rounded-full bg-white/20" />
          </div>
          <div className="flex h-12 items-center gap-1.5 px-2">
            {[...Array(14)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ height: ['20%', '100%', '20%'] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                className="w-2 flex-1 rounded-full bg-indigo-500/80"
              />
            ))}
          </div>
        </div>
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="flex w-full max-w-xs items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4"
        >
          <CalendarCheck size={18} className="text-green-500" />
          <div className="h-3 w-32 rounded-full bg-green-500/80" />
        </motion.div>
      </div>
    ),
  },
  {
    id: "route-map",
    title: 'Smart Route Mapping',
    tag: 'EFFICIENCY',
    description: "Stop wasting fuel and windshield time. Our engine automatically arranges your day's jobs to calculate the most efficient path.",
    color: 'text-emerald-500',
    Mockup: () => (
      <div className="relative flex h-full w-full items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:30px_30px] opacity-5" />
        <div className="relative h-64 w-full max-w-xs">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            <motion.path
              d="M 10 90 Q 30 50 50 70 T 90 10"
              fill="none"
              stroke="rgb(16 185 129)"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </svg>
          <div className="absolute top-[5%] right-[5%] h-6 w-6 rounded-full border-4 border-black bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
          <div className="absolute bottom-[5%] left-[5%] h-6 w-6 rounded-full border-4 border-black bg-blue-500" />
        </div>
      </div>
    ),
  },
  {
    id: "revenue-ai",
    title: 'Revenue Forecasting',
    tag: 'FINANCIALS',
    description: 'See the future of your bank account. Predict monthly cash flow based on estimates, recurring memberships, and historical win rates.',
    color: 'text-amber-500',
    Mockup: () => (
      <div className="flex h-full w-full flex-col justify-end gap-6 p-12">
        <div className="flex h-48 w-full max-w-xs items-end justify-center gap-3 border-b border-white/10 pb-2 mx-auto">
          {[40, 60, 45, 80, 55, 100].map((height, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${height}%` }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className={`w-10 rounded-t-lg ${i === 5 ? 'bg-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'bg-white/10'}`}
            />
          ))}
        </div>
        <div className="mx-auto flex w-full max-w-xs justify-between items-center px-2">
           <div className="h-2 w-20 bg-white/20 rounded-full" />
           <span className="text-amber-500 font-black text-sm">PROJECTION: +24%</span>
        </div>
      </div>
    ),
  },
];

const OfferingRow = ({ offering, index, setActive }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  React.useEffect(() => {
    if (isInView) setActive(index);
  }, [isInView, index, setActive]);

  return (
    <div ref={ref} className="min-h-[70vh] flex flex-col justify-center py-20">
      <span className={`text-[10px] font-black tracking-[0.3em] uppercase mb-4 ${offering.color}`}>
        {offering.tag}
      </span>
      <h3 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6">
        {offering.title}
      </h3>
      <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-md">
        {offering.description}
      </p>
    </div>
  );
};

export default function OfferingScroll() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#050505] relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* LEFT: Sticky Text */}
          <div className="lg:w-1/2">
            {offerings.map((offering, i) => (
              <OfferingRow key={offering.id} offering={offering} index={i} setActive={setActive} />
            ))}
          </div>

          {/* RIGHT: Sticky Mockup Display */}
          <div className="hidden lg:block lg:w-1/2 sticky top-0 h-screen flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-lg rounded-[3rem] border border-white/10 bg-white/[0.02] shadow-2xl overflow-hidden backdrop-blur-3xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {offerings[active].Mockup()}
                </motion.div>
              </AnimatePresence>
              
              {/* Subtle Decorative Elements */}
              <div className="absolute top-8 left-8 flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <div className="w-2 h-2 rounded-full bg-green-500/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}