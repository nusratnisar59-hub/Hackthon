"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #071426, #0f172a, #1e1b4b)",
        color: "#cbd5e1",
        paddingTop: "60px",
        paddingBottom: "30px",
        borderTop: "1px solid #1e293b",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
        }}
      >
        {/* BRAND INFO */}
        <div>
          <h2
            style={{
              fontSize: "24px",
              fontWeight: "800",
              color: "white",
              marginBottom: "14px",
            }}
          >
            Quick<span style={{ color: "#38bdf8" }}>Serve</span>
          </h2>
          <p style={{ fontSize: "14px", lineHeight: "1.7", color: "#94a3b8" }}>
            Connecting trusted local service professionals with users instantly. Reliable home repair, cleaning, tech support, and moving solutions.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "white",
              marginBottom: "16px",
            }}
          >
            Quick Links
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gap: "10px",
              fontSize: "14px",
            }}
          >
            <li>
              <Link href="/services" style={{ color: "#cbd5e1", textDecoration: "none" }}>
                Explore Services
              </Link>
            </li>
            <li>
              <Link href="/dashboard/customer" style={{ color: "#cbd5e1", textDecoration: "none" }}>
                Customer Dashboard
              </Link>
            </li>
            <li>
              <Link href="/dashboard/provider" style={{ color: "#cbd5e1", textDecoration: "none" }}>
                Provider Dashboard
              </Link>
            </li>
            <li>
              <Link href="/booking" style={{ color: "#cbd5e1", textDecoration: "none" }}>
                My Bookings
              </Link>
            </li>
          </ul>
        </div>

        {/* POPULAR SERVICES */}
        <div>
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "white",
              marginBottom: "16px",
            }}
          >
            Categories
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gap: "10px",
              fontSize: "14px",
              color: "#94a3b8",
            }}
          >
            <li>🛠️ Home Repair</li>
            <li>🧹 Cleaning Services</li>
            <li>⚡ Electrician & AC</li>
            <li>💻 Tech Support</li>
            <li>📦 Moving & Cargo</li>
          </ul>
        </div>

        {/* CONTACT & ACCOUNT */}
        <div>
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "white",
              marginBottom: "16px",
            }}
          >
            Get Started
          </h3>
          <div style={{ display: "grid", gap: "12px" }}>
            <Link
              href="/signup"
              style={{
                display: "inline-block",
                textAlign: "center",
                padding: "10px 18px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #4f46e5, #06b6d4)",
                color: "white",
                fontSize: "14px",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Become a Provider
            </Link>
            <Link
              href="/login"
              style={{
                display: "inline-block",
                textAlign: "center",
                padding: "10px 18px",
                borderRadius: "10px",
                border: "1px solid #334155",
                background: "#0f172a",
                color: "#e2e8f0",
                fontSize: "14px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Account Login
            </Link>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "40px auto 0",
          padding: "20px 24px 0",
          borderTop: "1px solid #1e293b",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          fontSize: "13px",
          color: "#64748b",
        }}
      >
        <p>© 2026 QuickServe. All rights reserved.</p>
        <p>Built for QuickServe App</p>
      </div>
    </footer>
  );
}