import { notFound } from "next/navigation";
import Link from "next/link";
import { work } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return work.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = work.find((w) => w.slug === slug);
  if (!c) return {};
  return {
    title: `${c.title} — Adil Cholas`,
    description: c.outcome,
  };
}

const RAIL = [
  "Context",
  "Constraint",
  "My role",
  "Decision log",
  "Outcome",
  "Reflection",
];

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = work.find((w) => w.slug === slug);
  if (!c) notFound();

  const idx = work.findIndex((w) => w.slug === c.slug);
  const prev = work[(idx - 1 + work.length) % work.length];
  const next = work[(idx + 1) % work.length];

  return (
    <article className="pt-32 pb-24">
      <div className="wrap">
        {/* header */}
        <Reveal>
          <Link href="/work" className="font-mono text-[12px] text-fg-600 hover:text-fg-100">
            ← All work
          </Link>
          <div className="mt-6 flex flex-col gap-6 border-b border-line pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-[clamp(2.2rem,5vw,3.2rem)] font-[650] tracking-tightest text-fg-100">
                {c.title}
              </h1>
              <p className="mt-3 max-w-xl text-[17px] text-fg-400">{c.outcome}</p>
            </div>
            <dl className="flex-none space-y-1.5 font-mono text-[12px] sm:text-right">
              <div>
                <dt className="inline text-fg-600">Sector · </dt>
                <dd className="inline text-fg-100">{c.sector}</dd>
              </div>
              <div>
                <dt className="inline text-fg-600">Role · </dt>
                <dd className="inline text-fg-100">{c.role}</dd>
              </div>
              <div>
                <dt className="inline text-fg-600">When · </dt>
                <dd className="inline text-fg-100">{c.timeframe}</dd>
              </div>
              <div>
                <dt className="inline text-fg-600">Status · </dt>
                <dd className="inline text-signal">{c.status}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        {/* outcome strip */}
        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-3">
            {c.results.map((r) => (
              <div key={r} className="bg-ink-800 p-5">
                <p className="text-[14.5px] leading-snug text-fg-100">{r}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* body with sticky rail */}
        <div className="mt-16 grid gap-12 lg:grid-cols-[180px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 space-y-2 font-mono text-[12px]">
              <p className="mb-3 uppercase tracking-wider text-fg-600">On this page</p>
              {RAIL.map((r) => (
                <a
                  key={r}
                  href={`#${r.toLowerCase().replace(/\s/g, "-")}`}
                  className="block text-fg-400 transition-colors hover:text-accent-300"
                >
                  {r}
                </a>
              ))}
            </nav>
          </aside>

          <div className="max-w-[68ch]">
            <Section id="context" title="Context">
              <p>{c.context}</p>
            </Section>
            <Section id="constraint" title="Constraint">
              <p>{c.constraint}</p>
            </Section>
            <Section id="my-role" title="My role">
              <p>{c.roleDetail}</p>
            </Section>

            <Section id="decision-log" title="Decision log">
              <div className="space-y-4">
                {c.decisions.map((d) => (
                  <Reveal key={d.n}>
                    <div className="rounded-[10px] border border-line bg-ink-800 p-6 font-mono text-[13px] leading-relaxed">
                      <p className="text-accent-300">{`DECISION ${d.n}`}</p>
                      <dl className="mt-3 space-y-2 text-fg-400">
                        <Row k="The call" v={d.call} />
                        <Row k="Options weighed" v={d.options} />
                        <Row k="Why" v={d.why} />
                        <Row k="Pillars in play" v={d.pillars} accent />
                        <Row k="What happened" v={d.result} />
                      </dl>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Section>

            <Section id="outcome" title="Outcome">
              <ul className="space-y-2">
                {c.results.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 flex-none rounded-full bg-signal" />
                    {r}
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="reflection" title="Reflection">
              <p className="text-fg-400">
                <span className="font-mono text-[12px] uppercase tracking-wider text-fg-600">
                  What I&apos;d do differently —{" "}
                </span>
                {c.reflection}
              </p>
            </Section>
          </div>
        </div>

        {/* footer nav */}
        <div className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          <Link
            href={`/work/${prev.slug}`}
            className="group rounded-[10px] border border-line bg-ink-800 p-5 transition-colors hover:border-line-bright"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-600">
              ← Previous
            </span>
            <p className="mt-1 text-[16px] font-medium text-fg-100">{prev.title}</p>
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="group rounded-[10px] border border-line bg-ink-800 p-5 text-right transition-colors hover:border-line-bright"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-600">
              Next →
            </span>
            <p className="mt-1 text-[16px] font-medium text-fg-100">{next.title}</p>
          </Link>
        </div>
      </div>
    </article>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section" className="mb-12 scroll-mt-28">
      <h2 id={id} className="mb-4 text-[15px] font-semibold uppercase tracking-wider text-fg-100">
        {title}
      </h2>
      <div className="text-[16.5px] leading-relaxed text-fg-400">{children}</div>
    </Reveal>
  );
}

function Row({ k, v, accent }: { k: string; v: string; accent?: boolean }) {
  return (
    <div>
      <dt className="inline text-fg-100">{k}: </dt>
      <dd className={`inline ${accent ? "text-accent-300" : ""}`}>{v}</dd>
    </div>
  );
}
