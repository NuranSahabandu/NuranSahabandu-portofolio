"use client";

import { motion, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const vp = { once: true, margin: "-60px" } as const;

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function ContactContent() {
  return (
    <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center gap-12">

      {/* Card with traced border */}
      <div className="relative w-full p-10 sm:p-14 flex flex-col items-center gap-10">

        {/* SVG border trace — path draws a rounded rect over the card */}
        <motion.svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <motion.path
            d="M 5,0 L 95,0 Q 100,0 100,5 L 100,95 Q 100,100 95,100 L 5,100 Q 0,100 0,95 L 0,5 Q 0,0 5,0 Z"
            fill="none"
            stroke="#00ff41"
            strokeWidth="1"
            strokeOpacity="0.3"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={vp}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
          />
        </motion.svg>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl sm:text-5xl font-semibold text-text leading-tight"
        >
          Let&apos;s build something.
        </motion.h2>

        {/* Email terminal line */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.12 }}
          className="font-mono text-sm bg-bg border border-green/10 rounded-lg px-6 py-4 w-full text-left"
        >
          <span className="text-green select-none">$</span>{" "}
          <span className="text-muted">echo </span>
          <a
            href="mailto:sahabandunuran1@gmail.com"
            className="text-green hover:text-text transition-colors duration-150"
          >
            &quot;sahabandunuran1@gmail.com&quot;
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.22 }}
          className="flex flex-wrap justify-center items-center gap-10"
        >
          <a
            href="https://github.com/NuranSahabandu"
            className="flex items-center gap-2.5 text-muted hover:text-text transition-colors duration-150"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            <span className="font-mono text-sm">NuranSahabandu</span>
          </a>

          <a
            href="https://www.linkedin.com/in/nuran-sahabandu-24816a317"
            className="flex items-center gap-2.5 text-muted hover:text-text transition-colors duration-150"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedInIcon />
            <span className="font-mono text-sm">Nuran Sahabandu</span>
          </a>

          <span className="font-mono text-sm text-muted">+94 76 866 0480</span>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.35 }}
        className="font-mono text-muted text-xs pb-8"
      >
        © 2025 Nuran Sahabandu — Built with Next.js
      </motion.footer>

    </div>
  );
}
