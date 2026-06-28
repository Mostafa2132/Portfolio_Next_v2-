"use client";

import * as THREE from "three";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Text, Stars, Float } from "@react-three/drei";
import { useEffect, useRef } from "react";

import ScrollTrigger from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

// ── 3D Galaxy ──────────────────────────────────────────────────────────────

const ORBIT_SKILLS = [
  "React.js", "Next.js", "TypeScript", "Tailwind CSS",
  "Redux Toolkit", "TanStack Query", "Context API",
  "Framer Motion", "HTML5", "CSS3", "JavaScript",
  "Formik", "Yup", "Git", "GitHub",
] as const;

function SkillOrbit({ name, index, total }: { name: string; index: number; total: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const phi = Math.acos(-1 + (2 * index) / total);
  const theta = Math.sqrt(total * Math.PI) * phi;
  const radius = 4.5;
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
  const z = radius * Math.cos(phi);

  useFrame(({ clock, camera }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * 0.08;
    groupRef.current.position.set(
      x * Math.cos(t) - z * Math.sin(t),
      y + Math.sin(t * 1.3 + index) * 0.3,
      x * Math.sin(t) + z * Math.cos(t),
    );
    groupRef.current.lookAt(camera.position);
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Text fontSize={0.35} color="#00F5FF" anchorX="center" anchorY="middle">
          {name}
        </Text>
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[name.length * 0.22 + 0.3, 0.5]} />
          <meshBasicMaterial color="#00F5FF" transparent opacity={0.06} />
        </mesh>
      </Float>
    </group>
  );
}

function Galaxy() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (groupRef.current) groupRef.current.rotation.y = clock.getElapsedTime() * 0.04;
  });

  return (
    <group ref={groupRef}>
      <Stars radius={15} depth={50} count={4000} factor={4} saturation={0} fade speed={1.5} />
      {/* Center abstract core */}
      <Float speed={4} rotationIntensity={2} floatIntensity={2}>
        <mesh>
          <torusKnotGeometry args={[0.6, 0.15, 128, 16]} />
          <meshStandardMaterial color="#00F5FF" wireframe />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.4, 1]} />
          <meshStandardMaterial color="#7C3AED" wireframe={false} opacity={0.8} transparent />
        </mesh>
      </Float>
      {ORBIT_SKILLS.map((s, i) => (
        <SkillOrbit key={s} name={s!} index={i} total={ORBIT_SKILLS.length} />
      ))}
    </group>
  );
}

// ── Skills Grid ──────────────────────────────────────────────────────────────

const SKILL_CATEGORIES = [
  {
    label: "Frontend Core",
    color: "#00F5FF",
    skills: [
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript ES6+", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "React.js", level: 90 },
      { name: "Next.js (App Router)", level: 88 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    label: "State & Data",
    color: "#FF0080",
    skills: [
      { name: "Redux Toolkit", level: 85 },
      { name: "Context API", level: 90 },
      { name: "TanStack Query", level: 82 },
      { name: "Axios & REST APIs", level: 95 },
      { name: "Formik & Yup", level: 88 },
    ],
  },
  {
    label: "Styling & UI Tools",
    color: "#7C3AED",
    skills: [
      { name: "Framer Motion", level: 80 },
      { name: "Bootstrap & PrimeUI", level: 85 },
      { name: "Swiper", level: 90 },
      { name: "Chart.js", level: 75 },
    ],
  },
];

// Infinite marquee tech tags
const TECH_TAGS = [
  "HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", 
  "Redux Toolkit", "Context API", "jQuery", "Framer Motion", 
  "Tailwind CSS", "Bootstrap", "PrimeUI", "Swiper",
  "REST APIs", "Axios", "TanStack Query", "Formik", "Yup",
  "Clerk Authentication", "JWT",
  "Git", "GitHub", "Vercel", "Netlify", "ESLint",
];

export function SkillsGalaxy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate progress bars on scroll
      const bars = document.querySelectorAll(".skill-bar-fill");
      bars.forEach((bar) => {
        const target = bar.getAttribute("data-level") || "0";
        gsap.fromTo(
          bar,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: barsRef.current,
              start: "top 80%",
            },
          }
        );
      });

      // Animate category cards
      gsap.fromTo(
        ".skill-category",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: barsRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      {/* ── Section 1: 3D Galaxy ── */}
      <section className="relative flex flex-col justify-center items-center bg-background w-full min-h-[70vh] md:min-h-screen overflow-hidden">
        {/* Grid bg */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

        <div className="top-20 md:top-16 z-10 absolute px-4 text-center">
          <span className="block mb-2 md:mb-3 font-mono text-primary text-xs uppercase tracking-widest">
            Interactive 3D Constellation
          </span>
          <h2 className="font-heading font-bold text-foreground text-3xl sm:text-4xl md:text-6xl">
            Skills Universe
          </h2>
          <p className="mx-auto mt-2 max-w-sm font-sans text-muted text-xs md:text-sm">
            Drag to rotate · Scroll to zoom
          </p>
        </div>

        <div className="w-full h-[50vh] md:h-[75vh] cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 0, 9], fov: 60 }}>
            <ambientLight intensity={0.3} />
            <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F5FF" />
            <pointLight position={[-10, -10, -10]} intensity={0.8} color="#7C3AED" />
            <pointLight position={[0, 0, 0]} intensity={2} color="#FF0080" distance={10} />
            <Galaxy />
            <OrbitControls enableZoom enablePan={false} maxDistance={14} minDistance={6} autoRotate={false} />
          </Canvas>
        </div>
      </section>

      {/* ── Section 2: Categorized Skills Grid ── */}
      <section ref={barsRef} className="relative bg-background py-16 md:py-24 lg:py-28 border-white/5 border-t overflow-hidden">
        <div className="top-1/4 right-0 absolute bg-primary/5 blur-[120px] rounded-full w-48 md:w-96 h-48 md:h-96 pointer-events-none" />

        <div className="mx-auto px-4 sm:px-6 container">
          <div className="mb-10 md:mb-16 text-center">
            <span className="block mb-2 md:mb-3 font-mono text-primary text-xs uppercase tracking-widest">
              Proficiency Overview
            </span>
            <h2 className="font-heading font-bold text-foreground text-3xl sm:text-4xl md:text-6xl">
              Technical Expertise
            </h2>
          </div>

          <div className="gap-4 md:gap-8 grid grid-cols-1 md:grid-cols-2 mb-12 md:mb-20">
            {SKILL_CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className="bg-white/5 backdrop-blur-sm p-5 md:p-8 border border-white/10 rounded-xl md:rounded-2xl skill-category"
                style={{ borderTopColor: cat.color, borderTopWidth: 2 }}
              >
                <h3 className="mb-6 font-heading font-bold text-lg" style={{ color: cat.color }}>
                  {cat.label}
                </h3>
                <div className="space-y-5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-mono text-foreground text-sm">{skill.name}</span>
                        <span className="font-mono text-xs" style={{ color: cat.color }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="bg-white/10 rounded-full w-full h-1.5 overflow-hidden">
                        <div
                          className="rounded-full h-full skill-bar-fill"
                          data-level={skill.level}
                          style={{ backgroundColor: cat.color, width: "0%" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ── Infinite Marquee Tech Wall ── */}
          <div className="-mx-4 sm:-mx-6 px-4 sm:px-6 py-4 md:py-5 border-white/10 border-y overflow-hidden">
            <div className="flex gap-6 whitespace-nowrap animate-[marquee_30s_linear_infinite]">
              {[...TECH_TAGS, ...TECH_TAGS].map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-2 border border-white/10 hover:border-primary rounded-full font-mono text-muted hover:text-primary text-xs transition-colors shrink-0"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


