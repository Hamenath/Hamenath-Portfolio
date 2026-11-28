'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import type * as THREE from 'three';

function RotatingIcosahedron({ paused }: { paused: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (paused || !meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.18;
    meshRef.current.rotation.y += delta * 0.28;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.65, 1]} />
      <meshStandardMaterial
        color="#34d399"
        wireframe
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}

export default function HeroScene() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (shouldReduceMotion) {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center"
      >
        <div className="w-48 h-48 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/5" />
      </div>
    );
  }

  return (
    <div ref={containerRef} aria-hidden="true" className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        frameloop={isVisible ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.2} color="#34d399" />
        <RotatingIcosahedron paused={!isVisible} />
      </Canvas>
    </div>
  );
}
