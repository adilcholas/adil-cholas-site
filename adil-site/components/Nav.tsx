"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/content";

const links = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Writing", href: "/#writing" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-line bg-ink-900/70 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-14 items-center justify-between">
          <Link
            href="/"
            className="text-[16px] font-semibold tracking-tight text-fg-100"
            onClick={() => setOpen(false)}
          >
            Adil Cholas
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="group relative text-[14px] text-fg-400 transition-colors hover:text-fg-100"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent-300 transition-all duration-200 ease-out group-hover:w-full" />
              </Link>
            ))}
            <Link
              href="/contact"
              className="rounded-md bg-accent-500 px-4 py-2 text-[14px] font-medium text-white transition-all duration-200 ease-out hover:-translate-y-px hover:brightness-110"
            >
              Contact
            </Link>
          </nav>

          <button
            className="flex h-10 w-10 items-center justify-center md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <div className="space-y-1.5">
              <span
                className={`block h-px w-6 bg-fg-100 transition-transform duration-200 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-fg-100 transition-opacity duration-200 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-6 bg-fg-100 transition-transform duration-200 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink-900 px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-4xl font-semibold tracking-tight text-fg-100"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mb-6 block rounded-md bg-accent-500 px-5 py-4 text-center text-base font-medium text-white"
              >
                Contact
              </Link>
              <div className="flex gap-6 font-mono text-xs text-fg-600">
                <a href={`mailto:${site.email}`}>Email</a>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={site.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
