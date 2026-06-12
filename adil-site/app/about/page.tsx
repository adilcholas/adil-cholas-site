import Link from "next/link";
import { site, pillars } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Spine } from "@/components/Spine";

export const metadata = {
  title: "About — Adil Cholas",
  description:
    "The arc: HR to design to engineering to product. Most PMs translate between rooms; Adil has worked in every room.",
};

const arc = [
  {
    year: "2020 — 2021",
    role: "HR Executive",
    org: "Continental Towers & Billets",
    note: "Learned the business from the inside out — managing the full employee lifecycle and balancing competing priorities under deadline pressure.",
  },
  {
    year: "2021 — 2022",
    role: "Product Designer",
    org: "Beegains Technology Solutions",
    note: "Research, prototyping, journey mapping. Found the drop-off points that reshaped redesigns — and learned to build with empathy, from evidence.",
  },
  {
    year: "2022 — 2025",
    role: "Product Development Lead",
    org: "Ewire Softtech",
    note: "Shipped cross-platform fintech to first-cycle VAPT certification. The connective tissue between design, engineering, and QA.",
  },
  {
    year: "2025 — present",
    role: "Product Manager",
    org: "Finlytyx AI Labs",
    note: "Owning product direction and acquisition strategy for 0-to-1 AI products — closing the loop between what we build and how it reaches the market.",
  },
];

const credentials = [
  "Executive MBA — CUSAT (2024–2026)",
  "Future-Ready Product Management with Applied AI — IIT Roorkee",
  "Soft Skills for Business — IIM Bangalore",
  "Registered Scrum Basics — Scrum Inc",
  "Power of AI Agents — IBM SkillsBuild",
  "B.Sc. Computer Science — University of Calicut",
];

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">About</p>
          <h1 className="mt-2 max-w-3xl text-[clamp(2.2rem,5vw,3.2rem)] font-[650] leading-[1.08] tracking-tightest text-fg-100">
            Most product managers translate between rooms. I have worked in every room.
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-fg-400">
            I don&apos;t relay requirements between business, engineering, and design — I have
            been each of those people. So my product decisions are made with full context, not
            a secondhand summary. The path below isn&apos;t a list of jobs; it&apos;s a sequence
            of seats.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 hidden sm:block">
          <Spine variant="hero" />
        </Reveal>

        {/* career arc */}
        <div className="mt-16">
          <Reveal>
            <h2 className="text-[15px] font-semibold uppercase tracking-wider text-fg-100">
              The arc
            </h2>
          </Reveal>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {arc.map((a, i) => (
              <Reveal key={a.role} delay={i * 0.05}>
                <div className="grid gap-2 py-6 sm:grid-cols-[140px_1fr] sm:gap-8">
                  <span className="font-mono text-[12px] text-fg-600">{a.year}</span>
                  <div>
                    <h3 className="text-[17px] font-semibold text-fg-100">
                      {a.role}{" "}
                      <span className="font-normal text-fg-600">· {a.org}</span>
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-fg-400">
                      {a.note}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* pillars recap */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div className="h-full rounded-[10px] border border-line bg-ink-800 p-5">
                <span className="font-mono text-[11px] text-accent-300">{p.n}</span>
                <h3 className="mt-2 text-[16px] font-semibold text-fg-100">{p.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-fg-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* credentials */}
        <div className="mt-16">
          <Reveal>
            <h2 className="text-[15px] font-semibold uppercase tracking-wider text-fg-100">
              Credentials
            </h2>
          </Reveal>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {credentials.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.03}>
                <span className="flex gap-3 text-[15px] text-fg-400">
                  <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent-300" />
                  {c}
                </span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <a
              href={site.links.cv}
              className="mt-8 inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-[15px] text-fg-100 transition-colors hover:border-line-bright hover:bg-ink-800"
            >
              Download full CV (PDF)
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
