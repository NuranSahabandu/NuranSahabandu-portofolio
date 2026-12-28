import ProjectList from "@/components/ProjectList";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section pt-0!">
      <div className="shell">
        <h2 id="projects-title" className="title">
          Projects I&apos;ve built
        </h2>
        <ProjectList />
      </div>
    </section>
  );
}
