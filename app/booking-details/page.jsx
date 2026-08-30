"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";

// Core logic wala component
function BookingDetailsContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get("id") || "QS-102481";

  return (
    <>
      <Navbar />
      <main style={{ background: "#f8fafc", minHeight: "85vh" }}>
        <section
          style={{
            background:
              "linear-gradient(135deg, #071426, #172554, #312e81)",
            color: "white",
            padding: "55px 24px",
          }}
        >
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "28px", fontWeight: "700" }}>
              Booking Details
            </h1>
            <p style={{ marginTop: "6px", color: "#93c5fd" }}>
              ID: {bookingId}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

// Main page export jo build ko pass karayega
export default function BookingDetailsPage() {
  return (
    <Suspense fallback={<div>Loading booking details...</div>}>
      <BookingDetailsContent />
    </Suspense>
  );
}


