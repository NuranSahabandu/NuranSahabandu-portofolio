import { certifications } from "@/content";

export default function Certifications() {
  if (!certifications.length) return null;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="section bg-blue text-white">
      <div className="shell">
        <h2 id="certifications-title" className="title">
          Certifications
        </h2>
        <p className="mt-4 text-2xl">Course completion certificates.</p>
        <ul className="mt-10 border-t-2 border-white">
          {certifications.map((c) => (
            <li
              key={c.name}
              className="grid items-baseline gap-x-8 gap-y-1 border-b-2 border-white py-5 text-xl font-bold lg:grid-cols-[minmax(0,1fr)_15rem_6rem]"
            >
              <h3 className="text-2xl sm:text-3xl">
                {c.url ? (
                  <a className="link-on-blue" href={c.url}>
                    {c.name}
                  </a>
                ) : (
                  c.name
                )}
              </h3>
              <p>{c.issuer}</p>
              <p className="lg:text-right">{c.issued}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
