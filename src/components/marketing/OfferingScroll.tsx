'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BrainCircuit, Zap
} from 'lucide-react';

// SaaS Pro-Tip: We build the mockups directly in code so they load instantly and look perfectly sharp on retina displays.
const features = [
  {
    title: 'Real-time Pipeline Sync',
    description:
      "Data propagates across your entire stack in under 40ms. When a deal moves to 'Closed Won' in Tokyo, your dashboard in San Francisco updates instantly.",
    icon: LayoutDashboard,
    color: 'text-blue-500',
    bgIcon: 'bg-blue-500/10',
    glow: 'from-blue-600/20 to-transparent',
    tag: 'PLATFORM',
    Mockup: () => (
      <div className="flex h-full w-full items-center justify-center p-8">
        <div className="flex w-full max-w-sm gap-4">
          {/* Kanban Columns */}
          {[1, 2, 3].map((col) => (
            <div key={col} className="flex-1 rounded-xl bg-slate-800/50 p-3 border border-slate-700/50 backdrop-blur-sm">
              <div className="h-2 w-12 bg-slate-600/50 rounded-full mb-4" />
              {col === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: [1, 1, 0], y: [0, 0, -10] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-16 w-full bg-blue-500/20 border border-blue-500/50 rounded-lg p-2"
                >
                  <div className="h-1.5 w-8 bg-blue-500 rounded-full mb-2" />
                  <div className="h-1.5 w-12 bg-white/40 rounded-full" />
                </motion.div>
              )}
              {col === 3 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-16 w-full bg-green-500/20 border border-green-500/50 rounded-lg p-2 shadow-[0_0_15px_rgba(34,197,94,0.3)] mt-auto"
                >
                  <div className="h-1.5 w-8 bg-green-500 rounded-full mb-2" />
                  <div className="h-1.5 w-12 bg-white/40 rounded-full" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'AI Deal Intelligence',
    description:
      "Stop guessing. Pulse analyzes historical data to predict which deals will close, highlighting risk factors before you lose the account.",
    icon: BrainCircuit,
    color: 'text-indigo-500',
    bgIcon: 'bg-indigo-500/10',
    glow: 'from-indigo-600/20 to-transparent',
    tag: 'FORECASTING',
    Mockup: () => (
      <div className="flex h-full w-full flex-col items-center justify-center space-y-8 p-12">
        <div className="relative flex items-center justify-center h-40 w-40">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="#6366f1"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="283"
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 42 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="text-center">
            <span className="text-3xl font-black text-white">85%</span>
            <p className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest mt-1">Win Prob</p>
          </div>
        </div>
        <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-700/50 bg-slate-800/50 p-4 backdrop-blur-sm">
          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-slate-300">Decision Maker Engaged</span>
            <BrainCircuit className="w-4 h-4 text-green-400" />
          </div>
          <div className="flex justify-between items-center text-xs font-medium">
            <span className="text-slate-300">Budget Confirmed</span>
            <BrainCircuit className="w-4 h-4 text-green-400" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: 'Zero-Latency UI',
    description:
      "Say goodbye to loading spinners. Built on a multi-region edge architecture, Pulse loads large datasets faster than legacy CRMs can boot up.",
    icon: Zap,
    color: 'text-emerald-500',
    bgIcon: 'bg-emerald-500/10',
    glow: 'from-emerald-600/20 to-transparent',
    tag: 'PERFORMANCE',
    Mockup: () => (
      <div className="relative flex h-full w-full items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
        <div className="flex flex-col items-center gap-6 z-10">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center justify-center h-24 w-24 rounded-full bg-emerald-500/20 border border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.3)] backdrop-blur-md"
          >
            <Zap className="w-10 h-10 text-emerald-400" />
          </motion.div>
          <div className="flex gap-6 rounded-2xl border border-slate-700/50 bg-slate-800/80 p-4 backdrop-blur-sm">
            {['NYC', 'LON', 'TOK'].map((city, i) => (
              <div key={city} className="flex flex-col items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
                <span className="text-[10px] font-black text-slate-400 tracking-widest">{city}</span>
                <span className="text-xs font-bold text-white">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.2 + 0.5 }}>12</motion.span>ms
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
];

export default function OfferingScroll() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="relative mx-auto max-w-7xl bg-slate-50 px-6 py-24 md:py-32 dark:bg-[#0B0E14]">
      <div className="relative flex flex-col gap-12 lg:flex-row lg:gap-24">
        {/* LEFT SIDE: SCROLLING TEXT */}
        <div className="flex-1 py-[10vh] lg:py-[30vh]">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              // This triggers when the element enters the middle of the viewport
              onViewportEnter={() => setActiveStep(index)}
              viewport={{ margin: '-50% 0px -50% 0px' }}
              className={`mb-[30vh] transition-all duration-700 lg:mb-[40vh] ${activeStep === index ? 'scale-100 opacity-100' : 'scale-95 opacity-30'}`}
            >
              <div
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 ${feature.bgIcon} ${feature.color} mb-6 border border-current/20 text-[10px] font-black tracking-widest uppercase`}
              >
                {feature.tag}
              </div>
              <h3 className="mb-6 flex items-center gap-4 text-3xl leading-tight font-black tracking-tight text-slate-900 md:text-5xl dark:text-white">
                <span className="hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex dark:border-white/5 dark:bg-[#12161D]">
                  <feature.icon className={feature.color} size={32} />
                </span>
                {feature.title}
              </h3>
              <p className="max-w-md text-lg leading-relaxed font-medium text-slate-600 md:text-xl dark:text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* RIGHT SIDE: STICKY MOCKUP */}
        <div className="sticky top-32 hidden h-[600px] flex-1 items-center justify-center lg:flex">
          <div className="relative h-[500px] w-full max-w-lg overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/5 dark:bg-[#12161D]">
            {/* Dynamic Background Glow based on active feature */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${features[activeStep].glow} transition-colors duration-1000`}
            />

            {/* The "Screen" */}
            <div className="relative z-10 h-full w-full overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-50 dark:border-white/5 dark:bg-[#0B0E14]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="h-full w-full"
                >
                  {/* Render the custom mockup for the active feature */}
                  {features[activeStep].Mockup()}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
