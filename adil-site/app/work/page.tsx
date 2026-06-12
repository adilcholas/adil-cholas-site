import Link from "next/link";
import { work } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Work — Adil Cholas",
  description: "Selected product work across fintech, AI, and verification.",
};

export default function WorkIndex() {
  return (
    <div className="pt-32 pb-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.2rem)] font-[650] tracking-tightest text-fg-100">
            Decisions, not project summaries.
          </h1>
          <p className="mt-4 max-w-xl text-fg-400">
            Each case is a record of judgment under constraint — the call I made, the options
            I weighed, and what I&apos;d do differently. Where client confidentiality applies,
            details are abstracted and labelled as such.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {work.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.05}>
              <Link
                href={`/work/${c.slug}`}
                className="group flex h-full flex-col rounded-[10px] border border-line bg-ink-800 p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-accent-500"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-600">
                    {c.sector}
                  </span>
                  <span className="font-mono text-[11px] text-signal">{c.status}</span>
                </div>
                <h2 className="mt-3 text-[20px] font-semibold tracking-tight text-fg-100">
                  {c.title}
                </h2>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-fg-400">
                  {c.outcome}
                </p>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-wider text-accent-300">
                  {c.pillars}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
