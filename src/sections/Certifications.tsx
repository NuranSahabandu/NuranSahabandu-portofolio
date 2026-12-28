import { certifications } from "@/content";

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section">
      <div className="shell">
        <h2 id="certifications-title" className="title">
          Certifications
        </h2>
        <p className="mt-3 text-lg text-muted">Course completion certificates.</p>
        <ul className="mt-8 border-t border-rule">
          {certifications.map((c) => (
            <li
              key={c.name}
              className="grid items-baseline gap-x-8 border-b border-rule py-3 text-lg lg:grid-cols-[minmax(0,1fr)_15rem_6rem]"
            >
              <h3 className="text-xl font-semibold">
                {c.url ? (
                  <a className="link inline-block py-2.5" href={c.url}>
                    {c.name}
                  </a>
                ) : (
                  <span className="inline-block py-2.5">{c.name}</span>
                )}
              </h3>
              <p>{c.issuer}</p>
              <p className="text-muted lg:text-right">{c.issued}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
