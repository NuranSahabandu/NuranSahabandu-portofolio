import { about } from "@/content";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell grid gap-x-8 gap-y-8 md:grid-cols-[13rem_minmax(0,1fr)]">
        <h2 id="about-title" className="title">
          About
        </h2>
        <div>
          <p className="max-w-[34ch] text-2xl leading-snug sm:text-3xl">{about.bio}</p>
          <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-5">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-muted">{f.label}</dt>
                <dd className="text-xl font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-10 text-muted">Currently learning</h3>
          <p className="text-xl">{about.learning.join(", ")}</p>
        </div>
      </div>
    </section>
  );
}
