"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

export default function Clients() {
  const clients = [
    { src: "/assets/images/clients/client-5.png", alt: "Client 5" },
    { src: "/assets/images/clients/client-6.png", alt: "Client 6" },
    { src: "/assets/images/clients/client-7.png", alt: "Client 7" },
    { src: "/assets/images/clients/client-8.png", alt: "Client 8" },
    { src: "/assets/images/clients/client-9.png", alt: "Client 9" },
    { src: "/assets/images/clients/client-5.png", alt: "Client 5" },
    { src: "/assets/images/clients/client-6.png", alt: "Client 6" },
    { src: "/assets/images/clients/client-7.png", alt: "Client 7" },
    { src: "/assets/images/clients/client-8.png", alt: "Client 8" },
    { src: "/assets/images/clients/client-9.png", alt: "Client 9" },
  ];

  return (
    <section className="clients-style-four">
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/layer-image-7.png)" }}
      ></div>

      <div className="container">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={5}   // Number of logos visible
          spaceBetween={30}   // Gap between logos
          loop={true}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 15 },
            576: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 25 },
            992: { slidesPerView: 5, spaceBetween: 30 },
          }}
        >
          {clients.map((client, idx) => (
            <SwiperSlide key={idx}>
              <figure className="image-box">
                <Link href="/home-charity">
                  <Image src={client.src} alt={client.alt} width={160} height={55} />
                </Link>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
