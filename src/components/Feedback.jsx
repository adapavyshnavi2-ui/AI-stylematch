import { useState } from "react";

export default function Feedback() {
  const [feedback, setFeedback] = useState("");

  const reviews = [
    {
      name: "Priya Sharma",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Amazing bridal makeup experience. The AI recommendation was spot on!",
    },
    {
      name: "Sneha Reddy",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Found a premium salon near Jubilee Hills within my budget.",
    },
    {
      name: "Ayesha Khan",
      rating: "⭐⭐⭐⭐",
      review:
        "Loved the booking experience and salon suggestions.",
    },
  ];

  const handleSubmit = () => {
    if (!feedback.trim()) return;

    alert("Thank you for your feedback!");
    setFeedback("");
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
          marginBottom: "10px",
        }}
      >
        Customer Reviews
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#aaa",
          marginBottom: "40px",
        }}
      >
        Trusted by beauty enthusiasts across Hyderabad
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "20px",
          marginBottom: "50px",
        }}
      >
        {reviews.map((review, index) => (
          <div
            key={index}
            style={{
              background: "#141419",
              padding: "25px",
              borderRadius: "20px",
              border: "1px solid #222",
            }}
          >
            <h3>{review.name}</h3>

            <p>{review.rating}</p>

            <p style={{ color: "#bbb" }}>
              {review.review}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#141419",
          padding: "30px",
          borderRadius: "20px",
        }}
      >
        <h2
          style={{
            color: "#D4AF37",
          }}
        >
          Share Your Experience
        </h2>

        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Tell us about your salon experience..."
          style={{
            width: "100%",
            height: "140px",
            marginTop: "20px",
            background: "#1B1B22",
            color: "white",
            border: "1px solid #333",
            borderRadius: "12px",
            padding: "15px",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "20px",
            background: "#D4AF37",
            border: "none",
            padding: "14px 30px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
}