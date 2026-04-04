import { demoProducts } from "@/lib/demo-data";
import { dbConnect } from "@/lib/db";
import { serializeAlert, serializeOrder, serializeProduct } from "@/lib/serializers";
import type {
  DashboardData,
  OrderRecord,
  ProductInput,
  ProductRecord,
} from "@/lib/types";
import { isDbConfigured, slugify } from "@/lib/utils";
import { sendOrderWhatsApp } from "@/lib/whatsapp";
import { AlertModel } from "@/models/Alert";
import { OrderModel } from "@/models/Order";
import { ProductModel } from "@/models/Product";

type ProductFilters = {
  size?: string;
  sort?: string;
  featured?: boolean;
  newArrival?: boolean;
};

function getDbUnavailableMessage() {
  return "Database is currently unavailable. Check the MongoDB URI, Atlas access list, and database credentials.";
}

function applyDemoFilters(products: ProductRecord[], filters: ProductFilters = {}) {
  let next = [...products];

  if (filters.size) {
    next = next.filter((product) => product.sizeOptions.includes(filters.size as never));
  }

  if (filters.featured) {
    next = next.filter((product) => product.featured);
  }

  if (filters.newArrival) {
    next = next.filter((product) => product.newArrival);
  }

  switch (filters.sort) {
    case "price-asc":
      next.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      next.sort((a, b) => b.price - a.price);
      break;
    case "featured":
      next.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
    default:
      next.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
      break;
  }

  return next;
}

function getDemoRecords(): ProductRecord[] {
  const now = new Date().toISOString();

  return demoProducts.map((product, index) => ({
    _id: `demo-${index + 1}`,
    slug: slugify(product.name),
    accent: product.accent ?? "from-rose-200 via-white to-violet-100",
    featured: product.featured ?? false,
    newArrival: product.newArrival ?? false,
    createdAt: now,
    updatedAt: now,
    ...product,
  }));
}

async function canUseDatabase() {
  if (!isDbConfigured()) {
    return false;
  }

  try {
    await dbConnect();
    return true;
  } catch (error) {
    console.error("[db] Falling back to demo mode for reads.", error);
    return false;
  }
}

async function requireDatabaseForWrites() {
  if (!(await canUseDatabase())) {
    throw new Error(getDbUnavailableMessage());
  }
}

function getDemoDashboardData(): DashboardData {
  const products = getDemoRecords();

  return {
    counts: {
      products: products.length,
      orders: 0,
      alerts: 0,
    },
    products,
    orders: [],
    alerts: [],
  };
}

export async function listProducts(filters: ProductFilters = {}) {
  if (!(await canUseDatabase())) {
    return applyDemoFilters(getDemoRecords(), filters);
  }

  const query: Record<string, unknown> = {};

  if (filters.featured) {
    query.featured = true;
  }

  if (filters.newArrival) {
    query.newArrival = true;
  }

  if (filters.size) {
    query.sizeOptions = filters.size;
  }

  const queryBuilder = ProductModel.find(query);

  if (filters.sort === "price-asc") {
    queryBuilder.sort({ price: 1, createdAt: -1 });
  } else if (filters.sort === "price-desc") {
    queryBuilder.sort({ price: -1, createdAt: -1 });
  } else if (filters.sort === "featured") {
    queryBuilder.sort({ featured: -1, createdAt: -1 });
  } else {
    queryBuilder.sort({ createdAt: -1 });
  }

  const products = await queryBuilder.lean();
  return products.map((product) => serializeProduct(product as never));
}

export async function getProductBySlug(slug: string) {
  if (!(await canUseDatabase())) {
    return getDemoRecords().find((product) => product.slug === slug) ?? null;
  }

  const product = await ProductModel.findOne({ slug }).lean();
  return product ? serializeProduct(product as never) : null;
}

export async function getProductById(id: string) {
  if (!(await canUseDatabase())) {
    return getDemoRecords().find((product) => product._id === id) ?? null;
  }

  const product = await ProductModel.findById(id).lean();
  return product ? serializeProduct(product as never) : null;
}

export async function createProduct(input: ProductInput) {
  await requireDatabaseForWrites();

  const created = await ProductModel.create({
    ...input,
    slug: slugify(input.name),
    accent: input.accent ?? "from-rose-200 via-white to-violet-100",
  });

  return serializeProduct(created.toObject() as never);
}

export async function updateProduct(id: string, input: ProductInput) {
  await requireDatabaseForWrites();

  const updated = await ProductModel.findByIdAndUpdate(
    id,
    {
      ...input,
      slug: slugify(input.name),
      accent: input.accent ?? "from-rose-200 via-white to-violet-100",
    },
    { new: true, runValidators: true },
  ).lean();

  if (!updated) {
    return null;
  }

  return serializeProduct(updated as never);
}

export async function deleteProduct(id: string) {
  await requireDatabaseForWrites();
  await ProductModel.findByIdAndDelete(id);
}

export async function createOrder(input: Pick<OrderRecord, "customer" | "items">) {
  await requireDatabaseForWrites();

  const subtotal = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await OrderModel.create({
    customer: input.customer,
    items: input.items,
    subtotal,
    total: subtotal,
    status: "pending",
  });

  await AlertModel.create({
    type: "order",
    title: "New order received",
    message: `${input.customer.name} placed an order for ${input.items.length} item(s).`,
    orderId: order._id,
    read: false,
  });

  const serialized = serializeOrder(order.toObject() as never);

  // Fire-and-forget: WhatsApp notification.
  // Failure here never fails the order — it's logged in the server console.
  sendOrderWhatsApp(serialized).catch(() => {});

  return serialized;
}

export async function getDashboardData(): Promise<DashboardData> {
  if (!(await canUseDatabase())) {
    return getDemoDashboardData();
  }

  const [products, orders, alerts] = await Promise.all([
    ProductModel.find().sort({ createdAt: -1 }).lean(),
    OrderModel.find().sort({ createdAt: -1 }).lean(),
    AlertModel.find().sort({ createdAt: -1 }).lean(),
  ]);

  return {
    counts: {
      products: products.length,
      orders: orders.length,
      alerts: alerts.filter((alert) => !alert.read).length,
    },
    products: products.map((product) => serializeProduct(product as never)),
    orders: orders.map((order) => serializeOrder(order as never)),
    alerts: alerts.map((alert) => serializeAlert(alert as never)),
  };
}
