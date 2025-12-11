// app/services/page.tsx
import "./services.css";

export default function ServicesPage() {
  return (
    <div className="services-container">
      {/* Main Heading */}
      <h1 className="services-main-heading">OUR SERVICES</h1>
      <h2 className="services-sub-heading">What We Offer at Gayathri Hospital</h2>

      {/* Service List */}
      <div className="services-list">
        <div className="service-card">
          <h3 className="service-title">Obstetrics & Gynaecology</h3>
          <p>
            Comprehensive care for women’s health, including pregnancy care,
            deliveries, C-sections, and gynaecological surgeries. Spacious,
            well-equipped rooms ensure comfort and safety.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">General Surgery</h3>
          <p>
            Experienced surgeons perform a variety of surgical procedures with
            modern instruments and sterile facilities for optimal patient care.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Neurosurgery (OP)</h3>
          <p>
            Consultation with our expert neurosurgeon for diagnosis and
            treatment planning. If surgery is required, patients are referred
            to our partner hospitals under the same specialist’s care.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Operation Theatre</h3>
          <p>
            Fully equipped, air-conditioned OT with high-intensity lights,
            surgical diathermy, ventilators, laparoscopy equipment, and advanced
            monitoring systems.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Lab & Diagnostic Services</h3>
          <p>
            In-house laboratory for biochemistry, microbiology, pathology, and
            ECG. Qualified technicians ensure accurate and timely reports.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Post-Operative Care</h3>
          <p>
            Dedicated post-op ward for continuous monitoring and recovery, with
            newborn phototherapy facilities when required.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Outpatient (OP) Facility</h3>
          <p>
            Two consulting rooms for patient checkups and a comfortable lobby
            with seating for 50–70 patients.
          </p>
        </div>

        <div className="service-card">
          <h3 className="service-title">Patient-Friendly Environment</h3>
          <p>
            Spacious, well-ventilated rooms for patients and attendants, with
            ample parking space near Union Bank, Srinivasapuram.
          </p>
        </div>
      </div>
    </div>
  );
}