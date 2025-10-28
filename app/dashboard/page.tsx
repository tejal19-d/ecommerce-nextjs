"use client";

import { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";

export default function DashboardPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch data from your existing /api/products
  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div className={styles.loading}>Loading dashboard...</div>;

  const totalProducts = products.length;
  const totalRevenue = products.reduce((sum, p) => sum + (p.price || 0), 0);
  const totalOrders = Math.floor(totalProducts * 1.5); // just simulated

  return (
    <div className={styles.container}>
      <h1>📊 Admin Dashboard</h1>

      <div className={styles.stats}>
        <div className={styles.card}>
          <h3>Total Products</h3>
          <p>{totalProducts}</p>
        </div>

        <div className={styles.card}>
          <h3>Orders Processed</h3>
          <p>{totalOrders}</p>
        </div>

        <div className={styles.card}>
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue.toLocaleString()}</p>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <h2>📦 Product Overview</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price (₹)</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
