"use client";

import { useCart } from "@/components/providers/cart-provider";
import type { ProductRecord, ProductSize } from "@/lib/types";
import { Check } from "lucide-react";
import { useState } from "react";

export function ProductCustomizer({ product }: { product: ProductRecord }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizeOptions[0]);
  const [added, setAdded] = useState(false);

  return (
    <div className="glass-panel-strong space-y-6 rounded-[32px] border p-6">
      <div>
        <p className="text-xs tracking-[0.3em] text-[var(--muted)] uppercase">Choose your size</p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {product.sizeOptions.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                size === selectedSize
                  ? "border-pink-300 bg-white/75 shadow-sm dark:bg-white/10"
                  : "bg-transparent hover:bg-white/45 dark:hover:bg-white/6"
              }`}
            >
              <span className="font-medium">{size}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          addItem({
            productId: product._id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            price: product.price,
            size: selectedSize,
            quantity: 1,
          });
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1500);
        }}
        className="btn-primary flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
      >
        {added ? <Check size={16} /> : null}
        {added ? "Added to cart" : "Add to cart"}
      </button>
    </div>
  );
}
