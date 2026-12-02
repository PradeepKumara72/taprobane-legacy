'use client';

import { OrbitControls } from '@react-three/drei';

export function CameraRig() {
  return (
    <OrbitControls
      autoRotate
      autoRotateSpeed={0.12}
      enableDamping
      dampingFactor={0.05}
      enableZoom={false}
      enablePan={false}
      rotateSpeed={0.35}
      minPolarAngle={0}
      maxPolarAngle={Math.PI}
    />
  );
}
