"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "customer",
  });

  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.password
    ) {
      setError("Please complete all required fields.");
      return;
    }

    localStorage.setItem(
      "quickserveUser",
      JSON.stringify({
        name: form.name,
        email: form.email,
        phone: form.phone,
        role: form.role,
      })
    );

    if (form.role === "provider") {
      router.push("/dashboard/provider");
    } else {
      router.push("/dashboard/customer");
    }
  };

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "calc(100vh - 80px)",
          background:
            "linear-gradient(135deg,#f8fafc,#eef2ff)",
          padding: "50px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "520px",
            margin: "auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "25px",
            }}
          >
            <p
              style={{
                color: "#4f46e5",
                fontSize: "12px",
                fontWeight: "800",
                letterSpacing: "1.5px",
              }}
            >
              JOIN QUICKSERVE
            </p>

            <h1
              style={{
                fontSize: "34px",
                color: "#0f172a",
                marginTop: "8px",
              }}
            >
              Create your account
            </h1>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                marginTop: "8px",
              }}
            >
              Get started with trusted local services.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "32px",
              boxShadow:
                "0 20px 50px rgba(15,23,42,0.08)",
            }}
          >
            {error && (
              <div
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  background: "#fef2f2",
                  color: "#dc2626",
                  fontSize: "13px",
                  marginBottom: "20px",
                }}
              >
                {error}
              </div>
            )}

            <label style={labelStyle}>
              Full Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your full name"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="03XX XXXXXXX"
              style={inputStyle}
            />

            <label style={labelStyle}>
              Account Type
            </label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="customer">
                Customer — Book Services
              </option>

              <option value="provider">
                Provider — Offer Services
              </option>
            </select>

            <label style={labelStyle}>
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              style={inputStyle}
            />

            <button
              type="submit"
              style={{
                width: "100%",
                border: "none",
                cursor: "pointer",
                padding: "15px",
                borderRadius: "12px",
                background:
                  "linear-gradient(135deg,#4f46e5,#06b6d4)",
                color: "white",
                fontWeight: "800",
                fontSize: "14px",
                marginTop: "5px",
              }}
            >
              Create Account →
            </button>

            <div
              style={{
                textAlign: "center",
                marginTop: "22px",
                fontSize: "13px",
                color: "#64748b",
              }}
            >
              Already have an account?{" "}
              <Link
                href="/login"
                style={{
                  color: "#4f46e5",
                  fontWeight: "700",
                }}
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}

const labelStyle = {
  display: "block",
  color: "#334155",
  fontSize: "13px",
  fontWeight: "700",
  marginBottom: "8px",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "14px 15px",
  border: "1px solid #e2e8f0",
  borderRadius: "11px",
  outline: "none",
  background: "#fff",
  color: "#0f172a",
  fontSize: "14px",
  marginBottom: "20px",
};