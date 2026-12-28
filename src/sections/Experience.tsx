import { experience } from "@/content";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section bg-blue text-white">
      <div className="shell grid gap-x-6 gap-y-8 lg:grid-cols-[calc(96px+19rem)_minmax(0,1fr)]">
        <h2 id="experience-title" className="title">
          Experience
        </h2>
        <ul>
          {experience.map((job) => (
            <li key={job.company}>
              <h3 className="text-lead">{job.role}</h3>
              <p className="mt-1 text-2xl font-bold">{job.company}</p>
              <p className="mt-5 max-w-[48ch] text-2xl leading-snug">{job.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
