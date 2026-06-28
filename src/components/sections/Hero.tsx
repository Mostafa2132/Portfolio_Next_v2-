"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import gsap from "gsap";

function randomInSphere(numPoints: number, radius: number): Float32Array {
  const points = new Float32Array(numPoints * 3);
  for (let i = 0; i < numPoints; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = radius * Math.cbrt(Math.random());
    points[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    points[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    points[i * 3 + 2] = r * Math.cos(phi);
  }
  return points;
}

function ParticleBackground() {
  const ref = useRef<any>(null);
  const [sphere] = useState(() => randomInSphere(5000, 1.5));

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00F5FF"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // SplitText and stagger effects (standard CSS/DOM masking)
      const tl = gsap.timeline({ delay: 0.5 });
      
      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
      )
      .fromTo(
        subtitleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(
        buttonsRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100svh] h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* 3D background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 1] }}>
          <ambientLight intensity={0.5} />
          <ParticleBackground />
        </Canvas>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 z-20 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 md:px-4 py-1.5 rounded-full mb-6 md:mb-8 backdrop-blur-sm animate-pulse">
          <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
          <span className="text-[10px] md:text-xs font-mono text-muted tracking-widest uppercase">Available for projects</span>
        </div>

        <h1
          ref={titleRef}
          className="text-[2rem] leading-tight sm:text-5xl md:text-7xl lg:text-8xl font-heading font-black tracking-tight mb-4 md:mb-6 max-w-5xl"
        >
          Building Modern <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
            Digital Experiences
          </span> <br />
          That People Love.
        </h1>

        <p
          ref={subtitleRef}
          className="text-base sm:text-lg md:text-2xl text-muted font-sans max-w-2xl mb-8 md:mb-12 px-2"
        >
          Mostafa Mohamed Ebrahem — Frontend Engineer & React Specialist dedicated to creating sleek, interactive interfaces.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto px-4 sm:px-0">
          <a
            href="#work"
            className="bg-primary text-background font-sans font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full hover:scale-105 transition-transform text-sm md:text-base text-center"
            data-cursor-text="VIEW"
          >
            View Projects
          </a>
          <a
            href="/Mostafa_Mohamed_CV_ATS.pdf"
            target="_blank"
            className="bg-white text-background font-sans font-semibold px-6 md:px-8 py-3 md:py-4 rounded-full hover:scale-105 transition-transform text-sm md:text-base text-center"
            data-cursor-text="CV"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="bg-white/5 border border-white/10 text-foreground font-sans px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-white/10 transition-colors text-sm md:text-base text-center"
            data-cursor-text="HELLO"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-20 pointer-events-none">
        <span className="text-xs font-mono tracking-widest uppercase text-muted">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}
