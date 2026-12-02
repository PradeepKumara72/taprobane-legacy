"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  FEATURED_STORIES,
  GALLERY_ITEMS,
  type GalleryItem,
  type StoryItem,
} from "@/data/portfolioData";
import { useNavigationStore } from "@/stores/useNavigationStore";
import { MobileControlDockItem } from "@/components/shared/MobileControlDock";

const WHATSAPP_NUMBER = "94714846444";

export function StoryShowcase() {
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"stories" | "gallery">("gallery");
  const [galleryFilter, setGalleryFilter] = useState<"all" | "wildlife" | "heritage">("all");
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);
  const [storyMediaTab, setStoryMediaTab] = useState<"video" | "gallery">("video");
  const [storyGalleryIdx, setStoryGalleryIdx] = useState<number>(0);
  const [storyVideoFailed, setStoryVideoFailed] = useState<boolean>(false);

  const {
    isMediaOpen,
    setMapOpen,
    setMediaOpen,
    toggleMediaDrawer,
    setActiveRegion,
    setVideoPlaying,
    headerNavigationRequest,
  } = useNavigationStore();

  useEffect(() => {
    if (!selectedStory && !selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setVideoPlaying(false);
        setSelectedStory(null);
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedStory, selectedImage, setVideoPlaying]);

  React.useEffect(() => {
    const action = headerNavigationRequest?.action;
    if (action === "map") {
      if (window.matchMedia("(max-width: 767px)").matches) {
        setMediaOpen(false);
      }
      return;
    }

    if (
      action !== "wildlife" &&
      action !== "heritage" &&
      action !== "series"
    ) {
      return;
    }

    setMediaOpen(true);
    if (window.matchMedia("(max-width: 767px)").matches) {
      setMapOpen(false);
    }
    setIsDesktopCollapsed(false);

    if (action === "series") {
      setActiveTab("stories");
      return;
    }

    setActiveTab("gallery");
    setGalleryFilter(action);
  }, [headerNavigationRequest, setMapOpen, setMediaOpen]);

  const filteredGallery = GALLERY_ITEMS.filter((item) => {
    if (galleryFilter === "all") return true;
    return item.category === galleryFilter;
  });

  const handleOpenStory = (story: StoryItem) => {
    setStoryVideoFailed(false);
    setStoryMediaTab("video");
    setStoryGalleryIdx(0);
    setSelectedStory(story);
    setActiveRegion(story.regionId);
    if (!story.isVideoLocal) setVideoPlaying(true);
  };

  const handleCloseStory = () => {
    setVideoPlaying(false);
    setSelectedStory(null);
  };

  const handleSwitchStoryTab = (tab: "video" | "gallery") => {
    setStoryMediaTab(tab);
    if (tab === "gallery") {
      setVideoPlaying(false);
    }
  };

  const getWhatsAppStoryUrl = (storyTitle: string) => {
    const message = encodeURIComponent(
      `Hello Pradeep! I watched the documentary "${storyTitle}" on Taprobane Legacy and would love to inquire about a bespoke private journey in Sri Lanka.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  };

  const storyGalleryList =
    selectedStory?.galleryImages && selectedStory.galleryImages.length > 0
      ? selectedStory.galleryImages
      : selectedStory
      ? [selectedStory.thumbnail]
      : [];

  return (
    <>
      {/* Mobile Backdrop Click-Outside to Dismiss */}
      {isMediaOpen && (
        <div
          onClick={() => setMediaOpen(false)}
          className="md:hidden fixed inset-0 z-15 bg-black/40 backdrop-blur-[2px]"
          aria-hidden="true"
        />
      )}

      <MobileControlDockItem>
        <button
          onClick={toggleMediaDrawer}
          className="pointer-events-auto flex h-9 items-center justify-center gap-1.5 rounded-full border border-amber-500/50 bg-black/85 px-3 text-[10px] font-mono font-semibold uppercase text-amber-100 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-amber-400 active:scale-95 whitespace-nowrap"
        >
          <span>{isMediaOpen ? "✕ MEDIA" : "🖼️ MEDIA"}</span>
        </button>
      </MobileControlDockItem>

      {/* Main Showcase Panel */}
      <aside
        className={`fixed z-30 select-none transition-all duration-300 md:pointer-events-auto md:top-36 md:right-8 ${
          isMediaOpen
            ? "max-md:pointer-events-auto max-md:bottom-20 max-md:left-1/2 max-md:-translate-x-1/2 max-md:w-[92vw] max-md:max-w-[340px] max-md:opacity-100 max-md:scale-100 max-md:translate-y-0"
            : "max-md:pointer-events-none max-md:opacity-0 max-md:scale-95 max-md:translate-y-8"
        } ${
          isDesktopCollapsed ? "md:w-auto" : "md:w-[330px]"
        }`}
      >
        {/* Desktop Minimized Pill */}
        {isDesktopCollapsed && (
          <button
            onClick={() => setIsDesktopCollapsed(false)}
            className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/85 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-mono shadow-[0_4px_20px_rgba(0,0,0,0.7)] hover:border-amber-400 transition-all cursor-pointer"
          >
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
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="font-semibold text-[11px] tracking-wider">SHOW MEDIA</span>
          </button>
        )}
        {(!isDesktopCollapsed || isMediaOpen) && (
          <div className={`p-3.5 sm:p-4 rounded-2xl bg-black/80 backdrop-blur-xl border border-amber-500/35 shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex flex-col gap-3 ${isDesktopCollapsed ? "md:hidden" : ""}`}>
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center p-0.5 rounded-lg bg-black/60 border border-white/10">
                <button
                  onClick={() => setActiveTab("gallery")}
                  className={`px-3 py-1 rounded-md text-[10.5px] font-mono tracking-wider transition-all cursor-pointer ${
                    activeTab === "gallery"
                      ? "bg-amber-500 text-black font-bold shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  STILLS
                </button>
                <button
                  onClick={() => setActiveTab("stories")}
                  className={`px-3 py-1 rounded-md text-[10.5px] font-mono tracking-wider transition-all cursor-pointer ${
                    activeTab === "stories"
                      ? "bg-amber-500 text-black font-bold shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  STORIES
                </button>
              </div>

              <button
                onClick={() => {
                  setMediaOpen(false);
                  setIsDesktopCollapsed(true);
                }}
                className="text-slate-400 hover:text-white text-xs px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-pointer"
                title="Minimize Panel"
              >
                ✕
              </button>
            </div>

            {/* TAB 1: Stills Gallery */}
            {activeTab === "gallery" && (
              <div className="flex flex-col gap-2.5 animate-in fade-in duration-200">
                <div className="flex items-center gap-1.5 text-[9.5px] font-mono">
                  {(["all", "wildlife", "heritage"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setGalleryFilter(filter)}
                      className={`px-2 py-0.5 rounded border transition-all cursor-pointer uppercase ${
                        galleryFilter === filter
                          ? "border-amber-400/80 bg-amber-500/20 text-amber-200 font-bold"
                          : "border-white/10 text-slate-400 hover:text-white"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-[44vh] overflow-y-auto no-scrollbar pr-0.5">
                  {filteredGallery.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedImage(item)}
                      className="group relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10 hover:border-amber-400/60 transition-all duration-300 cursor-pointer bg-slate-900 shadow-md"
                    >
                      <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-108 transition-transform duration-300"
                        sizes="(max-width: 640px) 120px, 160px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute bottom-1.5 left-1.5 right-1.5">
                        <p className="text-[10px] font-serif font-bold text-amber-100 truncate">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: Stories Cards */}
            {activeTab === "stories" && (
              <div className="flex flex-col gap-2.5 max-h-[46vh] overflow-y-auto no-scrollbar pr-0.5 animate-in fade-in duration-200">
                {FEATURED_STORIES.map((story) => (
                  <div
                    key={story.id}
                    onClick={() => handleOpenStory(story)}
                    className="group p-2.5 rounded-xl bg-white/[0.04] hover:bg-amber-500/10 border border-white/5 hover:border-amber-500/35 transition-all duration-200 cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono mb-1">
                      <span className="text-amber-300/90 tracking-wider uppercase font-semibold">
                        {story.category}
                      </span>
                      <span className="text-slate-400">{story.duration}</span>
                    </div>

                    <h4 className="font-serif text-xs sm:text-[13px] font-bold text-amber-50 group-hover:text-amber-200 transition-colors">
                      {story.title}
                    </h4>

                    <p className="mt-1 text-[10.5px] leading-relaxed text-slate-300 font-sans line-clamp-2">
                      {story.summary}
                    </p>

                    <div className="mt-2 flex items-center justify-between pt-1.5 border-t border-white/5 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-black/50 text-amber-300/80 font-mono text-[9px]">
                        {story.tag}
                      </span>
                      <span className="text-amber-400 font-mono text-[10px] group-hover:translate-x-1 transition-transform">
                        WATCH PREVIEW &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Footer */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>TAPROBANE VAULT</span>
              <span className="text-amber-400 font-semibold">
                {activeTab === "stories" ? `${FEATURED_STORIES.length} EPISODES` : `${filteredGallery.length} STILLS`}
              </span>
            </div>
          </div>
        )}
      </aside>

      {/* Luxury Documentary Video & Gallery Modal (Matches Region Modal) */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in duration-200 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseStory();
            }
          }}
          role="presentation"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="docu-story-title"
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border border-amber-500/40 bg-neutral-950/95 shadow-[0_20px_70px_rgba(0,0,0,0.95)]"
          >
            <button
              type="button"
              onClick={handleCloseStory}
              aria-label="Close documentary story"
              className="absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 text-sm text-slate-200 backdrop-blur-md transition-colors hover:border-amber-400/60 hover:text-white cursor-pointer"
            >
              ✕
            </button>

            {/* Media Viewport (Video or Interactive Image Gallery) */}
            <div className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-amber-500/20 bg-black">
              {storyMediaTab === "video" ? (
                selectedStory.videoUrl && !storyVideoFailed ? (
                  selectedStory.isVideoLocal ? (
                    <video
                      src={selectedStory.videoUrl}
                      controls
                      autoPlay
                      playsInline
                      poster={selectedStory.thumbnail}
                      onError={() => setStoryVideoFailed(true)}
                      onPlay={() => setVideoPlaying(true)}
                      onPause={() => setVideoPlaying(false)}
                      onEnded={() => setVideoPlaying(false)}
                      className="h-full w-full bg-black object-contain"
                    />
                  ) : (
                    <iframe
                      src={selectedStory.videoUrl}
                      title={selectedStory.title}
                      className="h-full w-full"
                      onLoad={() => setVideoPlaying(true)}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )
                ) : (
                  <div className="absolute inset-0">
                    <Image
                      src={selectedStory.thumbnail}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 100vw, 768px"
                      className="object-cover opacity-65"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 px-6 text-center">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-amber-300">
                        {selectedStory.tag} // DOCUMENTARY FILM
                      </span>
                      <p className="mt-2 font-serif text-lg font-semibold text-amber-50">
                        Episode in final post-production
                      </p>
                      <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-300">
                        This film master is being prepared. Explore the full
                        documentary narrative or switch to the Gallery below.
                      </p>
                    </div>
                  </div>
                )
              ) : (
                /* Interactive Image Gallery View */
                <div className="relative h-full w-full bg-neutral-950">
                  <Image
                    src={storyGalleryList[storyGalleryIdx] || selectedStory.thumbnail}
                    alt={`${selectedStory.title} still ${storyGalleryIdx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover transition-all duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                  {/* Prev / Next Controls */}
                  {storyGalleryList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setStoryGalleryIdx((prev) =>
                            prev === 0 ? storyGalleryList.length - 1 : prev - 1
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
                          setStoryGalleryIdx((prev) =>
                            prev === storyGalleryList.length - 1 ? 0 : prev + 1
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
                      STILL {storyGalleryIdx + 1} / {storyGalleryList.length}
                    </span>

                    {storyGalleryList.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto rounded-xl border border-white/10 bg-black/75 p-1.5 backdrop-blur-md">
                        {storyGalleryList.map((imgSrc, idx) => (
                          <button
                            key={`${imgSrc}-${idx}`}
                            type="button"
                            onClick={() => setStoryGalleryIdx(idx)}
                            className={`relative h-10 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                              storyGalleryIdx === idx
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
                  onClick={() => handleSwitchStoryTab("video")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    storyMediaTab === "video"
                      ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      : "border border-amber-500/30 bg-amber-500/5 text-amber-200/80 hover:border-amber-400/60 hover:text-amber-100"
                  }`}
                >
                  <span>▶ VIDEO</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSwitchStoryTab("gallery")}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    storyMediaTab === "gallery"
                      ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                      : "border border-amber-500/30 bg-amber-500/5 text-amber-200/80 hover:border-amber-400/60 hover:text-amber-100"
                  }`}
                >
                  <span>🖼️ GALLERY ({storyGalleryList.length})</span>
                </button>
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-widest text-slate-400 sm:inline">
                {selectedStory.tag} • {selectedStory.duration}
              </span>
            </div>

            {/* Content Body (Matches Region Modal Design) */}
            <div className="flex flex-col gap-5 p-5 sm:gap-6 sm:p-8">
              <header className="space-y-3">
                <span className="inline-flex w-fit items-center rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                  {selectedStory.category}
                </span>
                <div>
                  <h2
                    id="docu-story-title"
                    className="font-serif text-2xl font-bold tracking-wide text-amber-50 sm:text-3xl"
                  >
                    {selectedStory.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-amber-100/70 sm:text-base">
                    {selectedStory.subtitle}
                  </p>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
                  {selectedStory.summary}
                </p>
              </header>

              {/* Highlights Tags */}
              {selectedStory.highlights && selectedStory.highlights.length > 0 && (
                <section aria-label="Documentary highlights">
                  <h3 className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                    Featured Themes
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedStory.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-amber-500/25 bg-amber-500/[0.08] px-3 py-1.5 text-xs text-amber-100/90"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Full A4 Documentary Narrative */}
              <section className="border-t border-white/10 pt-5">
                <h3 className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-400/90">
                  The Documentary Story
                </h3>

                {selectedStory.narrativeParagraphs &&
                selectedStory.narrativeParagraphs.length > 0 ? (
                  <div className="space-y-4 font-serif text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8">
                    {selectedStory.narrativeParagraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="font-serif text-sm leading-7 text-slate-200/90 sm:text-base sm:leading-8">
                    {selectedStory.description}
                  </p>
                )}

                {/* Production & Technical Dossier */}
                <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/[0.04] p-4 sm:p-5">
                  <h4 className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                    Production & Technical Dossier
                  </h4>
                  <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/5 bg-black/40 p-3">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-amber-300/80">
                        Episode & Runtime
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-slate-200">
                        {selectedStory.tag} — {selectedStory.metrics.duration}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-white/5 bg-black/40 p-3">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-amber-300/80">
                        Master Resolution
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-slate-200">
                        {selectedStory.metrics.resolution}
                      </dd>
                    </div>
                    <div className="rounded-lg border border-white/5 bg-black/40 p-3 sm:col-span-2">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-amber-300/80">
                        Production Pipeline
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-slate-200">
                        {selectedStory.metrics.filmedWith}
                      </dd>
                    </div>
                  </dl>
                </div>
              </section>

              {/* Inbound Tourism Concierge Call-to-Action */}
              <section className="mt-2 rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-950/35 via-black to-neutral-950 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                      BESPOKE INBOUND CONCIERGE
                    </span>
                    <h4 className="font-serif text-lg font-bold text-amber-50">
                      Experience This Story in Person
                    </h4>
                    <p className="max-w-md text-xs leading-relaxed text-slate-300">
                      Plan a private, tailor-made itinerary inspired by{" "}
                      {selectedStory.title} directly with local curation.
                    </p>
                  </div>

                  <a
                    href={getWhatsAppStoryUrl(selectedStory.title)}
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

      {/* Cinematic Fullscreen Image Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedImage(null);
            }
          }}
        >
          <div className="relative w-full max-w-2xl rounded-2xl bg-black/95 border border-amber-500/40 shadow-[0_20px_50px_rgba(0,0,0,0.95)] overflow-hidden">
            <div className="flex items-center justify-between p-3 sm:p-4 border-b border-amber-500/20">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {selectedImage.category}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {selectedImage.location}
                </span>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-slate-400 hover:text-white text-sm px-2 py-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="relative w-full aspect-video bg-black flex items-center justify-center">
              <Image
                src={selectedImage.src}
                alt={selectedImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 92vw, 672px"
              />
            </div>

            <div className="p-4 sm:p-5">
              <h3 className="font-serif text-base font-bold text-amber-100">
                {selectedImage.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}