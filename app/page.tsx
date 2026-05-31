"use client";

import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["about", "skills", "projects", "experience", "contact"];

const PROJECTS = [
  {
    name: "Ocular AI",
    desc: "AI-powered ocular disease detection using fundus images (glaucoma, diabetic retinopathy, myopia), built in collaboration with ophthalmologists.",
    tags: ["Computer Vision", "AI", "Healthcare"],
    href: null,
  },
  {
    name: "tiramisu",
    desc: "Full-stack catering management platform with real-time dynamic pricing, event draft workflows, and digital invoicing.",
    tags: ["Next.js", "Spring Boot", "PostgreSQL"],
    href: null,
  },
  {
    name: "Automated Clinical Reporting Engine",
    desc: "PDF generation pipeline using JavaScript and n8n with custom pagination and dynamic HTML/CSS rendering for 30-page medical reports.",
    tags: ["JavaScript", "n8n", "PDF"],
    href: null,
  },
  {
    name: "Hybrid Parallel Sequence Alignment",
    desc: "Optimized Smith-Waterman alignment with inter/intra-sequence parallelism and traceback for optimal alignment reconstruction.",
    tags: ["Parallel Computing", "C++", "Algorithms"],
    href: "https://github.com/AdeenaZaib/Hybrid-Parallel-Sequence-Alignment",
  },
  {
    name: "KLT Feature Tracking",
    desc: "GPU-accelerated KLT feature tracking for real-time computer vision using CUDA, OpenACC, and parallel optimization.",
    tags: ["CUDA", "OpenACC", "Computer Vision"],
    href: null,
  },
  {
    name: "LPG360",
    desc: "Web-based LPG Management System automating order management, inventory tracking, billing, and delivery operations.",
    tags: ["Full-Stack", "Web", "Business"],
    href: null,
  },
];

const SKILLS = {
  Languages: ["C++", "C", "C#", "Python", "JavaScript", "Go", "HTML", "CSS"],
  "Frameworks & Libraries": ["React.js", "Next.js", "Node.js", "FastAPI", ".NET", "TensorFlow", "PyTorch", "Pandas"],
  "Developer Tools": ["Docker", "Git", "Figma", "MongoDB", "PostgreSQL", "Microsoft SQL Server", "Blender"],
  Specializations: ["Computer Vision", "3D Reconstruction", "Parallel Computing", "Full-Stack Development"],
};

const TAG_COLORS = [
  "bg-[#A3A380]/20 text-[#5C4A3A]",
  "bg-[#D7CE93]/60 text-[#5C4A3A]",
  "bg-[#D8A48F]/30 text-[#5C4A3A]",
  "bg-[#BB8588]/20 text-[#5C4A3A]",
];

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useFadeIn();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(22px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "var(--font-dm-sans), sans-serif" }}>

      {/* Nav */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-[#D7CE93]"
        style={{ backgroundColor: "rgba(239,235,206,0.82)", backdropFilter: "blur(14px)" }}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span
            style={{ fontFamily: "var(--font-playfair), serif" }}
            className="text-[#5C4A3A] font-bold text-lg tracking-wide"
          >
            adeena.
          </span>
          <ul className="hidden md:flex gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className="relative text-sm capitalize transition-colors duration-200"
                  style={{ color: activeSection === link ? "#BB8588" : "rgba(92,74,58,0.65)" }}
                >
                  {link}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px bg-[#BB8588] transition-all duration-300"
                    style={{ width: activeSection === link ? "100%" : "0%" }}
                  />
                </a>
              </li>
            ))}
          </ul>
          <button
            className="md:hidden text-[#5C4A3A]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="text-lg">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-[#EFEBCE] border-t border-[#D7CE93] px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setMenuOpen(false)}
                className="capitalize text-[#5C4A3A] text-sm"
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-14 bg-[#EFEBCE]">
        <div
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <div className="w-16 h-px bg-[#D8A48F] mx-auto mb-10" />
          <p className="text-[#A3A380] text-xs uppercase tracking-[0.3em] mb-4">
            Computer Science Student
          </p>
          <h1
            style={{ fontFamily: "var(--font-playfair), serif", transition: "opacity 1s ease 0.15s, transform 1s ease 0.15s", opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)" }}
            className="text-6xl md:text-8xl font-bold text-[#5C4A3A] leading-tight mb-6"
          >
            Adeena Zaib
          </h1>
          <p
            className="text-[#5C4A3A]/65 text-lg max-w-md leading-relaxed mb-10 mx-auto"
            style={{ transition: "opacity 1s ease 0.3s, transform 1s ease 0.3s", opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)" }}
          >
            Building things at the intersection of{" "}
            <span className="text-[#BB8588]">computer vision</span>,{" "}
            <span className="text-[#A3A380]">parallel computing</span>, and{" "}
            <span className="text-[#D8A48F]">full-stack development</span>.
          </p>
          <div
            className="flex gap-4 flex-wrap justify-center"
            style={{ transition: "opacity 1s ease 0.45s, transform 1s ease 0.45s", opacity: heroVisible ? 1 : 0, transform: heroVisible ? "translateY(0)" : "translateY(20px)" }}
          >
            <a
              href="mailto:adeenazaib42@gmail.com"
              className="px-7 py-2.5 rounded-full text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
              style={{ backgroundColor: "#BB8588" }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A3A380")}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#BB8588")}
            >
              Get in touch
            </a>
            <a
              href="https://github.com/AdeenaZaib"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-2.5 rounded-full border border-[#A3A380] text-[#5C4A3A] text-sm transition-all duration-300 hover:scale-105 hover:bg-[#D7CE93]/40"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-24 space-y-36">

        {/* About */}
        <section id="about">
          <FadeIn>
            <SectionLabel>About</SectionLabel>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-12 items-start mt-10">
            <FadeIn delay={80}>
              <h2
                style={{ fontFamily: "var(--font-playfair), serif" }}
                className="text-4xl text-[#5C4A3A] font-bold mb-5 leading-snug"
              >
                Hi, I&apos;m Adeena
              </h2>
              <p className="text-[#5C4A3A]/70 leading-relaxed text-[15px] mb-4">
                I&apos;m a third-year BS Computer Science student at FAST NUCES Islamabad,
                graduating in 2027. I love building things — whether it&apos;s training
                a model to detect eye diseases, writing GPU kernels for real-time
                vision, or shipping full-stack apps with clean UIs.
              </p>
              <p className="text-[#5C4A3A]/70 leading-relaxed text-[15px]">
                Outside of code, I enjoy design, problem solving, and finding the
                most elegant solution to an annoying problem.
              </p>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="space-y-4">
                {[
                  ["Education", "FAST NUCES Islamabad — BS CS (2023–2027)"],
                  ["Previous", "IBA Community College Khairpur — A Levels (3As, 1B) | O Levels (7A*s, 2As)"],
                  ["Email", "adeenazaib42@gmail.com"],
                  ["GitHub", "github.com/AdeenaZaib"],
                  ["LinkedIn", "linkedin.com/AdeenaZaib"],
                ].map(([label, value]) => (
                  <div key={label} className="flex gap-3 group">
                    <span className="text-[#BB8588] text-sm font-semibold w-24 shrink-0 pt-0.5">{label}</span>
                    <span className="text-[#5C4A3A]/70 text-sm leading-relaxed">{value}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <FadeIn>
            <SectionLabel>Skills</SectionLabel>
          </FadeIn>
          <div className="grid sm:grid-cols-2 gap-5 mt-10">
            {Object.entries(SKILLS).map(([category, items], ci) => (
              <FadeIn key={category} delay={ci * 80}>
                <div
                  className="rounded-2xl p-6 border border-[#D7CE93] h-full transition-shadow duration-300 hover:shadow-sm"
                  style={{ backgroundColor: ci % 2 === 0 ? "rgba(215,206,147,0.18)" : "rgba(216,164,143,0.10)" }}
                >
                  <h3
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                    className="text-[#5C4A3A] font-bold mb-4 text-lg"
                  >
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill, i) => (
                      <span
                        key={skill}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-transform duration-200 hover:scale-105 ${TAG_COLORS[i % TAG_COLORS.length]}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <FadeIn>
            <SectionLabel>Projects</SectionLabel>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {PROJECTS.map((project, i) => {
              const Card = (
                <div
                  className="rounded-2xl p-6 border border-[#D7CE93] bg-white/35 transition-all duration-300 hover:bg-white/65 hover:shadow-md hover:-translate-y-0.5 group h-full"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                      className="text-[#5C4A3A] font-bold text-lg leading-snug"
                    >
                      {project.name}
                    </h3>
                    {project.href && (
                      <span className="text-[#BB8588] text-base ml-2 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        ↗
                      </span>
                    )}
                  </div>
                  <p className="text-[#5C4A3A]/65 text-sm leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, ti) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${TAG_COLORS[(i + ti) % TAG_COLORS.length]}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
              return (
                <FadeIn key={project.name} delay={(i % 2) * 100}>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {Card}
                    </a>
                  ) : Card}
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* Experience */}
        <section id="experience">
          <FadeIn>
            <SectionLabel>Experience</SectionLabel>
          </FadeIn>
          <div className="mt-10 space-y-5">
            {[
              {
                role: "Computer Vision Intern",
                org: "Knowledge Discovery and Data Science (KDD) Lab",
                period: "June 2025 – August 2025",
                points: [
                  "Designed and deployed an AI-powered disease detection system, improving diagnostic accuracy in healthcare research.",
                  "Implemented depth estimation, GAN-based image synthesis, and 3D reconstruction pipelines.",
                ],
              },
              {
                role: "Database Systems Teaching Assistant",
                org: "FAST NUCES Islamabad",
                period: "2024 – Present",
                points: [
                  "Evaluated assignments and provided academic support to students in DBMS.",
                ],
              },
              {
                role: "Operating System Lab Demonstrator",
                org: "FAST NUCES Islamabad",
                period: "August 2025 – December 2025",
                points: [
                  "Guided students in system-level programming (processes, IPC, memory management) and evaluated assignments.",
                ],
              },
            ].map((exp, i) => (
              <FadeIn key={exp.role} delay={i * 100}>
                <div className="flex gap-6 rounded-2xl p-6 border border-[#D7CE93] bg-white/30 transition-all duration-300 hover:bg-white/55 hover:shadow-sm">
                  <div className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-[#BB8588] to-[#D7CE93]" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                      <h3
                        style={{ fontFamily: "var(--font-playfair), serif" }}
                        className="text-[#5C4A3A] font-bold text-lg"
                      >
                        {exp.role}
                      </h3>
                      <span className="text-[#BB8588] text-xs font-medium">{exp.period}</span>
                    </div>
                    <p className="text-[#A3A380] text-sm mb-3">{exp.org}</p>
                    <ul className="space-y-1.5">
                      {exp.points.map((pt) => (
                        <li key={pt} className="text-[#5C4A3A]/65 text-sm leading-relaxed flex gap-2">
                          <span className="text-[#D8A48F] shrink-0 mt-1.5">–</span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-10">
          <FadeIn>
            <SectionLabel>Contact</SectionLabel>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-10 rounded-2xl p-12 text-center bg-gradient-to-br from-[#D7CE93]/35 to-[#D8A48F]/15 border border-[#D7CE93]">
              <h2
                style={{ fontFamily: "var(--font-playfair), serif" }}
                className="text-4xl text-[#5C4A3A] font-bold mb-4"
              >
                Let&apos;s connect
              </h2>
              <p className="text-[#5C4A3A]/65 text-sm max-w-sm mx-auto mb-10 leading-relaxed">
                Open to internships, collaborations, and interesting conversations.
                Don&apos;t be a stranger.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { label: "Email", href: "mailto:adeenazaib42@gmail.com" },
                  { label: "GitHub", href: "https://github.com/AdeenaZaib" },
                  { label: "LinkedIn", href: "https://linkedin.com/in/AdeenaZaib" },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="px-7 py-2.5 rounded-full text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
                    style={{ backgroundColor: "#BB8588" }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = "#A3A380")}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = "#BB8588")}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <footer className="text-center py-8 text-[#5C4A3A]/35 text-xs border-t border-[#D7CE93]">
        © 2025 Adeena Zaib · Built with Next.js & Tailwind
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[#BB8588] text-xs uppercase tracking-[0.25em] font-semibold">
        {children}
      </span>
      <div className="flex-1 h-px bg-[#D7CE93]" />
    </div>
  );
}
