import React, { useRef, useMemo, Suspense, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

function Dust() {
  const { season, reducedMotion } = useTheme();
  const ref = useRef<THREE.Points>(null);
  
  // Device-aware particle count
  const particleCount = useMemo(() => {
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
    if (isMobile) return 80;
    if (isTablet) return 150;
    return 300;
  }, []);

  const positions = useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20; 
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20; 
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; 
    }
    return arr;
  }, [particleCount]);

  const color = season === 'autumn' ? '#d97736' : '#efe4cf';

  const timeRef = useRef(0);
  useFrame((_state, delta) => {
    if (ref.current) {
      const speedMultiplier = reducedMotion ? 0.05 : 0.8;
      timeRef.current += delta * speedMultiplier;
      ref.current.rotation.x -= (delta * speedMultiplier) / 40;
      ref.current.rotation.y -= (delta * speedMultiplier) / 50;
      ref.current.position.y = Math.sin(timeRef.current * 0.2) * 0.15;
    }
  });

  const geomRef = useRef<THREE.BufferGeometry>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);

  useEffect(() => {
    return () => {
      geomRef.current?.dispose();
      matRef.current?.dispose();
    };
  }, []);

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          ref={matRef}
          transparent
          color={color}
          size={window.innerWidth < 768 ? 0.04 : 0.03}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.2}
        />
      </Points>
    </group>
  );
}

export default function AmbientCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // On very small mobile devices in battery saver/low motion, we can opt-out of WebGL entirely
  if (isMobile && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 60 }} 
        dpr={[1, 1.5]}
        gl={{ 
          antialias: false, 
          powerPreference: "low-power",
          alpha: true 
        }}
      >
        <Suspense fallback={null}>
          <Dust />
        </Suspense>
      </Canvas>
    </div>
  );
}
