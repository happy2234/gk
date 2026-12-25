"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/projects", label: "Projects" },
  { href: "/cv", label: "CV" },
];

export default function TopNav() {
  const pathname = usePathname();
  return (
    <div className="flex items-center justify-between border-b" style={{ borderColor: "var(--rule)" }}>
      <nav aria-label="Main navigation" className="overflow-x-auto overflow-y-hidden">
        <ul className="list-none m-0 p-0 flex gap-3 sm:gap-6 text-[14px] sm:text-[15px]">
          {LINKS.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className="inline-block py-3 -mb-px border-b-2 hover:no-underline whitespace-nowrap"
                  style={{
                    borderColor: active ? "var(--accent)" : "transparent",
                    color: active ? "var(--ink)" : "var(--muted)",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="lg:hidden pl-3">
        <ThemeToggle />
      </div>
    </div>
  );
}
