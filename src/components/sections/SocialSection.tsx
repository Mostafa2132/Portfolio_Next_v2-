"use client";

import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef } from "react";

import { Mail } from "lucide-react";
import gsap from "gsap";

interface SocialLink {
  icon: React.ReactNode;
  label: string;
  href: string;
  color: string;
  glowColor: string;
}

export function SocialSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const socialLinks: SocialLink[] = [
    {
      icon: <FaGithub size={28} />,
      label: "GITHUB",
      href: "https://github.com/Mostafa2132",
      color: "#00F5FF",
      glowColor: "rgba(0, 245, 255, 0.5)",
    },
    {
      icon: <FaLinkedin size={28} />,
      label: "LINKEDIN",
      href: "https://www.linkedin.com/in/mostafa-m-ebrahem-81120a288/",
      color: "#7C3AED",
      glowColor: "rgba(124, 58, 237, 0.5)",
    },
    {
      icon: <Mail size={28} />,
      label: "EMAIL",
      href: "mailto:12m0stafa7@gmail.com",
      color: "#FF0080",
      glowColor: "rgba(255, 0, 128, 0.5)",
    },
    {
      icon: <FaWhatsapp size={28} />,
      label: "WHATSAPP",
      href: "https://wa.me/+201091320767",
      color: "#00F5FF",
      glowColor: "rgba(0, 245, 255, 0.5)",
    },
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    // Kill previous timeline
    if (tlRef.current) tlRef.current.kill();

    // Initial state - items start from center, invisible
    gsap.set(itemsRef.current, {
      opacity: 0,
      scale: 0,
      x: 0,
      y: 0,
    });

    // Create timeline
    const tl = gsap.timeline();
    tlRef.current = tl;

    // Stagger animation - items fly out from center in circular pattern
    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      const angle = (index / itemsRef.current.length) * Math.PI * 2;
      const distance = 120;
      const startX = Math.cos(angle) * distance;
      const startY = Math.sin(angle) * distance;

      tl.to(
        item,
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        0.1 * index
      );

      // Add subtle floating animation
      gsap.to(item, {
        y: Math.sin(index) * 8,
        duration: 3 + index * 0.3,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    // Hover handler
    const handleHoverEnter = (e: MouseEvent, color: string, glowColor: string) => {
      const target = e.currentTarget as HTMLDivElement;

      gsap.to(target, {
        scale: 1.35,
        duration: 0.35,
        ease: "back.out(2)",
      });

      gsap.to(target.querySelector(".icon-wrapper"), {
        color: color,
        textShadow: `0 0 20px ${glowColor}, 0 0 40px ${glowColor}`,
        duration: 0.35,
      });

      gsap.to(target.querySelector(".glow-ring"), {
        opacity: 1,
        scale: 1.2,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    const handleHoverLeave = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLDivElement;

      gsap.to(target, {
        scale: 1,
        duration: 0.45,
        ease: "elastic.out(1.1, 0.6)",
      });

      gsap.to(target.querySelector(".icon-wrapper"), {
        color: "#FFFFFF",
        textShadow: "0 0 8px rgba(255,255,255,0.6)",
        duration: 0.45,
      });

      gsap.to(target.querySelector(".glow-ring"), {
        opacity: 0.4,
        scale: 1,
        duration: 0.45,
      });
    };

    itemsRef.current.forEach((item, index) => {
      if (!item) return;
      const link = socialLinks[index];

      item.addEventListener("mouseenter", (e) =>
        handleHoverEnter(e, link.color, link.glowColor)
      );
      item.addEventListener("mouseleave", handleHoverLeave);
    });

    return () => {
      itemsRef.current.forEach((item, index) => {
        if (!item) return;
        item.removeEventListener("mouseenter", (e) =>
          handleHoverEnter(e, socialLinks[index].color, socialLinks[index].glowColor)
        );
        item.removeEventListener("mouseleave", handleHoverLeave);
      });
      if (tlRef.current) tlRef.current.kill();
    };
  }, []);

  return (
    <section className="relative px-4 py-20 md:py-32 overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 245, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 245, 255, 0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="z-10 relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 mb-4 font-bold text-transparent text-4xl md:text-5xl">
            Let's Connect
          </h2>
          <p className="mx-auto max-w-2xl text-gray-300 text-lg">
            Reach out and let's create something extraordinary together
          </p>
        </div>

        {/* Social Icons Container */}
        <div
          ref={containerRef}
          className="flex flex-wrap justify-center gap-8 md:gap-12"
        >
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target={social.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="group relative cursor-pointer"
            >
              {/* Outer glowing ring */}
              <div
                className="absolute inset-0 opacity-40 rounded-full glow-ring scale-100 transition-all"
                style={{
                  boxShadow: `0 0 0 1px ${social.color}, 0 0 30px ${social.glowColor}, inset 0 0 20px ${social.glowColor}`,
                  width: "80px",
                  height: "80px",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />

              {/* Icon wrapper */}
              <div
                className="z-10 relative flex justify-center items-center bg-gradient-to-br from-slate-900 to-slate-800 border border-gray-700 rounded-full w-20 h-20 transition-all icon-wrapper"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 0 8px rgba(255,255,255,0.6)",
                }}
              >
                {social.icon}
              </div>

              {/* Label that appears on hover */}
              <div className="-bottom-12 left-1/2 absolute opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity -translate-x-1/2 duration-300 transform">
                <span className="drop-shadow-lg font-mono font-bold text-cyan-400 text-xs tracking-widest">
                  {social.label}
                </span>
              </div>

              {/* Animated border on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 border-2 border-transparent rounded-full transition-opacity duration-300" />
            </a>
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="flex justify-center mt-20 md:mt-28">
          <div className="bg-gradient-to-r from-transparent via-cyan-400 to-transparent w-24 h-px" />
        </div>
      </div>
    </section>
  );
}