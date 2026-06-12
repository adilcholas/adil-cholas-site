import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center pt-32">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="mt-2 text-[clamp(2rem,5vw,3rem)] font-[650] tracking-tightest text-fg-100">
          This page didn&apos;t make the roadmap.
        </h1>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-accent-500 px-5 py-3 text-[15px] font-medium text-white transition-all hover:-translate-y-px hover:brightness-110"
        >
          Back home →
        </Link>
      </div>
    </div>
  );
}
