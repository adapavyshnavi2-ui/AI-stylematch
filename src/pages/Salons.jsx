import { useState } from "react";
import { useNavigate } from "react-router-dom";

const salons = [
  {
    name: "Luxe Beauty Lounge",
    location: "Banjara Hills",
    rating: 4.9,
    price: "₹2500+",
    specialty: "Bridal Makeup",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
  },
  {
    name: "Golden Glow Studio",
    location: "Jubilee Hills",
    rating: 4.8,
    price: "₹1800+",
    specialty: "Hair Styling",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800",
  },
  {
    name: "Elite Bridal Hub",
    location: "Gachibowli",
    rating: 5.0,
    price: "₹3500+",
    specialty: "Luxury Bridal Packages",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800",
  },
  {
    name: "Pearl Beauty Studio",
    location: "Kondapur",
    rating: 4.7,
    price: "₹2200+",
    specialty: "Hair Spa",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800",
  },

];

export default function Salons() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredSalons = salons.filter((salon) =>
    salon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background: "#0B0B0F",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <h1
        style={{
          color: "#D4AF37",
          textAlign: "center",
          marginBottom: "10px",
        }}
      >
        Hyderabad Premium Salons
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#aaa",
          marginBottom: "30px",
        }}
      >
        Discover luxury beauty experiences powered by AI
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "40px",
        }}
      >
        <input
          type="text"
          placeholder="Search salons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "350px",
            padding: "14px",
            borderRadius: "12px",
            border: "none",
            background: "#1B1B22",
            color: "white",
          }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "25px",
        }}
      >
        {filteredSalons.map((salon) => (
          <div
            key={salon.name}
            style={{
              background: "#141419",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid #222",
            }}
          >
            <img
              src={salon.image}
              alt={salon.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h2>{salon.name}</h2>

              <p style={{ color: "#aaa" }}>
                📍 {salon.location}
              </p>

              <p>⭐ {salon.rating}</p>

              <p>{salon.specialty}</p>

              <p
                style={{
                  color: "#D4AF37",
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                {salon.price}
              </p>

              <button
                onClick={() => navigate("/salon-details")}
                style={{
                  marginTop: "15px",
                  width: "100%",
                  background: "#D4AF37",
                  border: "none",
                  padding: "12px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}