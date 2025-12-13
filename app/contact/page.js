export default function Contact() {
  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "16px",
        backgroundColor: "#f9f9f9",
        minHeight: "100vh",
      }}
    >
      <section
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#ffffff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        }}
      >
        <h1
          style={{
            fontSize: "1.8rem",
            marginBottom: "16px",
            color: "#d63384",
            textAlign: "center",
          }}
        >
          Contact Us 📲
        </h1>

        <p
          style={{
            marginBottom: "16px",
            fontSize: "0.95rem",
            lineHeight: 1.5,
            textAlign: "center",
            color: "#374151",
          }}
        >
          We’re here to help you. Reach out to Sri Gayathri Hospital for appointments, inquiries, or emergency services.
        </p>

        <div style={{ marginBottom: "12px", fontSize: "0.95rem" }}>
          <strong>📍 Address:</strong>
          <p>Sri Gayathri Hospital, Srinivasapuram, Ramanthapur, Hyderabad, Telangana</p>
        </div>

        <div style={{ marginBottom: "12px", fontSize: "0.95rem" }}>
          <strong>📞 Phone:</strong>
          <p>
            Mobile:{" "}
            <a
              href="tel:9491349245"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              94913 49245
            </a>{" "}
            <br />
            Landline:{" "}
            <a
              href="tel:04027037770"
              style={{ color: "#0070f3", textDecoration: "none" }}
            >
              040 2703 7770
            </a>
          </p>
        </div>

        <div style={{ marginBottom: "16px", fontSize: "0.95rem" }}>
          <strong>🗺 Location:</strong>
          <p>
            <a
              href="https://maps.app.goo.gl/dVZ5z5e3zfuuYRWJ9"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#0070f3", textDecoration: "underline" }}
            >
              View on Google Maps
            </a>
          </p>
        </div>

        <div style={{ marginTop: "16px" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.386088190763!2d78.50829377485048!3d17.437572983435476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99032a51b3e5%3A0xb55f1d35e3a7f47e!2sSri%20Gayathri%20Hospital!5e0!3m2!1sen!2sin!4v1691412345678"
            width="100%"
            height="280"
            style={{ border: "0", borderRadius: "12px" }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </main>
  );
}