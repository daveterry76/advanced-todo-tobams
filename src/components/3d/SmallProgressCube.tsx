"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface SmallProgressCubeProps {
  progress: number;
}

function Cube({ progress }: SmallProgressCubeProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [isHovered, setIsHovered] = React.useState(false);

  // Color based on progress (0-10 scale)
  let color: number;
  if (progress === 10) {
    color = 0x10b981; // Green - complete
  } else if (progress >= 5) {
    color = 0xf59e0b; // Orange - good progress
  } else if (progress > 0) {
    color = 0xef4444; // Red - some progress
  } else {
    color = 0x6b7280; // Gray - no progress
  }

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.005;
      // Gentle scale on hover
      const targetScale = isHovered ? 1.1 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
    }
  });

  return (
    <mesh
      ref={meshRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
    </mesh>
  );
}

export function SmallProgressCube({ progress }: SmallProgressCubeProps) {
  return (
    <div style={{ width: 40, height: 40 }} className="cursor-pointer">
      <Canvas camera={{ position: [0, 0, 2], fov: 75 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[1, 1, 1]} intensity={0.8} />
        <Cube progress={progress} />
      </Canvas>
    </div>
  );
}
