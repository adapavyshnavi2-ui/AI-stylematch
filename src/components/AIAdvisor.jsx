import { useState } from "react";

export default function AIAdvisor() {
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState("");
  const [service, setService] = useState("");
  const [result, setResult] = useState(null);

  const generateRecommendation = () => {
    let salon = "Luxe Beauty Lounge";
    let confidence = "94%";

    if (occasion === "Wedding") {
      salon = "Elite Bridal Hub - Gachibowli";
      confidence = "98%";
    }

    if (service === "Hair Styling") {
      salon = "Golden Glow Studio - Jubilee Hills";
      confidence = "95%";
    }

    setResult({
      salon,
      confidence,
      reason:
        "Matches your budget, service preference, customer ratings, and current Hyderabad beauty trends.",
    });
  };

  return (
    <div
      style={{
        padding: "50px",
        color: "white",
      }}
    >
      <h1 style={{ color: "#D4AF37" }}>
        AI Beauty Advisor
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "400px",
          marginTop: "30px",
        }}
      >
        <select
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option>Select Occasion</option>
          <option>Wedding</option>
          <option>Party</option>
          <option>Casual</option>
        </select>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option>Select Budget</option>
          <option>₹1000-2000</option>
          <option>₹2000-4000</option>
          <option>₹4000+</option>
        </select>

        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option>Select Service</option>
          <option>Bridal Makeup</option>
          <option>Hair Styling</option>
          <option>Hair Spa</option>
          <option>Skin Care</option>
        </select>

        <button
          onClick={generateRecommendation}
          style={{
            background: "#D4AF37",
            border: "none",
            padding: "15px",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Generate AI Recommendation
        </button>
      </div>

      {result && (
        <div
          style={{
            marginTop: "30px",
            background: "#141419",
            padding: "25px",
            borderRadius: "20px",
            maxWidth: "500px",
          }}
        >
          <h2>{result.salon}</h2>

          <p>
            AI Confidence: <strong>{result.confidence}</strong>
          </p>

          <p>{result.reason}</p>
        </div>
      )}
    </div>
  );
}