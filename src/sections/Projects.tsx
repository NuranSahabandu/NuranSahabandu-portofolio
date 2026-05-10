import ProjectsContent from "@/components/ProjectsContent";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative min-h-screen flex items-center justify-center px-8 py-24 bg-surface overflow-hidden"
    >
      <span
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-[18vw] text-text opacity-[0.03] select-none pointer-events-none whitespace-nowrap leading-none"
        aria-hidden="true"
      >
        PROJECTS
      </span>

      <ProjectsContent />
    </section>
  );
}
