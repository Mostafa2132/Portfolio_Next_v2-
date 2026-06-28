"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    document.body.style.cursor = "none";

    const xTo = gsap.quickTo(cursorRef.current, "x", {
      duration: 0.3,
      ease: "power3",
    });
    const yTo = gsap.quickTo(cursorRef.current, "y", {
      duration: 0.3,
      ease: "power3",
    });

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    const interactiveElements = document.querySelectorAll(
      "a, button, input, textarea, [data-cursor]"
    );

    const onEnter = (e: Event) => {
      setIsHovered(true);
      const target = e.currentTarget as HTMLElement;
      const text = target.getAttribute("data-cursor-text");
      if (text) setCursorText(text);
    };
    const onLeave = () => {
      setIsHovered(false);
      setCursorText("");
    };

    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.body.style.cursor = "auto";
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 hidden md:flex"
      animate={{
        width: isHovered ? (cursorText ? 80 : 40) : 16,
        height: isHovered ? (cursorText ? 80 : 40) : 16,
        backgroundColor: isHovered ? "#FFFFFF" : "#00F5FF",
        mixBlendMode: isHovered ? "normal" : "difference",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {cursorText && (
        <span className="text-black text-xs font-bold font-mono text-center tracking-widest">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
