'use client';

import React from 'react';
import { GlassCard } from './GlassCard';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export interface HeroCardProps {
  consultant: {
    name: string;
    title: string;
    specialization: string;
    availableForHire: boolean;
    stats?: { label: string; value: string }[];
  };
}

export function HeroCard({ consultant }: HeroCardProps) {
  const resetCamera = usePortfolioStore((s) => s.actions.resetCamera);

  return (
    <aside className="w-full max-w-sm sm:max-w-md pointer-events-none mt-auto md:my-auto">
      <GlassCard
        intensity="prominent"
        elevation="floating"
        className="p-6 sm:p-8 bg-cyber-grid border-white/[0.14]"
      >
        {/* Availability Badge */}
        <div className="flex items-center justify-between mb-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              Advisory Available
            </span>
          </div>

          <span className="text-[11px] font-mono text-slate-500">v3.4.0</span>
        </div>

        {/* Identity & Mission */}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 leading-none">
          {consultant.name}
        </h1>
        <p className="text-sm sm:text-base font-medium text-brand-cyan mb-4 font-sans">
          {consultant.title}
        </p>

        <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed mb-6 font-sans">
          {consultant.specialization}
        </p>

        {/* Domain Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 px-3.5 mb-6 rounded-xl bg-white/[0.03] border border-white/5">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono block">MODELS</span>
            <span className="text-xs font-mono font-bold text-slate-100">LLM / VLM</span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono block">INFRA</span>
            <span className="text-xs font-mono font-bold text-slate-100">TRT-LLM</span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono block">SCALE</span>
            <span className="text-xs font-mono font-bold text-slate-100">&lt;20ms P99</span>
          </div>
        </div>

        {/* CTA Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              const target = document.getElementById('contact-action');
              target?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="
              flex-1
              py-3
              px-4
              rounded-xl
              bg-gradient-to-r from-blue-600 to-indigo-600
              hover:from-blue-500 hover:to-indigo-500
              text-white
              font-mono
              text-xs
              font-semibold
              tracking-wide
              transition-all
              shadow-lg
              shadow-blue-500/20
              hover:shadow-blue-500/40
              cursor-pointer
              text-center
            "
          >
            REQUEST_AUDIT
          </button>

          <button
            onClick={resetCamera}
            className="
              py-3
              px-4
              rounded-xl
              bg-white/5
              hover:bg-white/10
              border
              border-white/10
              text-slate-300
              hover:text-white
              font-mono
              text-xs
              transition-colors
              cursor-pointer
            "
            title="Reset Spatial Perspective"
          >
            RESET
          </button>
        </div>
      </GlassCard>
    </aside>
  );
}
