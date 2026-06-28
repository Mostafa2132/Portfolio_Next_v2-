"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

export function LoadingSequence({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setIsVisible(false);
          setTimeout(onComplete, 500); // Allow exit animation to finish
        },
      });

      // 1. M logo appears
      tl.fromTo(
        logoRef.current,
        { scale: 0, opacity: 0, rotation: -90 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: "expo.out" }
      )
      // 2. MME monogram forms
      .to(logoRef.current, {
        scale: 1.5,
        duration: 0.8,
        ease: "power2.inOut",
      }, "+=0.2")
      // 3. Name reveal
      .fromTo(
        textRef.current,
        { y: 50, opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        { y: 0, opacity: 1, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", duration: 1, ease: "power4.out" },
        "-=0.5"
      )
      // Loading progress line
      .fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: "power2.inOut", transformOrigin: "left center" },
        "-=1"
      )
      // 4. Camera zoom transition out
      .to(containerRef.current, {
        scale: 3,
        opacity: 0,
        filter: "blur(20px)",
        duration: 1,
        ease: "power4.inOut",
      }, "+=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
          <div ref={containerRef} className="flex flex-col items-center">
            {/* Logo placeholder - MME Monogram */}
            <div
              ref={logoRef}
              className="text-primary font-heading text-6xl md:text-8xl font-bold tracking-tighter mb-8"
            >
              MME
            </div>
            
            {/* Name */}
            <h1
              ref={textRef}
              className="text-foreground font-sans text-xl md:text-3xl font-light tracking-widest uppercase"
            >
              Mostafa Mohamed Ebrahem
            </h1>

            {/* Progress Bar */}
            <div className="w-48 h-[1px] bg-white/20 mt-8 overflow-hidden">
              <div ref={progressRef} className="w-full h-full bg-primary" />
            </div>
          </div>
          
          {/* Noise overlay */}
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('/noise.png')] mix-blend-overlay" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
