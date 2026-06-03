"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const NAV_LINKS = ["about", "skills", "projects", "experience", "contact"];

const PROJECTS = [
  {
    name: "Ocular AI",
    desc: "AI-powered ocular disease detection using fundus images — glaucoma, diabetic retinopathy, myopia — built with ophthalmologists.",
    tags: ["Computer Vision", "AI", "Healthcare"],
    href: "https://github.com/AdeenaZaib/Ocular-AI",
    rotate: "-rotate-1",
  },
  {
    name: "tiramisu",
    desc: "Full-stack catering management platform with real-time dynamic pricing, event draft workflows, and digital invoicing.",
    tags: ["Next.js", "Spring Boot", "PostgreSQL"],
    href: "https://tiramisu-mu.vercel.app/",
    rotate: "rotate-1",
  },
  {
    name: "Automated Clinical Reporting Engine",
    desc: "PDF generation pipeline with custom pagination and dynamic HTML/CSS rendering for 30-page medical reports.",
    tags: ["JavaScript", "n8n", "PDF"],
    href: null,
    rotate: "rotate-0",
  },
  {
    name: "Hybrid Parallel Sequence Alignment",
    desc: "Optimized Smith-Waterman alignment with inter/intra-sequence parallelism and traceback reconstruction.",
    tags: ["Parallel Computing", "C++", "Algorithms"],
    href: "https://github.com/AdeenaZaib/Hybrid-Parallel-Sequence-Alignment",
    rotate: "-rotate-1",
  },
  {
    name: "KLT Feature Tracking",
    desc: "GPU-accelerated KLT feature tracking for real-time computer vision using CUDA, OpenACC, and parallel optimization.",
    tags: ["CUDA", "OpenACC", "Computer Vision"],
    href: "https://github.com/AdeenaZaib/KLT-Feature-Tracking",
    rotate: "rotate-1",
  },
  {
    name: "LPG360",
    desc: "Web-based LPG Management System automating order management, inventory tracking, billing, and delivery.",
    tags: ["Full-Stack", "Web", "Business"],
    href: null,
    rotate: "rotate-0",
  },
];

const SKILLS = {
  Languages: ["C++", "C", "C#", "Python", "JavaScript", "Go", "HTML", "CSS"],
  "Frameworks & Libraries": ["React.js", "Next.js", "Node.js", "FastAPI", ".NET", "TensorFlow", "PyTorch", "Pandas"],
  "Developer Tools": ["Docker", "Git", "Figma", "MongoDB", "PostgreSQL", "SQL Server", "Blender"],
  Specializations: ["Computer Vision", "3D Reconstruction", "Parallel Computing", "Full-Stack Dev"],
};

const TAG_BG = [
  "bg-[#A3A380]/25 text-[#5C4A3A]",
  "bg-[#D7CE93]/70 text-[#5C4A3A]",
  "bg-[#D8A48F]/35 text-[#5C4A3A]",
  "bg-[#BB8588]/25 text-[#5C4A3A]",
];

// Sticker dots scattered decoratively
const DOTS = [
  { top: "12%", left: "6%",  size: 8,  color: "#D8A48F", opacity: 0.5 },
  { top: "18%", right: "8%", size: 6,  color: "#A3A380", opacity: 0.4 },
  { top: "55%", left: "3%",  size: 10, color: "#D7CE93", opacity: 0.6 },
  { top: "72%", right: "5%", size: 7,  color: "#BB8588", opacity: 0.4 },
  { top: "88%", left: "9%",  size: 5,  color: "#A3A380", opacity: 0.35 },
];

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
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
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ─── Scrapbook section label ─── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span
        style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.6rem", color: "#BB8588" }}
      >
        {children}
      </span>
      <div className="flex-1 border-b-2 border-dashed border-[#D7CE93]" />
      <span style={{ color: "#D7CE93", fontSize: "1.1rem" }}>✦</span>
    </div>
  );
}

/* ─── Tape strip component ─── */
function Tape({ color = "rgba(215,206,147,0.6)", rotate = "-2deg", style = {} }: { color?: string; rotate?: string; style?: React.CSSProperties }) {
  return (
    <div
      style={{
        position: "absolute",
        width: 52,
        height: 16,
        backgroundColor: color,
        borderRadius: 3,
        transform: `rotate(${rotate})`,
        zIndex: 10,
        ...style,
      }}
    />
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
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
    <div style={{ fontFamily: "var(--font-dm-sans), sans-serif", position: "relative" }}>

      {/* Scattered dots */}
      {DOTS.map((d, i) => (
        <div
          key={i}
          style={{
            position: "fixed",
            top: d.top,
            left: "left" in d ? d.left : undefined,
            right: "right" in d ? (d as { right: string }).right : undefined,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            backgroundColor: d.color,
            opacity: d.opacity,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      ))}

      {/* ── Nav ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-[#D7CE93]/60"
        style={{ backgroundColor: "rgba(247,244,235,0.88)", backdropFilter: "blur(16px)" }}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.45rem", color: "#5C4A3A", letterSpacing: "0.02em" }}>
            adeena.
          </span>
          <ul className="hidden md:flex gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a
                  href={`#${link}`}
                  style={{ fontFamily: "var(--font-dm-sans), sans-serif", fontSize: "0.82rem", textTransform: "capitalize", position: "relative", color: activeSection === link ? "#BB8588" : "rgba(92,74,58,0.6)", transition: "color 0.2s" }}
                >
                  {link}
                  <span style={{ position: "absolute", bottom: -2, left: 0, height: 2, borderRadius: 4, backgroundColor: "#BB8588", width: activeSection === link ? "100%" : "0%", transition: "width 0.3s ease" }} />
                </a>
              </li>
            ))}
          </ul>
          <button className="md:hidden text-[#5C4A3A]" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-[#D7CE93]/50 px-6 py-4 flex flex-col gap-4" style={{ backgroundColor: "#F7F4EB" }}>
            {NAV_LINKS.map((link) => (
              <a key={link} href={`#${link}`} onClick={() => setMenuOpen(false)} className="capitalize text-sm text-[#5C4A3A]">{link}</a>
            ))}
          </div>
        )}
      </nav>

      {/* ── Doodle circles (fixed, behind everything) ── */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 380, height: 380, borderRadius: "50%", border: "2.5px dashed rgba(163,163,128,0.35)", top: "8%", right: "-60px" }} />
        <div style={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", border: "2px dashed rgba(216,164,143,0.38)", top: "18%", right: "60px" }} />
        <div style={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", border: "2px dashed rgba(187,133,136,0.28)", bottom: "20%", left: "-60px" }} />
        <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", border: "2px dashed rgba(215,206,147,0.5)", bottom: "35%", left: "60px" }} />
        <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", border: "2px dashed rgba(163,163,128,0.25)", top: "55%", right: "5%" }} />
      </div>

      {/* ── Hero ── */}
      <header className="min-h-screen flex items-center justify-center px-6 pt-14 relative overflow-hidden">

        <div className="max-w-5xl w-full mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Text side */}
          <div
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(28px)",
              transition: "opacity 0.9s ease, transform 0.9s ease",
            }}
          >
            <div style={{ fontFamily: "var(--font-caveat), cursive", color: "#A3A380", fontSize: "1.1rem", letterSpacing: "0.08em", marginBottom: "0.5rem" }}>
              cs student &amp; builder ✦
            </div>
            <h1 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "clamp(3rem, 8vw, 5.5rem)", fontWeight: 700, color: "#5C4A3A", lineHeight: 1.1, marginBottom: "1.25rem" }}>
              Adeena<br />Zaib
            </h1>
            <p style={{ color: "rgba(92,74,58,0.68)", fontSize: "1rem", lineHeight: 1.75, maxWidth: 380, marginBottom: "2rem" }}>
              Building things at the intersection of{" "}
              <span style={{ color: "#BB8588", fontWeight: 600 }}>computer vision</span>,{" "}
              <span style={{ color: "#A3A380", fontWeight: 600 }}>parallel computing</span>, and{" "}
              <span style={{ color: "#D8A48F", fontWeight: 600 }}>full-stack development</span>.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a
                href="mailto:adeenazaib42@gmail.com"
                style={{ backgroundColor: "#BB8588", color: "#fff", padding: "0.6rem 1.6rem", borderRadius: 999, fontSize: "0.85rem", transition: "all 0.25s", display: "inline-block" }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#A3A380"; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#BB8588"; e.currentTarget.style.transform = "scale(1)"; }}
              >
                get in touch
              </a>
              <a
                href="https://github.com/AdeenaZaib"
                target="_blank"
                rel="noopener noreferrer"
                style={{ border: "1.5px solid #A3A380", color: "#5C4A3A", padding: "0.6rem 1.6rem", borderRadius: 999, fontSize: "0.85rem", transition: "all 0.25s", display: "inline-block" }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "rgba(215,206,147,0.35)"; e.currentTarget.style.transform = "scale(1.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Miffy polaroid */}
          <div
            className="flex justify-center md:justify-end"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0) rotate(2deg)" : "translateY(30px) rotate(2deg)",
              transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
            }}
          >
            <div style={{ position: "relative", display: "inline-block" }}>
              {/* Tape top */}
              <Tape color="rgba(215,206,147,0.65)" rotate="-3deg" style={{ top: -10, left: "50%", transform: "translateX(-50%) rotate(-3deg)" }} />
              {/* Polaroid frame */}
              <div style={{ backgroundColor: "#EDE7D9", padding: "14px 14px 44px 14px", boxShadow: "0 8px 32px rgba(92,74,58,0.13)", borderRadius: 4, border: "1px solid rgba(215,206,147,0.4)" }}>
                <Image
                  src="/miffy.png"
                  alt="Miffy"
                  width={220}
                  height={260}
                  style={{ display: "block", borderRadius: 2 }}
                  priority
                />
              </div>
              {/* little star sticker */}
              <div style={{ position: "absolute", bottom: 12, right: -16, fontSize: "1.4rem", transform: "rotate(15deg)" }}>✦</div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main className="max-w-5xl mx-auto px-6 py-20 space-y-32 relative" style={{ zIndex: 1 }}>

        {/* ── About ── */}
        <section id="about">
          <FadeIn><SectionLabel>about me</SectionLabel></FadeIn>
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <FadeIn delay={80}>
              {/* sticky-note style card */}
              <div style={{ position: "relative", backgroundColor: "#F0EBE0", borderRadius: 4, padding: "2rem", boxShadow: "3px 4px 18px rgba(92,74,58,0.09)", border: "1px solid rgba(215,206,147,0.45)" }}>
                <Tape color="rgba(216,164,143,0.55)" rotate="2deg" style={{ top: -10, left: 28 }} />
                <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "2rem", color: "#5C4A3A", fontWeight: 700, marginBottom: "1rem" }}>
                  Hi, I&apos;m Adeena
                </h2>
                <p style={{ color: "rgba(92,74,58,0.72)", lineHeight: 1.8, fontSize: "0.92rem", marginBottom: "0.85rem" }}>
                  Third-year BS Computer Science student at FAST NUCES Islamabad, graduating in 2027. I love building things — training models to detect eye diseases, writing GPU kernels for real-time vision, or shipping full-stack apps with clean UIs.
                </p>
                <p style={{ color: "rgba(92,74,58,0.72)", lineHeight: 1.8, fontSize: "0.92rem" }}>
                  Outside of code I enjoy design, problem solving, and finding the most elegant solution to an annoying problem.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={160}>
              <div style={{ position: "relative", backgroundColor: "#F0EBE0", borderRadius: 4, padding: "2rem", boxShadow: "3px 4px 18px rgba(92,74,58,0.09)", border: "1px solid rgba(215,206,147,0.45)", transform: "rotate(0.6deg)" }}>
                <Tape color="rgba(163,163,128,0.45)" rotate="-2deg" style={{ top: -10, right: 28 }} />
                <div style={{ fontFamily: "var(--font-caveat), cursive", color: "#A3A380", fontSize: "1.15rem", marginBottom: "1rem" }}>quick info ✦</div>
                <div className="space-y-3">
                  {[
                    ["Education", "FAST NUCES Islamabad — BS CS (2023–2027)"],
                    ["Previous", "IBA Community College Khairpur — A Levels (3As, 1B) | O Levels (7A*s, 2As)"],
                    ["Email", "adeenazaib42@gmail.com"],
                    ["GitHub", "github.com/AdeenaZaib"],
                    ["LinkedIn", "linkedin.com/in/adeena-zaib"],
                  ].map(([label, value]) => (
                    <div key={label} style={{ display: "flex", gap: "0.75rem" }}>
                      <span style={{ color: "#BB8588", fontSize: "0.8rem", fontWeight: 700, width: 76, flexShrink: 0, paddingTop: 2 }}>{label}</span>
                      <span style={{ color: "rgba(92,74,58,0.7)", fontSize: "0.83rem", lineHeight: 1.6 }}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ── Skills ── */}
        <section id="skills">
          <FadeIn><SectionLabel>skills</SectionLabel></FadeIn>
          <div className="grid sm:grid-cols-2 gap-6">
            {Object.entries(SKILLS).map(([category, items], ci) => {
              const bgs = ["rgba(215,206,147,0.48)", "rgba(216,164,143,0.35)", "rgba(163,163,128,0.28)", "rgba(187,133,136,0.28)"];
              const tapes = [
                { color: "rgba(215,206,147,0.65)", rotate: "-2deg" },
                { color: "rgba(216,164,143,0.55)", rotate: "2deg" },
                { color: "rgba(163,163,128,0.45)", rotate: "-1deg" },
                { color: "rgba(187,133,136,0.4)", rotate: "1.5deg" },
              ];
              const rotates = ["-0.8deg", "0.7deg", "-0.5deg", "0.9deg"];
              return (
                <FadeIn key={category} delay={ci * 70}>
                  <div style={{ position: "relative", backgroundColor: bgs[ci], borderRadius: 4, padding: "1.6rem", boxShadow: "3px 4px 16px rgba(92,74,58,0.08)", border: "1px solid rgba(215,206,147,0.4)", transform: `rotate(${rotates[ci]})` }}>
                    <Tape color={tapes[ci].color} rotate={tapes[ci].rotate} style={{ top: -9, left: 20 }} />
                    <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "#5C4A3A", fontWeight: 700, marginBottom: "1rem", fontSize: "1.05rem" }}>{category}</h3>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {items.map((skill, i) => (
                        <span key={skill} className={`${TAG_BG[i % TAG_BG.length]}`} style={{ padding: "0.2rem 0.75rem", borderRadius: 999, fontSize: "0.75rem", fontWeight: 500, transition: "transform 0.15s", display: "inline-block", cursor: "default" }}
                          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.06)")}
                          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects">
          <FadeIn><SectionLabel>projects</SectionLabel></FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project, i) => {
              const inner = (
                <div
                  style={{ position: "relative", backgroundColor: "#EDE7D9", borderRadius: 4, padding: "1.6rem", boxShadow: "3px 5px 18px rgba(92,74,58,0.09)", border: "1px solid rgba(215,206,147,0.6)", transition: "transform 0.25s, box-shadow 0.25s", height: "100%" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-3px) rotate(0deg)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "4px 10px 28px rgba(92,74,58,0.15)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = `rotate(${i % 2 === 0 ? "-0.7deg" : "0.7deg"})`; (e.currentTarget as HTMLDivElement).style.boxShadow = "3px 5px 18px rgba(92,74,58,0.09)"; }}
                >
                  <Tape
                    color={i % 3 === 0 ? "rgba(215,206,147,0.6)" : i % 3 === 1 ? "rgba(216,164,143,0.5)" : "rgba(163,163,128,0.45)"}
                    rotate={i % 2 === 0 ? "-2deg" : "2deg"}
                    style={{ top: -9, left: i % 2 === 0 ? 18 : undefined, right: i % 2 !== 0 ? 18 : undefined }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.6rem" }}>
                    <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "#5C4A3A", fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.35 }}>
                      {project.name}
                    </h3>
                    {project.href && <span style={{ color: "#BB8588", fontSize: "1rem", flexShrink: 0, marginLeft: 8 }}>↗</span>}
                  </div>
                  <p style={{ color: "rgba(92,74,58,0.65)", fontSize: "0.83rem", lineHeight: 1.7, marginBottom: "0.9rem" }}>{project.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                    {project.tags.map((tag, ti) => (
                      <span key={tag} className={TAG_BG[(i + ti) % TAG_BG.length]} style={{ padding: "0.15rem 0.65rem", borderRadius: 999, fontSize: "0.72rem", fontWeight: 500 }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
              return (
                <FadeIn key={project.name} delay={(i % 2) * 90}>
                  <div style={{ transform: `rotate(${i % 2 === 0 ? "-0.7deg" : "0.7deg"})` }}>
                    {project.href
                      ? <a href={project.href} target="_blank" rel="noopener noreferrer" style={{ display: "block", height: "100%" }}>{inner}</a>
                      : inner}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </section>

        {/* ── Experience ── */}
        <section id="experience">
          <FadeIn><SectionLabel>experience</SectionLabel></FadeIn>
          <div className="space-y-5">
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
                points: ["Evaluated assignments and provided academic support to students in DBMS."],
              },
              {
                role: "Operating System Lab Demonstrator",
                org: "FAST NUCES Islamabad",
                period: "August 2025 – December 2025",
                points: ["Guided students in system-level programming (processes, IPC, memory management) and evaluated assignments."],
              },
            ].map((exp, i) => (
              <FadeIn key={exp.role} delay={i * 90}>
                <div
                  style={{ position: "relative", backgroundColor: "#EDE7D9", borderRadius: 4, padding: "1.6rem", boxShadow: "3px 4px 16px rgba(92,74,58,0.08)", border: "1px solid rgba(215,206,147,0.6)", display: "flex", gap: "1.25rem", transform: `rotate(${i % 2 === 0 ? "-0.4deg" : "0.4deg"})` }}
                >
                  <Tape color="rgba(187,133,136,0.45)" rotate={i % 2 === 0 ? "-2deg" : "2deg"} style={{ top: -9, left: 22 }} />
                  <div style={{ width: 3, flexShrink: 0, borderRadius: 99, background: "linear-gradient(to bottom, #BB8588, #D7CE93)" }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.5rem 0.75rem", marginBottom: 4 }}>
                      <h3 style={{ fontFamily: "var(--font-playfair), serif", color: "#5C4A3A", fontWeight: 700, fontSize: "1.05rem" }}>{exp.role}</h3>
                      <span style={{ color: "#BB8588", fontSize: "0.75rem", fontWeight: 600 }}>{exp.period}</span>
                    </div>
                    <p style={{ color: "#A3A380", fontSize: "0.82rem", marginBottom: "0.65rem" }}>{exp.org}</p>
                    <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                      {exp.points.map(pt => (
                        <li key={pt} style={{ color: "rgba(92,74,58,0.65)", fontSize: "0.83rem", lineHeight: 1.7, display: "flex", gap: "0.5rem" }}>
                          <span style={{ color: "#D8A48F", flexShrink: 0, marginTop: 4 }}>–</span>{pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="pb-10">
          <FadeIn><SectionLabel>let&apos;s connect</SectionLabel></FadeIn>
          <FadeIn delay={80}>
            <div style={{ position: "relative", backgroundColor: "#FDFAF2", borderRadius: 4, padding: "3.5rem 2rem", textAlign: "center", boxShadow: "3px 6px 24px rgba(92,74,58,0.1)", border: "1px solid rgba(215,206,147,0.45)", background: "linear-gradient(135deg, rgba(215,206,147,0.45), rgba(216,164,143,0.28))" }}>
              <Tape color="rgba(215,206,147,0.7)" rotate="-2deg" style={{ top: -10, left: "50%", transform: "translateX(-50%) rotate(-2deg)" }} />
              <Tape color="rgba(163,163,128,0.5)" rotate="3deg" style={{ top: -10, left: "30%", transform: "translateX(-50%) rotate(3deg)" }} />
              <Tape color="rgba(216,164,143,0.5)" rotate="-1deg" style={{ top: -10, left: "70%", transform: "translateX(-50%) rotate(-1deg)" }} />

              <h2 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "2.4rem", color: "#5C4A3A", fontWeight: 700, marginBottom: "0.85rem" }}>
                Say Hello
              </h2>
              <p style={{ color: "rgba(92,74,58,0.65)", fontSize: "0.88rem", maxWidth: 340, margin: "0 auto 2.25rem", lineHeight: 1.75 }}>
                Open to internships, collabs, and interesting conversations.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.75rem" }}>
                {[
                  { label: "Email", href: "mailto:adeenazaib42@gmail.com" },
                  { label: "GitHub", href: "https://github.com/AdeenaZaib" },
                  { label: "LinkedIn", href: "https://www.linkedin.com/in/adeena-zaib-27435b247/" },
                ].map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    style={{ backgroundColor: "#BB8588", color: "#fff", padding: "0.6rem 1.8rem", borderRadius: 999, fontSize: "0.84rem", transition: "all 0.25s", display: "inline-block" }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#A3A380"; e.currentTarget.style.transform = "scale(1.05)"; }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = "#BB8588"; e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>
      </main>

      <footer style={{ textAlign: "center", padding: "2rem", color: "rgba(92,74,58,0.35)", borderTop: "1px dashed rgba(215,206,147,0.5)", fontFamily: "var(--font-caveat), cursive", fontSize: "0.95rem" }}>
        © 2025 Adeena Zaib · made with love &amp; Next.js ✦
      </footer>
    </div>
  );
}
