"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { yPercent: -50 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="relative bg-background pt-12 md:pt-20 pb-8 md:pb-10 border-t border-white/10 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-48 md:h-64 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold mb-4 md:mb-6">
              Let&apos;s Build <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                The Future
              </span>
            </h2>
            <p className="text-muted font-sans text-sm md:text-base max-w-md">
              Available for freelance opportunities and open to discussing full-time roles in forward-thinking companies.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-end space-y-4">
            <a
              href="mailto:12m0stafa7@gmail.com"
              className="text-lg sm:text-2xl md:text-4xl font-heading hover:text-primary transition-colors flex items-center gap-2 break-all"
              data-cursor-text="EMAIL"
            >
              12m0stafa7@gmail.com <ArrowUpRight size={20} className="shrink-0" />
            </a>
            <a
              href="/Mostafa_Mohamed_CV_ATS.pdf"
              target="_blank"
              className="bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-full font-sans font-medium hover:scale-105 transition-transform inline-block text-center text-sm md:text-base w-full sm:w-auto"
              data-cursor-text="CV"
            >
              View & Download CV
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-6 md:pt-8 border-t border-white/10 text-xs md:text-sm font-mono text-muted gap-4">
          <p className="text-center md:text-left">© {new Date().getFullYear()} Mostafa Mohamed Ebrahem. All rights reserved.</p>
          
          <div className="flex items-center space-x-6">
            <a href="https://github.com/Mostafa2132" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-cursor-text="GITHUB">
              <FaGithub size={20} />
            </a>
            <a href="#" className="hover:text-primary transition-colors" data-cursor-text="LINKEDIN">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:12m0stafa7@gmail.com" className="hover:text-primary transition-colors" data-cursor-text="EMAIL">
              <Mail size={20} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-primary transition-colors uppercase tracking-widest"
            data-cursor-text="TOP"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
