"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 150;
const SPREAD = 20;
const SPEED = 0.008;

function Particles() {
  const geoRef = useRef<THREE.BufferGeometry>(null);

  const positions = useMemo<Float32Array>(() => {
    const arr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * SPREAD;
      arr[i * 3 + 1] = (Math.random() - 0.5) * SPREAD;
      arr[i * 3 + 2] = (Math.random() - 0.5) * SPREAD;
    }
    return arr;
  }, []);

  const velocities = useRef<Float32Array>(
    (() => {
      const arr = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        arr[i * 3]     = (Math.random() - 0.5) * SPEED;
        arr[i * 3 + 1] = (Math.random() - 0.5) * SPEED;
        arr[i * 3 + 2] = (Math.random() - 0.5) * SPEED;
      }
      return arr;
    })()
  );

  useFrame(() => {
    const geo = geoRef.current;
    if (!geo) return;
    const pos = positions;
    const vel = velocities.current;
    const half = SPREAD / 2;
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3]     += vel[i * 3];
      pos[i * 3 + 1] += vel[i * 3 + 1];
      pos[i * 3 + 2] += vel[i * 3 + 2];
      if (pos[i * 3]     >  half) pos[i * 3]     = -half;
      if (pos[i * 3]     < -half) pos[i * 3]     =  half;
      if (pos[i * 3 + 1] >  half) pos[i * 3 + 1] = -half;
      if (pos[i * 3 + 1] < -half) pos[i * 3 + 1] =  half;
      if (pos[i * 3 + 2] >  half) pos[i * 3 + 2] = -half;
      if (pos[i * 3 + 2] < -half) pos[i * 3 + 2] =  half;
    }
    geo.attributes["position"].needsUpdate = true;
  });

  return (
    <points>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#00ff41"
        size={0.08}
        transparent
        opacity={0.1}
        sizeAttenuation
      />
    </points>
  );
}

export default function ParticleBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        frameloop="always"
        dpr={[1, 2]}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
