import Link from "next/link";
import { speaking } from "@/lib/content";
import { Reveal } from "./Reveal";
import { CountUp } from "./CountUp";

export function Speaking() {
  return (
    <section id="speaking" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Speaking &amp; teaching</p>
            <h2 className="mt-2 text-[clamp(1.7rem,3.4vw,2.2rem)] font-semibold leading-tight tracking-tight text-fg-100">
              {speaking.headline}
            </h2>
            <p className="mt-4 max-w-md text-fg-400">{speaking.body}</p>

            <ul className="mt-8 space-y-2">
              {speaking.topics.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] text-fg-400">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent-300" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[12px] border border-line bg-ink-800 p-7">
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent-300">
                {speaking.highlight.place}
              </span>
              <h3 className="mt-3 text-[19px] font-semibold leading-snug text-fg-100">
                {speaking.highlight.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-fg-400">
                {speaking.highlight.body}
              </p>
            </div>

            <dl className="mt-4 grid grid-cols-3 gap-4">
              {speaking.stats.map((s) => (
                <div key={s.label} className="rounded-[10px] border border-line bg-ink-800 p-4">
                  <dt className="text-[22px] font-semibold text-fg-100">
                    <CountUp figure={s.figure} />
                  </dt>
                  <dd className="mt-1 font-mono text-[10.5px] uppercase leading-tight tracking-wider text-fg-600">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/speaking"
              className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent-300"
            >
              More on speaking
              <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
