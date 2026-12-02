"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  useNavigationStore,
  type HeaderNavigationAction,
} from "@/stores/useNavigationStore";

interface NavItem {
  id: HeaderNavigationAction;
  desktopLabel: string;
  mobileLabel: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "map", desktopLabel: "EXPLORE MAP", mobileLabel: "MAP", icon: "🗺️" },
  { id: "wildlife", desktopLabel: "WILDLIFE", mobileLabel: "WILDLIFE", icon: "🐘" },
  { id: "heritage", desktopLabel: "HERITAGE", mobileLabel: "HERITAGE", icon: "🏛️" },
  { id: "series", desktopLabel: "DOCU-SERIES", mobileLabel: "DOCU", icon: "🎬" },
];

export function BrandHeader() {
  const [activeTab, setActiveTab] = useState<string>("map");
  const navigateFromHeader = useNavigationStore(
    (state) => state.navigateFromHeader
  );
  const setMapZoomed = useNavigationStore((state) => state.setMapZoomed);

  return (
    <header className="fixed top-2.5 sm:top-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 sm:gap-3 w-full max-w-[96vw] sm:max-w-fit px-2 select-none pointer-events-none">
      {/* 1. Main Brand Identity Capsule */}
      <div className="flex items-center gap-2.5 sm:gap-4 px-3.5 sm:px-6 py-1.5 sm:py-2.5 rounded-full bg-black/60 backdrop-blur-md border border-amber-500/25 shadow-[0_6px_25px_rgba(0,0,0,0.6)]">
        {/* Logo Emblem */}
        <div className="relative w-7 h-7 sm:w-12 sm:h-12 flex-shrink-0 drop-shadow-[0_2px_8px_rgba(217,119,6,0.4)]">
          <Image
            src="/images/logo.png"
            alt="Taprobane Legacy Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Brand Typography */}
        <div className="flex flex-col justify-center text-left">
          <span className="font-serif text-sm sm:text-2xl font-bold tracking-[0.16em] sm:tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-yellow-500 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            TAPROBANE LEGACY
          </span>
          <span className="text-[7.5px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.35em] text-amber-200/75 font-sans uppercase">
            The Resplendent Isle
          </span>
        </div>
      </div>

      {/* 2. Horizontal Navigation Buttons Bar (Fit exactly on Mobile 390px) */}
      <nav className="pointer-events-auto flex items-center justify-between sm:justify-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.45)] w-full sm:w-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (item.id === "map") setMapZoomed(true);
                navigateFromHeader(item.id);
              }}
              className={`flex items-center justify-center gap-1 px-2 sm:px-4 py-1 sm:py-1.5 rounded-full text-[9.5px] sm:text-xs font-mono transition-all duration-300 cursor-pointer whitespace-nowrap flex-1 sm:flex-initial ${
                isActive
                  ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_0_15px_rgba(245,158,11,0.45)] font-bold scale-105"
                  : "text-slate-300 hover:text-white hover:bg-white/10 font-medium"
              }`}
            >
              <span className="text-[10px] sm:text-xs">{item.icon}</span>
              {/* Mobile එකේදී කෙටි නම */}
              <span className="inline sm:hidden">{item.mobileLabel}</span>
              {/* Desktop එකේදී සම්පූර්ණ නම */}
              <span className="hidden sm:inline">{item.desktopLabel}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}