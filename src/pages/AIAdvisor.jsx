import { useState } from "react";

export default function AIAdvisor() {
  const [result, setResult] = useState("");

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
        AI Beauty Advisor
      </h2>

      <button
        onClick={() =>
          setResult(
            "Recommended: Luxe Beauty Lounge • Best bridal services • Premium makeup artists • Excellent reviews"
          )
        }
        style={{
          marginTop: "20px",
          padding: "15px 30px",
          background: "#D4AF37",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        Generate AI Recommendation
      </button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            background: "#141419",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          {result}
        </div>
      )}
    </section>
  );
}