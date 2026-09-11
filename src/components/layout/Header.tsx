"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Services", "#services"],
  ["Contact", "#contact"],
] as const;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 18);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia("(min-width: 841px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="studio-wrap site-header-inner">
        <Link href="/" className="site-logo" aria-label="Mostafa Mohamed Ebrahem — home">
          MME<i>®</i>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
        </nav>

        <a className="header-cta" href="mailto:12m0stafa7@gmail.com">Let&apos;s talk ↗</a>
        <button className="menu-toggle" type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>

      {isOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([name, href]) => <a key={href} href={href} onClick={closeMenu}>{name}</a>)}
          <a className="inline-link mt-4 w-fit" href="/Mostafa_Mohamed_CV_ATS.pdf" target="_blank" rel="noreferrer" onClick={closeMenu}>Download CV ↗</a>
        </nav>
      )}
    </>
  );
}
