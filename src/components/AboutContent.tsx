"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const viewport = { once: true, margin: "-80px" } as const;

const stats = [
  { label: "University", value: "SLIIT" },
  { label: "Year",       value: "2nd" },
  { label: "Focus",      value: "Full-Stack + Mobile + AI" },
] as const;

const learning = [
  { icon: "▲", name: "Next.js 16" },
  { icon: "⬢", name: "MERN Stack" },
  { icon: "◈", name: "React Native + Expo" },
  { icon: "◎", name: "Machine Learning" },
  { icon: "☕", name: "Java + Spring Boot" },
] as const;

export default function AboutContent() {
  return (
    <div className="relative z-10 max-w-3xl w-full mx-auto flex flex-col gap-14">

      {/* Bio */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <p className="font-mono text-blue text-sm tracking-widest uppercase mb-5">
          // about
        </p>
        <p className="text-xl sm:text-2xl text-text leading-relaxed">
          2nd-year IT student at SLIIT exploring the full stack — from mobile apps to AI
          models.{" "}
          <span className="text-green">
            I build things that work and look good doing it.
          </span>
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col gap-1.5 rounded-lg border border-green/20 bg-bg px-5 py-4"
          >
            <span className="font-mono text-muted text-xs tracking-widest uppercase">
              {stat.label}
            </span>
            <span className="font-mono text-text text-sm font-semibold">
              {stat.value}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Currently learning */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
      >
        <p className="font-mono text-muted text-xs tracking-widest uppercase mb-4">
          $ currently learning
        </p>
        <div className="flex flex-wrap gap-3">
          {learning.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 rounded-full border border-blue/20 bg-bg px-4 py-2"
            >
              <span className="text-blue text-sm" aria-hidden="true">
                {item.icon}
              </span>
              <span className="font-mono text-text text-sm">{item.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

    </div>
  );
}
