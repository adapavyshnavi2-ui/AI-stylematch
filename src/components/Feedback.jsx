export default function Feedback() {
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
        Customer Feedback
      </h2>

      <textarea
        placeholder="Share your experience..."
        style={{
          width: "100%",
          height: "120px",
          marginTop: "20px",
          background: "#141419",
          color: "white",
          border: "1px solid #333",
          borderRadius: "12px",
          padding: "15px",
        }}
      />

      <button
        style={{
          marginTop: "15px",
          background: "#D4AF37",
          border: "none",
          padding: "12px 25px",
          borderRadius: "10px",
        }}
      >
        Submit Feedback
      </button>
    </section>
  );
}