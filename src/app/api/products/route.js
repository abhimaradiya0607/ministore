import { NextResponse } from "next/server";
import { getAllProducts, createProduct } from "@/services/productService";
import { createProductSchema } from "@/utils/productValidation";

export async function GET() {
  try {
    const products = await getAllProducts();
    return NextResponse.json({ data: products }, { status: 200 });
  } catch (error) {
    console.error("GET /api/products failed:", error);
    return NextResponse.json(
      { error: { message: "Something went wrong. Please try again later." } },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: { message: "Request body must be valid JSON." } },
      { status: 400 }
    );
  }
  const result = createProductSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({error: {message: "Validation failed.",details: result.error.flatten().fieldErrors,},},
      { status: 400 }
    );
  }
  try {
    const product = await createProduct(result.data);
    return NextResponse.json({ data: product }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products failed:", error);
    return NextResponse.json(
      { error: { message: "Something went wrong. Please try again later." } },
      { status: 500 }
    );
  }
}