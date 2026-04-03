import { ProductCard } from "@/components/product/product-card";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/config";
import { listProducts } from "@/lib/store";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [featuredProducts, newArrivals] = await Promise.all([
    listProducts({ featured: true, sort: "featured" }),
    listProducts({ newArrival: true, sort: "newest" }),
  ]);

  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[40px] border bg-[#1d111f] px-6 py-16 text-white shadow-[0_34px_100px_rgba(127,68,100,0.34)] md:px-10 md:py-24">
        <div className="hero-orb absolute left-6 top-10 h-32 w-32 rounded-full bg-pink-300/35" />
        <div className="hero-orb absolute right-10 top-12 h-40 w-40 rounded-full bg-violet-300/25" />
        <div className="hero-orb absolute bottom-10 right-1/4 h-24 w-24 rounded-full bg-orange-200/35" />
        <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <p className="script-font text-5xl text-pink-100 md:text-6xl">Lustre Press</p>
            <h1 className="headline max-w-3xl text-5xl leading-[0.95] md:text-7xl">
              Premium press-on nails designed to feel soft, polished, and unforgettable.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              {siteConfig.tagline} Think blush chrome fades, velvet shimmer, bridal pearl tones,
              and salon-worthy sets that slip seamlessly into your routine.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
                Shop Now
              </Link>
              <Link
                href="/about"
                className="rounded-full border border-white/15 bg-white/8 px-6 py-3 text-sm font-semibold text-white backdrop-blur"
              >
                Meet the Artist
              </Link>
            </div>
          </div>
          <div className="glass-panel-strong relative overflow-hidden rounded-[34px] border border-white/10">
            <Image
              src="/demo/hero-showcase.svg"
              alt="Premium press-on nails beauty showcase"
              width={1000}
              height={1100}
              priority
              className="h-[420px] w-full object-cover md:h-[560px]"
            />
          </div>
        </div>
      </section>

      <Reveal className="mx-auto mt-16 w-full max-w-6xl">
        <section className="grid gap-6 md:grid-cols-3">
          {[
            "Reusable luxury sets with salon-inspired finishes",
            "Custom sizing options for a more seamless fit",
            "Designed for glam moments, events, and everyday polish",
          ].map((item, index) => (
            <div key={item} className="glass-panel rounded-[28px] border p-6">
              <p className="headline text-3xl">{`0${index + 1}`}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item}</p>
            </div>
          ))}
        </section>
      </Reveal>

      <Reveal className="mx-auto mt-20 w-full max-w-6xl">
        <section className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Featured designs</p>
              <h2 className="headline mt-4 text-4xl md:text-5xl">
                Signature sets with a soft-glam finish
              </h2>
            </div>
            <Link href="/shop" className="text-sm font-semibold text-[var(--foreground)]">
              Explore the full collection
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.slice(0, 3).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="mx-auto mt-20 w-full max-w-6xl">
        <section className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="glass-panel-strong rounded-[36px] border p-8">
            <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Story</p>
            <h2 className="headline mt-4 text-4xl">{siteConfig.storyHeading}</h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">{siteConfig.story}</p>
            <Link href="/about" className="btn-secondary mt-8 inline-flex rounded-full px-5 py-3 text-sm font-semibold">
              Read more
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              "/demo/rose-quartz-veil.svg",
              "/demo/lavender-halo.svg",
              "/demo/pearl-bloom.svg",
              "/demo/golden-blush-aura.svg",
            ].map((image, index) => (
              <div
                key={image}
                className={`glass-panel overflow-hidden rounded-[32px] border ${
                  index === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <Image
                  src={image}
                  alt="Nail art gallery"
                  width={900}
                  height={720}
                  className={`w-full object-cover ${index === 0 ? "h-64" : "h-56"}`}
                />
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal className="mx-auto mt-20 w-full max-w-6xl">
        <section className="space-y-8">
          <div>
            <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">New arrivals</p>
            <h2 className="headline mt-4 text-4xl md:text-5xl">
              Fresh drops with glow, chrome, and detail
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {newArrivals.slice(0, 3).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
