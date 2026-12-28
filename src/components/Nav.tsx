"use client";

import { useEffect, useRef, useState } from "react";
import { certifications, profile } from "@/content";

const links = [
  { label: "Delivery", href: "#delivery" },
  { label: "Experience", href: "#experience" },
  ...(certifications.length ? [{ label: "Certifications", href: "#certifications" }] : []),
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 bg-ground">
      <nav aria-label="Main" className="shell flex min-h-16 flex-wrap items-center justify-between gap-x-6">
        <a href="#top" className="py-3 text-lg font-bold">
          {profile.name}
        </a>

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-3 min-h-11 cursor-pointer px-3 text-lg font-semibold lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul
          id="menu"
          className={`${open ? "grid" : "hidden"} w-full grid-cols-2 gap-x-6 pb-5 lg:flex lg:w-auto lg:gap-x-7 lg:pb-0`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="link-quiet block py-3 text-lg lg:text-base">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cv} download className="link-quiet block py-3 text-lg font-semibold lg:text-base">
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
