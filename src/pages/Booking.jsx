export default function Booking() {
  return (
    <div
      style={{
        padding: "50px",
        color: "white",
      }}
    >
      <h1>Book Appointment</h1>

      <input
        placeholder="Name"
        style={{
          display: "block",
          marginBottom: "15px",
          padding: "10px",
          width: "300px",
        }}
      />

      <button>
        Confirm Booking
      </button>
    </div>
  );
}