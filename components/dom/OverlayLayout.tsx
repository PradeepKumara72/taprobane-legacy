'use client';

import React from 'react';

export interface OverlayLayoutProps {
  children: React.ReactNode;
}

export function OverlayLayout({ children }: OverlayLayoutProps) {
  return (
    <div
      className="
        fixed
        inset-0
        z-10
        flex
        flex-col
        justify-between
        p-4
        sm:p-6
        md:p-8
        lg:p-10
        pointer-events-none
        select-none
        overflow-hidden
        safe-area-inset
      "
    >
      {/* Viewport Corner Alignment Crosshairs (HUD Theme) */}
      <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/20 pointer-events-none" />

      {/* Presentation Layer Children */}
      {children}
    </div>
  );
}
