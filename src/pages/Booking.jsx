import { useState } from "react";

export default function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    phone: "",
    salon: "",
    service: "",
    date: "",
  });

  const [confirmed, setConfirmed] = useState(false);

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = () => {
    if (
      !booking.name ||
      !booking.phone ||
      !booking.salon ||
      !booking.service ||
      !booking.date
    ) {
      alert("Please fill all fields");
      return;
    }

    setConfirmed(true);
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
        Book Appointment
      </h1>

      {!confirmed ? (
        <div
          style={{
            maxWidth: "600px",
            margin: "40px auto",
            background: "#141419",
            padding: "30px",
            borderRadius: "20px",
          }}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={booking.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={booking.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="salon"
            value={booking.salon}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Salon</option>
            <option>Luxe Beauty Lounge</option>
            <option>Golden Glow Studio</option>
            <option>Elite Bridal Hub</option>
            <option>Pearl Beauty Studio</option>
          </select>

          <select
            name="service"
            value={booking.service}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="">Select Service</option>
            <option>Bridal Makeup</option>
            <option>Hair Styling</option>
            <option>Hair Spa</option>
            <option>Keratin Treatment</option>
            <option>Facial</option>
          </select>

          <input
            type="date"
            name="date"
            value={booking.date}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            onClick={handleBooking}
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
            Confirm Booking
          </button>
        </div>
      ) : (
        <div
          style={{
            maxWidth: "650px",
            margin: "40px auto",
            background: "#141419",
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "#D4AF37" }}>
            Booking Confirmed
          </h2>

          <p>
            <strong>Customer:</strong> {booking.name}
          </p>

          <p>
            <strong>Phone:</strong> {booking.phone}
          </p>

          <p>
            <strong>Salon:</strong> {booking.salon}
          </p>

          <p>
            <strong>Service:</strong> {booking.service}
          </p>

          <p>
            <strong>Date:</strong> {booking.date}
          </p>

          <h3
            style={{
              marginTop: "20px",
              color: "#D4AF37",
            }}
          >
            We look forward to serving you ✨
          </h3>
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