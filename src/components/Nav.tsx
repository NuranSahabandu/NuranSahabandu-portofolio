"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { certifications, profile } from "@/content";

const links = [
  { label: "Experience", href: "#experience" },
  ...(certifications.length ? [{ label: "Certifications", href: "#certifications" }] : []),
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // The current section is whichever one crosses a line a third of the way down the screen.
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `#${e.target.id}`;
          if (e.isIntersecting) setCurrent(href);
          else setCurrent((c) => (c === href ? null : c));
        }
      },
      { rootMargin: "-33% 0px -66% 0px" },
    );
    links.forEach((l) => {
      const section = document.querySelector(l.href);
      if (section) seen.observe(section);
    });
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPress);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-20 bg-ground text-text">
      <noscript>
        <style>{"#menu{display:grid}#menu-button{display:none}@media(min-width:64rem){#menu{display:flex}}"}</style>
      </noscript>
      <nav aria-label="Main" className="shell flex min-h-16 flex-wrap items-center justify-between gap-x-6">
        <Link href="/#top" className="py-3 text-lg font-bold">
          {profile.name}
        </Link>

        <button
          ref={button}
          id="menu-button"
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
              <a
                href={`/${l.href}`}
                aria-current={current === l.href ? "location" : undefined}
                onClick={() => setOpen(false)}
                className="link-quiet block py-3 text-lg lg:text-base"
              >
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
