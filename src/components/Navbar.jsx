import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "20px 60px",
        borderBottom: "1px solid #222",
      }}
    >
      <h2 style={{ color: "#D4AF37" }}>
        StyleMatch AI
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/salons" style={{ color: "white", textDecoration: "none" }}>
          Salons
        </Link>

        <Link to="/advisor" style={{ color: "white", textDecoration: "none" }}>
          AI Advisor
        </Link>

        <Link to="/booking" style={{ color: "white", textDecoration: "none" }}>
          Book
        </Link>
      </div>
    </nav>
  );
}