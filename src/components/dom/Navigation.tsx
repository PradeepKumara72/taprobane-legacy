'use client';

import React from 'react';
import { GlassCard } from './GlassCard';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function Navigation() {
  const resetCamera = usePortfolioStore((s) => s.actions.resetCamera);
  const selectedNodeId = usePortfolioStore((s) => s.selectedNodeId);

  return (
    <header className="w-full flex items-center justify-between pointer-events-none">
      {/* Brand Identity Capsule */}
      <GlassCard
        intensity="default"
        elevation="raised"
        className="px-4 py-2.5 flex items-center gap-3.5 border-white/10"
      >
        <button
          onClick={resetCamera}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          aria-label="Reset Viewport to Root"
        >
          <div className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-cyan" />
          </div>
          <div>
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-white group-hover:text-brand-cyan transition-colors">
              CORE.SYS
            </span>
            <span className="text-[10px] block font-mono text-slate-400">
              AI ARCHITECT
            </span>
          </div>
        </button>
      </GlassCard>

      {/* Middle Context Breadcrumb */}
      <div className="hidden md:flex items-center">
        <GlassCard intensity="minimal" elevation="flat" className="px-3.5 py-1.5 border-white/5">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-slate-500">CANVAS_STATUS</span>
            <span className="text-slate-600">/</span>
            <span className={selectedNodeId ? 'text-brand-cyan' : 'text-slate-400'}>
              {selectedNodeId ? `NODE_${selectedNodeId.toUpperCase()}` : 'IDLE_CONSTELLATION'}
            </span>
          </div>
        </GlassCard>
      </div>

      {/* Primary Actions HUD Wing */}
      <div className="flex items-center gap-2.5">
        <GlassCard
          intensity="default"
          interactive
          className="hidden sm:block px-4 py-2 border-white/10"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-slate-300 hover:text-white transition-colors"
          >
            SRC_CODE
          </a>
        </GlassCard>

        <GlassCard intensity="default" elevation="raised" className="p-1">
          <button
            onClick={() => {
              const contactEl = document.getElementById('contact-action');
              contactEl?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="
              relative
              px-4
              py-2
              rounded-xl
              bg-brand-blue/20
              hover:bg-brand-blue/30
              border
              border-brand-blue/40
              text-brand-cyan
              text-xs
              font-mono
              font-semibold
              tracking-wide
              transition-all
              duration-200
              hover:shadow-glow-cyan
              cursor-pointer
            "
          >
            INITIALIZE_SYNC
          </button>
        </GlassCard>
      </div>
    </header>
  );
}
