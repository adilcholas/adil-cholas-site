import Link from "next/link";
import { speaking, site } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export const metadata = {
  title: "Speaking — Adil Cholas",
  description: "From the UN Headquarters in New York to developer cohorts in Kochi.",
};

export default function SpeakingPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Speaking &amp; teaching</p>
          <h1 className="mt-2 max-w-3xl text-[clamp(2.2rem,5vw,3.2rem)] font-[650] leading-[1.08] tracking-tightest text-fg-100">
            {speaking.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-fg-400">{speaking.body}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 rounded-[12px] border border-line bg-ink-800 p-8 sm:p-10">
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent-300">
              {speaking.highlight.place}
            </span>
            <h2 className="mt-3 text-[clamp(1.4rem,3vw,1.9rem)] font-semibold leading-tight text-fg-100">
              {speaking.highlight.title}
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-fg-400">
              {speaking.highlight.body}
            </p>
          </div>
        </Reveal>

        <dl className="mt-4 grid gap-4 sm:grid-cols-3">
          {speaking.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="rounded-[10px] border border-line bg-ink-800 p-6">
                <dt className="text-[30px] font-semibold text-fg-100">
                  <CountUp figure={s.figure} />
                </dt>
                <dd className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-600">
                  {s.label}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-16">
          <Reveal>
            <h2 className="text-[15px] font-semibold uppercase tracking-wider text-fg-100">
              What I speak about
            </h2>
          </Reveal>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {speaking.topics.map((t, i) => (
              <Reveal as="li" key={t} delay={i * 0.05}>
                <span className="block py-5 text-[17px] text-fg-100">{t}</span>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 rounded-[12px] border border-line bg-ink-800 p-8 text-center">
            <p className="text-[18px] text-fg-100">Want Adil on your stage or in your cohort?</p>
            <a
              href={`mailto:${site.email}?subject=Speaking%20invitation`}
              className="group mt-5 inline-flex items-center gap-2 rounded-md bg-accent-500 px-5 py-3 text-[15px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-px hover:brightness-110"
            >
              Invite Adil to speak
              <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
