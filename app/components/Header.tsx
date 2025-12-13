"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{ width: "100%", borderTop: "6px solid #d63384", background: "#fff", position: "sticky", top: 0, zIndex: 1000 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src="/logo.png" alt="Sri Gayathri Hospital" style={{ height: 48 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: 700, color: "#0e1412" }}>Sri Gayathi Hospital</div>
            <div style={{ fontSize: 15, color: "#0e1412", marginTop: 2 }}>Quality & Compassionate Care •</div>
          </div>
        </div>

        {/* Hamburger menu for mobile */}
        <div
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            flexDirection: "column",
            gap: 4,
            cursor: "pointer"
          }}
          className="hamburger"
        >
          <span style={{ width: 25, height: 3, backgroundColor: "#0e1412", borderRadius: 2 }}></span>
          <span style={{ width: 25, height: 3, backgroundColor: "#0e1412", borderRadius: 2 }}></span>
          <span style={{ width: 25, height: 3, backgroundColor: "#0e1412", borderRadius: 2 }}></span>
        </div>

        {/* Navigation */}
        <nav style={{
          display: "flex",
          gap: 20,
          alignItems: "center",
          flexWrap: "wrap",
          transition: "transform 0.3s ease",
        }} className={menuOpen ? "active" : ""}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/doctors">Doctors</Link>
          <Link href="/testimonials">Testimonials</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/gallary">Gallery</Link>
        </nav>
      </div>

      {/* Mobile styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          nav {
            position: absolute;
            top: 72px;
            right: 0;
            background: #fff;
            flex-direction: column;
            width: 200px;
            padding: 16px;
            gap: 12px;
            border-left: 1px solid #eee;
            box-shadow: -2px 0 6px rgba(0,0,0,0.05);
            transform: translateX(${menuOpen ? "0" : "100%"});
          }
          .hamburger {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}