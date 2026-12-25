import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/lib/content";
import { GithubIcon, LinkedinIcon, MailIcon, ScholarIcon, XIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const ICONS: Record<string, React.ReactNode> = {
  email: <MailIcon />,
  github: <GithubIcon />,
  scholar: <ScholarIcon />,
  linkedin: <LinkedinIcon />,
  x: <XIcon />,
};

const SHORT: Record<string, string> = {
  email: "Email",
  github: "GitHub",
  scholar: "Google Scholar",
  linkedin: "LinkedIn",
  x: "X",
};

export default function Sidebar() {
  const site = getSiteConfig();
  const order = ["email", "scholar", "github", "linkedin", "x"];
  const links = order
    .map((id) => site.socialLinks.find((l) => l.id === id))
    .filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <aside className="lg:sticky lg:top-14 lg:self-start mb-8 lg:mb-0">
      <div className="flex lg:flex-col items-center lg:items-start gap-5">
        <Link href="/" aria-label="Home" className="shrink-0">
          <Image
            src="/profile.jpg"
            alt="Portrait of Gaurav Kumar"
            width={176}
            height={176}
            priority
            className="w-24 h-24 lg:w-44 lg:h-44 rounded-full object-cover object-top border"
            style={{ borderColor: "var(--rule)" }}
          />
        </Link>
        <div>
          <p className="m-0 text-[1.6rem] leading-tight font-semibold" style={{ fontFamily: "var(--font-serif)" }}>
            {site.name}
          </p>
          <p className="m-0 mt-1 text-[14px] soft">{site.tagline}</p>
          {site.status && (
            <p className="m-0 mt-3 text-[13px] inline-block px-2.5 py-1 rounded" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
              {site.status}
            </p>
          )}
        </div>
      </div>

      <ul className="list-none p-0 mt-6 mb-0 flex flex-wrap lg:flex-col gap-x-5 gap-y-2 text-[14px]">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={l.href}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-2 soft hover:no-underline"
              style={{ color: "var(--ink-soft)" }}
            >
              <span style={{ color: "var(--muted)" }}>{ICONS[l.id]}</span>
              <span className="hover:underline underline-offset-2">{l.id === "email" ? l.value : SHORT[l.id] ?? l.label}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block mt-6">
        <ThemeToggle />
      </div>
    </aside>
  );
}
