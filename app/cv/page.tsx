import type { Metadata } from "next";
import { getAbout, getResume } from "@/lib/content";

export const metadata: Metadata = {
  title: "CV",
  description: "Education, experience, skills and certifications of Gaurav Kumar.",
};

function Row({ left, title, sub, children }: { left: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <li className="grid sm:grid-cols-[130px_1fr] gap-x-5 mb-5">
      <span className="muted text-[14.5px] tabular-nums">{left}</span>
      <div>
        <p className="m-0 font-medium" style={{ color: "var(--ink)" }}>
          {title}
        </p>
        {sub && <p className="m-0 soft text-[15px]">{sub}</p>}
        {children}
      </div>
    </li>
  );
}

export default function CVPage() {
  const resume = getResume();
  const about = getAbout();

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
        <h1 className="text-[2rem] m-0">CV</h1>
        <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="text-[15px]">
          Download PDF
        </a>
      </div>

      <section className="mb-10" aria-labelledby="edu">
        <h2 id="edu" className="section-title">
          Education
        </h2>
        <ul className="list-none m-0 p-0">
          {resume.education.map((e) => (
            <Row key={e.degree} left={e.year} title={e.degree} sub={`${e.org} · ${e.detail}`} />
          ))}
        </ul>
      </section>

      <section className="mb-10" aria-labelledby="exp">
        <h2 id="exp" className="section-title">
          Open-source experience
        </h2>
        <ul className="list-none m-0 p-0">
          {about.experience.map((e) => (
            <Row key={e.role} left={e.period} title={e.role} sub={e.org}>
              {e.note && <p className="m-0 mt-1 soft text-[15px]">{e.note}</p>}
            </Row>
          ))}
        </ul>
      </section>

      <section className="mb-10" aria-labelledby="skills">
        <h2 id="skills" className="section-title">
          Skills
        </h2>
        <dl className="m-0">
          {Object.entries(resume.skills).map(([k, v]) => (
            <div key={k} className="grid sm:grid-cols-[130px_1fr] gap-x-5 mb-2">
              <dt className="muted text-[14.5px]">{k}</dt>
              <dd className="m-0 soft">{v.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="certs">
        <h2 id="certs" className="section-title">
          Certifications and training
        </h2>
        <ul className="m-0 pl-5 soft">
          {resume.certifications.map((c) => (
            <li key={c.name} className="mb-1.5">
              <span style={{ color: "var(--ink)" }}>{c.name}</span> — {c.issuer}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
