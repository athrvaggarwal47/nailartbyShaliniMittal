"use client";

import { navigation } from "@/lib/config";
import { cn } from "@/lib/utils";
import { HeartHandshake, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/providers/cart-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6">
      <div className="glass-panel mx-auto flex w-full max-w-6xl flex-col gap-4 rounded-[30px] border px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/50 text-[#d47bb0] shadow-sm dark:bg-white/10">
            <HeartHandshake size={20} />
          </div>
          <div>
            <p className="script-font text-gradient text-3xl leading-none">Lustre</p>
            <p className="headline text-sm tracking-[0.25em] text-[var(--muted)] uppercase">
              Press
            </p>
          </div>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {navigation.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-white/70 text-foreground shadow-sm dark:bg-white/10"
                    : "text-[var(--muted)] hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/cart"
            className="soft-border glass-panel flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium"
          >
            <ShoppingBag size={16} />
            <span>Cart</span>
            <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs shadow-sm dark:bg-white/10">
              {itemCount}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
