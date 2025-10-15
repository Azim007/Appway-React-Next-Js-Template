"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";

const features = [
  {
    icon: "flaticon-graph",
    title: "Gain Visibility",
    text: "View real-time reports and status for all of your team’s projects.",
  },
  {
    icon: "flaticon-flow-chart",
    title: "Simplify Planning",
    text: "Easily turn strategy into an actionable plan to achieve success.",
  },
  {
    icon: "flaticon-chat",
    title: "Enable Collaboration",
    text: "Centralize communication with stakeholders while maintaining full context.",
  },
  {
    icon: "flaticon-businessman",
    title: "Streamline Workflow",
    text: "Flexibility to support, manage and track your team’s approach to work.",
  },
  {
    icon: "flaticon-graph",
    title: "Gain Visibility",
    text: "View real-time reports and status for all of your team’s projects.",
  },
  {
    icon: "flaticon-flow-chart",
    title: "Simplify Planning",
    text: "Easily turn strategy into an actionable plan to achieve success.",
  },
  {
    icon: "flaticon-chat",
    title: "Enable Collaboration",
    text: "Centralize communication with stakeholders while maintaining full context.",
  },
  {
    icon: "flaticon-businessman",
    title: "Streamline Workflow",
    text: "Flexibility to support, manage and track your team’s approach to work.",
  },
  // 🔁 You can add more items if needed
];

export default function Feature() {
  return (
    <section className="awesome-features">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <h2>Our Awesome Features</h2>
          <p>
            Trusted by more than 9,000 businesses in 140 countries.
            <br />
            All of our resources are free.
          </p>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="feature-slider"
        >
          {features.map((feature, index) => (
            <SwiperSlide key={index}>
              <div className="feature-block-two">
                <div className="inner-box">
                  <div className="icon-box">
                    <i className={feature.icon}></i>
                  </div>
                  <h3>
                    <Link href="/project-management">{feature.title}</Link>
                  </h3>
                  <p>{feature.text}</p>
                  <div className="link-btn">
                    <Link
                      href="/project-management"
                    >
                      <i className="fas fa-plus"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
