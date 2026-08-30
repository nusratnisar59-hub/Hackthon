"use client";

import { useState } from "react";
import Link from "next/link";
// import Navbar from "../components/Navbar";

const providers = [
  {
    id: 1,
    name: "Ahmed Home Services",
    category: "Home Repair",
    icon: "🔧",
    location: "Lahore",
    experience: "8 Years Experience",
    rating: 4.9,
    reviews: 128,
    price: "From Rs. 1,500",
    available: true,
  },
  {
    id: 2,
    name: "Sarah Cleaning Co.",
    category: "Cleaning",
    icon: "🧹",
    location: "Lahore",
    experience: "6 Years Experience",
    rating: 4.8,
    reviews: 96,
    price: "From Rs. 2,000",
    available: true,
  },
  {
    id: 3,
    name: "TechFix Pro",
    category: "Tech Support",
    icon: "💻",
    location: "Islamabad",
    experience: "7 Years Experience",
    rating: 4.9,
    reviews: 154,
    price: "From Rs. 2,500",
    available: false,
  },
  {
    id: 4,
    name: "Electric Expert",
    category: "Electrician",
    icon: "⚡",
    location: "Karachi",
    experience: "10 Years Experience",
    rating: 4.7,
    reviews: 87,
    price: "From Rs. 1,200",
    available: true,
  },
  {
    id: 5,
    name: "ColorCraft Painters",
    category: "Painting",
    icon: "🎨",
    location: "Lahore",
    experience: "9 Years Experience",
    rating: 4.8,
    reviews: 73,
    price: "From Rs. 3,000",
    available: true,
  },
  {
    id: 6,
    name: "MoveEasy Services",
    category: "Moving",
    icon: "🚚",
    location: "Rawalpindi",
    experience: "5 Years Experience",
    rating: 4.6,
    reviews: 61,
    price: "From Rs. 4,000",
    available: false,
  },
  {
    id: 1,
    name: "Ahmed Home Services",
    category: "Home Repair",
    icon: "🔧",
    location: "Lahore",
    experience: "8 Years Experience",
    rating: 4.9,
    reviews: 128,
    price: "From Rs. 1,500",
    available: true,
  },
  {
    id: 2,
    name: "Sarah Cleaning Co.",
    category: "Cleaning",
    icon: "🧹",
    location: "Lahore",
    experience: "6 Years Experience",
    rating: 4.8,
    reviews: 96,
    price: "From Rs. 2,000",
    available: true,
  },
  {
    id: 3,
    name: "TechFix Pro",
    category: "Tech Support",
    icon: "💻",
    location: "Islamabad",
    experience: "7 Years Experience",
    rating: 4.9,
    reviews: 154,
    price: "From Rs. 2,500",
    available: false,
  },
  {
    id: 4,
    name: "Electric Expert",
    category: "Electrician",
    icon: "⚡",
    location: "Karachi",
    experience: "10 Years Experience",
    rating: 4.7,
    reviews: 87,
    price: "From Rs. 1,200",
    available: true,
  },
  {
    id: 5,
    name: "ColorCraft Painters",
    category: "Painting",
    icon: "🎨",
    location: "Lahore",
    experience: "9 Years Experience",
    rating: 4.8,
    reviews: 73,
    price: "From Rs. 3,000",
    available: true,
  },
  {
    id: 6,
    name: "MoveEasy Services",
    category: "Moving",
    icon: "🚚",
    location: "Rawalpindi",
    experience: "5 Years Experience",
    rating: 4.6,
    reviews: 61,
    price: "From Rs. 4,000",
    available: false,
  },
];

const categories = [
  "All Services",
  "Home Repair",
  "Cleaning",
  "Tech Support",
  "Electrician",
  "Painting",
  "Moving",
];

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] =
    useState("All Services");

  const [search, setSearch] = useState("");

  const filteredProviders = providers.filter((provider) => {
    const categoryMatch =
      selectedCategory === "All Services" ||
      provider.category === selectedCategory;

    const searchMatch =
      provider.name.toLowerCase().includes(search.toLowerCase()) ||
      provider.category.toLowerCase().includes(search.toLowerCase()) ||
      provider.location.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

  return (
    <>
      {/* <Navbar /> */}

      <main>

        {/* HEADER */}

        <section
          style={{
            background:
              "linear-gradient(135deg, #071426, #172554, #312e81)",
            padding: "70px 24px",
            color: "white",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "auto",
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "#67e8f9",
                fontSize: "13px",
                fontWeight: "800",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginBottom: "12px",
              }}
            >
              EXPLORE SERVICES
            </p>

            <h1
              style={{
                fontSize: "clamp(36px, 5vw, 55px)",
                marginBottom: "15px",
              }}
            >
              Find the right{" "}
              <span
                style={{
                  background:
                    "linear-gradient(90deg, #818cf8, #22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                professional
              </span>
            </h1>

            <p
              style={{
                color: "#cbd5e1",
                maxWidth: "650px",
                margin: "auto",
                lineHeight: "1.7",
              }}
            >
              Browse trusted local service providers, compare their
              ratings and prices, and book the professional that
              matches your needs.
            </p>
          </div>
        </section>

        {/* SEARCH + FILTER */}

        <section
          style={{
            padding: "35px 24px 10px",
            background: "#f8fafc",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "auto",
            }}
          >

            <div
              style={{
                background: "white",
                padding: "10px",
                borderRadius: "15px",
                border: "1px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                boxShadow:
                  "0 10px 30px rgba(15, 23, 42, 0.06)",
              }}
            >
              <span
                style={{
                  paddingLeft: "14px",
                  fontSize: "20px",
                }}
              >
                🔍
              </span>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services, providers or location..."
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "15px",
                  fontSize: "14px",
                }}
              />
            </div>

            {/* CATEGORY BUTTONS */}

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                marginTop: "22px",
              }}
            >
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    border:
                      selectedCategory === category
                        ? "1px solid #4f46e5"
                        : "1px solid #e2e8f0",

                    background:
                      selectedCategory === category
                        ? "#4f46e5"
                        : "white",

                    color:
                      selectedCategory === category
                        ? "white"
                        : "#475569",

                    padding: "10px 16px",
                    borderRadius: "50px",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: "600",
                    transition: "0.25s",
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* PROVIDERS */}

        <section
          style={{
            padding: "50px 24px 90px",
            background: "#f8fafc",
          }}
        >
          <div
            style={{
              maxWidth: "1200px",
              margin: "auto",
            }}
          >

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "25px",
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: "27px",
                    color: "#0f172a",
                    marginBottom: "6px",
                  }}
                >
                  Available Providers
                </h2>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                  }}
                >
                  {filteredProviders.length} professionals found
                </p>
              </div>
            </div>

            {filteredProviders.length === 0 ? (
              <div
                style={{
                  background: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "20px",
                  padding: "60px 20px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "45px" }}>🔎</div>

                <h3
                  style={{
                    marginTop: "15px",
                    color: "#0f172a",
                  }}
                >
                  No providers found
                </h3>

                <p
                  style={{
                    color: "#64748b",
                    marginTop: "8px",
                  }}
                >
                  Try another service or search term.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(280px, 1fr))",
                  gap: "22px",
                }}
              >
                {filteredProviders.map((provider) => (
                  <div
                    key={provider.id}
                    style={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      borderRadius: "22px",
                      padding: "24px",
                      transition: "0.3s ease",
                      boxShadow:
                        "0 8px 25px rgba(15, 23, 42, 0.04)",
                    }}
                  >

                    {/* PROVIDER TOP */}

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          width: "62px",
                          height: "62px",
                          borderRadius: "18px",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "29px",
                          background:
                            "linear-gradient(135deg, #eef2ff, #cffafe)",
                        }}
                      >
                        {provider.icon}
                      </div>

                      <span
                        style={{
                          padding: "6px 10px",
                          borderRadius: "50px",
                          background: provider.available
                            ? "#dcfce7"
                            : "#f1f5f9",
                          color: provider.available
                            ? "#15803d"
                            : "#64748b",
                          fontSize: "11px",
                          fontWeight: "700",
                        }}
                      >
                        {provider.available
                          ? "● Available"
                          : "● Busy"}
                      </span>
                    </div>

                    {/* INFO */}

                    <h3
                      style={{
                        marginTop: "20px",
                        color: "#0f172a",
                        fontSize: "18px",
                      }}
                    >
                      {provider.name}
                    </h3>

                    <p
                      style={{
                        color: "#4f46e5",
                        fontSize: "13px",
                        fontWeight: "600",
                        marginTop: "6px",
                      }}
                    >
                      {provider.category}
                    </p>

                    <div
                      style={{
                        marginTop: "18px",
                        display: "grid",
                        gap: "9px",
                        color: "#64748b",
                        fontSize: "13px",
                      }}
                    >
                      <div>
                        📍 {provider.location}
                      </div>

                      <div>
                        🏆 {provider.experience}
                      </div>

                      <div>
                        ⭐{" "}
                        <strong
                          style={{ color: "#0f172a" }}
                        >
                          {provider.rating}
                        </strong>{" "}
                        ({provider.reviews} reviews)
                      </div>
                    </div>

                    {/* PRICE */}

                    <div
                      style={{
                        marginTop: "20px",
                        paddingTop: "18px",
                        borderTop: "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div>
                        <small
                          style={{
                            color: "#94a3b8",
                            fontSize: "11px",
                          }}
                        >
                          Starting price
                        </small>

                        <p
                          style={{
                            fontWeight: "800",
                            color: "#0f172a",
                            marginTop: "3px",
                          }}
                        >
                          {provider.price}
                        </p>
                      </div>

                      <Link
                        href={`/providers/${provider.id}`}
                        style={{
                          padding: "10px 15px",
                          borderRadius: "10px",
                          background:
                            "linear-gradient(135deg, #4f46e5, #06b6d4)",
                          color: "white",
                          fontSize: "12px",
                          fontWeight: "700",
                        }}
                      >
                        View Profile →
                      </Link>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        </section>

      </main>
    </>
  );
}




// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Navbar from "../components/Navbar";

// const providers = [
//   {
//     id: 1,
//     name: "Ahmed Home Services",
//     category: "Home Repair",
//     icon: "🔧",
//     location: "Lahore",
//     experience: "8 Years Experience",
//     rating: 4.9,
//     reviews: 128,
//     price: "From Rs. 1,500",
//     available: true,
//   },
//   {
//     id: 2,
//     name: "Sarah Cleaning Co.",
//     category: "Cleaning",
//     icon: "🧹",
//     location: "Lahore",
//     experience: "6 Years Experience",
//     rating: 4.8,
//     reviews: 96,
//     price: "From Rs. 2,000",
//     available: true,
//   },
//   {
//     id: 3,
//     name: "TechFix Pro",
//     category: "Tech Support",
//     icon: "💻",
//     location: "Islamabad",
//     experience: "7 Years Experience",
//     rating: 4.9,
//     reviews: 154,
//     price: "From Rs. 2,500",
//     available: false,
//   },
//   {
//     id: 4,
//     name: "Electric Expert",
//     category: "Electrician",
//     icon: "⚡",
//     location: "Karachi",
//     experience: "10 Years Experience",
//     rating: 4.7,
//     reviews: 87,
//     price: "From Rs. 1,200",
//     available: true,
//   },
//   {
//     id: 5,
//     name: "ColorCraft Painters",
//     category: "Painting",
//     icon: "🎨",
//     location: "Lahore",
//     experience: "9 Years Experience",
//     rating: 4.8,
//     reviews: 73,
//     price: "From Rs. 3,000",
//     available: true,
//   },
//   {
//     id: 6,
//     name: "MoveEasy Services",
//     category: "Moving",
//     icon: "🚚",
//     location: "Rawalpindi",
//     experience: "5 Years Experience",
//     rating: 4.6,
//     reviews: 61,
//     price: "From Rs. 4,000",
//     available: false,
//   },
// ];

// const categories = [
//   "All Services",
//   "Home Repair",
//   "Cleaning",
//   "Tech Support",
//   "Electrician",
//   "Painting",
//   "Moving",
// ];

// export default function ServicesPage() {
//   const [selectedCategory, setSelectedCategory] =
//     useState("All Services");

//   const [search, setSearch] = useState("");

//   const filteredProviders = providers.filter((provider) => {
//     const categoryMatch =
//       selectedCategory === "All Services" ||
//       provider.category === selectedCategory;

//     const searchMatch =
//       provider.name.toLowerCase().includes(search.toLowerCase()) ||
//       provider.category.toLowerCase().includes(search.toLowerCase()) ||
//       provider.location.toLowerCase().includes(search.toLowerCase());

//     return categoryMatch && searchMatch;
//   });

//   return (
//     <>
//       <Navbar />

//       <main>

//         {/* HEADER */}

//         <section
//           style={{
//             background:
//               "linear-gradient(135deg, #071426, #172554, #312e81)",
//             padding: "70px 24px",
//             color: "white",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1200px",
//               margin: "auto",
//               textAlign: "center",
//             }}
//           >
//             <p
//               style={{
//                 color: "#67e8f9",
//                 fontSize: "13px",
//                 fontWeight: "800",
//                 letterSpacing: "1.5px",
//                 textTransform: "uppercase",
//                 marginBottom: "12px",
//               }}
//             >
//               EXPLORE SERVICES
//             </p>

//             <h1
//               style={{
//                 fontSize: "clamp(36px, 5vw, 55px)",
//                 marginBottom: "15px",
//               }}
//             >
//               Find the right{" "}
//               <span
//                 style={{
//                   background:
//                     "linear-gradient(90deg, #818cf8, #22d3ee)",
//                   WebkitBackgroundClip: "text",
//                   WebkitTextFillColor: "transparent",
//                 }}
//               >
//                 professional
//               </span>
//             </h1>

//             <p
//               style={{
//                 color: "#cbd5e1",
//                 maxWidth: "650px",
//                 margin: "auto",
//                 lineHeight: "1.7",
//               }}
//             >
//               Browse trusted local service providers, compare their
//               ratings and prices, and book the professional that
//               matches your needs.
//             </p>
//           </div>
//         </section>

//         {/* SEARCH + FILTER */}

//         <section
//           style={{
//             padding: "35px 24px 10px",
//             background: "#f8fafc",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1200px",
//               margin: "auto",
//             }}
//           >

//             <div
//               style={{
//                 background: "white",
//                 padding: "10px",
//                 borderRadius: "15px",
//                 border: "1px solid #e2e8f0",
//                 display: "flex",
//                 alignItems: "center",
//                 boxShadow:
//                   "0 10px 30px rgba(15, 23, 42, 0.06)",
//               }}
//             >
//               <span
//                 style={{
//                   paddingLeft: "14px",
//                   fontSize: "20px",
//                 }}
//               >
//                 🔍
//               </span>

//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search services, providers or location..."
//                 style={{
//                   flex: 1,
//                   border: "none",
//                   outline: "none",
//                   padding: "15px",
//                   fontSize: "14px",
//                 }}
//               />
//             </div>

//             {/* CATEGORY BUTTONS */}

//             <div
//               style={{
//                 display: "flex",
//                 gap: "10px",
//                 flexWrap: "wrap",
//                 marginTop: "22px",
//               }}
//             >
//               {categories.map((category) => (
//                 <button
//                   key={category}
//                   onClick={() => setSelectedCategory(category)}
//                   style={{
//                     border:
//                       selectedCategory === category
//                         ? "1px solid #4f46e5"
//                         : "1px solid #e2e8f0",

//                     background:
//                       selectedCategory === category
//                         ? "#4f46e5"
//                         : "white",

//                     color:
//                       selectedCategory === category
//                         ? "white"
//                         : "#475569",

//                     padding: "10px 16px",
//                     borderRadius: "50px",
//                     cursor: "pointer",
//                     fontSize: "13px",
//                     fontWeight: "600",
//                     transition: "0.25s",
//                   }}
//                 >
//                   {category}
//                 </button>
//               ))}
//             </div>

//           </div>
//         </section>

//         {/* PROVIDERS */}

//         <section
//           style={{
//             padding: "50px 24px 90px",
//             background: "#f8fafc",
//           }}
//         >
//           <div
//             style={{
//               maxWidth: "1200px",
//               margin: "auto",
//             }}
//           >

//             <div
//               style={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 marginBottom: "25px",
//               }}
//             >
//               <div>
//                 <h2
//                   style={{
//                     fontSize: "27px",
//                     color: "#0f172a",
//                     marginBottom: "6px",
//                   }}
//                 >
//                   Available Providers
//                 </h2>

//                 <p
//                   style={{
//                     color: "#64748b",
//                     fontSize: "14px",
//                   }}
//                 >
//                   {filteredProviders.length} professionals found
//                 </p>
//               </div>
//             </div>

//             {filteredProviders.length === 0 ? (
//               <div
//                 style={{
//                   background: "white",
//                   border: "1px solid #e2e8f0",
//                   borderRadius: "20px",
//                   padding: "60px 20px",
//                   textAlign: "center",
//                 }}
//               >
//                 <div style={{ fontSize: "45px" }}>🔎</div>

//                 <h3
//                   style={{
//                     marginTop: "15px",
//                     color: "#0f172a",
//                   }}
//                 >
//                   No providers found
//                 </h3>

//                 <p
//                   style={{
//                     color: "#64748b",
//                     marginTop: "8px",
//                   }}
//                 >
//                   Try another service or search term.
//                 </p>
//               </div>
//             ) : (
//               <div
//                 style={{
//                   display: "grid",
//                   gridTemplateColumns:
//                     "repeat(auto-fit, minmax(280px, 1fr))",
//                   gap: "22px",
//                 }}
//               >
//                 {filteredProviders.map((provider) => (
//                   <div
//                     key={provider.id}
//                     style={{
//                       background: "white",
//                       border: "1px solid #e2e8f0",
//                       borderRadius: "22px",
//                       padding: "24px",
//                       transition: "0.3s ease",
//                       boxShadow:
//                         "0 8px 25px rgba(15, 23, 42, 0.04)",
//                     }}
//                   >

//                     {/* PROVIDER TOP */}

//                     <div
//                       style={{
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "flex-start",
//                       }}
//                     >
//                       <div
//                         style={{
//                           width: "62px",
//                           height: "62px",
//                           borderRadius: "18px",
//                           display: "grid",
//                           placeItems: "center",
//                           fontSize: "29px",
//                           background:
//                             "linear-gradient(135deg, #eef2ff, #cffafe)",
//                         }}
//                       >
//                         {provider.icon}
//                       </div>

//                       <span
//                         style={{
//                           padding: "6px 10px",
//                           borderRadius: "50px",
//                           background: provider.available
//                             ? "#dcfce7"
//                             : "#f1f5f9",
//                           color: provider.available
//                             ? "#15803d"
//                             : "#64748b",
//                           fontSize: "11px",
//                           fontWeight: "700",
//                         }}
//                       >
//                         {provider.available
//                           ? "● Available"
//                           : "● Busy"}
//                       </span>
//                     </div>

//                     {/* INFO */}

//                     <h3
//                       style={{
//                         marginTop: "20px",
//                         color: "#0f172a",
//                         fontSize: "18px",
//                       }}
//                     >
//                       {provider.name}
//                     </h3>

//                     <p
//                       style={{
//                         color: "#4f46e5",
//                         fontSize: "13px",
//                         fontWeight: "600",
//                         marginTop: "6px",
//                       }}
//                     >
//                       {provider.category}
//                     </p>

//                     <div
//                       style={{
//                         marginTop: "18px",
//                         display: "grid",
//                         gap: "9px",
//                         color: "#64748b",
//                         fontSize: "13px",
//                       }}
//                     >
//                       <div>
//                         📍 {provider.location}
//                       </div>

//                       <div>
//                         🏆 {provider.experience}
//                       </div>

//                       <div>
//                         ⭐{" "}
//                         <strong
//                           style={{ color: "#0f172a" }}
//                         >
//                           {provider.rating}
//                         </strong>{" "}
//                         ({provider.reviews} reviews)
//                       </div>
//                     </div>

//                     {/* PRICE */}

//                     <div
//                       style={{
//                         marginTop: "20px",
//                         paddingTop: "18px",
//                         borderTop: "1px solid #e2e8f0",
//                         display: "flex",
//                         justifyContent: "space-between",
//                         alignItems: "center",
//                       }}
//                     >
//                       <div>
//                         <small
//                           style={{
//                             color: "#94a3b8",
//                             fontSize: "11px",
//                           }}
//                         >
//                           Starting price
//                         </small>

//                         <p
//                           style={{
//                             fontWeight: "800",
//                             color: "#0f172a",
//                             marginTop: "3px",
//                           }}
//                         >
//                           {provider.price}
//                         </p>
//                       </div>

//                       <Link
//                         href={`/providers/${provider.id}`}
//                         style={{
//                           padding: "10px 15px",
//                           borderRadius: "10px",
//                           background:
//                             "linear-gradient(135deg, #4f46e5, #06b6d4)",
//                           color: "white",
//                           fontSize: "12px",
//                           fontWeight: "700",
//                         }}
//                       >
//                         View Profile →
//                       </Link>
//                     </div>

//                   </div>
//                 ))}
//               </div>
//             )}

//           </div>
//         </section>

//       </main>
//     </>
//   );
// }