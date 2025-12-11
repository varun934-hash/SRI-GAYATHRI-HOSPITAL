// app/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
        }}
      >
        {/* Left column */}
        <div style={{ maxWidth: 360 }}>
          <h3 style={{ margin: "0 0 8px", color: "#0e1412" }}>
            Sri Gayathri Hospital
          </h3>
          <p style={{ color: "#6b7280", margin: 0 }}>
            Skilled specialists • Modern facilities •
          </p>
        </div>

        {/* Contact column */}
        <div style={{ minWidth: 220 }}>
          <h4 style={{ margin: "0 0 8px", color: "#0e1412" }}>Contact</h4>
          <p style={{ margin: 0 }}>
            Mobile: <a href="tel:9491349245">94913 49245</a>
          </p>
          <p style={{ margin: 0 }}>
            Landline: <a href="tel:04027037770">040 2703 7770</a>
          </p>
          <p style={{ margin: 0 }}>
            <a
              href="https://maps.app.goo.gl/dVZ5z5e3zfuuYRWJ9"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
            </a>
          </p>
        </div>

        {/* Quick Links column */}
        <nav aria-label="Footer" style={{ minWidth: 220 }}>
          <h4 style={{ margin: "0 0 8px", color: "#0e1412" }}>Quick Links</h4>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              rowGap: 6,
            }}
          >
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/services">Our Services</Link></li>
            <li><Link href="/doctors">Doctors</Link></li>
            <li><Link href="/gallary">Gallary</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}