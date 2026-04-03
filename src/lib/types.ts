import type { sizeOptions } from "@/lib/config";

export type ProductSize = (typeof sizeOptions)[number];

export interface ProductRecord {
  _id: string;
  name: string;
  slug: string;
  category: string;
  finish: string;
  price: number;
  shortDescription: string;
  description: string;
  sizeOptions: ProductSize[];
  images: string[];
  details: string[];
  featured: boolean;
  newArrival: boolean;
  accent: string;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: ProductSize;
  quantity: number;
}

export interface OrderRecord {
  _id: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    note?: string;
  };
  items: CartItem[];
  subtotal: number;
  total: number;
  status: "pending" | "confirmed" | "completed";
  createdAt: string;
  updatedAt: string;
}

export interface AlertRecord {
  _id: string;
  type: "order";
  title: string;
  message: string;
  orderId?: string;
  read: boolean;
  createdAt: string;
}

export interface DashboardData {
  counts: {
    products: number;
    orders: number;
    alerts: number;
  };
  products: ProductRecord[];
  orders: OrderRecord[];
  alerts: AlertRecord[];
}

export interface ProductInput {
  name: string;
  category: string;
  finish: string;
  price: number;
  shortDescription: string;
  description: string;
  sizeOptions: ProductSize[];
  images: string[];
  details: string[];
  featured?: boolean;
  newArrival?: boolean;
  accent?: string;
}
