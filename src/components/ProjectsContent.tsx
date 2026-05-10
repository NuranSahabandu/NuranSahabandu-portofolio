"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Project {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  type: "web" | "mobile" | "ai";
}

const projects: Project[] = [
  {
    title: "Project Alpha",
    description: "A full-stack web app built during coursework.",
    tech: ["Next.js", "TypeScript", "Supabase"],
    type: "web",
    githubUrl: "#",
  },
  {
    title: "Project Beta",
    description: "A cross-platform mobile app for task management.",
    tech: ["Flutter", "Firebase", "Dart"],
    type: "mobile",
    githubUrl: "#",
  },
  {
    title: "Project Gamma",
    description: "An ML model that classifies images using a CNN.",
    tech: ["Python", "TensorFlow", "Pandas"],
    type: "ai",
    githubUrl: "#",
  },
];

type Filter = "all" | "web" | "mobile" | "ai";

const typeConfig = {
  web: {
    border:    "border-green/40",
    badge:     "border-green/25 text-green",
    dot:       "bg-green",
    label:     "web",
  },
  mobile: {
    border:    "border-blue/40",
    badge:     "border-blue/25 text-blue",
    dot:       "bg-blue",
    label:     "mobile",
  },
  ai: {
    border:    "border-purple-500/40",
    badge:     "border-purple-500/25 text-purple-400",
    dot:       "bg-purple-400",
    label:     "ai",
  },
} as const;

const filters: Array<{ id: Filter; label: string; active: string }> = [
  { id: "all",    label: "All",    active: "border-text/40    text-text        bg-text/5" },
  { id: "web",    label: "Web",    active: "border-green/40   text-green       bg-green/5" },
  { id: "mobile", label: "Mobile", active: "border-blue/40    text-blue        bg-blue/5" },
  { id: "ai",     label: "AI",     active: "border-purple-500/40 text-purple-400 bg-purple-500/5" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cfg = typeConfig[project.type];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18, ease: "easeIn" } }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, ease: "easeOut", delay: index * 0.1 }}
      className={`project-card relative flex flex-col gap-4 rounded-xl border ${cfg.border} bg-surface p-6 overflow-hidden`}
    >
      {/* Scanline overlay */}
      <div className="scanline-sweep absolute inset-x-0 top-0 h-2/5 pointer-events-none" />

      {/* Title + type pill */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-mono text-text font-semibold text-base leading-snug">
          {project.title}
        </h3>
        <span
          className={`flex-shrink-0 flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest ${cfg.badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
          {cfg.label}
        </span>
      </div>

      {/* Description */}
      <p className="text-muted text-sm leading-relaxed">{project.description}</p>

      {/* Tech badges */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className={`font-mono text-[11px] border rounded px-2 py-0.5 ${cfg.badge}`}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4 pt-3 border-t border-white/5">
        <a
          href={project.githubUrl}
          className="font-mono text-xs text-muted hover:text-text transition-colors duration-150"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub →
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="font-mono text-xs text-muted hover:text-text transition-colors duration-150"
            target="_blank"
            rel="noopener noreferrer"
          >
            Live →
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsContent() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = projects.filter((p) => filter === "all" || p.type === filter);

  return (
    <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-10">
      {/* Heading */}
      <div>
        <p className="font-mono text-blue text-sm tracking-widest uppercase mb-3">
          // projects
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-text">
          Things I&apos;ve built
        </h2>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`font-mono text-xs tracking-widest uppercase border rounded-full px-4 py-1.5 transition-all duration-200 ${
              filter === f.id
                ? f.active
                : "border-green/10 text-muted hover:border-green/30 hover:text-text"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
