// app/api/products/[id]/route.ts
import { NextResponse } from 'next/server';
import { readProducts, writeProducts } from '@/lib/products';

const ADMIN_KEY = process.env.ADMIN_KEY || 'admin-demo-key';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const key = req.headers.get('x-admin-key') || '';

  if (key !== ADMIN_KEY) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const products = await readProducts();

  const index = products.findIndex(p => p.id === params.id);
  if (index === -1) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  const updatedProduct = {
    ...products[index],
    ...body,
    price: body.price !== undefined ? Number(body.price) : products[index].price,
    inventory: body.inventory !== undefined ? Number(body.inventory) : products[index].inventory,
    lastUpdated: new Date().toISOString(),
  };

  products[index] = updatedProduct;
  await writeProducts(products);

  return NextResponse.json(updatedProduct);
}
