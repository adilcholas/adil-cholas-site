import { writing } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Writing — Adil Cholas",
  description: "Essays on product, evidence, and shipping under constraint.",
};

export default function WritingPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="wrap max-w-3xl">
        <Reveal>
          <p className="eyebrow">Writing</p>
          <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.2rem)] font-[650] tracking-tightest text-fg-100">
            Thinking, in the open.
          </h1>
          <p className="mt-4 text-fg-400">
            Notes on how I work — evidence over opinion, shipping under constraint, and the
            seams between business, design, and engineering. Syndicated to Medium and LinkedIn,
            but this is the canonical home.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {writing.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05}>
              <div className="py-6">
                <span className="font-mono text-[12px] text-fg-600">{w.date}</span>
                <h2 className="mt-1.5 text-[20px] font-semibold leading-snug text-fg-100">
                  {w.title}
                </h2>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 font-mono text-[12px] text-fg-600">
          Full essays coming soon — drafts in progress.
        </p>
      </div>
    </div>
  );
}
