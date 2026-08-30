"use client";

import { useState } from "react";
import Link from "next/link";

export default function CustomerDashboardPage() {
  const [activeTab, setActiveTab] = useState("bookings");

  const bookings = [
    {
      id: "BK-8821",
      provider: "Ahmed Home Services",
      category: "Home Repair",
      date: "02 Sep 2026",
      time: "10:00 AM",
      price: "Rs. 2,500",
      status: "Confirmed",
    },
    {
      id: "BK-7412",
      provider: "Sarah Cleaning Co.",
      category: "Cleaning",
      date: "25 Aug 2026",
      time: "03:00 PM",
      price: "Rs. 3,500",
      status: "Completed",
    },
    {
      id: "BK-6320",
      provider: "TechFix Pro",
      category: "Tech Support",
      date: "18 Aug 2026",
      time: "11:30 AM",
      price: "Rs. 1,800",
      status: "Cancelled",
    },
  ];

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "40px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "auto" }}>
        
        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
              Customer Dashboard
            </h1>
            <p style={{ color: "#64748b", margin: "5px 0 0 0", fontSize: "14px" }}>
              Track your active service bookings and view history.
            </p>
          </div>
          <Link
            href="/services"
            style={{
              padding: "12px 22px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #4f46e5, #2563eb)",
              color: "white",
              fontWeight: "700",
              fontSize: "14px",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(79, 70, 229, 0.3)",
            }}
          >
            + Book New Service
          </Link>
        </div>

        {/* SUMMARY CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "35px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>📦</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>3</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Total Bookings</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>⌛</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>1</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Upcoming Jobs</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>💳</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>Rs. 7,800</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Total Spent</p>
          </div>
        </div>

        {/* BOOKINGS LIST */}
        <div style={{ background: "white", borderRadius: "16px", border: "1px solid #e2e8f0", padding: "24px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "20px" }}>
            My Service Bookings
          </h2>

          <div style={{ display: "grid", gap: "16px" }}>
            {bookings.map((item) => (
              <div
                key={item.id}
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "15px",
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: "800", color: "#4f46e5" }}>{item.id}</span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "4px 10px",
                        borderRadius: "50px",
                        background:
                          item.status === "Confirmed"
                            ? "#e0e7ff"
                            : item.status === "Completed"
                            ? "#dcfce7"
                            : "#fee2e2",
                        color:
                          item.status === "Confirmed"
                            ? "#4338ca"
                            : item.status === "Completed"
                            ? "#15803d"
                            : "#b91c1c",
                      }}
                    >
                      ● {item.status}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", margin: "8px 0 4px" }}>
                    {item.provider}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                    Category: <strong>{item.category}</strong> • 📅 {item.date} at {item.time}
                  </p>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a" }}>{item.price}</div>
                  <button
                    style={{
                      marginTop: "8px",
                      background: "#f1f5f9",
                      border: "none",
                      padding: "6px 14px",
                      borderRadius: "8px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#334155",
                      cursor: "pointer",
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}