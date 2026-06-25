import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section
      style={{
        textAlign: "center",
        padding: "100px 20px",
      }}
    >
      <div
        style={{
          color: "#D4AF37",
          fontWeight: "bold",
          marginBottom: "15px",
          letterSpacing: "2px",
        }}
      >
        HYDERABAD'S LUXURY SALON MARKETPLACE
      </div>

      <h1
        style={{
          fontSize: "4.5rem",
          lineHeight: "1.1",
          color: "#fff",
          marginBottom: "20px",
        }}
      >
        Luxury Beauty.
        <br />
        <span style={{ color: "#D4AF37" }}>
          Powered by AI.
        </span>
      </h1>

      <p
        style={{
          maxWidth: "800px",
          margin: "20px auto",
          color: "#aaa",
          fontSize: "1.2rem",
        }}
      >
        Discover Hyderabad's top-rated salons, receive AI-powered beauty
        recommendations, compare premium services, and book appointments
        effortlessly.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => navigate("/salons")}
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

        <button
          onClick={() => navigate("/advisor")}
          style={{
            background: "transparent",
            color: "white",
            border: "1px solid #D4AF37",
            padding: "15px 35px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          AI Beauty Advisor
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "70px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h2 style={{ color: "#D4AF37" }}>500+</h2>
          <p style={{ color: "#aaa" }}>Beauty Professionals</p>
        </div>

        <div>
          <h2 style={{ color: "#D4AF37" }}>50+</h2>
          <p style={{ color: "#aaa" }}>Premium Salons</p>
        </div>

        <div>
          <h2 style={{ color: "#D4AF37" }}>10K+</h2>
          <p style={{ color: "#aaa" }}>Appointments Booked</p>
        </div>
      </div>
    </section>
  );
}