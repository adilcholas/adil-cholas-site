"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { hero, proof } from "@/lib/content";
import { Spine } from "./Spine";

const ease = [0.2, 0, 0, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44">
      {/* single decorative element: faint accent glow behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[460px] w-[720px] max-w-[140vw] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(108,123,244,0.14), transparent 70%)",
        }}
      />

      <div className="wrap relative">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.07, delayChildren: 0.05 }}
          className="max-w-3xl"
        >
          <motion.p variants={item} transition={{ duration: 0.35, ease }} className="eyebrow">
            {hero.eyebrow}
          </motion.p>

          <h1 className="mt-5 text-[clamp(2.4rem,6vw,4rem)] font-[650] leading-[1.05] tracking-tightest text-fg-100">
            {hero.headline.map((line, i) => (
              <motion.span
                key={i}
                variants={item}
                transition={{ duration: 0.35, ease }}
                className="block balance"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={item}
            transition={{ duration: 0.35, ease }}
            className="mt-6 max-w-xl text-[18px] leading-relaxed text-fg-400"
          >
            {hero.subline}
          </motion.p>

          <motion.div
            variants={item}
            transition={{ duration: 0.35, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              href={hero.primary.href}
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent-500 px-5 py-3 text-[15px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-px hover:brightness-110"
            >
              {hero.primary.label}
              <span className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href={hero.secondary.href}
              className="inline-flex items-center justify-center rounded-md border border-line px-5 py-3 text-[15px] text-fg-100 transition-colors duration-200 hover:border-line-bright hover:bg-ink-800"
            >
              {hero.secondary.label}
            </Link>
          </motion.div>
        </motion.div>

        {/* signature moment */}
        <div className="mt-16 hidden sm:block">
          <Spine variant="hero" />
        </div>

        {/* proof strip */}
        <motion.dl
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease, delay: 1.2 }}
          className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:mt-16 md:grid-cols-4"
        >
          {proof.map((p) => (
            <div key={p.label}>
              <dt className="tabnum text-[18px] font-semibold text-fg-100">{p.figure}</dt>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-wider text-fg-600">
                {p.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
