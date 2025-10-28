"use client";

import "./globals.css";
import Link from "next/link";
import { CartProvider, useCart } from "./context/CartContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <CartProvider>
        <body style={{ backgroundColor: "#0d0d0d", color: "#fff" }}>
          <Navbar />
          <main style={{ padding: "20px" }}>{children}</main>
          <CartDrawer />
          <footer
            style={{
              textAlign: "center",
              marginTop: "40px",
              color: "#aaa",
              padding: "10px",
            }}
          >
            © {new Date().getFullYear()} E-Shop | All Rights Reserved
          </footer>
        </body>
      </CartProvider>
    </html>
  );
}

function Navbar() {
  const { cart, toggleCart } = useCart();
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#1a1a1a",
        padding: "10px 20px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Link
        href="/"
        style={{ color: "#00bfff", textDecoration: "none", fontSize: "22px" }}
      >
        🛍️ E-Shop
      </Link>
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link href="/" style={{ color: "#fff" }}>
          Home
        </Link>
        <Link href="/admin" style={{ color: "#fff" }}>
          Admin
        </Link>
        <Link href="/dashboard" style={{ color: "#fff" }}>Dashboard</Link>

        <button
          onClick={toggleCart}
          style={{
            background: "#0070f3",
            border: "none",
            borderRadius: "8px",
            padding: "6px 12px",
            cursor: "pointer",
            color: "#fff",
          }}
        >
          🛒 Cart ({totalItems})
        </button>
      </div>
    </nav>
  );
}

function CartDrawer() {
  const { cart, removeFromCart, clearCart, isCartOpen, toggleCart } = useCart();

  if (!isCartOpen) return null;

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: "350px",
        height: "100vh",
        backgroundColor: "#1a1a1a",
        color: "#fff",
        boxShadow: "-3px 0 10px rgba(0,0,0,0.5)",
        padding: "20px",
        zIndex: 100,
        overflowY: "auto",
      }}
    >
      <h2>🛍️ Your Cart</h2>
      <button
        onClick={toggleCart}
        style={{
          position: "absolute",
          top: 10,
          right: 15,
          background: "transparent",
          color: "#fff",
          border: "none",
          fontSize: "20px",
          cursor: "pointer",
        }}
      >
        ✖
      </button>

      {cart.length === 0 ? (
        <p style={{ marginTop: "40px" }}>Your cart is empty 😔</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  margin: "15px 0",
                  padding: "10px",
                  borderBottom: "1px solid #333",
                }}
              >
                <strong>{item.name}</strong>
                <p>
                  ₹{item.price} × {item.quantity}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    background: "red",
                    border: "none",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <h3>Total: ₹{totalPrice}</h3>

          <button
            onClick={() => alert("✅ Purchase successful!")}
            style={{
              width: "100%",
              padding: "10px",
              background: "green",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              marginTop: "10px",
              cursor: "pointer",
            }}
          >
            💳 Buy Now
          </button>

          <button
            onClick={clearCart}
            style={{
              width: "100%",
              padding: "10px",
              background: "#444",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              marginTop: "10px",
              cursor: "pointer",
            }}
          >
            🧹 Clear Cart
          </button>
        </>
      )}
    </div>
  );
}
