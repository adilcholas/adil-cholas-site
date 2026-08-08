"use client";

import Image from "next/image";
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
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[460px] w-[720px] max-w-[140vw] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(108,123,244,0.16), transparent 68%)",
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

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_460px] lg:items-start">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.3 }}
            className="rounded-[32px] border border-white/10 bg-[#10131c]/80 p-6 shadow-[0_40px_120px_rgba(108,123,244,0.14)] backdrop-blur-2xl sm:p-8"
          >
            <div className="rounded-[28px] border border-white/5 bg-gradient-to-br from-[#161b24]/90 via-[#11131b]/70 to-[#11131b]/90 p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-accent-300">Vision & creative pulse</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-fg-100 sm:text-3xl">
                Vibrant motion, premium polish, and a personal brand presence that feels built for fintech and AI.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-fg-400">
                Your identity and portrait now live inside a layered, glowing hero treatment with soft glass, depth, and motion.
              </p>
              <div className="mt-8 flex gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-3xl border border-white/10 bg-white/5">
                  <Image src="/AD Logo.png" alt="AD logo" width={38} height={38} className="object-contain" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-fg-100">AD Cholas</p>
                  <p className="text-sm text-fg-400">Signature identity badge</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            whileHover={reduce ? undefined : { y: -6, scale: 1.01 }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="pointer-events-none absolute -left-12 top-8 h-40 w-40 rounded-full bg-gradient-to-br from-[#6c7bf4]/30 to-[#3dd68c]/0 blur-3xl" />
            <div className="pointer-events-none absolute -right-12 bottom-10 h-60 w-60 rounded-full bg-gradient-to-br from-[#8f9bff]/20 to-transparent blur-3xl" />

            <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-[#0d111b]/95 shadow-[0_40px_120px_rgba(16,20,34,0.45)]">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#6c7bf4]/25 to-transparent" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(108,123,244,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(61,214,140,0.14),transparent_30%)]" />
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/Adil Cholas.jpeg"
                  alt="Adil Cholas portrait"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 460px"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 to-transparent" />
              <div className="absolute left-5 right-5 bottom-5 rounded-[24px] border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/10">
                    <Image src="/AD Logo.png" alt="AD logo" width={40} height={40} className="object-contain" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-fg-400">personal brand</p>
                    <p className="text-sm font-semibold text-white">Adil Cholas</p>
                    <p className="text-sm text-fg-400">Product manager, fintech, AI</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 hidden sm:block">
          <Spine variant="hero" />
        </div>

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
