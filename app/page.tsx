"use client";

import dynamic from "next/dynamic";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";
import { BrandHeader } from "@/components/dom/BrandHeader";
import { InteractiveMap } from "@/components/dom/InteractiveMap";
import { StoryShowcase } from "@/components/dom/StoryShowcase";
import { AudioController } from "@/components/shared/AudioController";
import { MobileControlDockProvider } from "@/components/shared/MobileControlDock";

const Scene = dynamic(
  () => import("@/components/canvas/Scene").then((m) => m.Scene),
  {
    ssr: false,
    loading: () => <div className="fixed inset-0 z-0 bg-black" />,
  }
);

export default function PortfolioPage() {
  return (
    <MobileControlDockProvider>
      <main className="relative isolate w-screen h-screen overflow-hidden bg-black select-none">
        {/* 360 Panoramic WebGL Canvas */}
        <ErrorBoundary>
          <Scene />
        </ErrorBoundary>

        {/* Brand Identity Header & Navigation */}
        <BrandHeader />

        {/* Left: Interactive Sri Lanka Relief Map */}
        <InteractiveMap />

        {/* Right: Stills Gallery & Featured Stories */}
        <StoryShowcase />

        {/* Center Bottom: Cinematic Forest Ambience Audio Controller */}
        <AudioController />

        {/* Bottom Right: Developer Credit & Freelance Portfolio Badge */}
        <div className="fixed bottom-6 right-8 z-20 hidden md:flex items-center pointer-events-auto">
          <a
            href="https://pradeep-kumara.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            title="Built by Pradeep Kumara — View 3D Web & AI Engineering Portfolio"
            className="group flex items-center gap-2.5 rounded-full border border-amber-500/40 bg-black/75 px-4 py-2 backdrop-blur-xl shadow-[0_8px_25px_rgba(0,0,0,0.85)] transition-all duration-300 hover:border-amber-400 hover:bg-amber-950/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
            </span>
            <span className="font-mono text-[11px] tracking-wider text-amber-100/90 group-hover:text-white">
              CRAFTED BY <strong className="font-semibold text-amber-400">PRADEEP KUMARA</strong>
            </span>
            <span className="text-xs text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </main>
    </MobileControlDockProvider>
  );
}