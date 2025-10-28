"use client";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>🛒 E-Shop</div>

      <ul className={styles.links}>
        <li className={pathname === "/" ? styles.active : ""}>
          <Link href="/">Home</Link>
        </li>
        <li className={pathname === "/dashboard" ? styles.active : ""}>
          <Link href="/dashboard">Dashboard</Link>
        </li>
        <li className={pathname === "/admin" ? styles.active : ""}>
          <Link href="/admin">Admin</Link>
        </li>
      </ul>
    </nav>
  );
}
