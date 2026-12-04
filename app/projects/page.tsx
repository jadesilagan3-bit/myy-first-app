import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | Jade Silagan",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Projects
      </h1>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border rounded-lg p-4"
          >
            <h2 className="text-xl font-bold">
              <Link href={`/projects/${project.slug}`}>
                {project.name}
              </Link>
            </h2>

            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}