'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NodeData } from '@/store/types';

export interface NodeGeometryProps {
  node: NodeData;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

const CATEGORY_COLORS: Record<string, { primary: string; glow: string; emissive: string }> = {
  LLM: { primary: '#38BDF8', glow: '#0284C7', emissive: '#0369A1' },
  Vision: { primary: '#A855F7', glow: '#7E22CE', emissive: '#6B21A8' },
  Agentic: { primary: '#10B981', glow: '#059669', emissive: '#047857' },
  Strategy: { primary: '#F59E0B', glow: '#D97706', emissive: '#B45309' },
};

export function NodeGeometry({
  node,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: NodeGeometryProps) {
  const outerMeshRef = useRef<THREE.Mesh>(null!);
  const innerMeshRef = useRef<THREE.Mesh>(null!);
  const haloMeshRef = useRef<THREE.Mesh>(null!);
  const groupRef = useRef<THREE.Group>(null!);

  const initialY = node.position[1];

  const palette = useMemo(() => {
    return CATEGORY_COLORS[node.category] || {
      primary: '#3B82F6',
      glow: '#1D4ED8',
      emissive: '#1E40AF',
    };
  }, [node.category]);

  const targetScale = useMemo(() => {
    return isSelected ? 1.45 : isHovered ? 1.25 : 1.0;
  }, [isSelected, isHovered]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Subtle procedural float oscillation
    if (groupRef.current) {
      groupRef.current.position.y =
        initialY + Math.sin(time * 1.6 + node.position[0] * 2.0) * 0.12;

      // Scale lerping
      const currentScale = groupRef.current.scale.x;
      const lerpedScale = THREE.MathUtils.lerp(currentScale, targetScale, delta * 6);
      groupRef.current.scale.set(lerpedScale, lerpedScale, lerpedScale);
    }

    // Rotational axes
    if (outerMeshRef.current) {
      outerMeshRef.current.rotation.x = time * 0.25;
      outerMeshRef.current.rotation.y = time * 0.35;
    }

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x = -time * 0.4;
      innerMeshRef.current.rotation.z = time * 0.3;
    }

    if (haloMeshRef.current) {
      haloMeshRef.current.rotation.y = time * 0.5;
    }
  });

  return (
    <group
      ref={groupRef}
      position={node.position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
        onHover(node.id);
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'default';
        onHover(null);
      }}
    >
      {/* Outer Crystalline Cage */}
      <mesh ref={outerMeshRef}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          wireframe
          color={isSelected ? '#FFFFFF' : isHovered ? palette.primary : '#64748B'}
          emissive={isSelected ? palette.primary : palette.emissive}
          emissiveIntensity={isSelected ? 0.9 : isHovered ? 0.6 : 0.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh ref={innerMeshRef}>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshStandardMaterial
          color={palette.primary}
          emissive={palette.glow}
          emissiveIntensity={isSelected ? 1.5 : isHovered ? 1.0 : 0.4}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>

      {/* Orbiting Aura Ring (Visible when hovered/selected) */}
      {(isSelected || isHovered) && (
        <mesh ref={haloMeshRef}>
          <ringGeometry args={[0.7, 0.76, 32]} />
          <meshBasicMaterial
            color={palette.primary}
            side={THREE.DoubleSide}
            transparent
            opacity={isSelected ? 0.8 : 0.4}
          />
        </mesh>
      )}
    </group>
  );
}
