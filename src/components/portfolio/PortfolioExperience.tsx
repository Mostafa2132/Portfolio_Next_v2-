"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Code2,
  GitFork,
  Layers3,
  Mail,
  MoveRight,
  Send,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from "@emailjs/browser";

const projectSchema = z.object({
  name: z.string().min(2, "Please add your name."),
  email: z.string().email("Please use a valid email address."),
  subject: z.string().min(4, "Please add a short subject."),
  message: z.string().min(12, "Tell me a little more about the project."),
});

type ContactFormData = z.infer<typeof projectSchema>;

type Repository = {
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
};

const fallbackProjects: Repository[] = [
  {
    id: 1,
    name: "ShopNow",
    description: "A production-minded commerce experience with thoughtful flows and reliable global state.",
    url: "https://github.com/Mostafa2132",
    homepage: null,
    stars: 0,
    forks: 0,
    language: "TypeScript",
    updatedAt: "2026-01-01T00:00:00.000Z",
    topics: ["nextjs", "commerce", "tailwind-css"],
  },
  {
    id: 2,
    name: "Wasalny",
    description: "A ride-sharing interface designed around clear, fast decision making in real time.",
    url: "https://github.com/Mostafa2132",
    homepage: null,
    stars: 0,
    forks: 0,
    language: "TypeScript",
    updatedAt: "2026-01-01T00:00:00.000Z",
    topics: ["react", "socket-io", "product"],
  },
  {
    id: 3,
    name: "Dashboard Systems",
    description: "Operational interfaces where dense information stays calm, readable, and actionable.",
    url: "https://github.com/Mostafa2132",
    homepage: null,
    stars: 0,
    forks: 0,
    language: "React",
    updatedAt: "2026-01-01T00:00:00.000Z",
    topics: ["react", "dashboard", "typescript"],
  },
];

const disciplines = [
  ["01", "Frontend systems", "Component architecture, state, and APIs built to stay clear as products grow."],
  ["02", "Product interfaces", "Responsive web experiences with a visual hierarchy that earns attention."],
  ["03", "Motion & polish", "Purposeful transitions that clarify interaction instead of competing with content."],
];

const capabilities = [
  { title: "React engineering", text: "Reusable UI systems, thoughtful state architecture, and clean data flows.", icon: Braces },
  { title: "Next.js products", text: "Fast, search-ready applications that feel just as considered behind the scenes.", icon: Layers3 },
  { title: "Interface craft", text: "From Figma to production with exacting spacing, accessibility, and character.", icon: WandSparkles },
];

function ProjectCard({ project, index }: { project: Repository; index: number }) {
  const hasLiveSite = project.homepage && project.homepage.startsWith("http");
  const destination = hasLiveSite ? project.homepage! : project.url;
  const label = project.language || "Web experience";
  const order = String(index + 1).padStart(2, "0");

  return (
    <a
      href={destination}
      target="_blank"
      rel="noreferrer"
      className="project-card group"
    >
      <div className={`project-art project-art-${index + 1}`} aria-hidden="true">
        <span className="project-index">/{order}</span>
        <div className="project-window">
          <span /><span /><span />
          <div className="project-window-line project-window-line-wide" />
          <div className="project-window-line" />
          <div className="project-window-grid"><i /><i /><i /></div>
        </div>
        <span className="project-orb" />
      </div>
      <div className="project-copy">
        <div className="flex items-center justify-between gap-4">
          <span className="project-kind">{label}</span>
          <ArrowUpRight className="project-arrow" size={20} aria-hidden="true" />
        </div>
        <h3>{project.name.replaceAll("-", " ")}</h3>
        <p>{project.description || "An interface exploration focused on the small details that make software feel effortless."}</p>
        <div className="project-tags">
          {(project.topics.length ? project.topics : [label, "frontend"]).slice(0, 3).map((topic) => <span key={topic}>{topic}</span>)}
        </div>
      </div>
    </a>
  );
}

function ContactPanel() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
    resolver: zodResolver(projectSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setFeedback(null);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFeedback("The contact service is being configured. You can email me directly in the meantime.");
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, {
        from_name: data.name,
        reply_to: data.email,
        subject: data.subject,
        message: data.message,
      }, publicKey);
      setFeedback("Message sent — I’ll get back to you soon.");
      reset();
    } catch {
      setFeedback("Something interrupted the send. Please email me directly and I’ll reply as soon as I can.");
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="studio-wrap py-24 sm:py-32">
        <div className="contact-frame">
          <div className="contact-intro">
            <div className="section-label"><Mail size={15} aria-hidden="true" />Get in touch</div>
            <h2 className="mt-7 section-heading">Have an idea with momentum?</h2>
            <p className="mt-7 body-large">Tell me where you want to take it. I’m open to freelance collaborations and considered product roles.</p>
            <div className="contact-links">
              <a href="mailto:12m0stafa7@gmail.com">12m0stafa7@gmail.com <ArrowUpRight size={16} /></a>
              <a href="https://github.com/Mostafa2132" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
              <a href="https://www.linkedin.com/in/mostafa-m-ebrahem-81120a288/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label>
              <span>Name</span>
              <input {...register("name")} placeholder="Your name" autoComplete="name" />
              {errors.name && <em>{errors.name.message}</em>}
            </label>
            <label>
              <span>Email</span>
              <input {...register("email")} placeholder="you@company.com" type="email" autoComplete="email" />
              {errors.email && <em>{errors.email.message}</em>}
            </label>
            <label>
              <span>What are we building?</span>
              <input {...register("subject")} placeholder="A new product, an upgrade, a concept…" />
              {errors.subject && <em>{errors.subject.message}</em>}
            </label>
            <label>
              <span>Project details</span>
              <textarea {...register("message")} placeholder="A little context is all I need to start." rows={5} />
              {errors.message && <em>{errors.message.message}</em>}
            </label>
            <button className="button-primary w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : "Send enquiry"} <Send size={16} aria-hidden="true" />
            </button>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export function PortfolioExperience() {
  const [projects, setProjects] = useState<Repository[]>(fallbackProjects);
  const [activeFilter, setActiveFilter] = useState("All work");

  useEffect(() => {
    let mounted = true;
    fetch("/api/github")
      .then((response) => response.json())
      .then((data: unknown) => {
        if (mounted && Array.isArray(data) && data.length) setProjects(data as Repository[]);
      })
      .catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All work") return projects;
    const matching = projects.filter((project) => {
      const projectTerms = `${project.language} ${project.topics.join(" ")} ${project.name}`.toLowerCase();
      return activeFilter === "Product systems" ? /next|react|typescript|dashboard/.test(projectTerms) : /ui|motion|animation|three|design/.test(projectTerms);
    });
    return matching.length ? matching : projects;
  }, [activeFilter, projects]);

  return (
    <div className="studio-shell">
      <section className="studio-hero" id="top">
        <div className="studio-grid" aria-hidden="true" />
        <div className="studio-orbit studio-orbit-one" aria-hidden="true" />
        <div className="studio-orbit studio-orbit-two" aria-hidden="true" />

        <div className="studio-wrap relative z-10 flex min-h-[100svh] flex-col justify-between gap-12 pb-8 pt-28 sm:pb-10 sm:pt-32">
          <div className="hero-content max-w-6xl">
            <div className="eyebrow mb-7">
              <span className="live-dot" />
              Available for selected collaborations
            </div>

            <h1 className="hero-display">
              Interfaces with
              <span className="hero-accent"> intention.</span>
            </h1>

            <div className="mt-8 grid max-w-3xl gap-6 md:grid-cols-[1.35fr_0.65fr] md:items-end">
              <p className="hero-intro">
                I’m <strong>Mostafa Mohamed Ebrahem</strong>, a frontend engineer who turns ambitious ideas into crisp,
                high-performance web experiences.
              </p>
              <div className="hero-coordinate">
                <span>Based in</span>
                <strong>Egypt · Remote</strong>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a className="button-primary" href="#work">
                Explore selected work <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a className="button-quiet" href="mailto:12m0stafa7@gmail.com">
                Start a conversation <MoveRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-footerline">
            <span>Frontend engineering / product thinking / motion</span>
            <a href="#about" className="scroll-cue">
              Scroll to discover <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="studio-wrap py-24 sm:py-32">
        <div className="section-label">
          <Sparkles size={15} aria-hidden="true" />
          Independent frontend practice
        </div>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <h2 className="section-heading">Beautiful is only the beginning.</h2>
          <div className="space-y-7 pt-2">
            <p className="body-large">
              Every interface is a system: content, behavior, and performance working as one. I build the details people
              notice and the foundations they never have to think about.
            </p>
            <a className="inline-link" href="/Mostafa_Mohamed_CV_ATS.pdf" target="_blank" rel="noreferrer">
              Read my full profile <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="discipline-section">
        <div className="studio-wrap py-20 sm:py-28">
          <div className="discipline-heading">
            <p className="eyebrow">How I work</p>
            <p className="font-mono text-xs uppercase tracking-[.12em] text-muted">From first frame to final detail</p>
          </div>
          <div className="discipline-list">
            {disciplines.map(([number, title, description]) => (
              <article
                key={number}
                className="discipline-row"
              >
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ArrowUpRight size={20} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="studio-wrap py-24 sm:py-32">
        <div className="work-heading">
          <div>
            <div className="section-label"><Code2 size={15} aria-hidden="true" />Selected work</div>
            <h2 className="mt-7 section-heading">A few things I’ve been making.</h2>
          </div>
          <div className="work-controls" aria-label="Project filters">
            {["All work", "Product systems", "Experiments"].map((filter) => (
              <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={activeFilter === filter ? "is-active" : ""}>{filter}</button>
            ))}
          </div>
        </div>
        <div className="project-grid">
          {filteredProjects.slice(0, 6).map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
        <div className="mt-10 flex justify-between gap-4 border-t border-white/15 pt-5 font-mono text-xs uppercase tracking-[.1em] text-muted">
          <span>Current source: GitHub archive</span>
          <a className="inline-link border-none pb-0" href="https://github.com/Mostafa2132" target="_blank" rel="noreferrer">View archive <GitFork size={16} /></a>
        </div>
      </section>

      <section id="services" className="capability-section">
        <div className="studio-wrap py-24 sm:py-32">
          <div className="max-w-2xl">
            <div className="section-label"><Layers3 size={15} aria-hidden="true" />Capabilities</div>
            <h2 className="mt-7 section-heading">Built for clarity, speed, and a strong point of view.</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ title, text, icon: Icon }, index) => (
              <article key={title} className="capability-card">
                <span className="capability-number">0{index + 1}</span>
                <Icon size={27} strokeWidth={1.4} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-wrap py-24 sm:py-32" id="experience">
        <div className="experience-heading">
          <div className="section-label">Experience log</div>
          <h2 className="mt-7 section-heading">Always learning. Always shipping.</h2>
        </div>
        <div className="experience-list">
          <article><div><span>2025</span><h3>Front-End Developer Intern</h3></div><p>Elevvo Pathways · Remote</p><p>Responsive, accessible interfaces built with clean code practices and modern frontend fundamentals.</p></article>
          <article><div><span>2024</span><h3>Front-End Developer Trainee / Freelance</h3></div><p>Route · Remote</p><p>API-powered SPAs, reusable components, and a sharpened eye for product performance and usability.</p></article>
        </div>
      </section>

      <ContactPanel />
    </div>
  );
}
