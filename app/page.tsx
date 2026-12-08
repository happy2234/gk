import Link from "next/link";
import PubItem from "@/components/PubItem";
import { getAbout, getAllPublications, getNews, getResearch } from "@/lib/content";

export default function HomePage() {
  const about = getAbout();
  const research = getResearch();
  const news = getNews();
  const pubs = getAllPublications();

  return (
    <>
      <section aria-label="About" className="mb-12">
        <h1 className="sr-only">Gaurav Kumar</h1>
        {about.bio.map((p, i) => (
          <p key={i} className="mt-0 mb-4 soft text-[17px]">
            {p}
          </p>
        ))}
      </section>

      <section aria-labelledby="interests" className="mb-12">
        <h2 id="interests" className="section-title">
          Research interests
        </h2>
        <ul className="m-0 pl-5 soft">
          {research.interests.map((r) => (
            <li key={r.area} className="mb-1.5">
              <span style={{ color: "var(--ink)" }} className="font-medium">
                {r.area}
              </span>{" "}
              — {r.description}
            </li>
          ))}
        </ul>
        <p className="mt-3 mb-0 text-[15px]">
          <Link href="/research">More about my research →</Link>
        </p>
      </section>

      <section aria-labelledby="news" className="mb-12">
        <h2 id="news" className="section-title">
          News
        </h2>
        <ul className="list-none m-0 p-0">
          {news.map((n, i) => (
            <li key={i} className="grid grid-cols-[88px_1fr] gap-3 mb-2.5 text-[15.5px]">
              <span className="muted tabular-nums">{n.date}</span>
              <span className="soft">{n.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pubs">
        <h2 id="pubs" className="section-title">
          Publications
        </h2>
        <ul className="list-none m-0 p-0">
          {pubs.map((p) => (
            <PubItem key={p.title} pub={p} />
          ))}
        </ul>
      </section>
    </>
  );
}
