import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Lantern() {
  const r = useRef<THREE.Group>(null);

  useFrame((s) => {
    if (!r.current) return;
    r.current.rotation.y += 0.002;
    r.current.position.y = Math.sin(s.clock.elapsedTime * 0.8) * 0.06;
  });

  return (
    <group ref={r} scale={1.3} position={[0, -0.6, 0]}>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.05, 16]} />
        <meshStandardMaterial color="#4a3b2c" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Body Frame */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.6, 8]} />
        <meshStandardMaterial color="#8a5a22" emissive="#4a3010" wireframe />
      </mesh>
      {/* Inner Light Core */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.4, 16]} />
        <meshStandardMaterial color="#ffcc33" emissive="#fb923c" emissiveIntensity={2} />
      </mesh>
      {/* Top Cap */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.02, 0.15, 0.1, 16]} />
        <meshStandardMaterial color="#4a3b2c" metalness={0.8} roughness={0.2} />
      </mesh>
    </group>
  );
}

function EmberOrb() {
  const r = useRef<THREE.Mesh>(null);

  useFrame((s) => {
    if (!r.current) return;
    const t = s.clock.elapsedTime;
    r.current.scale.setScalar(1 + Math.sin(t * 2) * 0.04);
    r.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={r} position={[0, 0.8, -1.2]}>
      <sphereGeometry args={[0.24, 32, 32]} />
      <meshStandardMaterial
        color="#c89b55"
        emissive="#8a5a22"
        emissiveIntensity={1.6}
        roughness={0.4}
        metalness={0.1}
      />
    </mesh>
  );
}

export default function GothicLoaderScene() {
  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-[28px] border border-[#6f5a3a]/30 bg-[radial-gradient(circle_at_center,#1c1715_0%,#0e0b0b_70%)] my-12">
      <Canvas camera={{ position: [0, 0.7, 4.2], fov: 42 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[2, 3, 2]} intensity={1.3} color="#f0d2a2" />
        <pointLight position={[0, 1.1, 1]} intensity={8} color="#b7772e" />
        <Suspense fallback={null}>
          <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.22}>
            {/* Lazy rendering for when lantern.glb exists */}
            <Lantern />
          </Float>
          <EmberOrb />
          <Environment preset="night" />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0d0a0a] to-transparent" />

      <div className="absolute left-1/2 top-6 -translate-x-1/2 text-center w-full">
        <p className="text-[11px] uppercase tracking-[0.4em] text-[#b6905d]">
          Archive Awakens
        </p>
        <p className="mt-2 text-sm text-[#eadfc9] font-serif">
          Loading the gothic portfolio experience...
        </p>
      </div>
    </div>
  );
}
