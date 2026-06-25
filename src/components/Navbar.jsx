import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        borderBottom: "1px solid #222",
        background: "#0B0B0F",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <h2
        style={{
          color: "#D4AF37",
          margin: 0,
        }}
      >
        StyleMatch AI
      </h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
        }}
      >
        <Link to="/" style={linkStyle}>
          Home
        </Link>

        <Link to="/salons" style={linkStyle}>
          Salons
        </Link>

        <Link to="/advisor" style={linkStyle}>
          AI Advisor
        </Link>

        <Link to="/booking" style={linkStyle}>
          Booking
        </Link>

        <Link to="/reviews" style={linkStyle}>
          Reviews
        </Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
};