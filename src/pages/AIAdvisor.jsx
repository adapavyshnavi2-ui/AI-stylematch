import { useState } from "react";

export default function AIAdvisor() {
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [service, setService] = useState("");
  const [result, setResult] = useState(null);

  const generateRecommendation = () => {
    let recommendation = {
      salon: "Luxe Beauty Lounge",
      location: "Banjara Hills",
      score: "94%",
      price: "₹2500",
      reason:
        "Excellent customer reviews and premium beauty services.",
    };

    if (occasion === "Wedding") {
      recommendation = {
        salon: "Elite Bridal Hub",
        location: "Gachibowli",
        score: "98%",
        price: "₹3500",
        reason:
          "Bridal specialists with luxury wedding makeover packages.",
      };
    }

    if (service === "Hair Styling") {
      recommendation = {
        salon: "Golden Glow Studio",
        location: "Jubilee Hills",
        score: "96%",
        price: "₹1800",
        reason:
          "Known for professional hair styling and modern beauty trends.",
      };
    }

    setResult(recommendation);
  };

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
          textAlign: "center",
        }}
      >
        AI Beauty Advisor
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#aaa",
          marginBottom: "40px",
        }}
      >
        Get personalized salon recommendations powered by AI
      </p>

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#141419",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Occasion</option>
          <option>Wedding</option>
          <option>Party</option>
          <option>Casual Outing</option>
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Budget</option>
          <option>₹1000 - ₹2000</option>
          <option>₹2000 - ₹4000</option>
          <option>₹4000+</option>
        </select>

        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Service</option>
          <option>Bridal Makeup</option>
          <option>Hair Styling</option>
          <option>Hair Spa</option>
          <option>Facial</option>
        </select>

        <button
          onClick={generateRecommendation}
          style={{
            width: "100%",
            background: "#D4AF37",
            border: "none",
            padding: "15px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "10px",
          }}
        >
          Generate AI Recommendation
        </button>
      </div>

      {result && (
        <div
          style={{
            maxWidth: "650px",
            margin: "30px auto",
            background: "#141419",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <h2 style={{ color: "#D4AF37" }}>
             Recommended Salon
          </h2>

          <h3>{result.salon}</h3>

          <p> {result.location}</p>

          <p>
            <strong>AI Match Score:</strong> {result.score}
          </p>

          <p>
            <strong>Estimated Cost:</strong> {result.price}
          </p>

          <h4 style={{ color: "#D4AF37" }}>
            Why This Salon?
          </h4>

          <p>{result.reason}</p>

          <ul>
            <li>✓ High Customer Ratings</li>
            <li>✓ Matches Your Preferences</li>
            <li>✓ Popular in Hyderabad</li>
            <li>✓ Premium Service Quality</li>
          </ul>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  borderRadius: "10px",
  border: "1px solid #333",
  background: "#1B1B22",
  color: "white",
};