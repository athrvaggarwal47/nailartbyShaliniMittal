import { ProductCard } from "@/components/product/product-card";
import { ShopFilters } from "@/components/shop/shop-filters";
import { listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const size = typeof params.size === "string" ? params.size : "";
  const sort = typeof params.sort === "string" ? params.sort : "newest";
  const products = await listProducts({
    size: size || undefined,
    sort,
  });

  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="mx-auto w-full max-w-6xl space-y-8">
        <div className="glass-panel-strong rounded-[36px] border p-8">
          <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Shop</p>
          <h1 className="headline mt-4 text-4xl md:text-5xl">
            Press-on sets made to feel elevated, wearable, and a little indulgent.
          </h1>
        </div>

        <ShopFilters selectedSize={size} selectedSort={sort} />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
