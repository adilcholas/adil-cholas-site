import { site } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Contact — Adil Cholas",
  description: "Email, LinkedIn, and the fastest way to reach Adil.",
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "in/adil-cholas", href: site.links.linkedin },
  { label: "GitHub", value: "View code", href: site.links.github },
  { label: "Medium", value: "Read essays", href: site.links.medium },
];

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="wrap max-w-3xl">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.2rem)] font-[650] leading-[1.08] tracking-tightest text-fg-100">
            Let&apos;s talk product.
          </h1>
          <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-fg-400">
            Whether it&apos;s a 0-to-1 build, a product role, or a stage to speak from — the
            fastest path is email. I read everything.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.05}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-6 py-6"
              >
                <span className="font-mono text-[12px] uppercase tracking-wider text-fg-600">
                  {c.label}
                </span>
                <span className="text-[17px] text-fg-100 transition-colors group-hover:text-accent-300">
                  {c.value} →
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 font-mono text-[12px] text-fg-600">{site.location}</p>
        </Reveal>
      </div>
    </div>
  );
}
