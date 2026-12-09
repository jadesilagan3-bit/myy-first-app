import Link from "next/link";
import { projects } from "../../../lib/projects";
import { notFound } from "next/navigation";
import { FavoriteButton } from "./favorite-button";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("Something went wrong with this project.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        {project.name}
      </h1>

      <p className="mb-6">
        {project.description}
      </p>

      <FavoriteButton />

      <div className="mt-6">
        <Link
          href="/projects"
          className="text-blue-500 underline"
        >
          Back to Projects
        </Link>
      </div>
    </main>
  );
}
