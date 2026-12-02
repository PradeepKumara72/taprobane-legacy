'use client';

import { useFrame } from '@react-three/fiber';
import { Vector3 } from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const dummyVector = new Vector3();
const lookAtVector = new Vector3();

export interface CameraRigProps {
  damping?: number;
  mouseInfluence?: number;
}

export function CameraRig({ damping = 0.05, mouseInfluence = 0.4 }: CameraRigProps) {
  const targetPosition = usePortfolioStore((s) => s.targetPosition);
  const targetLookAt = usePortfolioStore((s) => s.targetLookAt);

  useFrame((state) => {
    // 1. Mouse Parallax Offset
    const { x, y } = state.pointer;
    const offsetX = x * mouseInfluence;
    const offsetY = y * mouseInfluence;

    // 2. Smooth Vector Lerping
    dummyVector.set(
      targetPosition[0] + offsetX,
      targetPosition[1] + offsetY,
      targetPosition[2]
    );
    state.camera.position.lerp(dummyVector, damping);

    // 3. Smooth LookAt Lerping
    lookAtVector.lerp(
      dummyVector.set(targetLookAt[0], targetLookAt[1], targetLookAt[2]),
      damping
    );
    state.camera.lookAt(lookAtVector);
  });

  return null;
}
