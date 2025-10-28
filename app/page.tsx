"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Home.module.css";
import { useCart } from "./context/CartContext";

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // ✅ Fetch products from API
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div className={styles.loading}>Loading products...</div>;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🛍️ Explore Our Latest Products</h1>

      <div className={styles.grid}>
        {products.map((p) => (
          <div key={p.slug} className={styles.card}>
            <img
              src={p.image}
              alt={p.name}
              className={styles.image}
              loading="lazy"
            />
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.category}>{p.category}</p>
            <p className={styles.description}>{p.description}</p>
            <p className={styles.price}>₹{p.price}</p>

            <div className={styles.actions}>
              <Link href={`/products/${p.slug}`} className={styles.detailsBtn}>
                View Details
              </Link>
              <button
                className={styles.cartBtn}
                onClick={() =>
                  addToCart({
                    id: p.slug,
                    name: p.name,
                    price: p.price,
                    quantity: 1,
                    image: p.image,
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
