import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <h1 className="text-[2rem] mt-0 mb-3">Page not found</h1>
      <p className="soft">
        This page doesn&apos;t exist or has moved. Go back to the <Link href="/">home page</Link>.
      </p>
    </>
  );
}
