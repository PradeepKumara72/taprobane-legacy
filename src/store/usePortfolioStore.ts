import { create } from 'zustand';
import { PortfolioState } from './types';
import { SCENE_DEFAULTS } from '@/lib/constants';

export const usePortfolioStore = create<PortfolioState>((set) => ({
  selectedNodeId: null,
  hoveredNodeId: null,
  targetLookAt: SCENE_DEFAULTS.cameraLookAt,
  targetPosition: SCENE_DEFAULTS.cameraPosition,
  dpr: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1,
  lowPowerMode: false,

  actions: {
    selectNode: (id) => set({ selectedNodeId: id }),
    hoverNode: (id) => set({ hoveredNodeId: id }),
    setCameraFocus: (position, lookAt) =>
      set({ targetPosition: position, targetLookAt: lookAt }),
    resetCamera: () =>
      set({
        targetPosition: SCENE_DEFAULTS.cameraPosition,
        targetLookAt: SCENE_DEFAULTS.cameraLookAt,
        selectedNodeId: null,
      }),
    setLowPowerMode: (lowPowerMode) => set({ lowPowerMode }),
  },
}));

// Atomic Selectors for Rendering Performance Optimization
export const useSelectedNodeId = () => usePortfolioStore((s) => s.selectedNodeId);
export const useHoveredNodeId = () => usePortfolioStore((s) => s.hoveredNodeId);
export const useStoreActions = () => usePortfolioStore((s) => s.actions);
