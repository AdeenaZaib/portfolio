"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = ["about", "skills", "projects", "experience", "contact"];

const PROJECTS = [
  {
    name: "Ocular AI",
    desc: "AI-powered ocular disease detection using fundus images (glaucoma, diabetic retinopathy, myopia), built in collaboration with ophthalmologists.",
    tags: ["Computer Vision", "AI", "Healthcare"],
  },
  {
    name: "tiramisu",
    desc: "Full-stack catering management platform with real-time dynamic pricing, event draft workflows, and digital invoicing.",
    tags: ["Next.js", "Spring Boot", "PostgreSQL"],
  },
  {
    name: "Automated Clinical Reporting Engine",
    desc: "PDF generation pipeline using JavaScript and n8n with custom pagination and dynamic HTML/CSS rendering for 30-page medical reports.",
    tags: ["JavaScript", "n8n", "PDF"],
  },
  {
    name: "Hybrid Parallel Sequence Alignment",
    desc: "Optimized Smith-Waterman alignment with inter/intra-sequence parallelism and traceback for optimal alignment reconstruction.",
    tags: ["Parallel Computing", "C++", "Algorithms"],
  },
  {
    name: "KLT Feature Tracking",
    desc: "GPU-accelerated KLT feature tracking for real-time computer vision using CUDA, OpenACC, and parallel optimization.",
    tags: ["CUDA", "OpenACC", "Computer Vision"],
  },
  {
    name: "LPG360",
    desc: "Web-based LPG Management System automating order management, inventory tracking, billing, and delivery operations.",
    tags: ["Full-Stack", "Web", "Business"],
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

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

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
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#EFEBCE]/80 backdrop-blur-md border-b border-[#D7CE93]">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span
            style={{ fontFamily: "var(--font-playfair), serif" }}
            className="text-[#5C4A3A] font-bold text-lg tracking-wide"
          >
            adeena.
          </span>
          <ul className="hidden md:flex gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  className={`text-sm capitalize transition-colors ${
                    activeSection === link
                      ? "text-[#BB8588] font-semibold"
                      : "text-[#5C4A3A]/70 hover:text-[#BB8588]"
                  }`}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="md:hidden text-[#5C4A3A]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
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
        <div className="w-24 h-1 rounded-full bg-[#D8A48F] mb-8" />
        <p className="text-[#A3A380] text-sm uppercase tracking-[0.25em] mb-3">
          Computer Science Student
        </p>
        <h1
          style={{ fontFamily: "var(--font-playfair), serif" }}
          className="text-6xl md:text-8xl font-bold text-[#5C4A3A] leading-tight mb-6"
        >
          Adeena Zaib
        </h1>
        <p className="text-[#5C4A3A]/70 text-lg max-w-md leading-relaxed mb-10">
          Building things at the intersection of{" "}
          <span className="text-[#BB8588]">computer vision</span>,{" "}
          <span className="text-[#A3A380]">parallel computing</span>, and{" "}
          <span className="text-[#D8A48F]">full-stack development</span>.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a
            href="mailto:adeenazaib42@gmail.com"
            className="px-6 py-2.5 rounded-full bg-[#BB8588] text-white text-sm hover:bg-[#A3A380] transition-colors"
          >
            Get in touch
          </a>
          <a
            href="https://github.com/AdeenaZaib"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 rounded-full border border-[#A3A380] text-[#5C4A3A] text-sm hover:bg-[#D7CE93]/40 transition-colors"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32">

        {/* About */}
        <section id="about">
          <SectionLabel>About</SectionLabel>
          <div className="grid md:grid-cols-2 gap-12 items-start mt-8">
            <div>
              <h2
                style={{ fontFamily: "var(--font-playfair), serif" }}
                className="text-4xl text-[#5C4A3A] font-bold mb-5 leading-snug"
              >
                Hi, I&apos;m Adeena 🌸
              </h2>
              <p className="text-[#5C4A3A]/75 leading-relaxed text-[15px] mb-4">
                I&apos;m a third-year BS Computer Science student at FAST NUCES Islamabad,
                graduating in 2027. I love building things — whether it&apos;s training
                a model to detect eye diseases, writing GPU kernels for real-time
                vision, or shipping full-stack apps with clean UIs.
              </p>
              <p className="text-[#5C4A3A]/75 leading-relaxed text-[15px]">
                Outside of code, I enjoy design, problem solving, and finding the
                most elegant solution to an annoying problem.
              </p>
            </div>
            <div className="space-y-4">
              {[
                ["Education", "FAST NUCES Islamabad — BS CS (2023–2027)"],
                ["Previous", "IBA Community College Khairpur — A Levels (3As, 1B) | O Levels (7A*s, 2As)"],
                ["Email", "adeenazaib42@gmail.com"],
                ["GitHub", "github.com/AdeenaZaib"],
                ["LinkedIn", "linkedin.com/AdeenaZaib"],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <span className="text-[#BB8588] text-sm font-semibold w-24 shrink-0 pt-0.5">{label}</span>
                  <span className="text-[#5C4A3A]/75 text-sm leading-relaxed">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills">
          <SectionLabel>Skills</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {Object.entries(SKILLS).map(([category, items], ci) => (
              <div
                key={category}
                className="rounded-2xl p-6 border border-[#D7CE93]"
                style={{ backgroundColor: ci % 2 === 0 ? "rgba(215,206,147,0.2)" : "rgba(216,164,143,0.12)" }}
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
                      className={`px-3 py-1 rounded-full text-xs font-medium ${TAG_COLORS[i % TAG_COLORS.length]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <SectionLabel>Projects</SectionLabel>
          <div className="grid md:grid-cols-2 gap-5 mt-8">
            {PROJECTS.map((project, i) => (
              <div
                key={project.name}
                className="rounded-2xl p-6 border border-[#D7CE93] bg-white/40 hover:bg-white/70 transition-colors group"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                    className="text-[#5C4A3A] font-bold text-lg leading-snug"
                  >
                    {project.name}
                  </h3>
                  <span className="text-[#BB8588] opacity-0 group-hover:opacity-100 transition-opacity text-lg ml-2 shrink-0">
                    ↗
                  </span>
                </div>
                <p className="text-[#5C4A3A]/70 text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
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
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience">
          <SectionLabel>Experience</SectionLabel>
          <div className="mt-8 space-y-6">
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
            ].map((exp) => (
              <div
                key={exp.role}
                className="flex gap-6 rounded-2xl p-6 border border-[#D7CE93] bg-white/30"
              >
                <div className="w-2 shrink-0 rounded-full bg-gradient-to-b from-[#BB8588] to-[#D7CE93] mt-1" />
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
                  <ul className="space-y-1">
                    {exp.points.map((pt) => (
                      <li key={pt} className="text-[#5C4A3A]/70 text-sm leading-relaxed flex gap-2">
                        <span className="text-[#D8A48F] mt-1.5 shrink-0">•</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="pb-10">
          <SectionLabel>Contact</SectionLabel>
          <div className="mt-8 rounded-2xl p-10 text-center bg-gradient-to-br from-[#D7CE93]/40 to-[#D8A48F]/20 border border-[#D7CE93]">
            <h2
              style={{ fontFamily: "var(--font-playfair), serif" }}
              className="text-4xl text-[#5C4A3A] font-bold mb-4"
            >
              Let&apos;s connect 🌿
            </h2>
            <p className="text-[#5C4A3A]/70 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
              I&apos;m open to internships, collaborations, and interesting conversations. Don&apos;t be a stranger!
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
                  className="px-6 py-2.5 rounded-full bg-[#BB8588] text-white text-sm hover:bg-[#A3A380] transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="text-center py-8 text-[#5C4A3A]/40 text-xs border-t border-[#D7CE93]">
        © 2025 Adeena Zaib · Built with Next.js & Tailwind
      </footer>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[#BB8588] text-xs uppercase tracking-[0.2em] font-semibold">
        {children}
      </span>
      <div className="flex-1 h-px bg-[#D7CE93]" />
    </div>
  );
}
