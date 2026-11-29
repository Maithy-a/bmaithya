import { selectedProjects } from "@/constants";
import { notFound } from "next/navigation";
import Image from "next/image";

interface ProjectPageParams {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: ProjectPageParams) {
  const { slug } = await params;

  const project = selectedProjects.find((project) => project.slug === slug);

  if (!project) return notFound();

  return (
    <section className="main-container space-y-12 text-white">
      <h1 className="text-3xl text-brand-foreground">{project.projectTitle}</h1>
      <Image
        src={project.imageUrl}
        alt={project.imageAlt}
        width={500}
        height={500}
      />
    </section>
  );
}
