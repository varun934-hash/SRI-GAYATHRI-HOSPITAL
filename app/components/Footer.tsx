import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#f9fafb",
        padding: "40px 16px",
        fontFamily: "Comic Sans MS, cursive, sans-serif",
        color: "#0e1412",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "space-between",
        }}
      >
        {/* Left column */}
        <div style={{ flex: "1 1 300px", minWidth: 220 }}>
          <h3 style={{ margin: "0 0 8px", fontWeight: 900 }}>Sri Gayathri Hospital</h3>
          <p style={{ margin: 0, fontWeight: 700 }}>Skilled specialists • Modern facilities •</p>
        </div>

        {/* Contact column */}
        <div style={{ flex: "1 1 220px", minWidth: 220 }}>
          <h4 style={{ margin: "0 0 8px", fontWeight: 900 }}>Contact</h4>
          <p style={{ margin: "0 0 6px", fontWeight: 700 }}>
            Mobile: <a href="tel:9491349245" style={{ color: "#d63384", textDecoration: "none", fontWeight: 700 }}>94913 49245</a>
          </p>
          <p style={{ margin: "0 0 6px", fontWeight: 700 }}>
            Landline: <a href="tel:04027037770" style={{ color: "#d63384", textDecoration: "none", fontWeight: 700 }}>040 2703 7770</a>
          </p>
          <p style={{ margin: "0 0 6px", fontWeight: 700 }}>
            <a
              href="https://maps.app.goo.gl/dVZ5z5e3zfuuYRWJ9"
              target="_blank"
              rel="noreferrer"
              style={{ color: "#d63384", textDecoration: "none", fontWeight: 700 }}
            >
              View on Google Maps
            </a>
          </p>
        </div>

        {/* Quick Links column */}
        <nav aria-label="Footer" style={{ flex: "1 1 220px", minWidth: 220 }}>
          <h4 style={{ margin: "0 0 8px", fontWeight: 900 }}>Quick Links</h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              rowGap: "8px",
            }}
          >
            <li><Link href="/" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>Home</Link></li>
            <li><Link href="/about" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>About</Link></li>
            <li><Link href="/services" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>Our Services</Link></li>
            <li><Link href="/doctors" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>Doctors</Link></li>
            <li><Link href="/gallary" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>Gallary</Link></li>
            <li><Link href="/contact" style={{ color: "#d63384", fontWeight: 700, textDecoration: "none" }}>Contact</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}