import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { renderBody } from "@/lib/markdown";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article>
      <p className="mt-0 mb-4 text-[14px]">
        <Link href="/projects">← All projects</Link>
      </p>
      <h1 className="text-[1.9rem] leading-tight mt-0 mb-2">{project.title}</h1>
      <p className="mt-0 mb-4 muted text-[15px]">{project.year}</p>
      <p className="mt-0 mb-6 soft text-[17px]">{project.summary}</p>
      {project.body && <div className="prose" dangerouslySetInnerHTML={{ __html: renderBody(project.body) }} />}
      <p className="mt-6 mb-0 flex flex-wrap items-center gap-2 text-[14px]">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </p>
      {(project.github || project.demo) && (
        <p className="mt-4 mb-0 flex gap-5 text-[15px]">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              Code on GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Visit website
            </a>
          )}
        </p>
      )}
    </article>
  );
}
