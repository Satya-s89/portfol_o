import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <p className="font-mono text-[11px] tracking-[0.18em] text-ink-muted uppercase">
        404 / Index Missing
      </p>
      <h1 className="mt-4 font-serif text-5xl tracking-tight text-ink sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
        The requested edition or case study could not be located in this archive.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-ink bg-ink px-5 py-3 font-mono text-xs tracking-[0.14em] text-paper uppercase transition-colors hover:bg-transparent hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Return Home
      </Link>
    </section>
  );
}
