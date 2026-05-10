"use client";

import { motion, type Variants } from "framer-motion";

interface SkillCategory {
  id: string;
  label: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  { id: "languages", label: "// languages", skills: ["JavaScript", "TypeScript", "Python", "Java", "Dart"] },
  { id: "frontend",  label: "// frontend",  skills: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"] },
  { id: "mobile",    label: "// mobile",    skills: ["Flutter", "React Native"] },
  { id: "backend",   label: "// backend",   skills: ["Node.js", "Express", "FastAPI"] },
  { id: "ai-ml",     label: "// ai / ml",   skills: ["TensorFlow", "scikit-learn", "Pandas", "NumPy"] },
  { id: "tools",     label: "// tools",     skills: ["Git", "Docker", "Firebase", "Supabase"] },
];

const rowVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

const badgeVariants: Variants = {
  hidden:  { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function SkillsContent() {
  return (
    <motion.div
      className="relative z-10 w-full max-w-3xl mx-auto rounded-xl border border-green/20 overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {/* Terminal chrome */}
      <div className="flex items-center gap-2 px-5 py-3 bg-surface border-b border-green/10">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-4 font-mono text-muted text-xs">
          nuran@sliit — ~/skills.sh
        </span>
      </div>

      {/* Terminal body */}
      <div className="bg-bg px-6 py-6 flex flex-col gap-7">
        <p className="font-mono text-sm">
          <span className="text-green">$</span>{" "}
          <span className="text-text">cat skills.txt</span>
        </p>

        {categories.map((cat) => (
          <motion.div
            key={cat.id}
            variants={rowVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="flex flex-col gap-3"
          >
            <span className="font-mono text-green/80 text-xs tracking-wider">
              {cat.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <motion.span
                  key={skill}
                  variants={badgeVariants}
                  className="font-mono text-xs text-text border border-green/25 bg-surface rounded px-3 py-1.5 cursor-default transition-all duration-200 hover:border-green/60 hover:text-green hover:shadow-[0_0_10px_rgba(0,255,65,0.2)]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
