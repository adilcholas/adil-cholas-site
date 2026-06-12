import Link from "next/link";
import { site } from "@/lib/content";
import { Reveal } from "./Reveal";

export function ContactCTA() {
  return (
    <section id="contact" className="border-t border-line py-28 sm:py-36">
      <div className="wrap">
        <Reveal>
          <h2 className="max-w-3xl text-[clamp(2rem,4.4vw,3rem)] font-[650] leading-[1.08] tracking-tightest text-fg-100">
            Building something that needs full-context product leadership?
          </h2>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent-500 px-5 py-3 text-[15px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-px hover:brightness-110"
            >
              {site.email}
              <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
                →
              </span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-line px-5 py-3 text-[15px] text-fg-100 transition-colors duration-200 hover:border-line-bright hover:bg-ink-800"
            >
              All the ways to reach me
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
