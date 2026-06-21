export default function Hero() {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "120px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "4rem",
          color: "#D4AF37",
        }}
      >
        Luxury Beauty.
        <br />
        Powered by AI.
      </h1>

      <p
        style={{
          maxWidth: "700px",
          margin: "20px auto",
          color: "#aaa",
          fontSize: "1.2rem",
        }}
      >
        Discover premium salons, personalized beauty
        recommendations, and seamless booking experiences.
      </p>

      <button
        style={{
          background: "#D4AF37",
          border: "none",
          padding: "15px 35px",
          borderRadius: "12px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Explore Salons
      </button>
    </section>
  );
}