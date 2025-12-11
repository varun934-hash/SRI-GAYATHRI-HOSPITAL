// app/components/Booking.tsx
"use client";

import React from "react";

/**
 * WhatsApp numbers in international format (without "+")
 * Example: +91 94913 49245 -> "919491349245"
 */
const WHATSAPP_NUMBERS = {
  neuro: "919347952122", // Replace with Neuro's WhatsApp number
  gyn: "917013812880",   // Replace with Gyn's WhatsApp number
  scan: "919347952122",  // Replace with Scan's WhatsApp number
};

const TEMPLATES = {
  neuro:
    "Hello, I’d like to book an appointment for Neuro Surgeon OP at Sri Gayathri Hospital.",
  gyn:
    "Hello, I’d like to book an appointment for Gynaecologist OP at Sri Gayathri Hospital.",
  scan:
    "Hello, I’d like to book an appointment for Scanning at Sri Gayathri Hospital.",
};

// Helper function to generate WhatsApp link for each service
function waHref(key: keyof typeof TEMPLATES) {
  return `https://wa.me/${WHATSAPP_NUMBERS[key]}?text=${encodeURIComponent(
    TEMPLATES[key]
  )}`;
}

export default function Booking() {
  return (
    <section className="booking" aria-label="Booking section">
      <h2 className="section-title">Book an Appointment</h2>
      <p className="booking-sub">
        You can directly book your appointments via WhatsApp or call us. Choose a
        booking option below.
      </p>

      <div className="booking-grid">
        {/* Neuro Surgeon */}
        <div className="booking-card" role="article" aria-label="Neuro Surgeon booking">
          <span className="booking-badge">Neuro</span>
          <h3 className="booking-title">Neuro Surgeon (OP)</h3>
          <p className="booking-text">
            Specialist OP consultations by Dr. Teja Vadlamani. (Surgeries, if
            needed, will be referred to partner hospitals.)
          </p>
          <div className="booking-actions">
            <a
              className="booking-cta"
              href={waHref("neuro")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a className="booking-call" href="tel:+919347952122">
              Call Now
            </a>
          </div>
        </div>

        {/* Gynaecologist */}
        <div className="booking-card" role="article" aria-label="Gynaecologist booking">
          <span className="booking-badge">Gynaecology</span>
          <h3 className="booking-title">Gynaecologist (OP)</h3>
          <p className="booking-text">
            Expert care for women’s health and maternity — book an OP consultation.
          </p>
          <div className="booking-actions">
            <a
              className="booking-cta"
              href={waHref("gyn")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a className="booking-call" href="tel:+917013812880">
              Call Now
            </a>
          </div>
        </div>

        {/* Scanning */}
        <div className="booking-card" role="article" aria-label="Scanning booking">
          <span className="booking-badge">Scanning</span>
          <h3 className="booking-title">Scanning & Diagnostics</h3>
          <p className="booking-text">
            Ultrasound and pregnancy-related scans — book a scanning slot.
          </p>
          <div className="booking-actions">
            <a
              className="booking-cta"
              href={waHref("scan")}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
            <a className="booking-call" href="tel:+919347952122">
              Call Now
            </a>
          </div>
        </div>
      </div>

      <p className="booking-note">
        * General Surgeon OP booking should be done via phone call (not via
        WhatsApp form).
      </p>
    </section>
  );
}