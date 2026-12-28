import { stations } from "@/content";

export default function Delivery() {
  return (
    <section id="delivery" aria-labelledby="delivery-title" className="section">
      <div className="shell">
        <h2 id="delivery-title" className="title">
          How a change gets from a branch to a running cluster
        </h2>
        <ol className="stops">
          {stations.map((s) => (
            <li key={s.id} id={s.id} data-line={s.line} className="stop">
              <svg viewBox="0 0 72 60" width="72" height="60" aria-hidden="true" focusable="false">
                {s.line !== "main" && <path d="M16 -20C16 22 54 -4 54 28" />}
                <circle cx={s.line === "main" ? 16 : 54} cy="28" r="11" />
              </svg>
              <h3>{s.name}</h3>
              <div>
                <p>{s.explains}</p>
                {s.usedIn && (
                  <p className="mt-3 text-muted">
                    {s.usedIn.text}{" "}
                    <a className="link" href={s.usedIn.href}>
                      See {s.usedIn.repo}
                    </a>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
