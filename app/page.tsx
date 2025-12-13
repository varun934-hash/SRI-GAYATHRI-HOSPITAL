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
      <section className="hero relative bg-cover bg-center h-[60vh] sm:h-[50vh]" style={{ backgroundImage: 'url(/hero-baby.jpg)' }}>
        <div className="overlay absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            Welcome to Sri Gayatri Hospital
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white max-w-xl">
            Quality Care with Compassion — Your Health is Our Priority
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about py-10 px-4 sm:px-8 md:px-20 bg-gray-50">
        <h2 className="section-title text-2xl sm:text-3xl font-semibold text-center mb-2">WHO WE ARE</h2>
        <h3 className="section-subtitle text-lg sm:text-xl text-center mb-4">About Gayathri Hospital</h3>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 text-center max-w-3xl mx-auto mb-6">
          Gayathri Hospital provides quality medical services in a modern and patient-friendly environment.
          We have 15 beds at present with plans to expand in the future. Our hospital offers a wide range of
          specialties, including Obstetrics, Gynaecology, General Surgery, and Neurosurgery OP consultations.
        </p>
        <div className="text-center">
          <Link href="/about" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
            Learn More
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="services py-10 px-4 sm:px-8 md:px-20">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="service-card bg-white shadow p-4 rounded-lg text-center">OP Facility</div>
          <div className="service-card bg-white shadow p-4 rounded-lg text-center">Surgical Services</div>
          <div className="service-card bg-white shadow p-4 rounded-lg text-center">Post-op Ward</div>
          <div className="service-card bg-white shadow p-4 rounded-lg text-center">Pharmacy & Lab Facility</div>
        </div>
        <div className="text-center mt-6">
          <Link href="/services" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
            Learn More
          </Link>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="doctors py-10 px-4 sm:px-8 md:px-20 bg-gray-50">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">Our Doctors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="doctor-card bg-white shadow p-4 rounded-lg text-center">
            <img src="/doctors/uma-maheswar-rao.jpg" alt="Dr Uma Maheswar Rao" className="mx-auto rounded-full w-32 h-32 object-cover mb-3"/>
            <h3 className="font-semibold text-lg">Dr Uma Maheswar Rao</h3>
            <p className="text-sm text-gray-600">General surgeon (MS)</p>
          </div>
          <div className="doctor-card bg-white shadow p-4 rounded-lg text-center">
            <img src="/doctors/teja-vadlamani.jpg" alt="Dr Teja Vadlamani" className="mx-auto rounded-full w-32 h-32 object-cover mb-3"/>
            <h3 className="font-semibold text-lg">Dr Teja Vadlamani</h3>
            <p className="text-sm text-gray-600">Neuro Surgeon (Brain & Spine)</p>
          </div>
          <div className="doctor-card bg-white shadow p-4 rounded-lg text-center">
            <img src="/doctors/venkata-lakshmi.jpg" alt="Dr Venkata lakshmi" className="mx-auto rounded-full w-32 h-32 object-cover mb-3"/>
            <h3 className="font-semibold text-lg">Dr Venkata lakshmi</h3>
            <p className="text-sm text-gray-600">Gynaecologist</p>
          </div>
        </div>
        <div className="text-center mt-6">
          <Link href="/doctors" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition">
            Learn More
          </Link>
        </div>
      </section>

      {/* ===== Booking SECTION (inserted) ===== */}
      <Booking />

      {/* Contact Section */}
      <section className="contact py-10 px-4 sm:px-8 md:px-20">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-4">Contact Us</h2>
        <div className="text-center text-gray-700 space-y-2">
          <p>Near Union Bank, Srinivasapuram, Ramanthapur, Hyderabad 500013</p>
          <p>Mobile: <a href="tel:9491349245" className="text-blue-600">94913 49245</a></p>
          <p>Landline: <a href="tel:04027037770" className="text-blue-600">040 2703 7770</a></p>
          <p>Location: <a href="https://maps.app.goo.gl/maHjm2uSA6MDwRVYA" className="text-blue-600 underline">View on Map</a></p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials py-10 px-4 sm:px-8 md:px-20 bg-gray-50">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-6">What Our Patients Say</h2>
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
            <div className="testimonial-card bg-white p-4 rounded-lg shadow text-center">
              <div className="patient-photo mb-2">
                <div className="placeholder-photo w-16 h-16 bg-gray-300 rounded-full mx-auto"></div>
              </div>
              <p className="testimonial-quote text-sm text-gray-700">
                “The doctors at Sri Gayathri Hospital are very professional and compassionate. My surgery went smoothly and recovery was excellent.”
              </p>
              <h4 className="testimonial-author mt-2 font-medium">- Patient A</h4>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-card bg-white p-4 rounded-lg shadow text-center">
              <div className="patient-photo mb-2">
                <div className="placeholder-photo w-16 h-16 bg-gray-300 rounded-full mx-auto"></div>
              </div>
              <p className="testimonial-quote text-sm text-gray-700">
                “I felt at home here. The staff is caring, and the facilities are modern and clean.”
              </p>
              <h4 className="testimonial-author mt-2 font-medium">- Patient B</h4>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-card bg-white p-4 rounded-lg shadow text-center">
              <div className="patient-photo mb-2">
                <div className="placeholder-photo w-16 h-16 bg-gray-300 rounded-full mx-auto"></div>
              </div>
              <p className="testimonial-quote text-sm text-gray-700">
                “Highly recommend this hospital. Dr Uma Maheswar Rao explained everything clearly and gave me confidence.”
              </p>
              <h4 className="testimonial-author mt-2 font-medium">- Patient C</h4>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="testimonial-card bg-white p-4 rounded-lg shadow text-center">
              <div className="patient-photo mb-2">
                <div className="placeholder-photo w-16 h-16 bg-gray-300 rounded-full mx-auto"></div>
              </div>
              <p className="testimonial-quote text-sm text-gray-700">
                “Emergency care was available 24/7 and I got treated without delay. Thank you Gayathri Hospital!”
              </p>
              <h4 className="testimonial-author mt-2 font-medium">- Patient D</h4>
            </div>
          </SwiperSlide>
        </Swiper>
      </section>
    </main>
  );
}