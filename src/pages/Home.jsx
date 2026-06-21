import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedSalons from "../components/FeaturedSalons";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div
      style={{
        background: "#0B0B0F",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <Navbar />
      <Hero />
      <FeaturedSalons />

      <section
        style={{
          padding: "60px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#D4AF37",
            marginBottom: "20px",
          }}
        >
          Why StyleMatch AI?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h3>AI Recommendations</h3>
            <p>
              Personalized salon suggestions based on your budget,
              occasion and beauty preferences.
            </p>
          </div>

          <div
            style={{
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h3>Luxury Salons</h3>
            <p>
              Discover Hyderabad's top-rated beauty and grooming
              destinations.
            </p>
          </div>

          <div
            style={{
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
            }}
          >
            <h3>Easy Booking</h3>
            <p>
              Book appointments instantly with a seamless experience.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}