"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import ModalVideo from "../../../components/elements/VideoPopup";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial() {
  const testimonials = [
    {
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      image: "/assets/images/resource/testimonial-1.jpg",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
      rating: 5,
    },
    {
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      image: "/assets/images/resource/testimonial-1.jpg",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
      rating: 5,
    },
    {
      text: "We don't take ourselves too seriously, but seriously enough to ensure we're creating the best product and experience for our customers. I feel like Help Scout does the same.",
      image: "/assets/images/resource/testimonial-1.jpg",
      name: "TeamSnap",
      designation: "VP of Customer Experience",
      rating: 5,
    },
  ];

  return (
    <section className="testimonial-style-two">
      <div className="container">
        <div className="row">
          {/* Content Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div id="content_block_11">
                <div className="content-box">
                    <div className="sec-title">
                        <h3>Testimonial</h3>
                        <h2>What customers say about it</h2>
                    </div>

                    <Swiper
                        modules={[Pagination, Autoplay]}
                        autoplay={{ delay: 4000, disableOnInteraction: false }}
                        loop={true}
                        spaceBetween={30}
                    >
                        {testimonials.map((item, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="slide-content">
                            <div className="text">“{item.text}”</div>
                            <div className="author-info">
                                <figure className="image-box">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={128}
                                    height={128}
                                />
                                </figure>
                                <h5 className="name">{item.name}</h5>
                                <span className="designation">{item.designation}</span>
                                <ul className="rating clearfix">
                                {Array.from({ length: item.rating }).map((_, i) => (
                                    <li key={i}>
                                    <i className="fas fa-star"></i>
                                    </li>
                                ))}
                                </ul>
                            </div>
                            </div>
                        </SwiperSlide>
                        ))}
                    </Swiper>
                    </div>
            </div>
          </div>

          {/* Video Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 video-column">
            <div id="video_block_01">
                <div
                className="video-inner wow slideInRight"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
                style={{
                    backgroundImage: "url(/assets/images/background/video-bg.png)",
                }}
                >
                <div
                    className="layer-bg"
                    style={{ backgroundImage: "url(/assets/images/icons/pattern-3.png)" }}
                ></div>
                    <ModalVideo />
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
