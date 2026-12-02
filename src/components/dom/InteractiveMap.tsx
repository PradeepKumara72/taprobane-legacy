"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  REGION_STORIES,
  type RegionStoryId,
  type RegionStoryItem,
} from "@/data/portfolioData";
import { useNavigationStore } from "@/stores/useNavigationStore";
import { MobileControlDockItem } from "@/components/shared/MobileControlDock";

export interface LocationSpot {
  id: RegionStoryId;
  name: string;
  region: string;
  tagline: string;
  cx: number;
  cy: number;
  color: string;
  label: string;
  labelAlign?: "left" | "right";
}

export const SRI_LANKA_LOCATIONS: LocationSpot[] = [
  {
    id: "north",
    name: "Jaffna Peninsula",
    region: "Northern Province",
    tagline: "Historic forts, sacred lagoons, and ancient palmyrah landscapes.",
    cx: 370,
    cy: 105,
    color: "#FFA500", // Vivid Amber Orange
    label: "JAFFNA",
    labelAlign: "right",
  },
  {
    id: "central",
    name: "Sigiriya Rock Fortress",
    region: "Central Cultural Triangle",
    tagline: "The ancient sky palace surrounded by water gardens and jungle.",
    cx: 480,
    cy: 670,
    color: "#FFD700", // High-Luminance Neon Gold
    label: "SIGIRIYA",
    labelAlign: "right",
  },
  {
    id: "east",
    name: "Trincomalee Bay",
    region: "Eastern Coast",
    tagline: "Deep natural harbor, azure seas, and sacred coastal shrines.",
    cx: 620,
    cy: 545,
    color: "#00F0FF", // Electric Cyber Cyan
    label: "TRINCOMALEE",
    labelAlign: "right",
  },
  {
    id: "kandy",
    name: "Kandy Cultural Citadel",
    region: "Central Hill Capital",
    tagline: "The last royal capital, sacred relics, and living Kandyan arts.",
    cx: 435,
    cy: 935,
    color: "#C084FC", // Royal Amethyst Purple
    label: "KANDY",
    labelAlign: "left",
  },
  {
    id: "highlands",
    name: "Nuwara Eliya Highlands",
    region: "Central Tea Highlands",
    tagline: "Mist-shrouded peaks and the Champagne of Ceylon Teas.",
    cx: 505,
    cy: 1085,
    color: "#34D399", // Emerald Tea Green
    label: "NUWARA ELIYA",
    labelAlign: "right",
  },
  {
    id: "west",
    name: "Colombo & Coast",
    region: "Western Heritage",
    tagline: "The maritime heart and trading gateway of ancient Taprobane.",
    cx: 150,
    cy: 1220,
    color: "#00FF66", // High-Contrast Laser Lime
    label: "COLOMBO",
    labelAlign: "right",
  },
  {
    id: "sinharaja",
    name: "Sinharaja Rainforest",
    region: "Sabaragamuwa Wet-Zone",
    tagline: "Ancient Gondwana canopy and primeval endemic life.",
    cx: 355,
    cy: 1355,
    color: "#22D3EE", // Rainforest Mist Cyan
    label: "SINHARAJA",
    labelAlign: "left",
  },
  {
    id: "galle",
    name: "Galle Dutch Fort",
    region: "Southern Maritime Heritage",
    tagline: "Coral ramparts, cobblestone lanes, and Indian Ocean horizons.",
    cx: 285,
    cy: 1505,
    color: "#FBBF24", // Warm Rampart Amber
    label: "GALLE",
    labelAlign: "left",
  },
  {
    id: "south",
    name: "Yala National Park",
    region: "Southern Wilderness",
    tagline: "Untamed sanctuary of leopards, elephants, and coastal wetlands.",
    cx: 740,
    cy: 1410,
    color: "#FF3366", // High-Intensity Vivid Coral Red
    label: "YALA",
    labelAlign: "right",
  },
];

const WHATSAPP_NUMBER = "94714846444";

export function InteractiveMap() {
  const [activeSpot, setActiveSpot] = useState<LocationSpot | null>(null);
  const [selectedRegionStory, setSelectedRegionStory] =
    useState<RegionStoryItem | null>(null);
  const [videoFailed, setVideoFailed] = useState<boolean>(false);
  const [mediaTab, setMediaTab] = useState<"video" | "gallery">("video");
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);

  const {
    isMapOpen,
    isMapZoomed,
    isAudioMuted,
    setMapOpen,
    setMediaOpen,
    setMapZoomed,
    toggleMapDrawer,
    setActiveRegion,
    setVideoPlaying,
  } = useNavigationStore();
  const wasMapZoomed = useRef(false);
  const headerNavigationRequest = useNavigationStore(
    (state) => state.headerNavigationRequest
  );

  useEffect(() => {
    if (!selectedRegionStory) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoPlaying(false);
        setSelectedRegionStory(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedRegionStory, setVideoPlaying]);

  useEffect(() => {
    const justZoomedIn = isMapZoomed && !wasMapZoomed.current;
    wasMapZoomed.current = isMapZoomed;
    if (!justZoomedIn || isAudioMuted) return;

    const birdCall = new Audio("/audio/bird_call.mp3");
    birdCall.volume = 0.55;
    birdCall.play().catch((error: unknown) => {
      const message =
        error instanceof Error ? error.message : "Unknown playback error";
      console.warn(`Unable to play the map bird call: ${message}`);
    });

    return () => birdCall.pause();
  }, [isMapZoomed, isAudioMuted]);

  useEffect(() => {
    if (headerNavigationRequest?.action !== "map") return;

    if (window.matchMedia("(max-width: 767px)").matches) {
      setMapOpen(true);
      setMediaOpen(false);
    }
    setActiveSpot(null);
    setActiveRegion(null);
  }, [headerNavigationRequest, setActiveRegion, setMapOpen, setMediaOpen]);

  useEffect(() => {
    if (!isMapZoomed) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMapZoomed(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMapZoomed, setMapZoomed]);

  const handlePinClick = (spot: LocationSpot) => {
    if (activeSpot?.id === spot.id) {
      setActiveSpot(null);
      setActiveRegion(null);
      return;
    }

    setActiveSpot(spot);
    setActiveRegion(spot.id);
  };

  const openRegionModal = (regionId: RegionStoryId) => {
    setVideoFailed(false);
    setMediaTab("video");
    setActiveGalleryIdx(0);
    setSelectedRegionStory(REGION_STORIES[regionId]);
  };

  const closeRegionModal = () => {
    setVideoPlaying(false);
    setSelectedRegionStory(null);
  };

  const handleSwitchTab = (tab: "video" | "gallery") => {
    setMediaTab(tab);
    if (tab === "gallery") {
      setVideoPlaying(false);
    }
  };

  const getWhatsAppInquiryUrl = (regionName: string) => {
    const message = encodeURIComponent(
      `Hello Pradeep! I explored "${regionName}" on Taprobane Legacy and would love to inquire about a private curated journey to Sri Lanka.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  };

  const galleryList =
    selectedRegionStory?.galleryImages &&
    selectedRegionStory.galleryImages.length > 0
      ? selectedRegionStory.galleryImages
      : selectedRegionStory
      ? [selectedRegionStory.thumbnail]
      : [];

  return (
    <>
      {isMapZoomed && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 backdrop-blur-md transition-all duration-300 animate-in fade-in"
          onClick={() => setMapZoomed(false)}
          aria-hidden="true"
        />
      )}

      <MobileControlDockItem>
        <button
          onClick={() => {
            const wasOpen = useNavigationStore.getState().isMapOpen;
            toggleMapDrawer();
            if (wasOpen) {
              setActiveSpot(null);
              setActiveRegion(null);
            }
          }}
          className="pointer-events-auto flex h-9 items-center justify-center gap-1.5 rounded-full border border-amber-500/50 bg-black/85 px-3 text-[10px] font-mono font-semibold uppercase text-amber-100 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-amber-400 active:scale-95 whitespace-nowrap cursor-pointer"
        >
          <span>{isMapOpen ? "✕ MAP" : "🗺️ MAP"}</span>
        </button>
      </MobileControlDockItem>

      {/* Main Map Container */}
      <aside
        className={`fixed select-none transition-all duration-500 ${
          isMapZoomed
            ? "z-50 left-1/2 top-1/2 w-[min(90vw,520px)] max-h-[85vh] -translate-x-1/2 -translate-y-1/2 scale-110 overflow-y-auto sm:scale-125"
            : `z-20 md:pointer-events-auto md:opacity-100 md:scale-100 md:translate-x-0 md:translate-y-0 md:left-8 md:top-36 md:w-[260px] ${
                isMapOpen
                  ? "max-md:pointer-events-auto max-md:bottom-20 max-md:left-1/2 max-md:w-[92vw] max-md:max-w-[310px] max-md:-translate-x-1/2 max-md:translate-y-0 max-md:opacity-100 max-md:scale-100"
                  : "max-md:pointer-events-none max-md:opacity-0 max-md:scale-95 max-md:translate-y-8"
              }`
        }`}
        onClick={(event) => {
          if (isMapZoomed) event.stopPropagation();
        }}
      >
        {/* Map Glass Card Container */}
        <div className="relative w-full p-3 sm:p-4 rounded-2xl bg-black/80 md:bg-black/60 backdrop-blur-xl border border-amber-500/35 shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex flex-col items-center">
          {isMapZoomed && (
            <button
              type="button"
              onClick={() => setMapZoomed(false)}
              aria-label="Close zoomed map"
              className="absolute right-2 top-2 z-50 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-sm text-white shadow-lg transition-colors hover:border-amber-400 hover:text-amber-200"
            >
              ✕
            </button>
          )}

          {/* Title Bar */}
          <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <svg
                className="w-3.5 h-3.5 text-amber-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <span className="font-serif text-[11px] sm:text-xs font-semibold tracking-widest text-amber-100 uppercase">
                Relief Explorer
              </span>
            </div>
            <span className="text-[9px] tracking-wider text-slate-400 font-mono">
              {SRI_LANKA_LOCATIONS.length} REGIONS
            </span>
          </div>

          {/* Topographic Map and Pins Share One SVG Coordinate System */}
          <div className="relative w-full max-w-[237px] mx-auto overflow-visible">
            <svg
              viewBox="0 0 1000 1600"
              className="w-full h-auto drop-shadow-2xl overflow-visible outline-none focus:outline-none select-none [-webkit-tap-highlight-color:transparent]"
              style={{ outline: "none", WebkitTapHighlightColor: "transparent" }}
              role="group"
              aria-label="Interactive map of Sri Lanka"
            >
              <defs>
                <style>{`
                  @keyframes amberSonarWave {
                    0% {
                      r: 18px;
                      opacity: 1;
                      stroke-width: 6px;
                    }
                    40% {
                      opacity: 0.85;
                      stroke-width: 4.5px;
                    }
                    100% {
                      r: 100px;
                      opacity: 0;
                      stroke-width: 1.5px;
                    }
                  }
                  .sonar-wave-1 {
                    animation: amberSonarWave 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) 0s infinite;
                    transform-origin: center;
                  }
                  .sonar-wave-2 {
                    animation: amberSonarWave 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) 0.6s infinite;
                    transform-origin: center;
                  }
                  .sonar-wave-3 {
                    animation: amberSonarWave 1.8s cubic-bezier(0.2, 0.6, 0.4, 1) 1.2s infinite;
                    transform-origin: center;
                  }
                `}</style>

                {/* Pin Neon Glow Filter */}
                <filter
                  id="beaconGlow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="6" result="coloredGlow" />
                  <feMerge>
                    <feMergeNode in="coloredGlow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base Map Graphic */}
              <image
                href="/images/sri_lanka_map.png"
                x="0"
                y="0"
                width="1000"
                height="1600"
                preserveAspectRatio="xMidYMid meet"
              />

              {/* Interactive Radar Beacon Pins */}
              {SRI_LANKA_LOCATIONS.map((spot) => {
                const isSelected = activeSpot?.id === spot.id;
                const isLeftAligned = spot.labelAlign === "left";

                return (
                  <g
                    key={spot.id}
                    onClick={() => handlePinClick(spot)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handlePinClick(spot);
                      }
                    }}
                    className="cursor-pointer group outline-none focus:outline-none select-none [-webkit-tap-highlight-color:transparent]"
                    style={{
                      outline: "none",
                      WebkitTapHighlightColor: "transparent",
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Explore ${spot.name}`}
                    aria-pressed={isSelected}
                  >
                    {/* Generous Click Hitbox */}
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r="65"
                      fill="transparent"
                    />

                    {/* Three staggered amber radar waves */}
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r="18"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="6"
                      filter="url(#beaconGlow)"
                      className="sonar-wave-1"
                      pointerEvents="none"
                    />
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r="18"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="6"
                      filter="url(#beaconGlow)"
                      className="sonar-wave-2"
                      pointerEvents="none"
                    />
                    <circle
                      cx={spot.cx}
                      cy={spot.cy}
                      r="18"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="6"
                      filter="url(#beaconGlow)"
                      className="sonar-wave-3"
                      pointerEvents="none"
                    />

                    {/* Waterdrop Pin Icon */}
                    <g
                      transform={`translate(${spot.cx - 36} ${spot.cy - 66}) scale(3)`}
                      filter="url(#beaconGlow)"
                      className="transition-transform duration-200 group-hover:scale-[1.08]"
                    >
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                        fill="#FFFFFF"
                        stroke={spot.color}
                        strokeWidth="0.8"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="9"
                        r="2.5"
                        fill={spot.color}
                        stroke="#FFFFFF"
                        strokeWidth="0.45"
                      />
                    </g>

                    {/* Label */}
                    <text
                      x={isLeftAligned ? spot.cx - 42 : spot.cx + 42}
                      y={spot.cy - 28}
                      textAnchor={isLeftAligned ? "end" : "start"}
                      fill="#FFFFFF"
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                      fontSize="23"
                      fontWeight="700"
                      letterSpacing="1.8"
                      paintOrder="stroke"
                      stroke="#020617"
                      strokeLinejoin="round"
                      strokeWidth="7"
                      filter="url(#beaconGlow)"
                      pointerEvents="none"
                    >
                      {spot.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-2 text-[10px] text-amber-200/70 font-mono tracking-wider text-center">
            TAP PIN TO EXPLORE
          </div>
        </div>

        {/* Floating Preview Card */}
        {activeSpot && (
          <div className="pointer-events-none absolute inset-x-2 bottom-3 md:inset-auto md:left-[275px] md:top-12 md:w-[250px] p-3.5 rounded-xl bg-black/95 backdrop-blur-2xl border border-amber-500/50 shadow-[0_16px_40px_rgba(0,0,0,0.95)] animate-in fade-in zoom-in-95 duration-200 z-30">
            <div className="flex items-center justify-between pb-1.5 border-b border-amber-500/20">
              <span className="text-[10px] tracking-wider text-amber-300 font-mono uppercase font-semibold">
                {activeSpot.region}
              </span>
              <button
                onClick={() => {
                  setActiveSpot(null);
                  setActiveRegion(null);
                }}
                className="pointer-events-auto text-slate-400 hover:text-white text-xs px-2 py-0.5 rounded hover:bg-white/10 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <h4 className="mt-2 font-serif text-sm font-bold text-amber-100">
              {activeSpot.name}
            </h4>

            <p className="mt-1 text-[11px] leading-relaxed text-slate-300 font-sans">
              {activeSpot.tagline}
            </p>

            <button
              onClick={() => openRegionModal(activeSpot.id)}
              className="pointer-events-auto mt-3 w-full py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-600 text-black text-xs font-bold tracking-wider hover:brightness-110 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
            >
              <span>WATCH REGION STORY</span> →
            </button>
          </div>
        )}
      </aside>

      {/* Region Documentary Video & Gallery Modal */}
      {selectedRegionStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeRegionModal();
            }
          }}
          role="presentation"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="region-story-title"
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border border-amber-500/40 bg-neutral-950/95 shadow-[0_20px_70px_rgba(0,0,0,0.95)]"
          >
            <button
              type="button"
              onClick={closeRegionModal}
              aria-label="Close region story"
              className="absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 text-sm text-slate-200 backdrop-blur-md transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            {/* Media Viewport (Video or Interactive Image Gallery) */}
            <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-amber-500/20 bg-black">
              {mediaTab === "video" ? (
                videoFailed ? (
                  <div className="absolute inset-0">
                    <Image
                      src={selectedRegionStory.thumbnail}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover opacity-65"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 px-6 text-center">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-amber-300">
                        REGIONAL FILM
                      </span>
                      <p className="mt-2 font-serif text-lg font-semibold text-amber-50">
                        The story is coming into focus
                      </p>
                      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-300">
                        This film is being prepared. Explore the region’s story
                        or switch to the Gallery below in the meantime.
                      </p>
                    </div>
                  </div>
                ) : (
                  <video
                    src={selectedRegionStory.videoUrl}
                    controls
                    playsInline
                    poster={selectedRegionStory.thumbnail}
                    onError={() => setVideoFailed(true)}
                    onPlay={() => setVideoPlaying(true)}
                    onPause={() => setVideoPlaying(false)}
                    onEnded={() => setVideoPlaying(false)}
                    className="h-full w-full bg-black object-contain"
                  />
                )
              ) : (
                /* Interactive Image Gallery View */
                <div className="relative h-full w-full bg-neutral-950">
                  <Image
                    src={galleryList[activeGalleryIdx] || selectedRegionStory.thumbnail}
                    alt={`${selectedRegionStory.name} gallery ${activeGalleryIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover transition-all duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Prev / Next Controls */}
                  {galleryList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveGalleryIdx((prev) =>
                            prev === 0 ? galleryList.length - 1 : prev - 1
                          )
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-amber-500/40 bg-black/70 px-3 py-1.5 text-sm text-amber-100 backdrop-blur-md transition hover:border-amber-400 hover:bg-black cursor-pointer"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveGalleryIdx((prev) =>
                            prev === galleryList.length - 1 ? 0 : prev + 1
                          )
                        }
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-amber-500/40 bg-black/70 px-3 py-1.5 text-sm text-amber-100 backdrop-blur-md transition hover:border-amber-400 hover:bg-black cursor-pointer"
                      >
                        ›
                      </button>
                    </>
                  )}

                  {/* Image Counter & Thumbnail Strip */}
                  <div className="absolute inset-x-0 bottom-3 z-10 flex flex-col items-center gap-2 px-4">
                    <span className="rounded-full border border-amber-500/30 bg-black/75 px-3 py-0.5 font-mono text-[10px] tracking-widest text-amber-200 backdrop-blur-md">
                      STILL {activeGalleryIdx + 1} / {galleryList.length}
                    </span>

                    {galleryList.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto rounded-xl border border-white/10 bg-black/75 p-1.5 backdrop-blur-md">
                        {galleryList.map((imgSrc, idx) => (
                          <button
                            key={`${imgSrc}-${idx}`}
                            type="button"
                            onClick={() => setActiveGalleryIdx(idx)}
                            className={`relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                              activeGalleryIdx === idx
                                ? "border-amber-400 scale-105 shadow-[0_0_12px_rgba(251,191,36,0.5)]"
                                : "border-transparent opacity-60 hover:opacity-100"
                            }`}
                          >
                            <Image
                              src={imgSrc}
                              alt=""
                              fill
                              sizes="64px"
                              className="object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* VIDEO / GALLERY Switcher Bar */}
            <div className="flex items-center justify-between border-b border-amber-500/20 bg-black/80 px-5 py-3 sm:px-8">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSwitchTab("video")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    mediaTab === "video"
                      ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      : "border border-amber-500/30 bg-amber-500/5 text-amber-200/80 hover:border-amber-400/60 hover:text-amber-100"
                  }`}
                >
                  <span>▶ VIDEO</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSwitchTab("gallery")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    mediaTab === "gallery"
                      ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      : "border border-amber-500/30 bg-amber-500/5 text-amber-200/80 hover:border-amber-400/60 hover:text-amber-100"
                  }`}
                >
                  <span>🖼️ GALLERY ({galleryList.length})</span>
                </button>
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-widest text-slate-400 sm:inline">
                {mediaTab === "video" ? "CINEMATIC FILM" : "CURATED STILLS"}
              </span>
            </div>

            {/* Content Body (Stays unchanged when switching tabs) */}
            <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8">
              <header className="space-y-3">
                <span className="inline-flex w-fit items-center rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                  {selectedRegionStory.region}
                </span>
                <div>
                  <h2
                    id="region-story-title"
                    className="font-serif text-2xl font-bold tracking-wide text-amber-50 sm:text-3xl"
                  >
                    {selectedRegionStory.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-amber-100/70 sm:text-base">
                    {selectedRegionStory.tagline}
                  </p>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                  {selectedRegionStory.summary}
                </p>
              </header>

              <section aria-label="Regional highlights">
                <h3 className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                  Discover
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedRegionStory.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full border border-amber-500/25 bg-amber-500/[0.08] px-3 py-1.5 text-xs text-amber-100/90"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </section>

              <section className="border-t border-white/10 pt-5">
                <h3 className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                  The Region Story
                </h3>

                {selectedRegionStory.narrativeParagraphs &&
                selectedRegionStory.narrativeParagraphs.length > 0 ? (
                  <div className="space-y-4 font-serif text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8">
                    {selectedRegionStory.narrativeParagraphs.map(
                      (paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      )
                    )}
                  </div>
                ) : (
                  <p className="font-serif text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8">
                    {selectedRegionStory.fullNarrative}
                  </p>
                )}

                {/* Field Metadata Section */}
                {selectedRegionStory.metadata &&
                  selectedRegionStory.metadata.length > 0 && (
                    <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/[0.04] p-4 sm:p-5">
                      <h4 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                        Field Dossier & Metadata
                      </h4>
                      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {selectedRegionStory.metadata.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-lg border border-white/5 bg-black/40 p-3"
                          >
                            <dt className="font-mono text-[10px] uppercase tracking-wider text-amber-300/80">
                              {item.label}
                            </dt>
                            <dd className="mt-1 text-xs leading-relaxed text-slate-200">
                              {item.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}
              </section>

              {/* Inbound Tourism Concierge Call-to-Action */}
              <section className="mt-2 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-950/35 via-black to-neutral-950 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                      BESPOKE INBOUND CONCIERGE
                    </span>
                    <h4 className="font-serif text-lg font-bold text-amber-50">
                      Experience {selectedRegionStory.name} in Person
                    </h4>
                    <p className="max-w-md text-xs leading-relaxed text-slate-300">
                      Plan a private, tailor-made itinerary with local cultural
                      and wildlife curation directly from Sri Lanka.
                    </p>
                  </div>

                  <a
                    href={getWhatsAppInquiryUrl(selectedRegionStory.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-600 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-black shadow-[0_8px_25px_rgba(245,158,11,0.35)] transition-all hover:brightness-110 active:scale-98"
                  >
                    <span>CURATE THIS JOURNEY</span>
                    <span>→</span>
                  </a>
                </div>
              </section>
            </div>
          </section>
        </div>
      )}
    </>
  );
}