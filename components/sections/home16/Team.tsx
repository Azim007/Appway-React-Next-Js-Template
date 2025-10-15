"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Jay Hunt",
      designation: "CEO ENGINEER",
      image: "/assets/images/resource/team-1.png",
    },
    {
      id: 2,
      name: "Iris Fox",
      designation: "DEVELOPER",
      image: "/assets/images/resource/team-2.png",
    },
    {
      id: 3,
      name: "Kate Carter",
      designation: "WEB DESIGNER",
      image: "/assets/images/resource/team-3.png",
    },
    {
      id: 4,
      name: "Iris Fox",
      designation: "DEVELOPER",
      image: "/assets/images/resource/team-2.png",
    },
    // repeat members if needed
  ];

  return (
    <section className="team-section">
      <div className="container">
        <div className="sec-title center">
          <h2>
            We Do the With Work on
            <br /> Our Timeline
          </h2>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          loop={true}
          autoplay
          breakpoints={{
            499: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="team-swiper"
        >
          {teamMembers.map((member) => (
            <SwiperSlide key={member.id}>
              <div className="team-block-one">
                <div className="inner-box">
                  <figure className="image-box">
                    <Link href="#">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={320}
                        height={320}
                      />
                    </Link>
                  </figure>
                  <div className="lower-content">
                    <div className="icon-box">
                      <div className="icon icon-1"></div>
                      <div className="icon icon-2"></div>
                    </div>
                    <h2>
                      <Link href="/crypto">{member.name}</Link>
                    </h2>
                    <span className="designation">{member.designation}</span>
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
