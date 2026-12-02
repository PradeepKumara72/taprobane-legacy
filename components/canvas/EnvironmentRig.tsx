'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function EnvironmentRig() {
  const lowPowerMode = usePortfolioStore((s) => s.lowPowerMode);
  const dustRef = useRef<THREE.Points>(null!);

  // Procedural micro-dust particles
  const particleCount = lowPowerMode ? 150 : 450;
  const particlePositions = useMemo(() => {
    const coords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      coords[i] = (Math.random() - 0.5) * 18;
      coords[i + 1] = (Math.random() - 0.5) * 14;
      coords[i + 2] = (Math.random() - 0.5) * 10;
    }
    return coords;
  }, [particleCount]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (dustRef.current) {
      dustRef.current.rotation.y = time * 0.02;
      dustRef.current.rotation.x = time * 0.01;
    }
  });

  return (
    <>
      {/* Lighting Architecture */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#93C5FD" />
      <pointLight position={[-6, 4, 2]} intensity={2.0} color="#00F5FF" distance={20} />
      <pointLight position={[6, -4, -2]} intensity={1.8} color="#8B5CF6" distance={20} />
      <pointLight position={[0, 0, 4]} intensity={0.8} color="#3B82F6" distance={15} />

      {/* Deep Space Constellation Background */}
      <Stars
        radius={50}
        depth={40}
        count={lowPowerMode ? 1000 : 3000}
        factor={3.5}
        saturation={0.5}
        fade
        speed={1}
      />

      {/* Floating Nano Dust Particles */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#00F5FF"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
}
