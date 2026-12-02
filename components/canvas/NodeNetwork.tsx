'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { NodeGeometry } from './NodeGeometry';
import { NodeData } from '@/store/types';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { calculateDistance } from '@/lib/math';

export interface NodeNetworkProps {
  nodes: NodeData[];
  connectionRadius?: number;
}

export function NodeNetwork({ nodes, connectionRadius = 4.2 }: NodeNetworkProps) {
  const selectedNodeId = usePortfolioStore((s) => s.selectedNodeId);
  const hoveredNodeId = usePortfolioStore((s) => s.hoveredNodeId);
  const selectNode = usePortfolioStore((s) => s.actions.selectNode);
  const hoverNode = usePortfolioStore((s) => s.actions.hoverNode);
  const setCameraFocus = usePortfolioStore((s) => s.actions.setCameraFocus);

  const linesRef = useRef<THREE.LineSegments>(null!);

  // Compute connections between nearby nodes
  const { linePositions, lineColors } = useMemo(() => {
    const points: number[] = [];
    const colors: number[] = [];

    const c1 = new THREE.Color('#3B82F6');
    const c2 = new THREE.Color('#8B5CF6');

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = calculateDistance(nodes[i].position, nodes[j].position);
        if (dist <= connectionRadius) {
          points.push(...nodes[i].position);
          points.push(...nodes[j].position);

          const alpha = 1.0 - dist / connectionRadius;
          const blendedColor = c1.clone().lerp(c2, alpha * 0.7);

          colors.push(blendedColor.r, blendedColor.g, blendedColor.b);
          colors.push(blendedColor.r, blendedColor.g, blendedColor.b);
        }
      }
    }

    return {
      linePositions: new Float32Array(points),
      lineColors: new Float32Array(colors),
    };
  }, [nodes, connectionRadius]);

  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    return geom;
  }, [linePositions, lineColors]);

  useFrame((state) => {
    if (linesRef.current) {
      const time = state.clock.getElapsedTime();
      const material = linesRef.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.25 + Math.sin(time * 1.5) * 0.1;
    }
  });

  const handleSelectNode = (id: string) => {
    if (selectedNodeId === id) {
      // Toggle off
      usePortfolioStore.getState().actions.resetCamera();
    } else {
      selectNode(id);
      const target = nodes.find((n) => n.id === id);
      if (target) {
        // Position camera slightly offset from the target node for optimal viewing
        const [x, y, z] = target.position;
        setCameraFocus([x * 0.5, y * 0.5, z + 4.5], [x, y, z]);
      }
    }
  };

  return (
    <group>
      {/* Dynamic Synaptic Network Edge Connectors */}
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Geometric AI Concept Nodes */}
      {nodes.map((node) => (
        <NodeGeometry
          key={node.id}
          node={node}
          isSelected={selectedNodeId === node.id}
          isHovered={hoveredNodeId === node.id}
          onSelect={handleSelectNode}
          onHover={hoverNode}
        />
      ))}
    </group>
  );
}
