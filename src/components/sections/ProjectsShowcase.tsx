"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Folder, Star, GitFork, ExternalLink, Search, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f7df1e",
  HTML: "#e34c26",
  CSS: "#264de4",
  Python: "#3572A5",
  Shell: "#89e051",
  Other: "#94a3b8",
};

const INITIAL_VISIBLE = 6;
const LOAD_MORE_COUNT = 6;

interface Project {
  id: number;
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  language: string;
  updatedAt: string;
  topics: string[];
}

export function ProjectsShowcase() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filtered, setFiltered] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [activeLang, setActiveLang] = useState("All");
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((data) => {
        setProjects(data);
        setFiltered(data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...projects];
    if (search.trim()) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          (p.description || "").toLowerCase().includes(search.toLowerCase()) ||
          p.topics.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      );
    }
    if (activeLang !== "All") {
      result = result.filter((p) => p.language === activeLang);
    }
    setFiltered(result);
    setVisibleCount(INITIAL_VISIBLE);
  }, [search, activeLang, projects]);

  const languages = ["All", ...Array.from(new Set(projects.map((p) => p.language).filter(Boolean)))];
  const visibleProjects = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (visibleProjects.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [visibleCount, filtered]);

  return (
    <section ref={containerRef} id="work" className="py-16 md:py-24 lg:py-28 bg-background border-b border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-48 md:w-80 h-48 md:h-80 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="mb-8 md:mb-10">
          <span className="text-primary font-mono text-xs tracking-widest uppercase mb-2 block">
            github.com/Mostafa2132
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-foreground">
            Projects Showcase
          </h2>
          <p className="text-muted font-sans mt-2 text-sm md:text-base max-w-lg">
            Featured repositories from my GitHub — updated hourly.
          </p>
        </div>

        <div className="flex flex-col gap-4 mb-8 md:mb-10">
          <div className="relative w-full sm:max-w-md">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              placeholder="Search repositories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 focus:border-primary rounded-xl pl-10 pr-4 py-2.5 md:py-3 text-sm font-mono text-foreground placeholder-white/20 outline-none transition-colors"
            />
          </div>

          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 scrollbar-hide">
            <div className="flex flex-nowrap sm:flex-wrap gap-2 min-w-max sm:min-w-0">
              {languages.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={`shrink-0 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs font-mono transition-all ${
                    activeLang === lang
                      ? "bg-primary text-background font-bold"
                      : "bg-white/5 border border-white/10 text-muted hover:border-primary/50"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 h-40 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 md:py-16 text-muted font-mono text-sm">
            No repositories found matching &quot;{search}&quot;
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {visibleProjects.map((project) => {
                const langColor = LANGUAGE_COLORS[project.language] || LANGUAGE_COLORS.Other;
                return (
                  <div
                    key={project.id}
                    className="project-card group bg-white/5 border border-white/10 hover:border-primary/40 rounded-xl p-4 md:p-5 backdrop-blur-sm transition-all duration-300 flex flex-col relative overflow-hidden"
                    data-cursor-text="OPEN"
                  >
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex justify-between items-start mb-3">
                      <Folder className="text-primary shrink-0" size={20} />
                      <div className="flex gap-2">
                        {project.homepage && (
                          <a href={project.homepage} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors" title="Live Demo">
                            <ExternalLink size={16} />
                          </a>
                        )}
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors" title="GitHub Repo">
                          <FaGithub size={16} />
                        </a>
                      </div>
                    </div>

                    <h3 className="text-sm md:text-base font-heading font-bold mb-1.5 group-hover:text-primary transition-colors line-clamp-1">
                      {project.name.replace(/-/g, " ")}
                    </h3>
                    <p className="text-xs md:text-sm text-muted font-sans leading-relaxed mb-3 line-clamp-2 min-h-[2.5rem]">
                      {project.description || "A project built with passion and precision."}
                    </p>

                    {project.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {project.topics.slice(0, 3).map((t) => (
                          <span key={t} className="text-[10px] font-mono bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-muted">
                            {t}
                          </span>
                        ))}
                        {project.topics.length > 3 && (
                          <span className="text-[10px] font-mono text-muted">+{project.topics.length - 3}</span>
                        )}
                      </div>
                    )}

                    <div className="mt-auto flex items-center justify-between text-[10px] md:text-xs font-mono text-muted border-t border-white/5 pt-3">
                      <div className="flex items-center gap-2 md:gap-3 flex-wrap">
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: langColor }} />
                          {project.language || "Code"}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Star size={11} className="text-yellow-400" />
                          {project.stars}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <GitFork size={11} />
                          {project.forks}
                        </span>
                      </div>
                      <span className="opacity-50 shrink-0">
                        {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {hasMore && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => setVisibleCount((c) => c + LOAD_MORE_COUNT)}
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-foreground px-6 py-3 rounded-full font-mono text-sm transition-all"
                >
                  Show More ({filtered.length - visibleCount} remaining)
                  <ChevronDown size={16} />
                </button>
              </div>
            )}
          </>
        )}

        <div className="mt-10 md:mt-12 text-center">
          <a
            href="https://github.com/Mostafa2132"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 md:gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 text-foreground px-5 md:px-8 py-3 md:py-4 rounded-full font-mono text-xs md:text-sm transition-all"
            data-cursor-text="GITHUB"
          >
            <FaGithub size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
