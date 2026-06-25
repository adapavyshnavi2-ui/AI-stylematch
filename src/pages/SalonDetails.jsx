import { useNavigate, useLocation } from "react-router-dom";

export default function SalonDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const salon = location.state || {
    name: "Luxe Beauty Lounge",
    location: "Banjara Hills",
    rating: 4.9,
    specialty: "Bridal Makeup",
  };

  const menus = {
    "Luxe Beauty Lounge": [
      ["Bridal Makeup", "₹2500"],
      ["Hair Spa", "₹1500"],
      ["Luxury Facial", "₹1200"],
      ["Keratin Treatment", "₹3000"],
    ],

    "Golden Glow Studio": [
      ["Hair Styling", "₹1800"],
      ["Hair Spa", "₹1400"],
      ["Hair Coloring", "₹2200"],
      ["Smoothening", "₹3500"],
    ],

    "Elite Bridal Hub": [
      ["Luxury Bridal Package", "₹5000"],
      ["Wedding Makeup", "₹3500"],
      ["Party Makeup", "₹2200"],
      ["Hair Styling", "₹1800"],
    ],

    "Pearl Beauty Studio": [
      ["Facial", "₹1200"],
      ["Hair Spa", "₹1300"],
      ["Manicure", "₹800"],
      ["Pedicure", "₹900"],
    ],
  };

  const services = menus[salon.name] || [];

  return (
    <div
      style={{
        background: "#0B0B0F",
        minHeight: "100vh",
        color: "white",
        padding: "40px",
      }}
    >
      <h1 style={{ color: "#D4AF37" }}>{salon.name}</h1>

      <p>📍 {salon.location}</p>

      <p>⭐ {salon.rating}</p>

      <p>{salon.specialty}</p>

      <h2 style={{ color: "#D4AF37", marginTop: "30px" }}>
        Service Menu
      </h2>

      <div
        style={{
          background: "#141419",
          padding: "25px",
          borderRadius: "20px",
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "12px 0",
              borderBottom: "1px solid #222",
            }}
          >
            <span>{service[0]}</span>
            <span style={{ color: "#D4AF37" }}>
              {service[1]}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/booking")}
        style={{
          marginTop: "25px",
          background: "#D4AF37",
          border: "none",
          padding: "15px 25px",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Book Appointment
      </button>
    </div>
  );
}