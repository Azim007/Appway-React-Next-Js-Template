"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function Clients() {
  const clients = [
    "/assets/images/clients/client-1.png",
    "/assets/images/clients/client-2.png",
    "/assets/images/clients/client-3.png",
    "/assets/images/clients/client-4.png",
    "/assets/images/clients/client-2.png",
  ];

  return (
    <section className="clients-style-four style-five">
        <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/layer-image-7.png)" }}></div>
      <div className="container">

        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={4}
          loop={true}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
            1920: { slidesPerView: 4 },
          }}
          className="clients-carousel"
        >
          {clients.map((src, i) => (
            <SwiperSlide key={i}>
              <figure className="image-box">
                <Link href="#">
                  <Image
                    src={src}
                    alt={`Client ${i + 1}`}
                    width={180}
                    height={40}
                    priority={i < 3}
                  />
                </Link>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
