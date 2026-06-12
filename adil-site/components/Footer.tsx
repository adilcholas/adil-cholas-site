import Link from "next/link";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="wrap flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href="/" className="text-[16px] font-semibold tracking-tight text-fg-100">
            Adil Cholas
          </Link>
          <p className="mt-2 font-mono text-[12px] text-fg-600">{site.location}</p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] uppercase tracking-wider text-fg-600">
          <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-fg-100">
            LinkedIn
          </a>
          <a href={site.links.github} target="_blank" rel="noreferrer" className="hover:text-fg-100">
            GitHub
          </a>
          <a href={site.links.medium} target="_blank" rel="noreferrer" className="hover:text-fg-100">
            Medium
          </a>
          <a href={site.links.cv} className="hover:text-fg-100">
            Download CV
          </a>
        </div>
      </div>
    </footer>
  );
}
