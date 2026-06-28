"use client";

import { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, OrbitControls } from "@react-three/drei";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<HTMLDivElement>(null);

  const experiences = [
    {
      role: "Front-End Developer Intern",
      company: "Elevvo Pathways | Remote",
      period: "Sep 2025 - Oct 2025",
      desc: "Built responsive, accessible interfaces using HTML, Tailwind CSS, and JavaScript. Enhanced skills in clean code principles.",
    },
    {
      role: "Front-End Developer Trainee / Freelance",
      company: "Route | Remote",
      period: "Jan 2024 - May 2024",
      desc: "Integrated REST APIs into SPAs, enhanced UI/UX across reusable components, and optimized performance.",
    },
  ];



  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline items reveal
      gsap.fromTo(
        ".timeline-item",
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 md:py-24 lg:py-28 bg-background border-b border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/3 bottom-10 w-48 md:w-96 h-48 md:h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Timeline Section */}
          <div className="lg:col-span-1">
            <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
              Professional Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-8 md:mb-12">
              Work Experience
            </h2>

            <div className="relative border-l border-white/10 pl-5 md:pl-6 space-y-8 md:space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item relative">
                  {/* Timeline point */}
                  <span className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background" />
                  
                  <span className="text-xs font-mono text-primary/70">{exp.period}</span>
                  <h3 className="text-xl font-heading font-bold text-foreground mt-1">{exp.role}</h3>
                  <h4 className="text-sm font-mono text-muted mb-4">{exp.company}</h4>
                  <p className="text-sm font-sans text-muted leading-relaxed max-w-2xl">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Visual Section */}
          <div className="hidden lg:flex flex-col justify-center items-center h-[500px]">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1.5} color="#00F5FF" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#7C3AED" />
              <Float speed={2.5} rotationIntensity={1.5} floatIntensity={2}>
                <Icosahedron args={[1.5, 0]}>
                  <meshStandardMaterial color="#00F5FF" wireframe />
                </Icosahedron>
                <Icosahedron args={[1, 1]}>
                  <meshStandardMaterial color="#7C3AED" opacity={0.5} transparent />
                </Icosahedron>
              </Float>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
