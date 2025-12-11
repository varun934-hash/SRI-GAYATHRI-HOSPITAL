// app/doctors/page.tsx

type Doctor = {
  name: string;
  specialtyLine: string;
  degrees: string;
  image: string; // image path in /public/doctors/
  note: string;
};

const styles = {
  page: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "28px 16px",
    fontFamily: "'Comic Sans MS', 'Comic Sans', cursive, sans-serif",
  } as React.CSSProperties,
  heading: {
    textAlign: "center" as const,
    fontSize: "2.2rem",
    fontWeight: 800,
    color: "#d63384",
    marginBottom: "10px",
  },
  sub: {
    textAlign: "center" as const,
    color: "#6b7280",
    marginBottom: "26px",
    fontSize: "0.98rem",
  },
  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "18px",
    textAlign: "center" as const,
    boxShadow: "0 8px 22px rgba(0,0,0,0.08)",
  },
  avatarWrap: {
    width: "150px",
    height: "150px",
    margin: "0 auto",
    borderRadius: "50%",
    overflow: "hidden",
    border: "4px solid #ff69b4",
    background: "#ffe4ef",
  },
  avatar: {
    width: "100%",
    height: "100%",
    objectFit: "cover" as const,
    display: "block",
  },
  name: {
    marginTop: "12px",
    fontSize: "1.2rem",
    fontWeight: 800,
    color: "#111827",
  },
  specialty: {
    marginTop: "6px",
    color: "#d63384",
    fontWeight: 700,
    fontSize: "0.98rem",
  },
  degrees: {
    marginTop: "4px",
    color: "#374151",
    fontSize: "0.92rem",
  },
  note: {
    marginTop: "10px",
    color: "#4b5563",
    fontSize: "0.95rem",
    lineHeight: 1.6,
  },
};

// Put doctors in the exact order you want shown:
// 1) Uma Maheswar Rao  2) Venkata Lakshmi  3) Teja Vadlamani  4) Nagasree  5) Sree Vidya
const doctors: Doctor[] = [
  {
    name: "Dr. B. N. Uma Maheswar Rao",
    specialtyLine: "General & Laparoscopic Surgeon",
    degrees: "MS (General Surgery) — Retired Professor, Gandhi Hospital",
    image: "/doctors/uma-maheswar-rao.jpg",
    note:
      "Experienced surgeon focused on safe, evidence-based care and faster recovery with compassionate follow-up.",
  },
  {
    name: "Dr. K. Venkata Lakshmi",
    specialtyLine: "Gynaecologist • Infertility • Laparoscopic Specialist",
    degrees: "MD, DGO, DCH",
    image: "/doctors/venkata-lakshmi.jpg",
    note:
      "Comprehensive women’s health including pregnancy care, infertility management, and advanced laparoscopic procedures.",
  },
  {
    name: "Dr. Teja Vadlamani",
    specialtyLine: "Brain & Spine Surgeon — OP Consultations Only",
    degrees:
      "MBBS, DNB (Neurosurgery), DMOS (Delhi), HIPM (Germany), FNES (Jabalpur)",
    image: "/doctors/teja-vadlamani.jpg",
    note:
      "Advanced training in spine endoscopy. Surgeries, if required, are performed at a partner hospital under his supervision.",
  },
  {
    name: "Dr. B. M. G. S. Nagasree",
    specialtyLine: "Gynaecologist & Infertility Specialist",
    degrees: "MS, OBH",
    image: "/doctors/nagasree.jpg",
    note:
      "Dedicated to women’s reproductive health with expertise in infertility evaluation, management, and high-risk obstetrics.",
  },
  {
    name: "Dr. B. Sree Vidya",
    specialtyLine: "Gynaecologist • Maternal & Fetal Medicine",
    degrees: "MS, OBH, FMB",
    image: "/doctors/sree-vidya.jpg",
    note:
      "Specializes in maternal and fetal medicine, delivering advanced prenatal care for the best outcomes for mother and baby.",
  },
];

// Helper component for a single doctor card
function DoctorCard({ d }: { d: Doctor }) {
  return (
    <div style={styles.card}>
      <div style={styles.avatarWrap}>
        <img src={d.image} alt={d.name} style={styles.avatar} />
      </div>
      <div style={styles.name}>{d.name}</div>
      <div style={styles.specialty}>{d.specialtyLine}</div>
      <div style={styles.degrees}>{d.degrees}</div>
      <div style={styles.note}>{d.note}</div>
    </div>
  );
}

export default function DoctorsPage() {
  // EXACT layout: top row (3), bottom row (2)
  const topRow = doctors.slice(0, 3);   // Uma, Venkata, Teja
  const bottomRow = doctors.slice(3, 5); // Nagasree, Sree Vidya

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Our Doctors</h1>
      <p style={styles.sub}>Meet our experienced and compassionate team of specialists.</p>

      {/* TOP ROW: 3 cards side-by-side */}
      <div className="row-3">
        {topRow.map((d) => (
          <DoctorCard key={d.name} d={d} />
        ))}
      </div>

      {/* BOTTOM ROW: 2 cards side-by-side */}
      <div className="row-2">
        {bottomRow.map((d) => (
          <DoctorCard key={d.name} d={d} />
        ))}
      </div>

      {/* Page-scoped CSS for rows (keeps 3/2 layout, but still responsive) */}
      <style>{`
        .row-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          align-items: stretch;
        }
        .row-2 {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          margin-top: 22px;
          align-items: stretch;
        }
        /* Responsiveness while preserving the intended grouping */
        @media (max-width: 1000px) {
          .row-3 { grid-template-columns: repeat(2, 1fr); }
          .row-2 { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .row-3 { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}