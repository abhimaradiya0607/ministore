import prisma from "@/lib/prisma";

export async function getAllProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });
  return products;
}

export async function createProduct(data){
  const product = await prisma.product.create({
    data: {
      name: data.name,
      category: data.category,
      price: data.price,
    },
  });
  return product;
}