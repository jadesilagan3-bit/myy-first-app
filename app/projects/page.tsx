import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects | Jade Silagan",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      <ProjectSearch projects={projects} />
    </main>
  );
}
