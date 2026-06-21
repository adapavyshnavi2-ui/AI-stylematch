const salons = [
  {
    name: "Luxe Beauty Lounge",
    rating: 4.9,
    price: "₹2500+",
    specialty: "Bridal Makeup",
  },
  {
    name: "Golden Glow Studio",
    rating: 4.8,
    price: "₹1800+",
    specialty: "Hair Styling",
  },
  {
    name: "Elite Bridal Hub",
    rating: 5.0,
    price: "₹3500+",
    specialty: "Luxury Bridal Packages",
  },
];

export default function Salons() {
  return (
    <div
      style={{
        background: "#0B0B0F",
        minHeight: "100vh",
        color: "white",
        padding: "50px",
      }}
    >
      <h1
        style={{
          color: "#D4AF37",
          marginBottom: "30px",
        }}
      >
        Premium Partner Salons
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
        }}
      >
        {salons.map((salon) => (
          <div
            key={salon.name}
            style={{
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
              border: "1px solid #222",
            }}
          >
            <h2>{salon.name}</h2>

            <p>⭐ {salon.rating}</p>

            <p>{salon.specialty}</p>

            <p
              style={{
                color: "#D4AF37",
                fontWeight: "bold",
              }}
            >
              {salon.price}
            </p>

            <button
              style={{
                marginTop: "15px",
                background: "#D4AF37",
                border: "none",
                padding: "10px 20px",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}