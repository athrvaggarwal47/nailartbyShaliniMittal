import { ProductCustomizer } from "@/components/product/product-customizer";
import { ProductGallery } from "@/components/product/product-gallery";
import { getProductBySlug } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={product.images} name={product.name} />
        <div className="space-y-6">
          <div className="glass-panel-strong rounded-[32px] border p-6">
            <p className="text-sm tracking-[0.3em] text-[var(--muted)] uppercase">
              {product.category}
            </p>
            <h1 className="headline mt-4 text-4xl md:text-5xl">{product.name}</h1>
            <p className="mt-4 text-xl font-semibold">{formatCurrency(product.price)}</p>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">{product.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {product.details.map((detail) => (
                <span
                  key={detail}
                  className="rounded-full bg-white/60 px-4 py-2 text-sm text-[var(--muted)] shadow-sm dark:bg-white/10"
                >
                  {detail}
                </span>
              ))}
            </div>
          </div>
          <ProductCustomizer product={product} />
        </div>
      </section>
    </div>
  );
}
