"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial_Inner_Three() {
  const testimonials = [
    {
      icon: "/assets/images/icons/icon-1.png",
      image: "/assets/images/resource/testimonial-5.png",
      name: "TeamSnap",
      designation: "VP Experience",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
    },
    {
      icon: "/assets/images/icons/icon-2.png",
      image: "/assets/images/resource/testimonial-6.png",
      name: "Steven Smith",
      designation: "Programmer Doritibe",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
    },
    {
      icon: "/assets/images/icons/icon-1.png",
      image: "/assets/images/resource/testimonial-5.png",
      name: "TeamSnap",
      designation: "VP Experience",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
    },
    {
      icon: "/assets/images/icons/icon-2.png",
      image: "/assets/images/resource/testimonial-6.png",
      name: "Steven Smith",
      designation: "Programmer Doritibe",
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
    },
  ];

  return (
    <section
      className="testimonial-style-five"
      style={{ backgroundImage: "url(/assets/images/icons/testimonial-bg-3.png)" }}
    >
      {/* background patterns */}
      <div
        className="pattern-layer1 absolute"
        style={{ backgroundImage: "url(/assets/images/icons/shap-7.png)" }}
      ></div>
      <div
        className="pattern-layer2 absolute"
        style={{ backgroundImage: "url(/assets/images/icons/shap-8.png)" }}
      ></div>

    <div className="container">
        <div className="sec-title">
          <h2>What People Says</h2>
          <p>
            Trusted by more than 9,000 businesses in 140 countries. All of our resources are free.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
          }}
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="testimonial-content">
                <div className="inner-box p-6 shadow-lg rounded-xl bg-white">
                  <figure className="icon-box">
                    <Image
                      src={item.icon}
                      alt="icon"
                      width={50}
                      height={50}
                    />
                  </figure>
                  <div className="author-info">
                    <figure className="image-box">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={73}
                        height={73}
                      />
                    </figure>
                    <div>
                      <h5 className="name">{item.name}</h5>
                      <span className="designation">
                        {item.designation}
                      </span>
                    </div>
                  </div>
                  <div className="text">“{item.text}”</div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
