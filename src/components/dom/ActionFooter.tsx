'use client';

import React from 'react';
import { GlassCard } from './GlassCard';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function ActionFooter() {
  const lowPowerMode = usePortfolioStore((s) => s.lowPowerMode);
  const setLowPowerMode = usePortfolioStore((s) => s.actions.setLowPowerMode);
  const dpr = usePortfolioStore((s) => s.dpr);

  return (
    <footer
      id="contact-action"
      className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-none"
    >
      {/* Left: 3D Navigation Hints */}
      <div className="hidden lg:flex items-center gap-2">
        <GlassCard intensity="minimal" elevation="flat" className="px-3 py-1.5 border-amber-500/20">
          <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-amber-100 font-mono mr-1">DRAG</kbd>
              PANORAMA
            </span>
            <span>
              <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-amber-100 font-mono mr-1">PIN</kbd>
              EXPLORE REGION
            </span>
          </div>
        </GlassCard>
      </div>

      {/* Center: Render Engine Controls */}
      <GlassCard
        intensity="default"
        elevation="raised"
        className="hidden sm:flex px-4 py-1.5 border-amber-500/20 items-center gap-4"
      >
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="text-[11px] font-mono text-slate-300" suppressHydrationWarning>
            DPR: {dpr.toFixed(1)}x
          </span>
        </div>

        <div className="h-3 w-px bg-white/10" />

        <button
          onClick={() => setLowPowerMode(!lowPowerMode)}
          className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400 hover:text-amber-200 transition-colors cursor-pointer"
          title="Toggle Bloom and Heavy Post-Processing"
        >
          <span>RENDER:</span>
          <span className={lowPowerMode ? 'font-semibold text-amber-400' : 'font-semibold text-emerald-400'}>
            {lowPowerMode ? 'ECO' : 'ULTRA'}
          </span>
        </button>
      </GlassCard>

      {/* Right: Developer Credit & Freelance Portfolio Badge */}
      <div className="flex items-center gap-2 pointer-events-auto">
        <a
          href="https://pradeep-kumara.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          title="Built by Pradeep Kumara — View 3D Web & AI Engineering Portfolio"
          className="group flex items-center gap-2.5 rounded-full border border-amber-500/40 bg-black/80 px-3.5 py-1.5 backdrop-blur-xl shadow-[0_8px_25px_rgba(0,0,0,0.8)] transition-all duration-300 hover:border-amber-400 hover:bg-amber-950/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] tracking-wider text-amber-100/90 group-hover:text-white">
            CRAFTED BY <strong className="font-semibold text-amber-400">PRADEEP KUMARA</strong>
          </span>
          <span className="text-[11px] text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↗
          </span>
        </a>
      </div>
    </footer>
  );
}