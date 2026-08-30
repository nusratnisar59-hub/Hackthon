"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    service: "",
    date: "",
    time: "",
    location: "",
    details: "",
    name: "",
    phone: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
              maxWidth: "550px",
              width: "100%",
              background: "white",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "45px 30px",
              textAlign: "center",
              boxShadow:
                "0 20px 50px rgba(15,23,42,0.08)",
            }}
          >
            <div
              style={{
                width: "75px",
                height: "75px",
                margin: "0 auto",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#dcfce7",
                color: "#16a34a",
                fontSize: "35px",
              }}
            >
              ✓
            </div>

            <h1
              style={{
                marginTop: "22px",
                color: "#0f172a",
                fontSize: "30px",
              }}
            >
              Booking Request Submitted!
            </h1>

            <p
              style={{
                color: "#64748b",
                lineHeight: "1.7",
                marginTop: "12px",
              }}
            >
              Your service request has been successfully
              submitted. The provider will review your request
              and respond shortly.
            </p>

            <div
              style={{
                marginTop: "25px",
                padding: "18px",
                borderRadius: "14px",
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <span
                style={{
                  color: "#94a3b8",
                  fontSize: "11px",
                }}
              >
                BOOKING ID
              </span>

              <strong
                style={{
                  display: "block",
                  marginTop: "6px",
                  color: "#4f46e5",
                  fontSize: "20px",
                }}
              >
                QS-{Math.floor(100000 + Math.random() * 900000)}
              </strong>
            </div>

            <Link
              href="/dashboard/customer"
              style={{
                display: "block",
                marginTop: "25px",
                padding: "14px",
                borderRadius: "11px",
                background:
                  "linear-gradient(135deg,#4f46e5,#06b6d4)",
                color: "white",
                fontWeight: "700",
              }}
            >
              Go to Customer Dashboard →
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main style={{ background: "#f8fafc" }}>

        {/* HEADER */}

        <section
          style={{
            background:
              "linear-gradient(135deg,#071426,#172554,#312e81)",
            padding: "60px 24px",
            color: "white",
          }}
        >
          <div
            style={{
              maxWidth: "850px",
              margin: "auto",
            }}
          >
            <Link
              href="/services"
              style={{
                color: "#a5f3fc",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              ← Back to Services
            </Link>

            <h1
              style={{
                marginTop: "28px",
                fontSize: "clamp(35px,5vw,50px)",
              }}
            >
              Book a Service
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "12px",
                lineHeight: "1.7",
              }}
            >
              Tell us what you need and choose a convenient
              date and time. Your request will be sent to the
              selected provider.
            </p>
          </div>
        </section>

        {/* FORM */}

        <section
          style={{
            maxWidth: "900px",
            margin: "auto",
            padding: "55px 24px 90px",
          }}
        >
          <form onSubmit={handleSubmit}>

            {/* SERVICE DETAILS */}

            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "30px",
                marginBottom: "22px",
              }}
            >
              <h2
                style={{
                  color: "#0f172a",
                  fontSize: "21px",
                  marginBottom: "6px",
                }}
              >
                01. Service Details
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "25px",
                }}
              >
                Select the service you want to book.
              </p>

              <label style={labelStyle}>
                Service Category
              </label>

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                required
                style={inputStyle}
              >
                <option value="">
                  Select a service
                </option>

                <option value="Home Repair">
                  🔧 Home Repair
                </option>

                <option value="Cleaning">
                  🧹 Cleaning
                </option>

                <option value="Tech Support">
                  💻 Tech Support
                </option>

                <option value="Electrician">
                  ⚡ Electrician
                </option>

                <option value="Painting">
                  🎨 Painting
                </option>

                <option value="Moving">
                  🚚 Moving
                </option>
              </select>

              <label style={labelStyle}>
                Describe what you need
              </label>

              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Explain your service requirements..."
                style={{
                  ...inputStyle,
                  resize: "vertical",
                }}
              />
            </div>

            {/* DATE AND TIME */}

            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "30px",
                marginBottom: "22px",
              }}
            >
              <h2
                style={{
                  color: "#0f172a",
                  fontSize: "21px",
                  marginBottom: "6px",
                }}
              >
                02. Schedule
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "25px",
                }}
              >
                Select your preferred date and time.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "18px",
                }}
              >
                <div>
                  <label style={labelStyle}>
                    Preferred Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Preferred Time
                  </label>

                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                  >
                    <option value="">
                      Select time
                    </option>
                    <option value="09:00 AM">
                      09:00 AM
                    </option>
                    <option value="11:00 AM">
                      11:00 AM
                    </option>
                    <option value="01:00 PM">
                      01:00 PM
                    </option>
                    <option value="03:00 PM">
                      03:00 PM
                    </option>
                    <option value="05:00 PM">
                      05:00 PM
                    </option>
                    <option value="07:00 PM">
                      07:00 PM
                    </option>
                  </select>
                </div>
              </div>
            </div>

            {/* LOCATION */}

            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "30px",
                marginBottom: "22px",
              }}
            >
              <h2
                style={{
                  color: "#0f172a",
                  fontSize: "21px",
                  marginBottom: "6px",
                }}
              >
                03. Service Location
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "25px",
                }}
              >
                Where should the provider come?
              </p>

              <label style={labelStyle}>
                Complete Address
              </label>

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                required
                placeholder="House number, street, area, city"
                style={inputStyle}
              />
            </div>

            {/* CUSTOMER */}

            <div
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "22px",
                padding: "30px",
                marginBottom: "22px",
              }}
            >
              <h2
                style={{
                  color: "#0f172a",
                  fontSize: "21px",
                  marginBottom: "6px",
                }}
              >
                04. Your Information
              </h2>

              <p
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginBottom: "25px",
                }}
              >
                Provide your contact information.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit,minmax(220px,1fr))",
                  gap: "18px",
                }}
              >
                <div>
                  <label style={labelStyle}>
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    placeholder="03XX XXXXXXX"
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* SUBMIT */}

            <div
              style={{
                background: "#eef2ff",
                border: "1px solid #c7d2fe",
                borderRadius: "18px",
                padding: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <strong
                  style={{
                    color: "#312e81",
                    fontSize: "14px",
                  }}
                >
                  Ready to submit?
                </strong>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "12px",
                    marginTop: "4px",
                  }}
                >
                  Your booking will start with Pending status.
                </p>
              </div>

              <button
                type="submit"
                style={{
                  border: "none",
                  cursor: "pointer",
                  padding: "14px 24px",
                  borderRadius: "11px",
                  background:
                    "linear-gradient(135deg,#4f46e5,#06b6d4)",
                  color: "white",
                  fontWeight: "800",
                }}
              >
                Submit Booking →
              </button>
            </div>

          </form>
        </section>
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
  padding: "14px 15px",
  border: "1px solid #e2e8f0",
  borderRadius: "11px",
  outline: "none",
  background: "#ffffff",
  color: "#0f172a",
  fontSize: "14px",
  marginBottom: "20px",
};