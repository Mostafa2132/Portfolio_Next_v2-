"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  {
    year: "2022",
    title: "The Spark",
    desc: "Discovered the magic of code and started learning HTML & CSS, building my very first static layouts.",
  },
  {
    year: "2023",
    title: "Interactive Web",
    desc: "Mastered JavaScript, advanced layout models, and building fully responsive user interfaces.",
  },
  {
    year: "2024",
    title: "The React Universe",
    desc: "Specialized in the React ecosystem, state management libraries (Redux, Zustand), and SPA architectures.",
  },
  {
    year: "2025",
    title: "Production Projects",
    desc: "Built complex web platforms, dynamic APIs, and started integrating state-of-the-art animations into customer experiences.",
  },
  {
    year: "2026",
    title: "Present Day",
    desc: "Building highly interactive, next-level, robust digital architectures to redefine client experiences.",
  },
];

function TimelinePanel({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  return (
    <div className="relative">
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-48 md:w-96 h-48 md:h-96 bg-secondary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-3xl relative">
        <span className="text-primary font-mono text-xs tracking-widest uppercase mb-3 md:mb-4 block">
          0{index + 1} / STORY TIMELINE
        </span>
        <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-[12rem] font-heading font-black text-white/5 leading-none mb-3 md:mb-4">
          {event.year}
        </h2>
        <h3 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold text-foreground mb-4 md:mb-6">
          {event.title}
        </h3>
        <p className="text-base md:text-xl text-muted leading-relaxed font-sans max-w-2xl">
          {event.desc}
        </p>
      </div>
    </div>
  );
}

export function IntroStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const container = containerRef.current;
    if (!container) return;

    const pin = gsap.fromTo(
      container,
      { x: 0 },
      {
        x: () => -(container.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${container.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      pin.scrollTrigger?.kill();
    };
  }, [isDesktop]);

  if (!isDesktop) {
    return (
      <section id="about" className="bg-background border-t border-b border-white/5 py-16 px-4 sm:px-6">
        <div className="container mx-auto">
          <span className="text-primary font-mono text-xs tracking-widest uppercase mb-3 block">
            My Journey
          </span>
          <h2 className="text-3xl font-heading font-bold text-foreground mb-10">
            Story Timeline
          </h2>
          <div className="space-y-12 border-l border-white/10 pl-6">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative">
                <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-primary border-4 border-background" />
                <TimelinePanel event={event} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={triggerRef} id="about" className="overflow-hidden bg-background border-t border-b border-white/5">
      <div
        ref={containerRef}
        className="flex h-screen items-center"
        style={{ width: `${timelineEvents.length * 100}vw` }}
      >
        {timelineEvents.map((event, index) => (
          <div
            key={index}
            className="story-panel w-screen h-full flex flex-col justify-center px-12 md:px-24 select-none relative"
          >
            <TimelinePanel event={event} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
