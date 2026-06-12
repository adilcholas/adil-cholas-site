import Link from "next/link";
import { writing } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Writing() {
  return (
    <section id="writing" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Writing</p>
          <h2 className="mt-2 text-[clamp(1.7rem,3.4vw,2.2rem)] font-semibold leading-tight tracking-tight text-fg-100">
            Thinking, in the open.
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {writing.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.05}>
              <Link
                href="/writing"
                className="group flex items-baseline justify-between gap-6 py-5"
              >
                <span className="text-[17px] font-medium text-fg-100 transition-colors group-hover:text-accent-300">
                  {w.title}
                </span>
                <span className="flex-none font-mono text-[12px] text-fg-600">{w.date}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
