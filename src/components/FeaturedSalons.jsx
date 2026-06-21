const salons = [
  {
    name: "Luxe Beauty Lounge",
    rating: 4.9,
  },
  {
    name: "Golden Glow Studio",
    rating: 4.8,
  },
  {
    name: "Elite Bridal Hub",
    rating: 4.9,
  },
];

export default function FeaturedSalons() {
  return (
    <section
      style={{
        padding: "60px",
      }}
    >
      <h2
        style={{
          color: "#D4AF37",
        }}
      >
        Featured Salons
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {salons.map((salon) => (
          <div
            key={salon.name}
            style={{
              flex: 1,
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h3>{salon.name}</h3>
            <p>⭐ {salon.rating}</p>
          </div>
        ))}
      </div>
    </section>
  );
}