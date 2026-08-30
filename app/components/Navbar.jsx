"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Customer Dashboard", href: "/dashboard/customer" },
    { name: "Provider Dashboard", href: "/dashboard/provider" },
  ];

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "75px",
        }}
      >
        {/* LOGO */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontSize: "24px",
              fontWeight: "900",
              color: "#0f172a",
              letterSpacing: "-0.5px",
            }}
          >
            Quick<span style={{ color: "#4f46e5" }}>Serve</span>
          </span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "8px 16px",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "600",
                  textDecoration: "none",
                  backgroundColor: isActive ? "#eef2ff" : "transparent",
                  color: isActive ? "#4f46e5" : "#334155",
                  transition: "all 0.2s ease",
                }}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* AUTH BUTTONS */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Link
            href="/login"
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "700",
              color: "#334155",
              textDecoration: "none",
            }}
          >
            Login
          </Link>
          <Link
            href="/signup"
            style={{
              padding: "10px 22px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "700",
              color: "white",
              background: "linear-gradient(135deg, #4f46e5, #2563eb)",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(79, 70, 229, 0.3)",
            }}
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}