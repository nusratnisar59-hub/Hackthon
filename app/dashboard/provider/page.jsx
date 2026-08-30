"use client";
export const dynamic = "force-dynamic";
import { useState } from "react";

export default function ProviderDashboardPage() {
  const [requests, setRequests] = useState([
    {
      id: "REQ-101",
      customer: "Ali Khan",
      service: "AC Repairing & Servicing",
      date: "01 Sep 2026",
      time: "02:30 PM",
      location: "Gulshan-e-Iqbal, Karachi",
      price: "Rs. 2,500",
      status: "Pending",
    },
    {
      id: "REQ-102",
      customer: "Usman Ahmed",
      service: "Electrical Wiring Fix",
      date: "02 Sep 2026",
      time: "11:00 AM",
      location: "DHA Phase 6, Karachi",
      price: "Rs. 1,800",
      status: "Accepted",
    },
    {
      id: "REQ-103",
      customer: "Sara Malik",
      service: "Main Switchboard Installation",
      date: "28 Aug 2026",
      time: "04:00 PM",
      location: "PECHS, Karachi",
      price: "Rs. 3,200",
      status: "Completed",
    },
  ]);

  const handleStatusChange = (id, newStatus) => {
    setRequests(
      requests.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
    );
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "40px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "auto" }}>
        
        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap", gap: "15px" }}>
          <div>
            <h1 style={{ fontSize: "28px", fontWeight: "800", color: "#0f172a", margin: 0 }}>
              Provider Dashboard
            </h1>
            <p style={{ color: "#64748b", margin: "5px 0 0 0", fontSize: "14px" }}>
              Manage client requests, active jobs, and your earnings.
            </p>
          </div>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: "50px",
              background: "#dcfce7",
              color: "#15803d",
              fontSize: "13px",
              fontWeight: "700",
            }}
          >
            ● Available for Jobs
          </span>
        </div>

        {/* STATS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", marginBottom: "35px" }}>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>📋</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>28</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Total Jobs Completed</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>💰</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>Rs. 45,200</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Total Earnings</p>
          </div>
          <div style={{ background: "white", padding: "20px", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
            <span style={{ fontSize: "24px" }}>⭐</span>
            <h3 style={{ fontSize: "24px", fontWeight: "800", color: "#0f172a", margin: "10px 0 2px" }}>4.9 ★</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>Overall Rating</p>
          </div>
        </div>

        {/* SERVICE REQUESTS */}
        <div style={{ background: "white", borderRadius: "16px", border: "1px solid #e2e8f0", padding: "24px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: "#0f172a", marginBottom: "20px" }}>
            Incoming Service Requests
          </h2>

          <div style={{ display: "grid", gap: "16px" }}>
            {requests.map((req) => (
              <div
                key={req.id}
                style={{
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "18px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "15px",
                  background: req.status === "Pending" ? "#fffbeb" : "white",
                }}
              >
                <div>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: "800", color: "#4f46e5" }}>{req.id}</span>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "4px 10px",
                        borderRadius: "50px",
                        background:
                          req.status === "Accepted"
                            ? "#e0e7ff"
                            : req.status === "Completed"
                            ? "#dcfce7"
                            : "#fef08a",
                        color:
                          req.status === "Accepted"
                            ? "#4338ca"
                            : req.status === "Completed"
                            ? "#15803d"
                            : "#854d0e",
                      }}
                    >
                      ● {req.status}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#0f172a", margin: "8px 0 4px" }}>
                    {req.service}
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#64748b" }}>
                    Customer: <strong>{req.customer}</strong> • 📍 {req.location}
                  </p>
                  <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#94a3b8" }}>
                    📅 {req.date} at {req.time}
                  </p>
                </div>

                <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a" }}>{req.price}</div>

                  {req.status === "Pending" && (
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button
                        onClick={() => handleStatusChange(req.id, "Accepted")}
                        style={{
                          background: "#4f46e5",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleStatusChange(req.id, "Rejected")}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          padding: "8px 14px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        Decline
                      </button>
                    </div>
                  )}

                  {req.status === "Accepted" && (
                    <button
                      onClick={() => handleStatusChange(req.id, "Completed")}
                      style={{
                        background: "#16a34a",
                        color: "white",
                        border: "none",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        fontSize: "12px",
                        fontWeight: "700",
                        cursor: "pointer",
                      }}
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}