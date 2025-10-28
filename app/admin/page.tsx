"use client";

import { useEffect, useState } from "react";
import styles from "./Admin.module.css"; // ✅ CSS module styling

export default function AdminPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    slug: "",
    price: "",
    description: "",
    category: ""
  });
  const [editing, setEditing] = useState<any | null>(null);

  // ✅ Fetch all products from API
  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Add new product
  const handleAdd = async () => {
    if (!newProduct.name || !newProduct.slug) {
      alert("Please fill in name and slug!");
      return;
    }

    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newProduct, price: Number(newProduct.price) }),
    });

    setNewProduct({ name: "", slug: "", price: "", description: "", category: "" });
    fetchProducts();
  };

  // ✅ Delete product
  const handleDelete = async (slug: string) => {
    await fetch("/api/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    fetchProducts();
  };

  // ✅ Start editing
  const handleEditClick = (product: any) => {
    setEditing(product);
  };

  // ✅ Save edited product
  const handleUpdate = async () => {
    if (!editing) return;
    await fetch("/api/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    setEditing(null);
    fetchProducts();
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Admin Dashboard</h1>

      {/* ➕ Add Product Form */}
      <div className={styles.form}>
        <h2>Add New Product</h2>
        <input
          placeholder="Product Name"
          value={newProduct.name}
          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          className={styles.input}
        />
        <input
          placeholder="Slug"
          value={newProduct.slug}
          onChange={(e) => setNewProduct({ ...newProduct, slug: e.target.value })}
          className={styles.input}
        />
        <input
          placeholder="Price"
          type="number"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          className={styles.input}
        />
        <input
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
          className={styles.input}
        />
        <textarea
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          className={styles.textarea}
        />
        <button onClick={handleAdd} className={styles.addButton}>
          Add Product
        </button>
      </div>

      {/* ✏️ Edit Product Form */}
      {editing && (
        <div className={styles.form}>
          <h2>Edit Product</h2>
          <input
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            className={styles.input}
          />
          <input
            value={editing.price}
            type="number"
            onChange={(e) => setEditing({ ...editing, price: e.target.value })}
            className={styles.input}
          />
          <input
            value={editing.category}
            onChange={(e) => setEditing({ ...editing, category: e.target.value })}
            className={styles.input}
          />
          <textarea
            value={editing.description}
            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            className={styles.textarea}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={handleUpdate} className={styles.updateButton}>
              Save Changes
            </button>
            <button onClick={() => setEditing(null)} className={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* 📋 Product Table */}
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Slug</th>
              <th>Price</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.slug}>
                <td>{p.name}</td>
                <td>{p.slug}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>
                  <button onClick={() => handleEditClick(p)} className={styles.editButton}>
                    Edit
                  </button>
                  <button onClick={() => handleDelete(p.slug)} className={styles.deleteButton}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
