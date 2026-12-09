"use client";

import { useState } from "react";
import Link from "next/link";

type Project = {
  id: number;
  slug: string;
  name: string;
  description: string;
};

export default function ProjectSearch({
  projects,
}: {
  projects: Project[];
}) {
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-lg p-3 mb-6 text-black"
      />

      <div className="space-y-4">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="border rounded-lg p-4"
            >
              <h2 className="text-xl font-bold">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-blue-500 hover:underline"
                >
                  {project.name}
                </Link>
              </h2>

              <p>{project.description}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">
            No projects found.
          </p>
        )}
      </div>
    </div>
  );
}
