"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useCart } from "../../context/CartContext";
import styles from "./ProductDetails.module.css";

export default function ProductDetails() {
  const { slug } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch("/api/products");
      const data = await res.json();
      const found = data.find((p: any) => p.slug === slug);
      setProduct(found);
      setLoading(false);
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return <div className={styles.loading}>Loading product...</div>;
  }

  if (!product) {
    return <div className={styles.error}>❌ Product not found!</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img
          src={
            product.image ||
            "https://via.placeholder.com/400x300?text=No+Image+Available"
          }
          alt={product.name}
          className={styles.image}
        />

        <div className={styles.info}>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.category}>📂 Category: {product.category}</p>
          <p className={styles.description}>{product.description}</p>

          <div className={styles.meta}>
            <p className={styles.price}>💰 Price: ₹{product.price}</p>
            <p
              className={
                product.inventory && product.inventory > 0
                  ? styles.inStock
                  : styles.outOfStock
              }
            >
              {product.inventory && product.inventory > 0
                ? `✅ In Stock (${product.inventory} left)`
                : "❌ Out of Stock"}
            </p>
            {product.lastUpdated && (
              <p className={styles.updated}>
                🕒 Last Updated: {product.lastUpdated}
              </p>
            )}
          </div>

          {/* ✅ FIXED Add to Cart button */}
          <button
            className={styles.cartBtn}
            onClick={() =>
              addToCart({
                id: product.slug,
                name: product.name,
                price: product.price,
                quantity: 1,
                image: product.image,
              })
            }
          >
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
