import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "products.json");

function readProducts() {
  if (!fs.existsSync(filePath)) return [];
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data || "[]");
}

function writeProducts(products: any) {
  fs.writeFileSync(filePath, JSON.stringify(products, null, 2));
}

// ✅ Default images (used when no image is provided)
const defaultImages: Record<string, string> = {
  "Wireless Headphones": "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=600&q=80",
  "Smartwatch Pro X": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  "Mechanical Keyboard": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80",
  "Ergonomic Backpack": "https://images.unsplash.com/photo-1501554728187-ce583db33af7?auto=format&fit=crop&w=600&q=80",
  "Portable Bluetooth Speaker": "https://images.unsplash.com/photo-1585386959984-a41552231659?auto=format&fit=crop&w=600&q=80",
};

// ✅ GET: Fetch all products
export async function GET() {
  const products = readProducts();
  return NextResponse.json(products);
}

// ✅ POST: Add a new product
export async function POST(request: Request) {
  const newProduct = await request.json();
  const products = readProducts();

  // Assign image if not given
  if (!newProduct.image && defaultImages[newProduct.name]) {
    newProduct.image = defaultImages[newProduct.name];
  } else if (!newProduct.image) {
    newProduct.image = "https://via.placeholder.com/600x400?text=No+Image";
  }

  products.push(newProduct);
  writeProducts(products);

  return NextResponse.json({ message: "✅ Product added successfully!" });
}

// ✅ DELETE: Remove product by slug
export async function DELETE(request: Request) {
  const { slug } = await request.json();
  const products = readProducts().filter((p: any) => p.slug !== slug);
  writeProducts(products);
  return NextResponse.json({ message: "🗑️ Product deleted successfully!" });
}

// ✅ PUT: Update an existing product
export async function PUT(request: Request) {
  const updated = await request.json();
  const products = readProducts();

  const index = products.findIndex((p: any) => p.slug === updated.slug);
  if (index === -1) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  products[index] = { ...products[index], ...updated };
  writeProducts(products);

  return NextResponse.json({ message: "✅ Product updated successfully!" });
}
