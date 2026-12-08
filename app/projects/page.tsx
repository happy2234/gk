import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research and engineering projects by Gaurav Kumar.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <>
      <h1 className="text-[2rem] mt-0 mb-8">Projects</h1>
      <ul className="list-none m-0 p-0">
        {projects.map((p) => (
          <li key={p.slug} className="mb-7 pb-7 border-b last:border-b-0" style={{ borderColor: "var(--rule)" }}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="m-0 text-[1.15rem]">
                <Link href={`/projects/${p.slug}`} style={{ color: "var(--ink)" }}>
                  {p.title}
                </Link>
              </h2>
              <span className="muted text-[14px] tabular-nums">{p.year}</span>
            </div>
            <p className="mt-1.5 mb-2 soft">{p.summary}</p>
            <p className="m-0 flex flex-wrap items-center gap-2 text-[14px]">
              {p.tags.slice(0, 4).map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
              <Link href={`/projects/${p.slug}`} className="ml-1">
                Details
              </Link>
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  Code
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                  Website
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
