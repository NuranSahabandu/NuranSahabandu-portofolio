import { experience } from "@/content";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section pt-0!">
      <div className="shell grid gap-x-8 gap-y-6 lg:grid-cols-[calc(96px+19rem)_minmax(0,1fr)] lg:gap-x-6">
        <h2 id="experience-title" className="title">
          Experience
        </h2>
        <ul>
          {experience.map((job) => (
            <li key={job.company}>
              <h3 className="skills-lead">{job.role}</h3>
              <p className="mt-1 text-2xl text-ice">{job.company}</p>
              <p className="mt-4 max-w-[62ch] text-[1.1875rem] leading-normal">{job.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
