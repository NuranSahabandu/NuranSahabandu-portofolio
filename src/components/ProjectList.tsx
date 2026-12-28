"use client";

import { Fragment, useState } from "react";
import { projects, type ProjectType } from "@/content";

type Filter = "all" | ProjectType;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "devops", label: "DevOps" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI" },
];

/** Renders `code` spans written with backticks in the project copy. */
function Copy({ text }: { text: string }) {
  return text.split("`").map((part, i) =>
    i % 2 ? (
      <code key={i} className="font-mono text-[0.92em] text-ice">
        {part}
      </code>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function ProjectList() {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = projects.filter((p) => filter === "all" || p.type === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-6 flex flex-wrap gap-x-6">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className="filter min-h-11 cursor-pointer"
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className="mt-6 border-t border-rule">
        {shown.map((p) => (
          <li
            key={p.title}
            className="grid gap-x-8 gap-y-1 border-b border-rule py-5 md:grid-cols-[13rem_minmax(0,1fr)_9rem]"
          >
            <h3 className="text-lg font-semibold">{p.title}</h3>
            <div className="max-w-[68ch]">
              <p>
                <Copy text={p.description} />
              </p>
              <p className="mt-1 text-muted">{p.tech.join(", ")}</p>
            </div>
            <p className="flex gap-6 md:justify-end">
              <a className="link inline-block py-2 md:py-0" href={p.githubUrl} aria-label={`${p.title} on GitHub`}>
                GitHub
              </a>
              {p.liveUrl && (
                <a className="link inline-block py-2 md:py-0" href={p.liveUrl} aria-label={`${p.title} live site`}>
                  Live
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
