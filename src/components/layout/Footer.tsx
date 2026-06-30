"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { useEffect, useRef } from "react";

import ScrollTrigger from "gsap/ScrollTrigger";
import gsap from "gsap";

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
    <footer ref={footerRef} className="relative bg-background pt-12 md:pt-20 pb-8 md:pb-10 border-white/10 border-t overflow-hidden">
      <div className="bottom-0 left-1/2 absolute bg-primary/10 blur-[120px] rounded-full w-full max-w-3xl h-48 md:h-64 -translate-x-1/2 pointer-events-none" />

      <div className="z-10 relative mx-auto px-4 sm:px-6 container">
        <div className="gap-8 md:gap-12 grid grid-cols-1 md:grid-cols-2 mb-12 md:mb-20">
          <div>
            <h2 className="mb-4 md:mb-6 font-heading font-bold text-3xl sm:text-4xl md:text-6xl">
              Let&apos;s Build <br />
              <span className="bg-clip-text bg-gradient-to-r from-primary to-secondary text-transparent">
                The Future
              </span>
            </h2>
            <p className="max-w-md font-sans text-muted text-sm md:text-base">
              Available for freelance opportunities and open to discussing full-time roles in forward-thinking companies.
            </p>
          </div>
          <div className="flex flex-col justify-end md:items-end space-y-4">
            <a
              href="mailto:12m0stafa7@gmail.com"
              className="flex items-center gap-2 font-heading hover:text-primary text-lg sm:text-2xl md:text-4xl break-all transition-colors"
              data-cursor-text="EMAIL"
            >
              12m0stafa7@gmail.com <ArrowUpRight size={20} className="shrink-0" />
            </a>
            <a
              href="/Mostafa_Mohamed_CV_ATS.pdf"
              target="_blank"
              className="inline-block bg-white px-6 md:px-8 py-3 md:py-4 rounded-full w-full sm:w-auto font-sans font-medium text-black text-sm md:text-base text-center hover:scale-105 transition-transform"
              data-cursor-text="CV"
            >
              View & Download CV
            </a>
          </div>
        </div>

        <div className="flex md:flex-row flex-col justify-between items-center gap-4 pt-6 md:pt-8 border-white/10 border-t font-mono text-muted text-xs md:text-sm">
          <p className="md:text-left text-center">© {new Date().getFullYear()} Mostafa Mohamed Ebrahem. All rights reserved.</p>

          <div className="flex items-center space-x-6">
            <a href="https://github.com/Mostafa2132" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" data-cursor-text="GITHUB">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mostafa-m-ebrahem-81120a288/" className="hover:text-primary transition-colors" data-cursor-text="LINKEDIN">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:12m0stafa7@gmail.com" className="hover:text-primary transition-colors" data-cursor-text="EMAIL">
              <Mail size={20} />
            </a>
            <a
              href="https://wa.me/+201091320767"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              data-cursor-text="WHATSAPP"
            >
              <FaWhatsapp size={20} />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-primary uppercase tracking-widest transition-colors"
            data-cursor-text="TOP"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
