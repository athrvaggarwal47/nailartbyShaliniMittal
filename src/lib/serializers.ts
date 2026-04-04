import type { AlertRecord, OrderRecord, ProductRecord } from "@/lib/types";

type IdLike = {
  _id: { toString(): string };
};

type OrderItemLike = {
  productId: unknown;
  slug: unknown;
  name: unknown;
  image: unknown;
  price: unknown;
  size: OrderRecord["items"][number]["size"];
  quantity: unknown;
};

export function serializeProduct(product: IdLike & Record<string, unknown>): ProductRecord {
  return {
    _id: product._id.toString(),
    name: String(product.name),
    slug: String(product.slug),
    category: String(product.category),
    finish: String(product.finish),
    price: Number(product.price),
    shortDescription: String(product.shortDescription),
    description: String(product.description),
    sizeOptions: (product.sizeOptions as ProductRecord["sizeOptions"]) ?? [],
    images: (product.images as string[]) ?? [],
    details: (product.details as string[]) ?? [],
    featured: Boolean(product.featured),
    newArrival: Boolean(product.newArrival),
    accent: String(product.accent ?? "from-rose-200 via-white to-violet-100"),
    createdAt: new Date(product.createdAt as string | Date).toISOString(),
    updatedAt: new Date(product.updatedAt as string | Date).toISOString(),
  };
}

export function serializeOrder(order: IdLike & Record<string, unknown>): OrderRecord {
  const items = ((order.items as OrderItemLike[] | undefined) ?? []).map((item) => ({
    productId: String(item.productId),
    slug: String(item.slug),
    name: String(item.name),
    image: String(item.image),
    price: Number(item.price),
    size: item.size,
    quantity: Number(item.quantity),
  }));

  return {
    _id: order._id.toString(),
    customer: order.customer as OrderRecord["customer"],
    items,
    subtotal: Number(order.subtotal),
    total: Number(order.total),
    status: order.status as OrderRecord["status"],
    createdAt: new Date(order.createdAt as string | Date).toISOString(),
    updatedAt: new Date(order.updatedAt as string | Date).toISOString(),
  };
}

export function serializeAlert(alert: IdLike & Record<string, unknown>): AlertRecord {
  return {
    _id: alert._id.toString(),
    type: "order",
    title: String(alert.title),
    message: String(alert.message),
    orderId: alert.orderId ? String(alert.orderId) : undefined,
    read: Boolean(alert.read),
    createdAt: new Date(alert.createdAt as string | Date).toISOString(),
  };
}
