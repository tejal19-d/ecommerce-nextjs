// lib/products.ts

import fs from 'fs/promises';
import path from 'path';

// Path to your products JSON file
const FILE_PATH = path.join(process.cwd(), 'data', 'products.json');

// Define the structure (type) of a Product
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  lastUpdated: string;
};

// Read all products
export async function readProducts(): Promise<Product[]> {
  const data = await fs.readFile(FILE_PATH, 'utf8');
  return JSON.parse(data);
}

// Write updated products array to JSON file
export async function writeProducts(products: Product[]) {
  await fs.writeFile(FILE_PATH, JSON.stringify(products, null, 2), 'utf8');
}

// Generate unique ID (used when adding new product)
export function generateId(): string {
  return Date.now().toString(); // simple unique ID based on current time
}
