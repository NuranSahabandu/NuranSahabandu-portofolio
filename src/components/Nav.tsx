"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = [
  { label: "About",    href: "#about" },
  { label: "Skills",   href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact" },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-b border-green/10"
          : "bg-transparent"
      }`}
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
    >
      <div className="max-w-5xl mx-auto px-8 h-16 flex items-center justify-between">
        <a
          href="#hero"
          className="font-mono text-green font-bold text-xl tracking-tight hover:opacity-70 transition-opacity duration-150"
        >
          NS
        </a>

        <div className="flex items-center gap-6 sm:gap-8">
          <ul className="flex items-center gap-6 sm:gap-8">
            {links.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="font-mono text-muted text-sm hover:text-text transition-colors duration-150"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/Nuran-Sahabandu_CV.pdf"
            download="Nuran-Sahabandu_CV.pdf"
            className="font-mono text-xs tracking-widest uppercase border border-green/40 text-green rounded-full px-4 py-1.5 hover:bg-green/10 transition-colors duration-150 whitespace-nowrap"
          >
            Download CV
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
