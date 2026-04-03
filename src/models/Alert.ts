import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const alertSchema = new Schema(
  {
    type: {
      type: String,
      enum: ["order"],
      default: "order",
    },
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
    read: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

export type AlertDocument = InferSchemaType<typeof alertSchema>;

export const AlertModel: Model<AlertDocument> =
  mongoose.models.Alert || mongoose.model<AlertDocument>("Alert", alertSchema);
