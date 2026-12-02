import { create } from "zustand";

export interface RegionView {
  id: string;
  name: string;
  province: string;
  targetAngle: { x: number; y: number; z: number };
  fov: number;
  highlightText: string;
}

export type HeaderNavigationAction =
  | "map"
  | "wildlife"
  | "heritage"
  | "series";

export interface HeaderNavigationRequest {
  action: HeaderNavigationAction;
  requestId: number;
}

export const REGION_CAMERA_PRESETS: Record<string, RegionView> = {
  north: {
    id: "north",
    name: "Jaffna & The Northern Seas",
    province: "Northern Province",
    targetAngle: { x: -0.6, y: 0.1, z: 0.8 },
    fov: 65,
    highlightText: "Ancient limestone shores, colonial bastions, and coastal horizons.",
  },
  central: {
    id: "central",
    name: "Sigiriya Sky Fortress",
    province: "Central Cultural Triangle",
    targetAngle: { x: 0.1, y: 0.35, z: 0.93 },
    fov: 55,
    highlightText: "King Kashyapa’s monolith, hydraulic pleasure gardens, and royal terraces.",
  },
  east: {
    id: "east",
    name: "Trincomalee Natural Harbor",
    province: "Eastern Province",
    targetAngle: { x: 0.75, y: 0.15, z: 0.64 },
    fov: 60,
    highlightText: "Subterranean ocean canyons and ancient cliffside coastal shrines.",
  },
  west: {
    id: "west",
    name: "Colombo & Western Seaboard",
    province: "Western Province",
    targetAngle: { x: -0.85, y: -0.1, z: -0.5 },
    fov: 65,
    highlightText: "The maritime gateway of trade, spices, and coastal heritage.",
  },
  south: {
    id: "south",
    name: "Yala Coastal Wilderness",
    province: "Southern Province",
    targetAngle: { x: 0.5, y: -0.2, z: -0.84 },
    fov: 58,
    highlightText: "Untamed coastal dunes, rocky outcrops, and predator territories.",
  },
};

interface NavigationState {
  activeRegion: RegionView | null;
  isTransitioning: boolean;
  isMapOpen: boolean;
  isMediaOpen: boolean;
  isMapZoomed: boolean;
  isAudioMuted: boolean;
  isVideoPlaying: boolean;
  headerNavigationRequest: HeaderNavigationRequest | null;
  setMapOpen: (isOpen: boolean) => void;
  setMediaOpen: (isOpen: boolean) => void;
  setMapZoomed: (isZoomed: boolean) => void;
  setAudioMuted: (isMuted: boolean) => void;
  setVideoPlaying: (isPlaying: boolean) => void;
  toggleMapDrawer: () => void;
  toggleMediaDrawer: () => void;
  setActiveRegion: (regionId: string | null) => void;
  navigateFromHeader: (action: HeaderNavigationAction) => void;
  resetCamera: () => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeRegion: null,
  isTransitioning: false,
  isMapOpen: false,
  isMediaOpen: false,
  isMapZoomed: false,
  isAudioMuted: true,
  isVideoPlaying: false,
  headerNavigationRequest: null,
  setMapOpen: (isMapOpen) => set({ isMapOpen }),
  setMediaOpen: (isMediaOpen) => set({ isMediaOpen }),
  setMapZoomed: (isMapZoomed) => set({ isMapZoomed }),
  setAudioMuted: (isAudioMuted) => set({ isAudioMuted }),
  setVideoPlaying: (isVideoPlaying) => set({ isVideoPlaying }),
  toggleMapDrawer: () =>
    set((state) => ({
      isMapOpen: !state.isMapOpen,
      isMediaOpen: state.isMapOpen ? state.isMediaOpen : false,
    })),
  toggleMediaDrawer: () =>
    set((state) => ({
      isMediaOpen: !state.isMediaOpen,
      isMapOpen: state.isMediaOpen ? state.isMapOpen : false,
    })),
  setActiveRegion: (regionId) => {
    if (!regionId || !REGION_CAMERA_PRESETS[regionId]) {
      set({ activeRegion: null, isTransitioning: false });
    } else {
      set({ activeRegion: REGION_CAMERA_PRESETS[regionId], isTransitioning: true });
    }
  },
  navigateFromHeader: (action) =>
    set((state) => ({
      isMapZoomed: action === "map",
      ...(action === "map"
        ? {
            activeRegion: null,
            isTransitioning: false,
          }
        : {}),
      headerNavigationRequest: {
        action,
        requestId: (state.headerNavigationRequest?.requestId ?? 0) + 1,
      },
    })),
  resetCamera: () => set({ activeRegion: null, isTransitioning: false }),
}));
