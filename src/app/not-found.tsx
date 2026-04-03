import Link from "next/link";

export default function NotFound() {
  return (
    <div className="px-3 pb-8 pt-12 md:px-6">
      <section className="glass-panel-strong mx-auto max-w-3xl rounded-[36px] border p-10 text-center">
        <p className="headline text-5xl">That set slipped away.</p>
        <p className="mt-4 text-[var(--muted)]">
          The page you&apos;re looking for doesn&apos;t exist, but the collection is still glowing.
        </p>
        <Link href="/shop" className="btn-primary mt-8 inline-flex rounded-full px-5 py-3 text-sm font-semibold">
          Browse the shop
        </Link>
      </section>
    </div>
  );
}
