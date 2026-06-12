import { principles } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Spine } from "./Spine";

export function Principles() {
  return (
    <section id="principles" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">How I operate</p>
          <h2 className="mt-2 max-w-2xl text-[clamp(1.7rem,3.4vw,2.2rem)] font-semibold leading-tight tracking-tight text-fg-100">
            The mind, not just the output.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.04}>
              <div className="grid gap-3 py-6 sm:grid-cols-[64px_1fr] sm:gap-8">
                <span className="font-mono text-[13px] text-fg-600">{p.n}</span>
                <div>
                  <h3 className="text-[17px] font-semibold text-fg-100">{p.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-fg-400">
                    {p.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 opacity-60">
          <Spine variant="divider" />
        </div>
      </div>
    </section>
  );
}
