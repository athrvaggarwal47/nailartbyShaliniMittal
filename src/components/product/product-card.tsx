import type { ProductRecord } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({ product }: { product: ProductRecord }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="glass-panel group overflow-hidden rounded-[28px] border transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(224,145,195,0.22)]"
    >
      <div className={`relative overflow-hidden bg-gradient-to-br ${product.accent}`}>
        <Image
          src={product.images[0]}
          alt={product.name}
          width={720}
          height={860}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          {product.newArrival ? (
            <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-semibold tracking-[0.3em] text-[#8a5477] uppercase shadow-sm">
              New
            </span>
          ) : null}
          {product.featured ? (
            <span className="rounded-full bg-[#241925]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.3em] text-white uppercase shadow-sm">
              Featured
            </span>
          ) : null}
        </div>
      </div>
      <div className="space-y-3 px-5 py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="headline text-2xl leading-none">{product.name}</p>
            <p className="mt-2 text-xs tracking-[0.25em] text-[var(--muted)] uppercase">
              {product.finish}
            </p>
          </div>
          <p className="text-sm font-semibold">{formatCurrency(product.price)}</p>
        </div>
        <p className="text-sm leading-6 text-[var(--muted)]">{product.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {product.sizeOptions.map((size) => (
            <span
              key={size}
              className="rounded-full bg-white/60 px-3 py-1 text-xs text-[var(--muted)] shadow-sm dark:bg-white/10"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
