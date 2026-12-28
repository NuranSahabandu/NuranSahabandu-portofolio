import { skills } from "@/content";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section bg-navy">
      <div className="shell">
        <h2 id="skills-title" className="title">
          Skills
        </h2>
        <dl className="mt-10">
          {skills.map((group, i) => (
            <div key={group.label} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className={i === 0 ? "pt-1 text-lg text-ice md:pt-3" : "text-lg text-ice"}>{group.label}</dt>
              <dd className={i === 0 ? "skills-lead" : "text-xl"}>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
