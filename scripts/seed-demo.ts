import "dotenv/config";
import { seedProducts } from "@/lib/demo-data";
import { dbConnect } from "@/lib/db";
import { ProductModel } from "@/models/Product";

async function run() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required to seed demo products.");
  }

  await dbConnect();

  await Promise.all(
    seedProducts.map((product) =>
      ProductModel.findOneAndUpdate(
        { slug: product.slug },
        {
          ...product,
          accent: product.accent ?? "from-rose-200 via-white to-violet-100",
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        },
      ),
    ),
  );

  console.log(`Seeded ${seedProducts.length} products.`);
  process.exit(0);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
