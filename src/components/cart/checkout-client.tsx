"use client";

import { useCart } from "@/components/providers/cart-provider";
import { formatCurrency } from "@/lib/utils";
import Image from "next/image";
import { useState, useTransition } from "react";

export function CheckoutClient({ dbConfigured }: { dbConfigured: boolean }) {
  const { items, subtotal, removeItem, updateQuantity, clearCart } = useCart();
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setStatus(null);

    startTransition(async () => {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: form,
          items,
        }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Could not place your order.");
        return;
      }

      clearCart();
      setForm({ name: "", phone: "", address: "", note: "" });
      setStatus("Order received. It is now saved for the admin dashboard.");
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="space-y-4">
        <div className="glass-panel rounded-[32px] border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="headline text-3xl">Your cart</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Review your selected sets before checkout.
              </p>
            </div>
            <p className="text-sm font-semibold">{items.length} items</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="glass-panel rounded-[32px] border p-10 text-center">
            <p className="headline text-3xl">Your cart is waiting for a little sparkle.</p>
          </div>
        ) : (
          items.map((item) => {
            const key = `${item.productId}:${item.size}`;
            return (
              <div
                key={key}
                className="glass-panel flex flex-col gap-4 rounded-[28px] border p-4 sm:flex-row"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={240}
                  height={240}
                  className="h-28 w-full rounded-[22px] object-cover sm:w-28"
                />
                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="headline text-2xl">{item.name}</p>
                      <p className="text-sm text-[var(--muted)]">Size {item.size}</p>
                    </div>
                    <p className="font-semibold">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      className="select-base max-w-28"
                      value={item.quantity}
                      onChange={(event) => updateQuantity(key, Number(event.target.value))}
                    >
                      {Array.from({ length: 5 }, (_, index) => index + 1).map((qty) => (
                        <option key={qty} value={qty}>
                          Qty {qty}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeItem(key)}
                      className="rounded-full border px-4 py-2 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>

      <section className="glass-panel-strong h-fit rounded-[32px] border p-6">
        <p className="headline text-3xl">Checkout</p>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Fill out the order form and we&apos;ll save everything to the dashboard.
        </p>
        {!dbConfigured ? (
          <p className="mt-4 rounded-2xl bg-amber-100/80 px-4 py-3 text-sm text-amber-900 dark:bg-amber-500/20 dark:text-amber-100">
            Orders are disabled until `MONGODB_URI` is configured.
          </p>
        ) : null}
        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <input
            className="input-base"
            placeholder="Name"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
          <input
            className="input-base"
            placeholder="Phone number"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
          />
          <textarea
            className="textarea-base min-h-32"
            placeholder="Address"
            value={form.address}
            onChange={(event) =>
              setForm((current) => ({ ...current, address: event.target.value }))
            }
          />
          <textarea
            className="textarea-base min-h-28"
            placeholder="Optional note"
            value={form.note}
            onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
          />
          <div className="rounded-[24px] bg-white/45 p-4 dark:bg-white/6">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--muted)]">Total</span>
              <span className="font-semibold">{formatCurrency(subtotal)}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={pending || items.length === 0 || !dbConfigured}
            className="btn-primary w-full rounded-full px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Placing order..." : "Place order"}
          </button>
          {status ? <p className="text-sm text-emerald-600 dark:text-emerald-300">{status}</p> : null}
          {error ? <p className="text-sm text-rose-600 dark:text-rose-300">{error}</p> : null}
        </form>
      </section>
    </div>
  );
}
