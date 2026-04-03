import { sizeOptions } from "@/lib/config";
import { z } from "zod";

const sizeEnum = z.enum(sizeOptions);

export const productSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters."),
  category: z.string().trim().min(3, "Category is required."),
  finish: z.string().trim().min(3, "Finish is required."),
  price: z.coerce.number().min(1, "Price must be at least 1."),
  shortDescription: z
    .string()
    .trim()
    .min(12, "Short description must be at least 12 characters."),
  description: z.string().trim().min(24, "Description must be at least 24 characters."),
  sizeOptions: z.array(sizeEnum).min(1, "Choose at least one size option."),
  images: z.array(z.string().trim().url()).min(1, "At least one image is required."),
  details: z.array(z.string().trim().min(3)).min(2, "Add at least two detail bullets."),
  featured: z.boolean().optional().default(false),
  newArrival: z.boolean().optional().default(false),
  accent: z.string().optional().default("from-rose-200 via-white to-violet-100"),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().min(3, "Enter your username or email."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const orderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2, "Name is required."),
    phone: z.string().trim().min(8, "Phone number is required."),
    address: z.string().trim().min(10, "Address is required."),
    note: z.string().trim().max(280).optional().or(z.literal("")),
  }),
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        slug: z.string().trim().min(1),
        name: z.string().trim().min(1),
        image: z.string().trim().min(1),
        price: z.number().min(1),
        size: sizeEnum,
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, "Cart is empty."),
});
