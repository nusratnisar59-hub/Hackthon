"use client";
export const dynamic = "force-dynamic";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", form);
    // Add authentication logic here
  };

  return (
    <div
      style={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f8fafc",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "32px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
          border: "1px solid #e2e8f0",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h2
            style={{
              fontSize: "26px",
              fontWeight: "800",
              color: "#0f172a",
              marginBottom: "8px",
            }}
          >
            Welcome Back
          </h2>
          <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
            Log in to access your QuickServe account
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "#334155",
                marginBottom: "6px",
              }}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: "10px",
                border: "1px solid #cbd5e1",
                fontSize: "14px",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "10px",
              backgroundColor: "#4f46e5",
              color: "#ffffff",
              fontSize: "15px",
              fontWeight: "700",
              border: "none",
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            Log In
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "24px",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          Don't have an account?{" "}
          <Link
            href="/signup"
            style={{
              color: "#4f46e5",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}


// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import Navbar from "../components/Navbar";

// export default function LoginPage() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement>
//   ) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });

//     setError("");
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!form.email || !form.password) {
//       setError("Please enter your email and password.");
//       return;
//     }

//     // Temporary frontend login
//     localStorage.setItem(
//       "quickserveUser",
//       JSON.stringify({
//         name: "QuickServe User",
//         email: form.email,
//         role: "customer",
//       })
//     );

//     router.push("/dashboard/customer");
//   };

//   return (
//     <>
//       <Navbar />

//       <main
//         style={{
//           minHeight: "calc(100vh - 80px)",
//           background:
//             "linear-gradient(135deg, #f8fafc, #eef2ff)",
//           display: "grid",
//           placeItems: "center",
//           padding: "50px 20px",
//         }}
//       >
//         <div
//           style={{
//             width: "100%",
//             maxWidth: "450px",
//           }}
//         >
//           <div
//             style={{
//               textAlign: "center",
//               marginBottom: "25px",
//             }}
//           >
//             <p
//               style={{
//                 color: "#4f46e5",
//                 fontSize: "12px",
//                 fontWeight: "800",
//                 letterSpacing: "1.5px",
//               }}
//             >
//               WELCOME BACK
//             </p>

//             <h1
//               style={{
//                 fontSize: "34px",
//                 color: "#0f172a",
//                 marginTop: "8px",
//               }}
//             >
//               Sign in to QuickServe
//             </h1>

//             <p
//               style={{
//                 color: "#64748b",
//                 fontSize: "14px",
//                 marginTop: "8px",
//               }}
//             >
//               Manage your services and bookings in one place.
//             </p>
//           </div>

//           <form
//             onSubmit={handleSubmit}
//             style={{
//               background: "white",
//               border: "1px solid #e2e8f0",
//               borderRadius: "24px",
//               padding: "32px",
//               boxShadow:
//                 "0 20px 50px rgba(15,23,42,0.08)",
//             }}
//           >
//             {error && (
//               <div
//                 style={{
//                   padding: "12px",
//                   borderRadius: "10px",
//                   background: "#fef2f2",
//                   color: "#dc2626",
//                   fontSize: "13px",
//                   marginBottom: "20px",
//                 }}
//               >
//                 {error}
//               </div>
//             )}

//             <label style={labelStyle}>
//               Email Address
//             </label>

//             <input
//               type="email"
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="you@example.com"
//               style={inputStyle}
//             />

//             <label style={labelStyle}>
//               Password
//             </label>

//             <input
//               type="password"
//               name="password"
//               value={form.password}
//               onChange={handleChange}
//               placeholder="Enter your password"
//               style={inputStyle}
//             />

//             <button
//               type="submit"
//               style={{
//                 width: "100%",
//                 border: "none",
//                 cursor: "pointer",
//                 padding: "15px",
//                 borderRadius: "12px",
//                 background:
//                   "linear-gradient(135deg,#4f46e5,#06b6d4)",
//                 color: "white",
//                 fontWeight: "800",
//                 fontSize: "14px",
//                 marginTop: "5px",
//               }}
//             >
//               Sign In →
//             </button>

//             <div
//               style={{
//                 textAlign: "center",
//                 marginTop: "22px",
//                 fontSize: "13px",
//                 color: "#64748b",
//               }}
//             >
//               Don't have an account?{" "}
//               <Link
//                 href="/signup"
//                 style={{
//                   color: "#4f46e5",
//                   fontWeight: "700",
//                 }}
//               >
//                 Create account
//               </Link>
//             </div>
//           </form>
//         </div>
//       </main>
//     </>
//   );
// }

// const labelStyle = {
//   display: "block",
//   color: "#334155",
//   fontSize: "13px",
//   fontWeight: "700",
//   marginBottom: "8px",
// };

// const inputStyle = {
//   width: "100%",
//   boxSizing: "border-box" as const,
//   padding: "14px 15px",
//   border: "1px solid #e2e8f0",
//   borderRadius: "11px",
//   outline: "none",
//   background: "#fff",
//   color: "#0f172a",
//   fontSize: "14px",
//   marginBottom: "20px",
// };