import type { Metadata } from "next";
import PubItem from "@/components/PubItem";
import { getAllPublications, getSiteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Publications",
  description: "Publications by Gaurav Kumar: a CRC Press book chapter on GANs and papers at IEEE ISCS, IEEE INNOCOMP and IJRASET.",
};

export default function PublicationsPage() {
  const all = getAllPublications();
  const scholar = getSiteConfig().socialLinks.find((l) => l.id === "scholar");
  const groups = [
    { label: "Book chapters", items: all.filter((p) => p.venue.toLowerCase().includes("chapter")) },
    { label: "Conference and journal papers", items: all.filter((p) => !p.venue.toLowerCase().includes("chapter")) },
  ];

  return (
    <>
      <h1 className="text-[2rem] mt-0 mb-2">Publications</h1>
      {scholar && (
        <p className="mt-0 mb-8 muted text-[15px]">
          Also on{" "}
          <a href={scholar.href} target="_blank" rel="noopener noreferrer">
            Google Scholar
          </a>
          .
        </p>
      )}
      {groups.map(
        (g) =>
          g.items.length > 0 && (
            <section key={g.label} className="mb-10">
              <h2 className="section-title">{g.label}</h2>
              <ul className="list-none m-0 p-0">
                {g.items.map((p) => (
                  <PubItem key={p.title} pub={p} showAbstract />
                ))}
              </ul>
            </section>
          ),
      )}
    </>
  );
}
