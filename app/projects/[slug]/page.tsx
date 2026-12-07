import { notFound } from "next/navigation";
import { ProjectDetailView } from "../../components/projects/ProjectDetailView";
import { portfolioProjects } from "../../../lib/portfolio-data";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ slug: project.id }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioProjects.find((item) => item.id === slug);

  if (!project) notFound();

  return <ProjectDetailView project={project} />;
}
