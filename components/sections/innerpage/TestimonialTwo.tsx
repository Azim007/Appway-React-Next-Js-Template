"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper"; // ✅ import Swiper instance type
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";

export default function Testimonial_Inner_Two() {
  const swiperRef = useRef<SwiperType | null>(null); // ✅ no `any`

  const testimonials = [
    {
      img: "/assets/images/resource/testimonial-12.png",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
    },
    {
      img: "/assets/images/resource/testimonial-12.png",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
    },
    {
      img: "/assets/images/resource/testimonial-12.png",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
    },
  ];

  return (
    <section className="testimonial-style-11">
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image
            src="/assets/images/icons/anim-icon-12.png"
            alt="Image"
            width={283}
            height={162}
            priority
          />
        </div>
        <div className="icon icon-2">
          <Image
            src="/assets/images/icons/anim-icon-13.png"
            alt="Image"
            width={276}
            height={288}
            priority
          />
        </div>
        <div className="icon icon-3">
          <Image
            src="/assets/images/icons/anim-icon-14.png"
            alt="Image"
            width={297}
            height={302}
            priority
          />
        </div>
      </div>

      <div className="container">
        <div className="inner-container">
          <div
            className="bg-layer"
            style={{
              backgroundImage:
                "url(/assets/images/icons/testimonial-bg-7.png)",
            }}
          ></div>
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 col-sm-12 title-column">
              <div className="sec-title">
                <h2>People Experience Share With Us</h2>
              </div>
            </div>

            <div className="col-lg-6 col-md-12 col-sm-12 inner-column">
              <div className="testimonial-inner">
                <Swiper
                  modules={[Navigation, Autoplay]}
                  navigation={{
                    nextEl: ".swiper-next",
                    prevEl: ".swiper-prev",
                  }}
                  onBeforeInit={(swiper) => {
                    swiperRef.current = swiper; // ✅ correctly typed
                  }}
                  autoplay={{ delay: 5000, disableOnInteraction: false }}
                  loop={true}
                  spaceBetween={30}
                >
                  {testimonials.map((item, idx) => (
                    <SwiperSlide key={idx}>
                      <div className="testimonial-content">
                        <figure className="image-box">
                          <Image
                            src={item.img}
                            alt={item.name}
                            width={114}
                            height={115}
                          />
                        </figure>
                        <div className="text">{item.text}</div>
                        <div className="author-info">
                          <h3 className="name">{item.name}</h3>
                          <span className="designation">
                            {item.designation}
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="swiper-nav">
                  {/* Custom Navigation Buttons */}
                  <div className="swiper-prev">
                    <i className="fas fa-long-arrow-alt-left"></i>
                  </div>
                  <div className="swiper-next">
                    <i className="fas fa-long-arrow-alt-right"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
