import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.95fr]">
        <div className="glass-panel-strong rounded-[36px] border p-8">
          <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">About</p>
          <h1 className="headline mt-4 text-4xl md:text-5xl">
            A warm, personal studio story rooted in detail and beauty.
          </h1>
          <div className="mt-6 space-y-5 text-base leading-8 text-[var(--muted)]">
            <p>
              Lustre Press began with one simple idea: nail art should feel like a little luxury you
              can carry with you. Every set is created with softness, shine, and the kind of finish
              that makes getting ready feel special.
            </p>
            <p>
              The studio focuses on premium press-ons that blend salon polish with at-home ease.
              From bridal-inspired pearls to chrome fades and nude glam sets, each design is shaped
              to feel elegant, wearable, and deeply personal.
            </p>
            <p>
              Behind the scenes, it&apos;s a warm family-run business with a hands-on approach. That
              means thoughtful curation, careful craftsmanship, and a storefront designed to make
              shopping simple for customers and product management simple for the artist.
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <div className="glass-panel overflow-hidden rounded-[36px] border">
            <Image
              src="/demo/about-studio.svg"
              alt="Press-on nail studio"
              width={960}
              height={1200}
              className="h-[420px] w-full object-cover"
            />
          </div>
          <div className="glass-panel rounded-[30px] border p-6">
            <p className="headline text-3xl">Why clients love it</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-[var(--muted)]">
              <li>Salon-inspired finishes without the salon appointment.</li>
              <li>Custom size support for a better fit.</li>
              <li>Easy-to-wear luxury for shoots, events, and everyday confidence.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
