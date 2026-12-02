"use client";

import React from "react";
import { Canvas } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { CameraRig } from "@/components/canvas/CameraRig";

// 360 Panorama Sphere Component
function PanoramaSphere() {
  const texture = useTexture("/textures/forest_360.jpg");
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh>
      {/* 500 ඒකක අරය සහිත ගෝලය, ඇතුළත බැලීමට BackSide යොදමු */}
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

export function Scene() {
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <Canvas
        camera={{ position: [0, 0, 0.1], fov: 75, near: 0.1, far: 2000 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <React.Suspense fallback={null}>
          <PanoramaSphere />
        </React.Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}

// Preload the texture into Drei cache so it renders immediately
useTexture.preload("/textures/forest_360.jpg");