'use client';

import { Canvas } from '@react-three/fiber';
import { Preload, AdaptiveDpr } from '@react-three/drei';
import { Suspense } from 'react';
import { CameraRig } from './CameraRig';
import { NodeNetwork } from './NodeNetwork';
import { EnvironmentRig } from './EnvironmentRig';
import { NODES_DATA, SCENE_DEFAULTS } from '@/lib/constants';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export interface SceneProps {
  className?: string;
}

export function Scene({ className = '' }: SceneProps) {
  const dpr = usePortfolioStore((s) => s.dpr);

  return (
    <div className={`absolute inset-0 z-0 ${className}`}>
      <Canvas
        camera={{
          position: SCENE_DEFAULTS.cameraPosition,
          fov: SCENE_DEFAULTS.fov,
          near: SCENE_DEFAULTS.near,
          far: SCENE_DEFAULTS.far,
        }}
        dpr={dpr}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
      >
        <Suspense fallback={null}>
          <EnvironmentRig />
          <CameraRig damping={0.05} mouseInfluence={0.4} />
          <NodeNetwork nodes={NODES_DATA} />
          <Preload all />
        </Suspense>
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  );
}
