import type { Publication } from "@/lib/content";

const STATUS: Record<Publication["status"], string | null> = {
  published: null,
  accepted: "In press",
  "in-review": "Under review",
  "in-prep": "In preparation",
};

export default function PubItem({ pub, showAbstract = false }: { pub: Publication; showAbstract?: boolean }) {
  const status = STATUS[pub.status];
  return (
    <li className="mb-5">
      <p className="m-0 font-medium leading-snug" style={{ color: "var(--ink)" }}>
        {pub.title}
        {status && <span className="tag ml-2 align-middle">{status}</span>}
      </p>
      <p className="m-0 text-[14.5px] soft">
        {pub.authors.map((a, i) => (
          <span key={i}>
            {i > 0 && ", "}
            {a === "Gaurav Kumar" ? <strong style={{ color: "var(--ink)" }}>{a}</strong> : a}
          </span>
        ))}
      </p>
      <p className="m-0 text-[14.5px] muted">
        <em>{pub.venue}</em>, {pub.year}
      </p>
      {showAbstract && pub.abstract && <p className="mt-1 mb-0 text-[14.5px] soft">{pub.abstract}</p>}
      <p className="m-0 mt-1 text-[13.5px] flex gap-4">
        {pub.doi && (
          <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
            DOI
          </a>
        )}
        {pub.pdfLink && (
          <a href={pub.pdfLink} target="_blank" rel="noopener noreferrer">
            {pub.status === "accepted" ? "Book page" : "Paper"}
          </a>
        )}
        {pub.codeLink && (
          <a href={pub.codeLink} target="_blank" rel="noopener noreferrer">
            Code
          </a>
        )}
      </p>
    </li>
  );
}
