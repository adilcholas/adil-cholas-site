"use client";

import { useState } from "react";
import { pillars } from "@/lib/content";
import { Spine } from "./Spine";
import { Reveal } from "./Reveal";

export function Bridge() {
  const [active, setActive] = useState(-1);

  return (
    <section id="principles-anchor" className="border-t border-line py-24 sm:py-32">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">The Bridge</p>
          <h2 className="mt-2 max-w-2xl text-[clamp(1.7rem,3.4vw,2.2rem)] font-semibold leading-tight tracking-tight text-fg-100">
            Four disciplines. One decision-maker.
          </h2>
          <p className="mt-4 max-w-xl text-fg-400">
            Most product managers translate between rooms. I have worked in every
            room — so each call is made with full context, not a secondhand summary.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 hidden sm:block">
          <Spine variant="interactive" active={active} />
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <div
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(-1)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(-1)}
                tabIndex={0}
                className={`h-full rounded-[10px] border bg-ink-800 p-6 transition-all duration-200 ease-out ${
                  active === i ? "border-accent-500 -translate-y-0.5" : "border-line"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-accent-300">
                    {p.n}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-600">
                    {p.earned}
                  </span>
                </div>
                <h3 className="mt-3 text-[17px] font-semibold text-fg-100">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
