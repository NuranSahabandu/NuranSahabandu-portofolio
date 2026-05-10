"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { motion } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";

type CursorPhase = "idle" | "typing-name" | "typing-role" | "done";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef    = useRef<HTMLSpanElement>(null);
  const roleRef    = useRef<HTMLSpanElement>(null);

  const [phase, setPhase] = useState<CursorPhase>("idle");

  useGSAP(
    () => {
      gsap.registerPlugin(TextPlugin);

      gsap
        .timeline()
        .to(nameRef.current, {
          duration: 1.6,
          text: { value: "Hi, I'm Nuran Sahabandu" },
          ease: "none",
          onStart: () => setPhase("typing-name"),
        })
        .call(() => setPhase("typing-role"))
        .to(roleRef.current, {
          duration: 2.2,
          text: { value: "Full-Stack & Mobile Developer | AI/ML Enthusiast" },
          ease: "none",
          delay: 0.8,
        })
        .call(() => setPhase("done"));
    },
    { scope: sectionRef, dependencies: [] }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-8 overflow-hidden bg-bg"
    >
      <ParticleBackground />

      {/* Status pill */}
      {/* <div className="absolute top-6 right-6 flex items-center gap-2 rounded-full border border-green/30 bg-surface px-4 py-1.5">
        <span className="h-2 w-2 rounded-full bg-green animate-pulse" />
        <span className="font-mono text-green text-xs tracking-wide">
          Available for internships 2025
        </span>
      </div> */}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-4">
        <p className="font-mono text-green text-sm tracking-widest uppercase">
          $ whoami
        </p>

        <h1 className="font-mono text-3xl sm:text-5xl font-semibold text-text">
          <span ref={nameRef} />
          {phase === "typing-name" && (
            <span className="cursor-blink text-green ml-0.5">|</span>
          )}
        </h1>

        <p className="font-mono text-base sm:text-xl text-muted min-h-[1.5rem]">
          <span ref={roleRef} />
          {(phase === "typing-role" || phase === "done") && (
            <span className="cursor-blink text-green ml-0.5">|</span>
          )}
        </p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="font-mono text-xs tracking-widest uppercase">
          scroll to explore
        </span>
        <svg
          width="16"
          height="24"
          viewBox="0 0 16 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="14"
            height="22"
            rx="7"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
      </motion.div>
    </section>
  );
}
