"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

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
    <section className="clients-section centred">
      <div className="container">
        <div className="sec-title center">
          <h2>Trusted By Companies</h2>
          <p>
            Trusted by over 400,000 Webmasters worldwide to Research, Monitor
            <br />
            &amp; Drive traffic to their websites.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={4}
          loop={true}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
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
