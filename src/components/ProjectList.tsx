import { Fragment } from "react";
import { projects } from "@/content";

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
  return (
    <ul className="mt-8 border-t border-rule">
      {projects.map((p) => (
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
          <p className="-mx-2 flex items-start gap-3 md:-my-2 md:justify-end">
            <a className="link inline-block px-2 py-2.5" href={p.githubUrl} aria-label={`${p.title} on GitHub`}>
              GitHub
            </a>
            {p.liveUrl && (
              <a className="link inline-block px-2 py-2.5" href={p.liveUrl} aria-label={`${p.title} live site`}>
                Live
              </a>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
