"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "../components/Navbar";

export default function BookingDetailsPage() {
  const searchParams = useSearchParams();

  const bookingId =
    searchParams.get("id") || "QS-102481";

  return (
    <>
      <Navbar />

      <main
        style={{
          background: "#f8fafc",
          minHeight: "85vh",
        }}
      >
        <section
          style={{
            background:
              "linear-gradient(135deg,#071426,#172554,#312e81)",
            color: "white",
            padding: "55px 24px",
          }}
        >
          <div
            style={{
              maxWidth: "1050px",
              margin: "auto",
            }}
          >
            <Link
              href="/dashboard/customer"
              style={{
                color: "#a5f3fc",
                fontSize: "13px",
              }}
            >
              ← Back to Dashboard
            </Link>

            <h1
              style={{
                fontSize: "38px",
                marginTop: "25px",
              }}
            >
              Booking Details
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "7px",
              }}
            >
              Track the complete status of your service request.
            </p>
          </div>
        </section>

        <section
          style={{
            maxWidth: "1050px",
            margin: "auto",
            padding: "45px 24px 80px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "minmax(0,1.4fr) minmax(280px,.7fr)",
              gap: "22px",
              alignItems: "start",
            }}
          >
            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "30px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "15px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <span
                    style={{
                      color: "#94a3b8",
                      fontSize: "11px",
                    }}
                  >
                    BOOKING ID
                  </span>

                  <h2
                    style={{
                      color: "#4f46e5",
                      marginTop: "5px",
                    }}
                  >
                    {bookingId}
                  </h2>
                </div>

                <span
                  style={{
                    background: "#fef3c7",
                    color: "#b45309",
                    padding: "7px 12px",
                    borderRadius: "50px",
                    fontSize: "11px",
                    fontWeight: "800",
                  }}
                >
                  PENDING
                </span>
              </div>

              <div
                style={{
                  height: "1px",
                  background: "#e2e8f0",
                  margin: "25px 0",
                }}
              />

              <Info
                title="Service"
                value="Home Repair"
                icon="🔧"
              />

              <Info
                title="Provider"
                value="Ahmed Home Services"
                icon="👨‍🔧"
              />

              <Info
                title="Date & Time"
                value="02 Sep 2026 • 11:00 AM"
                icon="📅"
              />

              <Info
                title="Location"
                value="DHA Lahore, Pakistan"
                icon="📍"
              />

              <Info
                title="Estimated Price"
                value="Rs. 1,500"
                icon="💰"
              />

              <div
                style={{
                  marginTop: "25px",
                  padding: "18px",
                  borderRadius: "14px",
                  background: "#f8fafc",
                }}
              >
                <strong
                  style={{
                    color: "#0f172a",
                    fontSize: "13px",
                  }}
                >
                  Service Description
                </strong>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                    lineHeight: "1.7",
                    marginTop: "8px",
                  }}
                >
                  Kitchen sink repair and general plumbing
                  inspection required. Please check the water
                  leakage and damaged pipe.
                </p>
              </div>
            </div>

            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "28px",
              }}
            >
              <h2
                style={{
                  color: "#0f172a",
                  fontSize: "19px",
                }}
              >
                Booking Timeline
              </h2>

              <Timeline
                title="Request Submitted"
                text="Booking request created"
                active
              />

              <Timeline
                title="Provider Review"
                text="Waiting for provider response"
              />

              <Timeline
                title="Service In Progress"
                text="Provider starts the service"
              />

              <Timeline
                title="Completed"
                text="Service completed"
              />

              <Link
                href="/review"
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "25px",
                  padding: "13px",
                  borderRadius: "11px",
                  background: "#eef2ff",
                  color: "#4f46e5",
                  fontSize: "13px",
                  fontWeight: "800",
                }}
              >
                Leave a Review
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function Info({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        padding: "14px 0",
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      <div style={{ fontSize: "20px" }}>{icon}</div>

      <div>
        <small
          style={{
            color: "#94a3b8",
            fontSize: "10px",
          }}
        >
          {title}
        </small>

        <p
          style={{
            color: "#334155",
            fontSize: "13px",
            fontWeight: "700",
            marginTop: "3px",
          }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function Timeline({
  title,
  text,
  active = false,
}: {
  title: string;
  text: string;
  active?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "13px",
        marginTop: "23px",
      }}
    >
      <div
        style={{
          width: "11px",
          height: "11px",
          borderRadius: "50%",
          marginTop: "4px",
          background: active ? "#4f46e5" : "#cbd5e1",
          flexShrink: 0,
        }}
      />

      <div>
        <strong
          style={{
            color: "#334155",
            fontSize: "13px",
          }}
        >
          {title}
        </strong>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "11px",
            marginTop: "3px",
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}