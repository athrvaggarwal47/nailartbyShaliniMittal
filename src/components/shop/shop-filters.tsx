"use client";

import { sortOptions } from "@/lib/config";
import { startTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  selectedSize: string;
  selectedSort: string;
};

export function ShopFilters({ selectedSize, selectedSort }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }

  return (
    <div className="glass-panel flex flex-col gap-4 rounded-[28px] border p-5 md:flex-row md:items-center">
      <div className="flex-1">
        <p className="text-xs tracking-[0.3em] text-[var(--muted)] uppercase">Filter by size</p>
        <select
          className="select-base mt-3"
          value={selectedSize || "all"}
          onChange={(event) => updateParam("size", event.target.value)}
        >
          <option value="all">All sizes</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="Custom">Custom</option>
        </select>
      </div>
      <div className="flex-1">
        <p className="text-xs tracking-[0.3em] text-[var(--muted)] uppercase">Sort</p>
        <select
          className="select-base mt-3"
          value={selectedSort}
          onChange={(event) => updateParam("sort", event.target.value)}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
