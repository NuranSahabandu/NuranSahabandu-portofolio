import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/content";

export const metadata: Metadata = { title: "Page not found — Nuran Sahabandu" };

export default function NotFound() {
  return (
    <main id="content" tabIndex={-1} className="section">
      <div className="shell">
        <h1 className="title">This page doesn&apos;t exist</h1>
        <p className="mt-5 max-w-[48ch] text-xl">The link may be old or mistyped. Everything is on the home page.</p>
        <p className="hero-actions">
          <Link className="button" href="/">
            Go to the home page
          </Link>
          <a className="link hero-email" href={profile.cv} download>
            Download CV
          </a>
        </p>
      </div>
    </main>
  );
}
