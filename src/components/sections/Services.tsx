"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Terminal, Cpu, Layout, Layers, ShieldCheck, Zap } from "lucide-react";

export function Services() {
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      icon: <Layout className="text-primary" size={32} />,
      title: "Frontend Development",
      desc: "Pixel-perfect implementations using modern HTML, CSS, JavaScript, and TypeScript.",
    },
    {
      icon: <Layers className="text-secondary" size={32} />,
      title: "React & Next.js Systems",
      desc: "Complex Single Page Applications and SSR sites optimized for performance and SEO.",
    },
    {
      icon: <Zap className="text-accent" size={32} />,
      title: "Performance Optimization",
      desc: "Speed audits, bundle reduction, lazy loading, and asset tuning to reach 95+ score.",
    },
    {
      icon: <Cpu className="text-primary" size={32} />,
      title: "UI Implementation",
      desc: "Stunning layout conversions based on Figma, Spline, and advanced creative prototypes.",
    },
    {
      icon: <Terminal className="text-secondary" size={32} />,
      title: "Dashboard & CMS Systems",
      desc: "Full management platforms with robust forms, state machines, and API integrations.",
    },
    {
      icon: <ShieldCheck className="text-accent" size={32} />,
      title: "Security & Clean Code",
      desc: "Highly-maintainable clean-code foundations using TypeScript and modern linting rules.",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { opacity: 0, scale: 0.95, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
        }
      );
    }, cardsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="py-16 md:py-24 lg:py-28 bg-background relative overflow-hidden border-b border-white/5">
      {/* Background radial glow */}
      <div className="absolute left-10 top-1/2 w-64 md:w-[500px] h-64 md:h-[500px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-12 md:mb-16 text-center">
          <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
            Custom Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground">
            Professional Services
          </h2>
          <p className="text-muted font-sans mt-2 text-sm md:text-base max-w-xl mx-auto px-2">
            Leveraging cutting-edge frontend methodologies to solve biological, digital, and commercial challenges.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card bg-white/5 border border-white/10 hover:border-secondary/40 rounded-xl md:rounded-2xl p-5 md:p-8 backdrop-blur-sm transition-colors duration-300 relative overflow-hidden group"
              data-cursor-text="SERVICE"
            >
              {/* Top border highlight glow */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-heading font-bold mb-4 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted font-sans text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
