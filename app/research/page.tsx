import type { Metadata } from "next";
import Link from "next/link";
import { getProjectBySlug, getResearch } from "@/lib/content";
import { renderBody } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Research",
  description: "Research statement and current work: probabilistic forecasting of stubble-smoke transport over Delhi-NCR.",
};

export default function ResearchPage() {
  const research = getResearch();
  const thesis = getProjectBySlug("stubble-smoke-forecasting");

  return (
    <>
      <h1 className="text-[2rem] mt-0 mb-6">Research</h1>

      <section className="prose mb-12">
        {research.statement.split("\n\n").map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      {thesis && (
        <section aria-labelledby="thesis" className="mb-12">
          <h2 id="thesis" className="section-title">
            Current project — M.Tech dissertation
          </h2>
          <p className="m-0 mb-1 font-medium" style={{ color: "var(--ink)" }}>
            {thesis.title}
          </p>
          <p className="m-0 mb-5 text-[14.5px] muted">Supervisor: Dr. Kushagra Agrawal · Manav Rachna, 2026–present (ongoing)</p>
          {thesis.body && <div className="prose" dangerouslySetInnerHTML={{ __html: renderBody(thesis.body) }} />}
          <p className="mt-2 mb-0 flex flex-wrap gap-2">
            {thesis.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </p>
        </section>
      )}

      <section aria-labelledby="interests">
        <h2 id="interests" className="section-title">
          Interests
        </h2>
        <dl className="m-0">
          {research.interests.map((r) => (
            <div key={r.area} className="mb-4">
              <dt className="font-medium" style={{ color: "var(--ink)" }}>
                {r.area}
              </dt>
              <dd className="m-0 soft">{r.description}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 mb-0 text-[15px]">
          See also: <Link href="/projects">projects</Link> · <Link href="/publications">publications</Link>
        </p>
      </section>
    </>
  );
}
