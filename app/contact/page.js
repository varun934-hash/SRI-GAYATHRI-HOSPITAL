export default function Contact() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "2rem", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <section style={{ maxWidth: "800px", margin: "0 auto", background: "white", padding: "2rem", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#2E3B55" }}>
          Contact Us
        </h1>
        <p style={{ marginBottom: "1rem" }}>
          We’re here to help you. Reach out to Sri Gayathri Hospital for appointments, inquiries, or emergency services.
        </p>

        <div style={{ marginBottom: "1rem" }}>
          <strong>📍 Address:</strong> <br />
          Sri Gayathri Hospital, Hyderabad, Telangana
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <strong>📞 Phone:</strong> <br />
          Mobile: <a href="tel:9491349245" style={{ color: "#0070f3", textDecoration: "none" }}>94913 49245</a> <br />
          Landline: <a href="tel:04027037770" style={{ color: "#0070f3", textDecoration: "none" }}>040 2703 7770</a>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <strong>🗺 Location:</strong> <br />
          <a href="https://maps.app.goo.gl/dVZ5z5e3zfuuYRWJ9" target="_blank" rel="noopener noreferrer" style={{ color: "#0070f3" }}>
            View on Google Maps
          </a>
        </div>

        <div style={{ marginTop: "2rem" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.386088190763!2d78.50829377485048!3d17.437572983435476!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99032a51b3e5%3A0xb55f1d35e3a7f47e!2sSri%20Gayathri%20Hospital!5e0!3m2!1sen!2sin!4v1691412345678"
            width="100%"
            height="300"
            style={{ border: "0", borderRadius: "8px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </main>
  );
}