"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  MapPin,
  Sun,
  Moon,
  Languages,
  FileDown,
  ArrowUpRight,
  X,
  Copy,
  Check,
  Menu,
  Terminal,
  ShieldCheck,
  Code2,
  Cpu,
  GraduationCap,
  Briefcase,
  Layers,
  Wrench,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { portfolioData, Language, ProjectItem } from "@/data/portfolioData";

const SECTION_IDS = [
  "inicio",
  "experiencia",
  "proyectos",
  "sobre-mi",
  "habilidades",
  "formacion",
  "contacto",
] as const;

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function PortfolioPage() {
  const [lang, setLang] = useState<Language>("es");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("inicio");

  const t = portfolioData[lang];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTION_IDS[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(t.contact.emailLabel);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const navLinks = [
    { href: "#inicio", id: "inicio", label: lang === "es" ? "Inicio" : "Home" },
    { href: "#experiencia", id: "experiencia", label: t.nav.experience },
    { href: "#proyectos", id: "proyectos", label: t.nav.projects },
    { href: "#sobre-mi", id: "sobre-mi", label: t.nav.about },
    { href: "#habilidades", id: "habilidades", label: t.nav.skills },
    { href: "#formacion", id: "formacion", label: t.nav.education },
    { href: "#contacto", id: "contacto", label: t.nav.contact },
  ];

  const getProjectIcon = (id: string) => {
    if (id.includes("nexus")) return <Cpu className="h-4 w-4 text-sky-400" />;
    if (id.includes("sla") || id.includes("incident"))
      return <ShieldCheck className="h-4 w-4 text-cyan-400" />;
    if (id.includes("qa"))
      return <Terminal className="h-4 w-4 text-emerald-400" />;
    return <ShieldCheck className="h-4 w-4 text-indigo-400" />;
  };

  const getSkillCategoryIcon = (index: number) => {
    const icons = [
      <Code2 key="code" className="h-4 w-4 text-sky-500" />,
      <Layers key="qa" className="h-4 w-4 text-emerald-500" />,
      <ShieldCheck key="sec" className="h-4 w-4 text-indigo-500" />,
      <Wrench key="tools" className="h-4 w-4 text-amber-500" />,
    ];
    return icons[index % icons.length];
  };

  const getEducationBadgeStyle = (type: string) => {
    const isDegree =
      type.toLowerCase().includes("título") ||
      type.toLowerCase().includes("degree");
    const isDiploma =
      type.toLowerCase().includes("diplomado") ||
      type.toLowerCase().includes("diploma");

    if (isDegree) {
      return darkMode
        ? "border-sky-500/40 bg-sky-500/15 text-sky-300"
        : "border-sky-200 bg-sky-50 text-sky-800";
    }
    if (isDiploma) {
      return darkMode
        ? "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
        : "border-indigo-200/80 bg-indigo-50/70 text-indigo-800";
    }
    return darkMode
      ? "border-slate-700 bg-slate-800/80 text-slate-300"
      : "border-slate-200 bg-slate-50 text-slate-700";
  };

  const mutedTextClass = darkMode ? "text-slate-400" : "text-slate-600";
  const accentLabelClass = darkMode ? "text-sky-400" : "text-slate-700";
  const cardSurfaceClass = darkMode
    ? "border-slate-800 bg-slate-900/60"
    : "border-slate-200/90 bg-white shadow-2xs";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "bg-[#0B1120] text-slate-100" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      {/* BLOQUE SUPERIOR COMPACTO: NAVEGACIÓN + HERO */}
      <div className="relative overflow-hidden bg-[#0B1120] text-slate-100">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[110px]" />

        {/* Navbar con Scroll Spy */}
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0B1120]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 sm:px-8">
            <a
              href="#inicio"
              className="group flex items-center gap-1.5 text-xl font-bold tracking-tight text-white"
            >
              <span>SGP</span>
              <span className="h-2 w-2 rounded-full bg-sky-400 transition-transform group-hover:scale-125" />
            </a>

            <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative py-1 transition-colors ${
                      isActive
                        ? "font-semibold text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-sky-400" />
                    )}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLang(lang === "es" ? "en" : "es")}
                className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/50 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-all hover:border-sky-400/60 hover:bg-slate-800 hover:text-white sm:text-sm"
                aria-label="Cambiar idioma"
              >
                <Languages className="h-4 w-4 text-sky-400" />
                <span>{lang.toUpperCase()}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="rounded-lg border border-slate-700/80 bg-slate-800/50 p-2 text-slate-200 transition-all hover:border-sky-400/60 hover:bg-slate-800 hover:text-white"
                aria-label="Alternar tema de contenido"
                title={
                  darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
                }
              >
                {darkMode ? (
                  <Sun className="h-4 w-4 text-amber-300" />
                ) : (
                  <Moon className="h-4 w-4 text-sky-300" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-lg border border-slate-700/80 p-2 text-slate-100 md:hidden"
                aria-label="Abrir menú"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav className="border-t border-slate-800 bg-[#0B1120] px-6 py-4 md:hidden">
              <ul className="flex flex-col space-y-3 text-base">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block ${
                        activeSection === link.id
                          ? "font-semibold text-sky-400"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </header>

        {/* Hero */}
        <section
          id="inicio"
          className="relative mx-auto max-w-6xl scroll-mt-24 px-6 pb-10 pt-12 sm:px-8 sm:pt-16"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>
                  {lang === "es"
                    ? "Disponible para oportunidades en TI, QA, Desarrollo y Ciberseguridad"
                    : "Open to opportunities in IT, QA, Development & Cybersecurity"}
                </span>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-sky-400 sm:text-sm">
                  {t.hero.title}
                </p>
                <h1 className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
                  {t.hero.name}
                </h1>
              </div>

              <p className="text-base font-medium text-slate-200 sm:text-xl">
                {t.hero.specialties.replace(/\|/g, "·")}
              </p>

              <p className="max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base">
                {t.hero.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/10 transition-all hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  <Sparkles className="h-4 w-4 text-sky-600" />
                  <span>{t.hero.viewProjectsBtn}</span>
                </a>

                <a
                  href={
                    lang === "en"
                      ? "/resume-sergio-garcia-puente.pdf"
                      : "/cv-sergio-garcia-puente.pdf"
                  }
                  download={
                    lang === "en"
                      ? "Sergio-Garcia-Puente-Resume.pdf"
                      : "CV-Sergio-Garcia-Puente.pdf"
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-5 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:bg-slate-800"
                >
                  <FileDown className="h-4 w-4 text-sky-400" />
                  <span>
                    {lang === "es" ? "Descargar CV" : "Download Resume"}
                  </span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-5 backdrop-blur-xs lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                {lang === "es" ? "Resumen Técnico" : "Technical Snapshot"}
              </p>
              <dl className="mt-4 space-y-3.5 text-sm">
                {t.about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-slate-800/80 pb-2.5 last:border-none last:pb-0"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 font-medium text-slate-100">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/90 pt-4 text-sm">
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="h-4 w-4 text-sky-400" />
              <span>{t.hero.location}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/sergiogarcia-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/50 hover:text-white sm:text-sm"
              >
                <LinkedinIcon className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <a
                href="https://github.com/sergarciap-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition-all hover:border-sky-400/50 hover:text-white sm:text-sm"
              >
                <GithubIcon className="h-4 w-4 text-sky-400" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <main className="mx-auto max-w-6xl space-y-14 px-6 py-12 sm:space-y-16 sm:px-8 sm:py-16">
        {/* EXPERIENCIA PROFESIONAL */}
        <section id="experiencia" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-sky-400"
                  : "border-slate-200 bg-white text-slate-800 shadow-2xs"
              }`}
            >
              <Briefcase className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {t.experience.heading}
              </h2>
              <p className={`text-sm ${mutedTextClass}`}>
                {t.experience.subheading}
              </p>
            </div>
          </div>

          <div
            className={`relative ml-3 space-y-5 border-l-2 pl-6 sm:ml-4 sm:pl-8 ${
              darkMode ? "border-slate-800" : "border-slate-200"
            }`}
          >
            {t.experience.items.map((exp, idx) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className={`relative rounded-xl border p-5 transition-all sm:p-6 ${cardSurfaceClass} ${
                  darkMode ? "hover:border-slate-700" : "hover:border-slate-300"
                }`}
              >
                <span
                  className={`absolute -left-[33px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full ring-4 sm:-left-[41px] sm:top-7 ${
                    idx === 0
                      ? darkMode
                        ? "bg-sky-400 ring-[#0B1120]"
                        : "bg-sky-600 ring-[#F8FAFC]"
                      : darkMode
                        ? "bg-slate-600 ring-[#0B1120]"
                        : "bg-slate-400 ring-[#F8FAFC]"
                  }`}
                />

                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-lg font-bold">{exp.role}</h3>
                    <p
                      className={`text-sm font-semibold ${
                        darkMode ? "text-sky-400" : "text-slate-700"
                      }`}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <span
                    className={`w-fit shrink-0 rounded-full border px-3 py-0.5 font-mono text-xs font-medium ${
                      darkMode
                        ? "border-slate-700 bg-slate-800/80 text-slate-300"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul
                  className={`mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {exp.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2">
                      <span
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          darkMode ? "bg-sky-400" : "bg-sky-600"
                        }`}
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* PROYECTOS DESTACADOS */}
        <section id="proyectos" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-sky-400"
                  : "border-slate-200 bg-white text-slate-800 shadow-2xs"
              }`}
            >
              <Code2 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {t.projects.heading}
              </h2>
              <p className={`text-sm ${mutedTextClass}`}>
                {t.projects.subheading}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.projects.items.map((project) => (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 hover:-translate-y-1 ${cardSurfaceClass} ${
                  darkMode
                    ? "hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-950/30"
                    : "hover:border-slate-300 hover:shadow-md"
                }`}
              >
                <div className="space-y-3.5">
                  <div
                    className={`overflow-hidden rounded-lg border ${
                      darkMode
                        ? "border-slate-800 bg-[#0B1120]"
                        : "border-slate-200 bg-slate-900 text-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-800 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-slate-600" />
                        <span className="h-2 w-2 rounded-full bg-slate-600" />
                        <span className="h-2 w-2 rounded-full bg-slate-600" />
                      </div>
                      {getProjectIcon(project.id)}
                    </div>
                    <div className="px-3 py-2.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                        {project.category}
                      </span>
                      <p className="mt-0.5 truncate text-xs text-slate-300">
                        {project.screenshotPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold tracking-tight">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        darkMode ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md border px-2 py-0.5 font-mono text-xs font-medium ${
                          darkMode
                            ? "border-slate-800 bg-slate-800/70 text-slate-200"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-5 flex items-center justify-between gap-2 border-t pt-3.5 text-[13px] font-semibold ${
                    darkMode ? "border-slate-800" : "border-slate-100"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap transition-colors ${
                      darkMode
                        ? "text-sky-400 hover:text-sky-300"
                        : "text-slate-900 hover:text-sky-600"
                    }`}
                  >
                    <span>{t.projects.labels.viewDetails}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 transition-colors ${
                          darkMode
                            ? "text-cyan-300 hover:bg-slate-800 hover:text-white"
                            : "text-sky-700 hover:bg-sky-50"
                        }`}
                      >
                        <span>{t.projects.labels.liveDemo}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 transition-colors ${
                        darkMode
                          ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SOBRE MÍ (SECCIÓN INDEPENDIENTE) */}
        <section id="sobre-mi" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-sky-400"
                  : "border-slate-200 bg-white text-slate-800 shadow-2xs"
              }`}
            >
              <UserCheck className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {t.about.heading}
              </h2>
              <p className={`text-sm ${mutedTextClass}`}>
                {t.about.subheading}
              </p>
            </div>
          </div>

          <div className={`rounded-xl border p-6 ${cardSurfaceClass}`}>
            <div
              className={`space-y-3.5 text-sm leading-relaxed sm:text-base ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* HABILIDADES TÉCNICAS (SECCIÓN INDEPENDIENTE) */}
        <section id="habilidades" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-sky-400"
                  : "border-slate-200 bg-white text-slate-800 shadow-2xs"
              }`}
            >
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {t.skills.heading}
              </h2>
              <p className={`text-sm ${mutedTextClass}`}>
                {t.skills.subheading}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {t.skills.categories.map((category, index) => (
              <div
                key={category.title}
                className={`flex flex-col justify-between rounded-xl border p-5 transition-all ${cardSurfaceClass} ${
                  darkMode ? "hover:border-slate-700" : "hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 border-b border-slate-200/60 pb-2.5 dark:border-slate-800">
                    {getSkillCategoryIcon(index)}
                    <h3 className="text-xs font-bold uppercase tracking-wider">
                      {category.title}
                    </h3>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`cursor-default rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-150 hover:-translate-y-0.5 ${
                          darkMode
                            ? "border-slate-800 bg-slate-800/70 text-slate-200 hover:border-sky-400/60 hover:text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50/70 hover:text-slate-950"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FORMACIÓN ACADÉMICA */}
        <section id="formacion" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-sky-400"
                  : "border-slate-200 bg-white text-slate-800 shadow-2xs"
              }`}
            >
              <GraduationCap className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {t.education.heading}
              </h2>
              <p className={`text-sm ${mutedTextClass}`}>
                {t.education.subheading}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {t.education.items.map((edu) => (
              <div
                key={edu.degree}
                className={`flex items-start justify-between gap-3 rounded-xl border p-4 transition-colors ${cardSurfaceClass} ${
                  darkMode ? "hover:border-slate-700" : "hover:border-slate-300"
                }`}
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold leading-snug sm:text-base">
                    {edu.degree}
                  </h3>
                  <p className={`mt-1 text-xs sm:text-sm ${mutedTextClass}`}>
                    {edu.institution}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getEducationBadgeStyle(
                    edu.type,
                  )}`}
                >
                  {edu.type}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="scroll-mt-24">
          <div className={`rounded-2xl border p-6 sm:p-8 ${cardSurfaceClass}`}>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="text-2xl font-bold tracking-tight">
                  {t.contact.heading}
                </h2>
                <p
                  className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
                    darkMode ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {t.contact.message}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${t.contact.emailLabel}`}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                      darkMode
                        ? "bg-white text-slate-950 hover:bg-slate-200"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.contact.emailLabel}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
                      darkMode
                        ? "border-slate-700 bg-slate-800/60 text-slate-200 hover:border-sky-400/60"
                        : "border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300"
                    }`}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        <span>{t.contact.copiedFeedback}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>{t.contact.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-3 text-sm font-medium md:col-span-5 md:border-l md:border-slate-200/70 md:pl-8 dark:md:border-slate-800">
                <div className="flex items-center gap-3">
                  <MapPin className={`h-4 w-4 ${accentLabelClass}`} />
                  <span>{t.contact.locationLabel}</span>
                </div>

                <a
                  href="https://www.linkedin.com/in/sergiogarcia-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3 transition-colors ${
                    darkMode ? "hover:text-sky-400" : "hover:text-sky-700"
                  }`}
                >
                  <LinkedinIcon className={`h-4 w-4 ${accentLabelClass}`} />
                  <span>linkedin.com/in/sergiogarcia-dev</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="https://github.com/sergarciap-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3 transition-colors ${
                    darkMode ? "hover:text-sky-400" : "hover:text-sky-700"
                  }`}
                >
                  <GithubIcon className={`h-4 w-4 ${accentLabelClass}`} />
                  <span>github.com/sergarciap-dev</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* PIE DE PÁGINA BILINGÜE */}
      <footer
        className={`border-t py-5 text-center text-sm font-medium ${
          darkMode
            ? "border-slate-800 text-slate-400"
            : "border-slate-200 text-slate-600"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          {lang === "es"
            ? "© 2026 Sergio García Puente · Ingeniero en Informática"
            : "© 2026 Sergio García Puente · Computer Engineer"}
        </div>
      </footer>

      {/* MODAL DE DETALLE TÉCNICO DE PROYECTO */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-6 shadow-2xl sm:p-8 ${
              darkMode
                ? "border-slate-800 bg-[#0B1120] text-slate-100"
                : "border-slate-200 bg-white text-slate-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200/60 pb-4 dark:border-slate-800">
              <div>
                <span
                  className={`font-mono text-xs font-semibold uppercase tracking-wider sm:text-sm ${accentLabelClass}`}
                >
                  {selectedProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-bold sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={`rounded-lg border p-2 transition-colors ${
                  darkMode
                    ? "border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
                aria-label="Cerrar detalle"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm leading-relaxed sm:text-base">
              <div>
                <h4 className={`font-bold ${accentLabelClass}`}>
                  {t.projects.labels.problem}
                </h4>
                <p className="mt-1">{selectedProject.problem}</p>
              </div>

              <div>
                <h4 className={`font-bold ${accentLabelClass}`}>
                  {t.projects.labels.solution}
                </h4>
                <p className="mt-1">{selectedProject.solution}</p>
              </div>

              <div>
                <h4 className={`font-bold ${accentLabelClass}`}>
                  {t.projects.labels.technologies}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-medium sm:text-sm ${
                        darkMode
                          ? "border-slate-800 bg-slate-800/80 text-slate-100"
                          : "border-slate-200 bg-slate-50 text-slate-800"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/60 pt-5 dark:border-slate-800">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                    darkMode
                      ? "bg-white text-slate-950 hover:bg-slate-200"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{t.projects.labels.repository}</span>
                </a>

                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-medium ${
                      darkMode
                        ? "border-slate-700 text-slate-100 hover:bg-slate-800"
                        : "border-slate-200 text-slate-900 hover:bg-slate-50"
                    }`}
                  >
                    <span>{t.projects.labels.liveDemo}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
