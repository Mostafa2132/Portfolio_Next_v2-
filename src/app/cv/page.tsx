"use client";

export default function CVPage() {
  return (
    <div className="min-h-screen bg-white pt-0 font-sans text-black" id="cv-page">
      {/* Print Controls - only visible on screen */}
      <div className="print:hidden fixed top-4 right-4 z-50 flex gap-3">
        <a
          href="/"
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          ← Back to Portfolio
        </a>
        <button
          onClick={() => window.print()}
          className="bg-black text-white hover:bg-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Download PDF
        </button>
      </div>

      {/* CV Content */}
      <div className="max-w-[794px] mx-auto bg-white min-h-screen shadow-lg print:shadow-none">
        {/* Header */}
        <div className="bg-[#030712] text-white px-12 py-10">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-black tracking-tight mb-1">
                Mostafa Mohamed Ebrahem
              </h1>
              <p className="text-[#00F5FF] text-lg font-medium tracking-wide">
                Frontend Engineer · React Specialist · Creative Problem Solver
              </p>
            </div>
            <div className="text-right text-sm text-gray-400 space-y-1 mt-1">
              <div>📧 12m0stafa7@gmail.com</div>
              <div>🐙 github.com/Mostafa2132</div>
              <div>🌐 mostafa-portfolio.vercel.app</div>
            </div>
          </div>
        </div>

        <div className="px-12 py-8 grid grid-cols-3 gap-8">
          {/* LEFT COLUMN */}
          <div className="col-span-1 space-y-8">

            {/* Skills */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Core Skills
              </h2>
              <div className="space-y-2 text-sm">
                {[
                  "HTML5 / CSS3 / SASS",
                  "JavaScript (ES2023)",
                  "TypeScript",
                  "React.js",
                  "Next.js 15",
                  "Tailwind CSS",
                  "Bootstrap",
                  "GSAP / Framer Motion",
                  "React Three Fiber",
                  "Three.js",
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00F5FF] flex-shrink-0" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* State & Data */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                State & Data
              </h2>
              <div className="space-y-2 text-sm">
                {[
                  "Redux Toolkit",
                  "Zustand",
                  "Context API",
                  "TanStack Query",
                  "React Hook Form",
                  "Formik / Yup",
                  "Zod",
                ].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF0080] flex-shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tools */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Tools & Backend
              </h2>
              <div className="space-y-2 text-sm">
                {[
                  "Git / GitHub",
                  "Vercel / Netlify",
                  "Node.js / Express",
                  "Supabase / Firebase",
                  "MongoDB",
                  "REST APIs / GraphQL",
                  "Figma",
                ].map((s) => (
                  <div key={s} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] flex-shrink-0" />
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Languages
              </h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Arabic</span>
                  <span className="text-gray-500">Native</span>
                </div>
                <div className="flex justify-between">
                  <span>English</span>
                  <span className="text-gray-500">Professional</span>
                </div>
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-span-2 space-y-8">

            {/* Summary */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Professional Summary
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                Results-driven Front-End Developer with 1+ year of hands-on experience specializing in React.js and Next.js. Demonstrated ability to build production-grade, SEO-optimized, responsive web applications from concept to deployment. Proficient in modern JavaScript (ES6+), TypeScript, state management (Redux Toolkit, TanStack Query), and REST API integration. Track record of delivering measurable performance improvements: 20% faster load times, 25% reduction in unnecessary re-renders, and 15% fewer form errors. Passionate about clean code, accessibility, and exceptional user experience.
              </p>
            </section>

            {/* Experience */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Work Experience
              </h2>
              <div className="space-y-6">
                {[
                  {
                    role: "Front-End Developer Intern",
                    company: "Elevvo Pathways | Remote",
                    period: "Sep 2025 – Oct 2025",
                    points: [
                      "Completed an intensive one-month internship focused on modern front-end development practices",
                      "Built responsive, accessible interfaces using HTML, Tailwind CSS, and JavaScript",
                      "Enhanced skills in clean code principles, accessibility standards, and professional development workflows",
                    ],
                  },
                  {
                    role: "Front-End Developer Trainee / Freelance",
                    company: "Route — React.js Diploma | Remote",
                    period: "Jan 2024 – May 2024",
                    points: [
                      "Completed 5+ real-world front-end projects demonstrating proficiency in React.js ecosystem",
                      "Integrated 4 REST API endpoints into Single Page Applications for dynamic data handling",
                      "Enhanced UI/UX across 10+ reusable components, achieving 30% faster development cycle",
                      "Optimized performance through efficient CSS and asset management, reducing load time by ~20%",
                      "Maintained clean Git commit history and version control best practices on GitHub",
                    ],
                  },
                ].map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h3 className="font-bold text-base">{exp.role}</h3>
                      <span className="text-xs text-gray-400 font-mono">{exp.period}</span>
                    </div>
                    <p className="text-xs font-medium text-[#7C3AED] mb-2">{exp.company}</p>
                    <ul className="space-y-1">
                      {exp.points.map((p, j) => (
                        <li key={j} className="text-sm text-gray-600 flex gap-2">
                          <span className="text-[#00F5FF] mt-0.5 flex-shrink-0">▸</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Education
              </h2>
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-sm">Bachelor's Degree (in progress)</h3>
                  <p className="text-xs text-gray-500">Menoufia University — Faculty of Agriculture | Menoufia, Egypt</p>
                </div>
                <span className="text-xs text-gray-400 font-mono">Oct 2022 – Present</span>
              </div>
            </section>

            {/* Featured Projects */}
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-[#7C3AED] border-b-2 border-[#7C3AED] pb-1 mb-4">
                Featured Projects
              </h2>
              <div className="space-y-4">
                {[
                  {
                    name: "ShopNow — Full-Stack E-Commerce",
                    tech: "Next.js 16 · React 19 · TypeScript · Tailwind v4 · Redux Toolkit",
                    desc: "Production-ready platform with full authentication, cart/checkout, global state, and SSR.",
                  },
                  {
                    name: "E-Commerce Platform (React SPA)",
                    tech: "React · Formik & Yup · REST API",
                    desc: "Supported 50+ products with validation; reduced form submission errors by 15%.",
                  },
                  {
                    name: "Hotel Booking Dashboard",
                    tech: "React · Chart.js · Clerk",
                    desc: "Visualized 100+ booking records with interactive charts and secure role-based access.",
                  },
                ].map((p, i) => (
                  <div key={i} className="border-l-2 border-[#00F5FF] pl-4">
                    <h3 className="font-bold text-sm">{p.name}</h3>
                    <p className="text-[10px] text-[#7C3AED] font-mono mb-1">{p.tech}</p>
                    <p className="text-xs text-gray-600">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Footer bar */}
        <div className="bg-[#030712] text-center py-3 text-[10px] text-gray-500 font-mono print:fixed print:bottom-0 print:w-full">
          github.com/Mostafa2132 · 12m0stafa7@gmail.com · Frontend Engineer
        </div>
      </div>

      {/* Print CSS */}
      <style>{`
        @media print {
          body { background: white; }
          @page { margin: 0; size: A4; }
        }
      `}</style>
    </div>
  );
}
