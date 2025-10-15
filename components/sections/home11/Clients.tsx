"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";

export default function Clients() {
  const clients = [
    "/assets/images/clients/client-1.png",
    "/assets/images/clients/client-2.png",
    "/assets/images/clients/client-3.png",
    "/assets/images/clients/client-4.png",
    "/assets/images/clients/client-1.png",
    "/assets/images/clients/client-2.png",
    "/assets/images/clients/client-3.png",
    "/assets/images/clients/client-4.png",
  ];

  return (
    <section className="clients-style-two home-11">
      <div className="container">
        <div className="inner-container">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={4}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              320: { slidesPerView: 1 },
              640: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
          >
            {clients.map((src, i) => (
              <SwiperSlide key={i}>
                <figure className="image-box">
                  <a href="/app-showcase">
                    <Image
                      src={src}
                      alt={`Client ${i + 1}`}
                      width={200}
                      height={40}
                    />
                  </a>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
