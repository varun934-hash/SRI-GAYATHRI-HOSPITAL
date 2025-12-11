// app/page.tsx
"use client";

import Link from "next/link";
import "./home.css";
import Booking from "./components/Booking";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Home() {
  return (
    <main className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">
          <h1 className="title">Welcome to Sri Gayatri Hospital</h1>
          <p className="subtitle">
            Quality Care with Compassion — Your Health is Our Priority
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2 className="section-title">WHO WE ARE</h2>
        <h3 className="section-subtitle">About Gayathri Hospital</h3>
        <p>
          Gayathri Hospital provides quality medical services in a modern and patient-friendly environment.
          We have 15 beds at present with plans to expand in the future. Our hospital offers a wide range of
          specialties, including Obstetrics, Gynaecology, General Surgery, and Neurosurgery OP consultations.
        </p>
        <Link href="/about" className="learn-more-btn">
          Learn More
        </Link>
      </section>

      {/* Services Section */}
      <section className="services">
        <h2 className="section-title">Our Services</h2>
        <div className="service-cards">
          <div className="service-card">OP Facility</div>
          <div className="service-card">Surgical Services</div>
          <div className="service-card">Post-op Ward</div>
          <div className="service-card">Pharmacy & Lab Facility</div>
        </div>
        <Link href="/services" className="learn-more-btn">
          Learn More
        </Link>
      </section>

      {/* Doctors Section */}
      <section className="doctors">
        <h2 className="section-title">Our Doctors</h2>
        <div className="doctor-cards">
          <div className="doctor-card">
            <img src="/doctors/uma-maheswar-rao.jpg" alt="Dr Uma Maheswar Rao" />
            <h3>Dr Uma Maheswar Rao</h3>
            <p>General surgeon (MS)</p>
          </div>
          <div className="doctor-card">
            <img src="/doctors/teja-vadlamani.jpg" alt="Dr Teja Vadlamani" />
            <h3>Dr Teja Vadlamani</h3>
            <p>Neuro Surgeon (Brain & Spine)</p>
          </div>
          <div className="doctor-card">
            <img src="/doctors/venkata-lakshmi.jpg" alt="Dr Venkata lakshmi" />
            <h3>Dr Venkata lakshmi</h3>
            <p>Gynaecologist</p>
          </div>
        </div>
        <Link href="/doctors" className="learn-more-btn">
          Learn More
        </Link>
      </section>

      {/* ===== Booking SECTION (inserted) ===== */}
      <Booking />

      {/* Contact Section */}
      <section className="contact">
        <h2 className="section-title">Contact Us</h2>
        <p>Near Union Bank, Srinivasapuram, Ramanthapur, Hyderabad 500013</p>
       Mobile: <a href="tel:9491349245" style={{ color: "#0070f3", textDecoration: "none" }}>94913 49245</a> <br />
          Landline: <a href="tel:04027037770" style={{ color: "#0070f3", textDecoration: "none" }}>040 2703 7770</a>
        Location: <a href=" https://maps.app.goo.gl/maHjm2uSA6MDwRVYA"style={{ color: "#0070f3", textDecoration: "none" }}></a>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2 className="section-title">What Our Patients Say</h2>
        <div className="testimonials-inner">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            loop
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            <SwiperSlide>
              <div className="testimonial-card">
                <div className="patient-photo">
                  <div className="placeholder-photo">Photo</div>
                </div>
                <p className="testimonial-quote">
                  “The doctors at Sri Gayathri Hospital are very professional and compassionate.
                  My surgery went smoothly and recovery was excellent.”
                </p>
                <h4 className="testimonial-author">- Patient A</h4>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="testimonial-card">
                <div className="patient-photo">
                  <div className="placeholder-photo">Photo</div>
                </div>
                <p className="testimonial-quote">
                  “I felt at home here. The staff is caring, and the facilities are modern and clean.”
                </p>
                <h4 className="testimonial-author">- Patient B</h4>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="testimonial-card">
                <div className="patient-photo">
                  <div className="placeholder-photo">Photo</div>
                </div>
                <p className="testimonial-quote">
                  “Highly recommend this hospital. Dr Uma Maheswar Rao explained everything clearly and gave me confidence.”
                </p>
                <h4 className="testimonial-author">- Patient C</h4>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="testimonial-card">
                <div className="patient-photo">
                  <div className="placeholder-photo">Photo</div>
                </div>
                <p className="testimonial-quote">
                  “Emergency care was available 24/7 and I got treated without delay. Thank you Gayathri Hospital!”
                </p>
                <h4 className="testimonial-author">- Patient D</h4>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

    </main>
  );
}