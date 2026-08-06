"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        🌐 <span>Banchi Domains</span>
      </div>

      {/* Navigation */}
      <ul className="nav-links">
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <Link href="/domains">Domains</Link>
        </li>

        <li>
          <Link href="/hosting">Hosting</Link>
        </li>

        <li>
          <Link href="/email">Email</Link>
        </li>

        <li>
          <Link href="/ssl">SSL</Link>
        </li>

        <li>
          <Link href="/support">Support</Link>
        </li>
      </ul>

      {/* Buttons */}
      <div className="nav-buttons">

        <Link href="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="register-btn">
            Register
          </button>
        </Link>

      </div>

    </nav>
  );
}