"use client";

import React, { useEffect, useRef } from "react";
import { MobileControlDockItem } from "@/components/shared/MobileControlDock";
import { useNavigationStore } from "@/stores/useNavigationStore";

type DeckName = "A" | "B";

interface Crossfade {
  from: DeckName;
  to: DeckName;
  startedAt: number;
}

const AMBIENT_VOLUME = 0.35;
const CROSSFADE_DURATION_MS = 3000;
const FADE_INTERVAL_MS = 30;

export function AudioController() {
  const deckARef = useRef<HTMLAudioElement | null>(null);
  const deckBRef = useRef<HTMLAudioElement | null>(null);
  const activeDeckRef = useRef<DeckName>("A");
  const deckGainsRef = useRef<Record<DeckName, number>>({ A: 1, B: 0 });
  const masterGainRef = useRef(0);
  const crossfadeRef = useRef<Crossfade | null>(null);
  const crossfadePendingRef = useRef(false);
  const loopTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isAudioMuted = useNavigationStore((state) => state.isAudioMuted);
  const isVideoPlaying = useNavigationStore((state) => state.isVideoPlaying);
  const isSoundOn = !isAudioMuted;

  useEffect(() => {
    const audioA = new Audio("/audio/forest_ambience.mp3");
    const audioB = new Audio("/audio/forest_ambience.mp3");
    const decks: Record<DeckName, HTMLAudioElement> = { A: audioA, B: audioB };

    for (const deck of Object.values(decks)) {
      deck.preload = "auto";
      deck.loop = false;
      deck.volume = 0;
    }

    deckARef.current = audioA;
    deckBRef.current = audioB;

    const applyDeckVolumes = () => {
      audioA.volume = masterGainRef.current * deckGainsRef.current.A;
      audioB.volume = masterGainRef.current * deckGainsRef.current.B;
    };

    const fadeMasterTo = (
      target: number,
      duration: number,
      onComplete?: () => void
    ) => {
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      const start = masterGainRef.current;
      const startedAt = Date.now();

      fadeTimerRef.current = setInterval(() => {
        const progress = Math.min(1, (Date.now() - startedAt) / duration);
        masterGainRef.current = start + (target - start) * progress;
        applyDeckVolumes();

        if (progress === 1) {
          if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
          onComplete?.();
        }
      }, FADE_INTERVAL_MS);
    };

    const startAmbient = () => {
      const activeDeck = decks[activeDeckRef.current];
      if (!activeDeck.paused) {
        fadeMasterTo(AMBIENT_VOLUME, 800);
        return;
      }

      activeDeck
        .play()
        .then(() => fadeMasterTo(AMBIENT_VOLUME, 800))
        .catch((error: unknown) => {
          console.error("Unable to play the ambient audio:", error);
        });
    };

    const stopAmbient = () => {
      if (crossfadeRef.current) {
        const { from, to } = crossfadeRef.current;
        const active = deckGainsRef.current[to] > deckGainsRef.current[from] ? to : from;
        const inactive: DeckName = active === "A" ? "B" : "A";
        decks[inactive].pause();
        deckGainsRef.current[active] = 1;
        deckGainsRef.current[inactive] = 0;
        activeDeckRef.current = active;
        crossfadeRef.current = null;
      }
      crossfadePendingRef.current = false;

      fadeMasterTo(0, 250, () => {
        audioA.pause();
        audioB.pause();
      });
    };

    const syncPlayback = () => {
      const { isAudioMuted: muted, isVideoPlaying: videoPlaying } =
        useNavigationStore.getState();

      if (muted || videoPlaying) {
        stopAmbient();
      } else {
        startAmbient();
      }
    };

    const handleDeckEnded = (deckName: DeckName) => {
      if (activeDeckRef.current !== deckName) return;
      const { isAudioMuted: muted, isVideoPlaying: videoPlaying } =
        useNavigationStore.getState();
      if (muted || videoPlaying || crossfadeRef.current) return;

      const deck = decks[deckName];
      deck.currentTime = 0;
      deck.play().catch((error: unknown) => {
        console.error("Unable to restart the ambient audio track:", error);
      });
    };

    const handleDeckAEnded = () => handleDeckEnded("A");
    const handleDeckBEnded = () => handleDeckEnded("B");
    audioA.addEventListener("ended", handleDeckAEnded);
    audioB.addEventListener("ended", handleDeckBEnded);

    const unsubscribe = useNavigationStore.subscribe((state, previousState) => {
      if (
        state.isAudioMuted !== previousState.isAudioMuted ||
        state.isVideoPlaying !== previousState.isVideoPlaying
      ) {
        syncPlayback();
      }
    });

    loopTimerRef.current = setInterval(() => {
      const { isAudioMuted: muted, isVideoPlaying: videoPlaying } =
        useNavigationStore.getState();
      if (muted || videoPlaying) return;

      const crossfade = crossfadeRef.current;
      if (crossfade) {
        const progress = Math.min(
          1,
          (Date.now() - crossfade.startedAt) / CROSSFADE_DURATION_MS
        );
        deckGainsRef.current[crossfade.from] = 1 - progress;
        deckGainsRef.current[crossfade.to] = progress;
        applyDeckVolumes();

        if (progress === 1) {
          decks[crossfade.from].pause();
          decks[crossfade.from].currentTime = 0;
          deckGainsRef.current[crossfade.from] = 0;
          deckGainsRef.current[crossfade.to] = 1;
          activeDeckRef.current = crossfade.to;
          crossfadeRef.current = null;
        }
        return;
      }

      const from = activeDeckRef.current;
      const to: DeckName = from === "A" ? "B" : "A";
      const current = decks[from];
      const next = decks[to];
      if (current.paused || !next.paused || crossfadePendingRef.current) return;
      if (!Number.isFinite(current.duration)) return;

      if (current.duration - current.currentTime <= CROSSFADE_DURATION_MS / 1000) {
        next.currentTime = 0;
        crossfadePendingRef.current = true;
        next
          .play()
          .then(() => {
            crossfadePendingRef.current = false;
            const { isAudioMuted: muted, isVideoPlaying: videoPlaying } =
              useNavigationStore.getState();
            if (muted || videoPlaying) {
              next.pause();
              return;
            }
            crossfadeRef.current = { from, to, startedAt: Date.now() };
          })
          .catch((error: unknown) => {
            crossfadePendingRef.current = false;
            console.error("Unable to start the ambient audio crossfade:", error);
          });
      }
    }, 100);

    syncPlayback();

    return () => {
      unsubscribe();
      audioA.removeEventListener("ended", handleDeckAEnded);
      audioB.removeEventListener("ended", handleDeckBEnded);
      if (loopTimerRef.current) clearInterval(loopTimerRef.current);
      if (fadeTimerRef.current) clearInterval(fadeTimerRef.current);
      audioA.pause();
      audioB.pause();
      deckARef.current = null;
      deckBRef.current = null;
    };
  }, []);

  const toggleAudio = () => {
    useNavigationStore.getState().setAudioMuted(!isAudioMuted);
  };

  const renderAudioButton = (className: string) => (
    <button
      onClick={toggleAudio}
      className={className}
      title={isSoundOn ? "Turn ambient sound off" : "Turn ambient sound on"}
      aria-label={isSoundOn ? "Turn ambient sound off" : "Turn ambient sound on"}
      aria-pressed={isSoundOn}
    >
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full bg-amber-400 ${
          isSoundOn ? "animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.8)]" : "opacity-50"
        }`}
      />
      <span className="text-[10px] font-semibold uppercase">
        {isSoundOn ? "🔊 SOUND: ON" : "🔈 SOUND: OFF"}
      </span>
    </button>
  );

  return (
    <>
      <MobileControlDockItem>
        {renderAudioButton(
          "pointer-events-auto flex h-9 items-center justify-center gap-2 rounded-full border border-amber-500/50 bg-black/85 px-3 text-[10px] font-mono font-semibold text-amber-100 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-colors hover:border-amber-400 active:scale-95 whitespace-nowrap"
        )}
      </MobileControlDockItem>
      <div className="fixed bottom-5 left-1/2 z-30 hidden -translate-x-1/2 pointer-events-auto md:block">
        {renderAudioButton(
          "flex items-center gap-2 rounded-full border border-amber-500/40 bg-black/80 px-3.5 py-1.5 text-xs font-mono text-amber-200 shadow-[0_4px_20px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all hover:border-amber-400 active:scale-95"
        )}
      </div>
    </>
  );
}
