"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./testimonials.css"; // keep your custom styles

export default function Testimonials() {
  return (
    <section className="testimonials" style={{ padding: "50px 16px", background: "#f9f9f9" }}>
      <h2 style={{ textAlign: "center", fontSize: "28px", fontWeight: 700, color: "#d63384", marginBottom: "30px" }}>
        What Our Patients Say
      </h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {[
          {
            quote: "The doctors at Sri Gayathri Hospital are very professional and compassionate. My surgery went smoothly and recovery was excellent.",
            author: "Patient A",
          },
          {
            quote: "I felt at home here. The staff is caring, and the facilities are modern and clean.",
            author: "Patient B",
          },
          {
            quote: "Highly recommend this hospital. Dr Uma Maheswar Rao explained everything clearly and gave me confidence.",
            author: "Patient C",
          },
          {
            quote: "Emergency care was available 24/7 and I got treated without delay. Thank you Gayathri Hospital!",
            author: "Patient D",
          },
        ].map((testimonial, index) => (
          <SwiperSlide key={index} style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
                maxWidth: "400px",
                textAlign: "center",
                minHeight: "180px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <p style={{ fontSize: "16px", color: "#374151", lineHeight: 1.5, marginBottom: "15px" }}>
                {testimonial.quote}
              </p>
              <h4 style={{ fontWeight: 600, color: "#d63384", fontSize: "15px" }}>- {testimonial.author}</h4>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}