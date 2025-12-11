// app/about/page.tsx
import Image from "next/image";
import "./about.css"; // We'll add styles here

export default function AboutPage() {
  return (
    <div className="about-container">
      {/* Heading */}
      <h1 className="about-main-heading">WHO WE ARE</h1>
      <h2 className="about-sub-heading">About Gayathri Hospital</h2>

      {/* Image */}
      <div className="about-image-wrapper">
        <Image
          src="/doctors/baby-mother.jpg"
          alt="Baby and Mother"
          width={800}
          height={400}
          className="about-image"
        />
      </div>

      {/* Two paragraphs side-by-side */}
      <div className="about-text-wrapper">
        <p>
          Gayathri Hospital provides high-quality healthcare services with 15
          beds and plans to expand to 30 beds in the near future. Our hospital
          offers Obstetrics, Gynaecology, General Surgery, and Neurosurgery
          (OP only, surgeries referred to partner hospitals). We are equipped
          with well-ventilated rooms, a comfortable environment, and trained
          staff to ensure quality care for every patient.
        </p>
        <p>
          Located near Union Bank, Srinivasapuram, we serve patients from across
          the city and nearby districts. With spacious rooms, professional
          nursing care, and convenient accessibility, Gayathri Hospital is a
          trusted choice for mothers, families, and all those in need of
          specialized medical care.
        </p>
      </div>

      {/* Facilities Section */}
      <div className="facilities-wrapper">
        <h3 className="facility-heading">OP Facility</h3>
        <p>
          Two consulting rooms for patient examination and a spacious lobby
          seating 50–70 patients.
        </p>

        <h3 className="facility-heading">Surgical Services</h3>
        <p>
          Fully equipped operation theatre with modern surgical instruments and
          monitoring equipment for a variety of procedures.
        </p>

        <h3 className="facility-heading">Post-op Ward</h3>
        <p>
          Dedicated ward for continuous monitoring of patients and newborns,
          with phototherapy facilities.
        </p>

        <h3 className="facility-heading">Pharmacy & Lab Facility</h3>
        <p>
          In-house lab with biochemistry, microbiology, and pathology services,
          plus ECG facilities. Qualified technicians ensure accurate results.
        </p>
      </div>
    </div>
  );
}