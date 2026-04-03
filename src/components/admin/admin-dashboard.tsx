"use client";

import { categoryOptions, sizeOptions } from "@/lib/config";
import type { DashboardData, ProductRecord, ProductSize } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ImagePlus, LogOut, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";

type Props = {
  data: DashboardData;
  dbConfigured: boolean;
  cloudinaryConfigured: boolean;
};

type ProductFormState = {
  name: string;
  category: string;
  finish: string;
  price: string;
  shortDescription: string;
  description: string;
  sizeOptions: ProductSize[];
  images: string[];
  details: string[];
  featured: boolean;
  newArrival: boolean;
};

function emptyProductForm(): ProductFormState {
  return {
    name: "",
    category: categoryOptions[0],
    finish: "",
    price: "",
    shortDescription: "",
    description: "",
    sizeOptions: ["S", "M", "L", "Custom"],
    images: [],
    details: [],
    featured: true,
    newArrival: true,
  };
}

function formFromProduct(product: ProductRecord): ProductFormState {
  return {
    name: product.name,
    category: product.category,
    finish: product.finish,
    price: String(product.price),
    shortDescription: product.shortDescription,
    description: product.description,
    sizeOptions: product.sizeOptions,
    images: product.images,
    details: product.details,
    featured: product.featured,
    newArrival: product.newArrival,
  };
}

export function AdminDashboard({ data, dbConfigured, cloudinaryConfigured }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [uploading, startUploadTransition] = useTransition();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductFormState>(() => emptyProductForm());
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const orderedProducts = useMemo(() => data.products, [data.products]);

  function resetForm() {
    setEditingId(null);
    setForm(emptyProductForm());
  }

  async function saveProduct() {
    setError(null);
    setMessage(null);

    startTransition(async () => {
      const response = await fetch(editingId ? `/api/products/${editingId}` : "/api/products", {
        method: editingId ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
        }),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(payload.error ?? "Could not save the product.");
        return;
      }

      setMessage(editingId ? "Product updated." : "Product created.");
      resetForm();
      router.refresh();
    });
  }

  async function uploadImage(file: File) {
    setError(null);

    if (!cloudinaryConfigured) {
      setError("Cloudinary is not configured yet. Add the Cloudinary env vars to upload images.");
      return;
    }

    startUploadTransition(async () => {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/products/upload", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as { error?: string; imageUrl?: string };

      if (!response.ok || !payload.imageUrl) {
        setError(payload.error ?? "Upload failed.");
        return;
      }

      setForm((current) => ({
        ...current,
        images: [...current.images, payload.imageUrl!],
      }));
      setMessage("Image uploaded.");
    });
  }

  return (
    <div className="space-y-8">
      {!dbConfigured ? (
        <p className="rounded-2xl bg-amber-100/80 px-4 py-3 text-sm text-amber-900 dark:bg-amber-500/20 dark:text-amber-100">
          MongoDB is not configured. You can explore the dashboard UI, but product saves and orders
          will stay disabled until `MONGODB_URI` is added.
        </p>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Products", value: data.counts.products },
          { label: "Orders", value: data.counts.orders },
          { label: "Unread alerts", value: data.counts.alerts },
        ].map((card) => (
          <div key={card.label} className="glass-panel rounded-[28px] border p-6">
            <p className="text-sm text-[var(--muted)]">{card.label}</p>
            <p className="headline mt-3 text-4xl">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="glass-panel-strong rounded-[34px] border p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="headline text-3xl">{editingId ? "Edit product" : "Add a new set"}</p>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Keep this simple: fill the details, add image URLs or upload, then save.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                fetch("/api/admin/logout", { method: "POST" }).then(() => {
                  router.push("/");
                  router.refresh();
                });
              }}
              className="rounded-full border px-4 py-2 text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <LogOut size={15} />
                Logout
              </span>
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input
              className="input-base sm:col-span-2"
              placeholder="Product name"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
            <select
              className="select-base"
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({ ...current, category: event.target.value }))
              }
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <input
              className="input-base"
              placeholder="Finish / shape"
              value={form.finish}
              onChange={(event) => setForm((current) => ({ ...current, finish: event.target.value }))}
            />
            <input
              className="input-base"
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))}
            />
            <input
              className="input-base sm:col-span-2"
              placeholder="Short description"
              value={form.shortDescription}
              onChange={(event) =>
                setForm((current) => ({ ...current, shortDescription: event.target.value }))
              }
            />
            <textarea
              className="textarea-base min-h-32 sm:col-span-2"
              placeholder="Full description"
              value={form.description}
              onChange={(event) =>
                setForm((current) => ({ ...current, description: event.target.value }))
              }
            />
            <div className="sm:col-span-2">
              <p className="text-xs tracking-[0.3em] text-[var(--muted)] uppercase">Sizes</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizeOptions.map((size) => {
                  const active = form.sizeOptions.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setForm((current) => ({
                          ...current,
                          sizeOptions: active
                            ? current.sizeOptions.filter((value) => value !== size)
                            : [...current.sizeOptions, size],
                        }))
                      }
                      className={`rounded-full px-4 py-2 text-sm ${
                        active
                          ? "bg-pink-200 text-pink-950 dark:bg-pink-400/20 dark:text-pink-100"
                          : "border"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
            <textarea
              className="textarea-base min-h-32 sm:col-span-2"
              placeholder="Image URLs, one per line"
              value={form.images.join("\n")}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  images: event.target.value
                    .split("\n")
                    .map((value) => value.trim())
                    .filter(Boolean),
                }))
              }
            />
            <label className="rounded-[24px] border border-dashed px-4 py-5 text-sm text-[var(--muted)]">
              <span className="mb-3 inline-flex items-center gap-2 font-medium text-foreground">
                <ImagePlus size={16} />
                {uploading ? "Uploading..." : "Upload an image"}
              </span>
              <input
                type="file"
                accept="image/*"
                className="mt-3 block w-full text-sm"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    void uploadImage(file);
                  }
                }}
              />
            </label>
            <textarea
              className="textarea-base min-h-32"
              placeholder="Detail bullets, one per line"
              value={form.details.join("\n")}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  details: event.target.value
                    .split("\n")
                    .map((value) => value.trim())
                    .filter(Boolean),
                }))
              }
            />
            <div className="space-y-3">
              <label className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, featured: event.target.checked }))
                  }
                />
                Featured
              </label>
              <label className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.newArrival}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, newArrival: event.target.checked }))
                  }
                />
                New arrival
              </label>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={pending || !dbConfigured}
              onClick={() => void saveProduct()}
              className="btn-primary rounded-full px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Saving..." : editingId ? "Update product" : "Create product"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="rounded-full border px-5 py-3 text-sm font-semibold"
            >
              Clear form
            </button>
          </div>
          {message ? <p className="mt-4 text-sm text-emerald-600 dark:text-emerald-300">{message}</p> : null}
          {error ? <p className="mt-4 text-sm text-rose-600 dark:text-rose-300">{error}</p> : null}
        </section>

        <section className="space-y-6">
          <div className="glass-panel rounded-[34px] border p-6">
            <p className="headline text-3xl">Products</p>
            <div className="mt-5 space-y-4">
              {orderedProducts.map((product) => (
                <div
                  key={product._id}
                  className="rounded-[24px] border bg-white/45 p-4 dark:bg-white/5"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="headline text-2xl">{product.name}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        {formatCurrency(product.price)} · {product.finish}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(product._id);
                          setForm(formFromProduct(product));
                        }}
                        className="rounded-full border px-4 py-2 text-sm"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Pencil size={14} />
                          Edit
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={!dbConfigured}
                        onClick={() => {
                          if (!window.confirm(`Delete ${product.name}?`)) {
                            return;
                          }

                          startTransition(async () => {
                            const response = await fetch(`/api/products/${product._id}`, {
                              method: "DELETE",
                            });

                            if (!response.ok) {
                              setError("Could not delete the product.");
                              return;
                            }

                            setMessage("Product deleted.");
                            router.refresh();
                          });
                        }}
                        className="rounded-full border px-4 py-2 text-sm disabled:opacity-60"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Trash2 size={14} />
                          Delete
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[34px] border p-6">
            <p className="headline text-3xl">Recent orders</p>
            <div className="mt-5 space-y-4">
              {data.orders.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">No orders yet.</p>
              ) : (
                data.orders.map((order) => (
                  <div key={order._id} className="rounded-[24px] border bg-white/45 p-4 dark:bg-white/5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-semibold">{order.customer.name}</p>
                      <p className="text-xs tracking-[0.28em] text-[var(--muted)] uppercase">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-[var(--muted)]">
                      {order.customer.phone} · {order.customer.address}
                    </p>
                    <p className="mt-2 text-sm">
                      {order.items.map((item) => `${item.name} (${item.size})`).join(", ")}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-panel rounded-[34px] border p-6">
            <p className="headline text-3xl">Alerts</p>
            <div className="mt-5 space-y-3">
              {data.alerts.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">No alerts yet.</p>
              ) : (
                data.alerts.map((alert) => (
                  <div key={alert._id} className="rounded-[22px] border bg-white/45 p-4 dark:bg-white/5">
                    <p className="font-medium">{alert.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{alert.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
