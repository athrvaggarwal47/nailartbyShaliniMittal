import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    category: { type: String, required: true, trim: true },
    finish: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    sizeOptions: [{ type: String, required: true }],
    images: [{ type: String, required: true }],
    details: [{ type: String, required: true }],
    featured: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    accent: { type: String, default: "from-rose-200 via-white to-violet-100" },
  },
  {
    timestamps: true,
  },
);

export type ProductDocument = InferSchemaType<typeof productSchema>;

export const ProductModel: Model<ProductDocument> =
  mongoose.models.Product || mongoose.model<ProductDocument>("Product", productSchema);
