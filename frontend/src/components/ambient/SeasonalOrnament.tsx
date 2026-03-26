import React, { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useIntersect, Float, MeshDistortMaterial } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';
import * as THREE from 'three';

function Ornament() {
  const { season } = useTheme();
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Seasonal properties
  const color = season === 'autumn' ? '#d97736' : '#93c5fd';
  const distort = season === 'autumn' ? 0.4 : 0.2;
  
  const timeRef = useRef(0);
  useFrame((_state, delta) => {
    if (meshRef.current) {
      timeRef.current += delta;
      meshRef.current.rotation.x = timeRef.current * 0.5;
      meshRef.current.rotation.y = timeRef.current * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 16]} />
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={distort}
          radius={1}
        />
      </mesh>
    </Float>
  );
}

export default function SeasonalOrnament() {
  const [visible, setVisible] = useState(false);
  const containerRef = useIntersect((isVisible) => setVisible(isVisible));

  return (
    <div 
      ref={containerRef as any} 
      className="w-full h-64 relative flex items-center justify-center overflow-hidden rounded-3xl border border-walnut/20 bg-panel/10 mb-12 shadow-inner"
    >
      <div className="absolute top-2 left-6 text-[10px] uppercase tracking-widest text-bronze/40 font-serif">
        Archival Accent No. 12
      </div>
      
      {visible ? (
        <Canvas camera={{ position: [0, 0, 4], fov: 45 }} dpr={[1, 2]}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <Suspense fallback={null}>
            <Ornament />
          </Suspense>
        </Canvas>
      ) : (
        <div className="text-bronze/20 text-xs font-serif italic animate-pulse">
          Engaging Ornaments...
        </div>
      )}
    </div>
  );
}
