import { getAdminSession } from "@/lib/auth";
import { createProduct, listProducts } from "@/lib/store";
import { productSchema } from "@/lib/validations";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const size = searchParams.get("size") ?? undefined;
  const sort = searchParams.get("sort") ?? undefined;
  const featured = searchParams.get("featured") === "true";
  const newArrival = searchParams.get("newArrival") === "true";

  const products = await listProducts({ size, sort, featured, newArrival });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const body = await request.json();
    const parsed = productSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid product data." },
        { status: 400 },
      );
    }

    const product = await createProduct(parsed.data);
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not create the product." },
      { status: 500 },
    );
  }
}
