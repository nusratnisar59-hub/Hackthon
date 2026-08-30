import Link from "next/link";
import Navbar from "./components/Navbar";

const services = [
  {
    icon: "🔧",
    title: "Home Repair",
    description: "Reliable professionals for plumbing, repairs and maintenance.",
  },
  {
    icon: "🧹",
    title: "Cleaning",
    description: "Book trusted professionals for home and office cleaning.",
  },
  {
    icon: "💻",
    title: "Tech Support",
    description: "Get expert help for computers, software and technical issues.",
  },
  {
    icon: "⚡",
    title: "Electrician",
    description: "Qualified electricians for safe electrical services.",
  },
  {
    icon: "🎨",
    title: "Painting",
    description: "Professional painters for homes, offices and businesses.",
  },
  {
    icon: "🚚",
    title: "Moving",
    description: "Make your move easier with experienced local providers.",
  },
];

const providers = [
  {
    icon: "👨‍🔧",
    name: "Ahmed Home Services",
    service: "Home Repair",
    rating: "4.9",
  },
  {
    icon: "👩‍🔧",
    name: "Sarah Cleaning Co.",
    service: "Cleaning Expert",
    rating: "4.8",
  },
  {
    icon: "👨‍💻",
    name: "TechFix Pro",
    service: "IT Support",
    rating: "4.9",
  },
];

export default function Home() {
  return (
    <>
      

      {/* HERO */}
      <section className="hero">
        <div className="hero-container">

          <div className="hero-content">

            <div className="hero-badge">
              ✨ Trusted local services, made simple
            </div>

            <h1>
              Find the right
              <br />
              <span className="gradient-text">professional</span>
              <br />
              for your needs.
            </h1>

            <p className="hero-description">
              QuickServe connects you with trusted local service providers.
              Search, compare, book and manage your service requests — all
              from one simple platform.
            </p>

            <div className="search-box">
              <span className="search-icon">⌕</span>

              <input
                type="text"
                placeholder="What service do you need?"
              />

              <button className="search-button">
                Search
              </button>
            </div>

          </div>

          {/* HERO PROVIDER CARD */}
          <div className="hero-card">

            <div className="hero-card-header">
              <h3>Top providers near you</h3>

              <span className="online">
                <span className="online-dot"></span>
                Available now
              </span>
            </div>

            {providers.map((provider) => (
              <div className="provider-mini" key={provider.name}>

                <div className="provider-avatar">
                  {provider.icon}
                </div>

                <div className="provider-mini-info">
                  <h4>{provider.name}</h4>
                  <p>{provider.service}</p>
                </div>

                <span className="rating">
                  ★ {provider.rating}
                </span>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stats-grid">

          <div className="stat">
            <h3>500+</h3>
            <p>Service Providers</p>
          </div>

          <div className="stat">
            <h3>2K+</h3>
            <p>Completed Jobs</p>
          </div>

          <div className="stat">
            <h3>4.9</h3>
            <p>Average Rating</p>
          </div>

          <div className="stat">
            <h3>24/7</h3>
            <p>Service Support</p>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="section">

        <div className="section-container">

          <div className="section-heading">
            <span>Our Services</span>

            <h2>
              Everything you need,
              <br />
              all in one place.
            </h2>

            <p>
              Discover skilled professionals across popular service
              categories and book the help you need.
            </p>
          </div>

          <div className="service-grid">

            {services.map((service) => (
              <Link
                href="/services"
                className="service-card"
                key={service.title}
              >
                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}
      <section className="section">

        <div className="section-container">

          <div className="section-heading">
            <span>How It Works</span>

            <h2>
              Book a service in
              <br />
              four simple steps.
            </h2>

            <p>
              QuickServe makes the entire service-booking journey simple,
              transparent and organized.
            </p>
          </div>

          <div className="service-grid">

            <div className="service-card">
              <div className="service-icon">🔍</div>
              <h3>1. Search</h3>
              <p>
                Search for a service or browse available providers near you.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">👤</div>
              <h3>2. Choose</h3>
              <p>
                Compare provider experience, price and customer ratings.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">📅</div>
              <h3>3. Book</h3>
              <p>
                Submit your service request with date, location and details.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon">⭐</div>
              <h3>4. Review</h3>
              <p>
                Track your booking and leave a review after completion.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="cta">

        <h2>Ready to get things done?</h2>

        <p>
          Find a trusted professional and book your service today.
        </p>

        <Link href="/services" className="cta-button">
          Explore Services →
        </Link>

      </section>

      {/* FOOTER */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-grid">

            <div>
              <h3>⚡ QuickServe</h3>

              <p>
                A modern service-booking platform connecting customers
                with trusted local professionals.
              </p>
            </div>

            <div>
              <h3>Platform</h3>
              <Link href="/services">Services</Link>
              <Link href="/providers">Providers</Link>
              <Link href="/dashboard/customer">Dashboard</Link>
            </div>

            <div>
              <h3>Account</h3>
              <Link href="/login">Login</Link>
              <Link href="/signup">Sign Up</Link>
            </div>

            <div>
              <h3>QuickServe</h3>
              <Link href="/">About</Link>
              <Link href="/">Contact</Link>
              <Link href="/">Support</Link>
            </div>

          </div>

          <div className="footer-bottom">
            © 2026 QuickServe. All rights reserved.
          </div>

        </div>

      </footer>
    </>
  );
}






// import Link from "next/link";
// import Navbar from "./components/Navbar";

// const services = [
//   {
//     icon: "🔧",
//     title: "Home Repair",
//     text: "Reliable professionals for everyday home repairs.",
//   },
//   {
//     icon: "🧹",
//     title: "Cleaning",
//     text: "Professional home and office cleaning services.",
//   },
//   {
//     icon: "💻",
//     title: "Tech Support",
//     text: "Get expert help for your technology problems.",
//   },
//   {
//     icon: "⚡",
//     title: "Electrician",
//     text: "Safe and trusted electrical services.",
//   },
//   {
//     icon: "🎨",
//     title: "Painting",
//     text: "Transform your space with skilled painters.",
//   },
//   {
//     icon: "🚚",
//     title: "Moving",
//     text: "Stress-free home and office relocation.",
//   },
// ];

// export default function HomePage() {
//   return (
//     <>
//       <Navbar />

//       <main>
//         <section
//           style={{
//             background:
//               "linear-gradient(135deg,#071426,#172554,#312e81)",
//             color: "white",
//             padding: "95px 24px",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1150px",
//               margin: "auto",
//               display: "grid",
//               gridTemplateColumns:
//                 "minmax(0,1.2fr) minmax(300px,.8fr)",
//               gap: "50px",
//               alignItems: "center",
//             }}
//           >
//             <div>
//               <div
//                 style={{
//                   display: "inline-flex",
//                   padding: "7px 12px",
//                   borderRadius: "50px",
//                   background:
//                     "rgba(255,255,255,.08)",
//                   border:
//                     "1px solid rgba(255,255,255,.15)",
//                   color: "#a5f3fc",
//                   fontSize: "11px",
//                   fontWeight: "800",
//                 }}
//               >
//                 TRUSTED LOCAL SERVICES
//               </div>

//               <h1
//                 style={{
//                   fontSize: "clamp(42px,6vw,68px)",
//                   lineHeight: "1.05",
//                   marginTop: "20px",
//                 }}
//               >
//                 Find trusted
//                 <br />
//                 <span
//                   style={{
//                     background:
//                       "linear-gradient(90deg,#818cf8,#22d3ee)",
//                     WebkitBackgroundClip: "text",
//                     WebkitTextFillColor:
//                       "transparent",
//                   }}
//                 >
//                   professionals.
//                 </span>
//               </h1>

//               <p
//                 style={{
//                   color: "#cbd5e1",
//                   maxWidth: "600px",
//                   lineHeight: "1.8",
//                   marginTop: "22px",
//                   fontSize: "15px",
//                 }}
//               >
//                 QuickServe connects you with trusted local
//                 service providers. Find, compare and book
//                 professionals for your everyday needs.
//               </p>

//               <div
//                 style={{
//                   display: "flex",
//                   gap: "12px",
//                   marginTop: "30px",
//                   flexWrap: "wrap",
//                 }}
//               >
//                 <Link
//                   href="/services"
//                   style={{
//                     padding: "14px 22px",
//                     borderRadius: "11px",
//                     background:
//                       "linear-gradient(135deg,#4f46e5,#06b6d4)",
//                     color: "white",
//                     fontWeight: "800",
//                     textDecoration: "none",
//                   }}
//                 >
//                   Explore Services →
//                 </Link>

//                 <Link
//                   href="/signup"
//                   style={{
//                     padding: "14px 22px",
//                     borderRadius: "11px",
//                     background:
//                       "rgba(255,255,255,.08)",
//                     border:
//                       "1px solid rgba(255,255,255,.2)",
//                     color: "white",
//                     fontWeight: "700",
//                     textDecoration: "none",
//                   }}
//                 >
//                   Become a Provider
//                 </Link>
//               </div>
//             </div>

//             <div
//               style={{
//                 background:
//                   "rgba(255,255,255,.07)",
//                 border:
//                   "1px solid rgba(255,255,255,.12)",
//                 borderRadius: "28px",
//                 padding: "28px",
//                 boxShadow:
//                   "0 30px 70px rgba(0,0,0,.25)",
//               }}
//             >
//               <p
//                 style={{
//                   color: "#a5f3fc",
//                   fontSize: "11px",
//                   fontWeight: "800",
//                 }}
//               >
//                 HOW IT WORKS
//               </p>

//               {[
//                 ["01", "Choose a service"],
//                 ["02", "Select a professional"],
//                 ["03", "Book your preferred time"],
//                 ["04", "Track your booking"],
//               ].map(([number, text]) => (
//                 <div
//                   key={number}
//                   style={{
//                     display: "flex",
//                     gap: "15px",
//                     alignItems: "center",
//                     padding: "18px 0",
//                     borderBottom:
//                       "1px solid rgba(255,255,255,.08)",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: "40px",
//                       height: "40px",
//                       borderRadius: "12px",
//                       display: "grid",
//                       placeItems: "center",
//                       background:
//                         "rgba(99,102,241,.2)",
//                       color: "#a5b4fc",
//                       fontSize: "12px",
//                       fontWeight: "800",
//                     }}
//                   >
//                     {number}
//                   </div>

//                   <strong style={{ fontSize: "14px" }}>
//                     {text}
//                   </strong>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section
//           style={{
//             padding: "80px 24px",
//             background: "#f8fafc",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1150px",
//               margin: "auto",
//             }}
//           >
//             <div style={{ marginBottom: "35px" }}>
//               <p
//                 style={{
//                   color: "#4f46e5",
//                   fontSize: "11px",
//                   fontWeight: "800",
//                   letterSpacing: "1.5px",
//                 }}
//               >
//                 POPULAR CATEGORIES
//               </p>

//               <h2
//                 style={{
//                   color: "#0f172a",
//                   fontSize: "36px",
//                   marginTop: "8px",
//                 }}
//               >
//                 Services for every need
//               </h2>

//               <p
//                 style={{
//                   color: "#64748b",
//                   marginTop: "8px",
//                 }}
//               >
//                 Browse trusted professionals across multiple
//                 service categories.
//               </p>
//             </div>

//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns:
//                   "repeat(auto-fit,minmax(280px,1fr))",
//                 gap: "20px",
//               }}
//             >
//               {services.map((service) => (
//                 <Link
//                   href="/services"
//                   key={service.title}
//                   style={{
//                     textDecoration: "none",
//                     background: "white",
//                     border: "1px solid #e2e8f0",
//                     borderRadius: "20px",
//                     padding: "25px",
//                     transition: "transform .2s",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: "55px",
//                       height: "55px",
//                       borderRadius: "16px",
//                       display: "grid",
//                       placeItems: "center",
//                       background: "#eef2ff",
//                       fontSize: "25px",
//                     }}
//                   >
//                     {service.icon}
//                   </div>

//                   <h3
//                     style={{
//                       color: "#0f172a",
//                       marginTop: "18px",
//                     }}
//                   >
//                     {service.title}
//                   </h3>

//                   <p
//                     style={{
//                       color: "#64748b",
//                       fontSize: "13px",
//                       lineHeight: "1.6",
//                       marginTop: "7px",
//                     }}
//                   >
//                     {service.text}
//                   </p>

//                   <span
//                     style={{
//                       display: "block",
//                       color: "#4f46e5",
//                       fontSize: "12px",
//                       fontWeight: "800",
//                       marginTop: "18px",
//                     }}
//                   >
//                     Explore →
//                   </span>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section
//           style={{
//             padding: "75px 24px",
//             background: "white",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1000px",
//               margin: "auto",
//               textAlign: "center",
//             }}
//           >
//             <h2
//               style={{
//                 color: "#0f172a",
//                 fontSize: "36px",
//               }}
//             >
//               Ready to get started?
//             </h2>

//             <p
//               style={{
//                 color: "#64748b",
//                 marginTop: "10px",
//               }}
//             >
//               Find the right professional for your next job.
//             </p>

//             <Link
//               href="/services"
//               style={{
//                 display: "inline-block",
//                 marginTop: "25px",
//                 padding: "14px 25px",
//                 borderRadius: "11px",
//                 background:
//                   "linear-gradient(135deg,#4f46e5,#06b6d4)",
//                 color: "white",
//                 textDecoration: "none",
//                 fontWeight: "800",
//               }}
//             >
//               Find a Professional →
//             </Link>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }








// export default function Home() {
//   return (
//     <main className="min-h-screen bg-gray-50">
      
//       {/* Navbar */}
//       <nav className="flex items-center justify-between bg-white px-8 py-5 shadow">
//         <h1 className="text-2xl font-bold text-blue-600">
//           QuickServe
//         </h1>

//         <div className="flex gap-6">
//           <a href="/" className="text-gray-700 hover:text-blue-600">
//             Home
//           </a>

//           <a href="/services" className="text-gray-700 hover:text-blue-600">
//             Services
//           </a>

//           <a href="/providers" className="text-gray-700 hover:text-blue-600">
//             Providers
//           </a>

//           <a
//             href="/login"
//             className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
//           >
//             Login
//           </a>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
//         <h2 className="max-w-3xl text-5xl font-bold text-gray-900">
//           Find Trusted Local Service Providers
//         </h2>

//         <p className="mt-5 max-w-2xl text-lg text-gray-600">
//           QuickServe helps you find reliable professionals for your everyday
//           service needs.
//         </p>

//         <div className="mt-8 flex gap-4">
//           <a
//             href="/providers"
//             className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-700"
//           >
//             Find a Provider
//           </a>

//           <a
//             href="/register"
//             className="rounded-lg border border-blue-600 px-7 py-3 font-semibold text-blue-600 hover:bg-blue-50"
//           >
//             Register
//           </a>
//         </div>
//       </section>

//     </main>
//   );
// }
