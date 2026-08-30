"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submitReview = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (rating === 0) return;

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <Navbar />

        <main
          style={{
            minHeight: "80vh",
            background: "#f8fafc",
            display: "grid",
            placeItems: "center",
            padding: "40px 20px",
          }}
        >
          <div
            style={{
              maxWidth: "500px",
              width: "100%",
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "45px 30px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                margin: "auto",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#dcfce7",
                color: "#16a34a",
                fontSize: "32px",
              }}
            >
              ✓
            </div>

            <h1
              style={{
                color: "#0f172a",
                marginTop: "20px",
              }}
            >
              Thank you for your review!
            </h1>

            <p
              style={{
                color: "#64748b",
                lineHeight: "1.7",
                marginTop: "10px",
              }}
            >
              Your feedback helps other customers choose
              reliable service providers.
            </p>

            <Link
              href="/dashboard/customer"
              style={{
                display: "block",
                marginTop: "25px",
                padding: "13px",
                borderRadius: "11px",
                background:
                  "linear-gradient(135deg,#4f46e5,#06b6d4)",
                color: "white",
                fontWeight: "800",
              }}
            >
              Back to Dashboard
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "85vh",
          background: "#f8fafc",
          padding: "55px 20px 80px",
        }}
      >
        <div
          style={{
            maxWidth: "650px",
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
              CUSTOMER FEEDBACK
            </p>

            <h1
              style={{
                color: "#0f172a",
                fontSize: "36px",
                marginTop: "8px",
              }}
            >
              Rate your experience
            </h1>

            <p
              style={{
                color: "#64748b",
                fontSize: "14px",
                marginTop: "8px",
              }}
            >
              Ahmed Home Services
            </p>
          </div>

          <form
            onSubmit={submitReview}
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "35px",
            }}
          >
            <div
              style={{
                textAlign: "center",
              }}
            >
              <p
                style={{
                  color: "#334155",
                  fontWeight: "700",
                  fontSize: "14px",
                }}
              >
                How was your service?
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "8px",
                  marginTop: "15px",
                }}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    style={{
                      border: "none",
                      background: "transparent",
                      cursor: "pointer",
                      fontSize: "35px",
                      color:
                        star <= rating
                          ? "#f59e0b"
                          : "#cbd5e1",
                    }}
                  >
                    ★
                  </button>
                ))}
              </div>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginTop: "5px",
                }}
              >
                {rating === 0
                  ? "Select a rating"
                  : `${rating} out of 5`}
              </p>
            </div>

            <label
              style={{
                display: "block",
                color: "#334155",
                fontSize: "13px",
                fontWeight: "700",
                marginTop: "30px",
                marginBottom: "8px",
              }}
            >
              Your Review
            </label>

            <textarea
              value={comment}
              onChange={(e) =>
                setComment(e.target.value)
              }
              required
              rows={6}
              placeholder="Tell us about your experience..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "14px",
                outline: "none",
                resize: "vertical",
                fontSize: "14px",
              }}
            />

            <button
              type="submit"
              disabled={rating === 0}
              style={{
                width: "100%",
                marginTop: "20px",
                border: "none",
                cursor:
                  rating === 0
                    ? "not-allowed"
                    : "pointer",
                padding: "15px",
                borderRadius: "12px",
                background:
                  rating === 0
                    ? "#cbd5e1"
                    : "linear-gradient(135deg,#4f46e5,#06b6d4)",
                color: "white",
                fontWeight: "800",
              }}
            >
              Submit Review →
            </button>
          </form>
        </div>
      </main>
    </>
  );
}