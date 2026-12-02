'use client';

import React from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { NODES_DATA } from '@/lib/constants';
import { GlassCard } from './GlassCard';

export interface NodeTelemetryCardProps {
  className?: string;
}

export function NodeTelemetryCard({ className = '' }: NodeTelemetryCardProps) {
  const selectedNodeId = usePortfolioStore((s) => s.selectedNodeId);
  const resetCamera = usePortfolioStore((s) => s.actions.resetCamera);

  const activeNode = NODES_DATA.find((n) => n.id === selectedNodeId);

  if (!activeNode) return null;

  // Category specific thematic colors
  const categoryThemes: Record<string, { tag: string; badge: string }> = {
    LLM: {
      tag: 'border-sky-500/30 text-sky-400 bg-sky-500/10',
      badge: 'bg-sky-400',
    },
    Vision: {
      tag: 'border-purple-500/30 text-purple-400 bg-purple-500/10',
      badge: 'bg-purple-400',
    },
    Agentic: {
      tag: 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10',
      badge: 'bg-emerald-400',
    },
    Strategy: {
      tag: 'border-amber-500/30 text-amber-400 bg-amber-500/10',
      badge: 'bg-amber-400',
    },
  };

  const theme = categoryThemes[activeNode.category] ?? {
    tag: 'border-brand-blue/30 text-brand-blue bg-brand-blue/10',
    badge: 'bg-brand-blue',
  };

  return (
    <aside className={`w-full max-w-sm pointer-events-none mb-auto md:my-auto self-end ${className}`}>
      <GlassCard
        intensity="prominent"
        elevation="floating"
        className="
          p-6
          border-white/[0.18]
          animate-in
          fade-in
          slide-in-from-right-10
          duration-300
          ease-out
        "
      >
        {/* Header Ribbon */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${theme.badge} animate-pulse`} />
            <span
              className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded border ${theme.tag}`}
            >
              {activeNode.category}
            </span>
          </div>

          <button
            onClick={() => resetCamera()}
            className="text-slate-400 hover:text-white p-1 font-mono text-xs transition-colors cursor-pointer"
            aria-label="Dismiss inspector"
          >
            [CLOSE_X]
          </button>
        </div>

        {/* Content Heading */}
        <h3 className="text-xl font-bold text-white tracking-tight mb-2 font-sans">
          {activeNode.label}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed mb-4 font-sans">
          {activeNode.description}
        </p>

        {/* Spatial Coordinates Readout */}
        <div className="flex items-center justify-between py-1.5 px-2.5 mb-4 rounded bg-black/40 border border-white/5 font-mono text-[10px] text-slate-400">
          <span>VECTOR_LOC:</span>
          <span className="text-slate-200">
            [{activeNode.position.map((v) => v.toFixed(1)).join(', ')}]
          </span>
        </div>

        {/* Real-Time Benchmarks */}
        <div className="grid grid-cols-3 gap-2 py-3 border-t border-white/10 font-mono mb-4">
          <div className="p-2 rounded bg-white/[0.02]">
            <div className="text-[9px] text-slate-400 tracking-wider">LATENCY</div>
            <div className="text-xs font-bold text-white mt-0.5">
              {activeNode.metrics.latency}
            </div>
          </div>
          <div className="p-2 rounded bg-white/[0.02]">
            <div className="text-[9px] text-slate-400 tracking-wider">TPUT</div>
            <div className="text-xs font-bold text-brand-cyan mt-0.5">
              {activeNode.metrics.throughput}
            </div>
          </div>
          <div className="p-2 rounded bg-white/[0.02]">
            <div className="text-[9px] text-slate-400 tracking-wider">ACCURACY</div>
            <div className="text-xs font-bold text-white mt-0.5">
              {activeNode.metrics.accuracy}
            </div>
          </div>
        </div>

        {/* Architecture Specs & Impact */}
        {activeNode.details && (
          <div className="pt-2 border-t border-white/10 text-[11px] font-sans space-y-2">
            <div>
              <span className="text-slate-400 font-mono text-[10px] uppercase block mb-1">
                STACK:
              </span>
              <div className="flex flex-wrap gap-1">
                {activeNode.details.stack.map((item) => (
                  <span
                    key={item}
                    className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[10px] font-mono text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-1">
              <span className="text-slate-400 font-mono text-[10px] uppercase block">
                IMPACT:
              </span>
              <p className="text-emerald-400 font-mono text-[11px] mt-0.5">
                {activeNode.details.impact}
              </p>
            </div>
          </div>
        )}
      </GlassCard>
    </aside>
  );
}
