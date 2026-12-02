'use client';

import React, { forwardRef } from 'react';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  intensity?: 'minimal' | 'default' | 'prominent';
  elevation?: 'flat' | 'raised' | 'floating';
  interactive?: boolean;
  glow?: 'none' | 'cyan' | 'blue';
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      className = '',
      intensity = 'default',
      elevation = 'raised',
      interactive = false,
      glow = 'none',
      ...props
    },
    ref
  ) => {
    // Backdrop blur & surface tint depth
    const intensityStyles = {
      minimal: 'bg-[#0B0F19]/35 backdrop-blur-md border-white/10',
      default: 'bg-[#0B0F19]/55 backdrop-blur-xl border-white/[0.12]',
      prominent: 'bg-[#07090E]/75 backdrop-blur-2xl border-white/[0.18]',
    }[intensity];

    // Shadow & Elevation mapping
    const elevationStyles = {
      flat: 'shadow-none',
      raised: 'shadow-glass-md',
      floating: 'shadow-glass-lg',
    }[elevation];

    // Colored Glow Effects
    const glowStyles = {
      none: '',
      cyan: 'shadow-glow-cyan border-brand-cyan/30',
      blue: 'shadow-glow-blue border-brand-blue/30',
    }[glow];

    // Conditional Micro-Interactions
    const interactiveStyles = interactive
      ? 'transition-all duration-300 ease-out hover:bg-[#0F172A]/70 hover:border-white/30 hover:shadow-glass-lg hover:-translate-y-0.5 active:translate-y-0'
      : '';

    return (
      <div
        ref={ref}
        className={`
          relative
          pointer-events-auto
          rounded-2xl
          border
          overflow-hidden
          text-foreground
          ${intensityStyles}
          ${elevationStyles}
          ${glowStyles}
          ${interactiveStyles}
          ${className}
        `}
        {...props}
      >
        {/* Optical Top Edge Specular Highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        {/* Card Content Slot */}
        <div className="relative z-10 w-full h-full">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';
