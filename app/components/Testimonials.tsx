"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./testimonials.css"; // <-- your custom styles

export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2 className="section-title">What Our Patients Say</h2>

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        className="testimonials-carousel"
      >
        <SwiperSlide className="testimonial-card">
          <p>
            “The doctors at Sri Gayathri Hospital are very professional and compassionate.
            My surgery went smoothly and recovery was excellent.”
          </p>
          <h4>- Patient A</h4>
        </SwiperSlide>

        <SwiperSlide className="testimonial-card">
          <p>
            “I felt at home here. The staff is caring, and the facilities are modern and clean.”
          </p>
          <h4>- Patient B</h4>
        </SwiperSlide>

        <SwiperSlide className="testimonial-card">
          <p>
            “Highly recommend this hospital. Dr Uma Maheswar Rao explained everything clearly
            and gave me confidence.”
          </p>
          <h4>- Patient C</h4>
        </SwiperSlide>

        <SwiperSlide className="testimonial-card">
          <p>
            “Emergency care was available 24/7 and I got treated without delay.
            Thank you Gayathri Hospital!”
          </p>
          <h4>- Patient D</h4>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}