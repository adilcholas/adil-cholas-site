import Link from "next/link";
import { work } from "@/lib/content";
import { Reveal } from "./Reveal";

export function SelectedWork() {
  const featured = work.slice(0, 3);

  return (
    <section id="work" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <Reveal className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="mt-2 text-[clamp(1.7rem,3.4vw,2.2rem)] font-semibold leading-tight tracking-tight text-fg-100">
              Decisions, not project summaries.
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden whitespace-nowrap text-[14px] text-accent-300 hover:text-fg-100 sm:block"
          >
            All work →
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06}>
              <Link
                href={`/work/${c.slug}`}
                className="group flex h-full flex-col rounded-[10px] border border-line bg-ink-800 p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-accent-500"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-600">
                  {c.sector}
                </span>
                <h3 className="mt-3 text-[20px] font-semibold tracking-tight text-fg-100">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-fg-400">
                  {c.outcome}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-300">
                  Read the decisions
                  <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Link
          href="/work"
          className="mt-8 inline-block text-[14px] text-accent-300 hover:text-fg-100 sm:hidden"
        >
          All work →
        </Link>
      </div>
    </section>
  );
}
