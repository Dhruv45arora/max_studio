import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | Madox Studioz",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="page-gutter py-24">
      <p className="text-sm uppercase tracking-[0.2em] text-slate">404</p>
      <h1 className="display mt-3 text-5xl md:text-8xl">This frame is empty</h1>
      <p className="mt-4 max-w-xl text-slate">
        The page you asked for is not on the reel. Return home or open the gallery.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/" className="border border-pine px-4 py-2 uppercase tracking-[0.14em]">
          Home
        </Link>
        <Link href="/gallery" className="border border-[var(--frame)] px-4 py-2 uppercase tracking-[0.14em]">
          Gallery
        </Link>
      </div>
    </section>
  );
}
