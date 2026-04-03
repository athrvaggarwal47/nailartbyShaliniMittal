import { CheckoutClient } from "@/components/cart/checkout-client";
import { isDbConfigured } from "@/lib/utils";

export default function CartPage() {
  return (
    <div className="px-3 pb-8 pt-6 md:px-6">
      <section className="mx-auto w-full max-w-6xl space-y-8">
        <div className="glass-panel-strong rounded-[36px] border p-8">
          <p className="text-sm tracking-[0.35em] text-[var(--muted)] uppercase">Cart & checkout</p>
          <h1 className="headline mt-4 text-4xl md:text-5xl">
            Finish your order with a few quick details.
          </h1>
        </div>
        <CheckoutClient dbConfigured={isDbConfigured()} />
      </section>
    </div>
  );
}
