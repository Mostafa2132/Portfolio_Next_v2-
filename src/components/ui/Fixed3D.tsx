"use client";

import * as THREE from "three";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";

// DNA-like double helix rings orbiting the core
function HelixRing({ radius, speed, color, offset }: { radius: number; speed: number; color: string; offset: number }) {
  const ref = useRef<THREE.Group>(null);

  const lineObject = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle * 3) * 0.3;
      const z = Math.sin(angle) * radius;
      points.push(new THREE.Vector3(x, y, z));
    }
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 });
    return new THREE.Line(geometry, material);
  }, [radius, color]);

  const spherePoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 60; i++) {
      const angle = (i / 60) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle * 3) * 0.3;
      const z = Math.sin(angle) * radius;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return pts.filter((_, i) => i % 10 === 0);
  }, [radius]);

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * speed + offset;
      ref.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.5 + offset) * 0.3;
    }
  });

  return (
    <group ref={ref}>
      <primitive object={lineObject} />
      {spherePoints.map((pt, i) => (
        <mesh key={i} position={[pt.x, pt.y, pt.z]}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
        </mesh>
      ))}
    </group>
  );
}

function ScrollAnimatedMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock, viewport }) => {
    if (!groupRef.current || !coreRef.current || !outerRef.current || !innerRef.current) return;

    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(scrollY / maxScroll, 1) : 0;
    const t = clock.getElapsedTime();

    // Core rotations - each element spins differently
    coreRef.current.rotation.y = t * 0.8 + progress * Math.PI * 6;
    coreRef.current.rotation.x = t * 0.4 + progress * Math.PI * 3;

    outerRef.current.rotation.y = -t * 0.3 + progress * Math.PI * 4;
    outerRef.current.rotation.z = t * 0.5;

    innerRef.current.rotation.x = t * 1.2;
    innerRef.current.rotation.z = -t * 0.6 + progress * Math.PI * 2;

    // Smooth figure-8 path across the screen
    const pathX = Math.sin(progress * Math.PI * 4) * (viewport.width / 3.5);
    const pathY = Math.cos(progress * Math.PI * 2) * (viewport.height / 4) - progress * (viewport.height / 6);

    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, pathX, 0.04);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, pathY, 0.04);

    // Breathing scale with scroll
    const scale = 0.8 + Math.sin(progress * Math.PI * 8) * 0.3 + Math.sin(t * 2) * 0.05;
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, scale, 0.08));

    // Color shift based on scroll (emissive intensity pulses)
    const pulse = 0.5 + Math.sin(t * 3) * 0.3;
    (coreRef.current.material as THREE.MeshPhysicalMaterial).emissiveIntensity = pulse + progress * 2;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
        {/* Outer cage - dodecahedron wireframe */}
        <mesh ref={outerRef}>
          <dodecahedronGeometry args={[2, 0]} />
          <meshPhysicalMaterial
            color="#020817"
            emissive="#00F5FF"
            emissiveIntensity={0.3}
            roughness={0.1}
            metalness={1}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Middle shell - icosahedron with glass effect */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.3, 1]} />
          <meshPhysicalMaterial
            color="#0F0520"
            emissive="#7C3AED"
            emissiveIntensity={1}
            roughness={0.05}
            metalness={0.95}
            clearcoat={1}
            clearcoatRoughness={0.1}
            wireframe
          />
        </mesh>

        {/* Inner glowing core - octahedron */}
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshPhysicalMaterial
            color="#1E0A3C"
            emissive="#FF0080"
            emissiveIntensity={2}
            roughness={0.1}
            metalness={1}
            clearcoat={1}
          />
        </mesh>

        {/* Energy core - tiny bright sphere */}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>

        {/* Orbital helix rings */}
        <HelixRing radius={1.7} speed={0.6} color="#00F5FF" offset={0} />
        <HelixRing radius={1.9} speed={-0.4} color="#7C3AED" offset={Math.PI / 3} />
        <HelixRing radius={2.1} speed={0.3} color="#FF0080" offset={Math.PI * 2 / 3} />
      </Float>
    </group>
  );
}

export function Fixed3D() {
  return (
    <div
      className="hidden md:block z-30 fixed inset-0 opacity-80 w-full h-full mix-blend-screen"
      style={{ pointerEvents: "none" }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        style={{ pointerEvents: "none" }}
        eventPrefix="client"
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00F5FF" />
        <pointLight position={[-10, -10, -5]} intensity={1.5} color="#7C3AED" />
        <pointLight position={[0, 10, 0]} intensity={1} color="#FF0080" />
        <Environment preset="night" />

        <ScrollAnimatedMesh />
        <Sparkles count={100} scale={18} size={2.5} speed={0.3} opacity={0.25} color="#00F5FF" />
        <Sparkles count={60} scale={15} size={1.5} speed={0.2} opacity={0.15} color="#FF0080" />
      </Canvas>
    </div>
  );
}