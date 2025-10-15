"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { Fancybox } from "@fancyapps/ui";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

export default function Case() {
  useEffect(() => {
    // Bind Fancybox to all elements with [data-fancybox]
    Fancybox.bind("[data-fancybox]", {});
    return () => {
      Fancybox.destroy(); // cleanup when unmount
    };
  }, []);

  const cases = [
    { id: 1, title: "Online Digital Purchas", text: "Branding, Print", img: "/assets/images/resource/case-1.png" },
    { id: 2, title: "Digital Marketing", text: "Branding, Print", img: "/assets/images/resource/case-2.png" },
    { id: 3, title: "Web Development", text: "Branding, Print", img: "/assets/images/resource/case-3.png" },
    { id: 4, title: "Online Advertising", text: "Branding, Print", img: "/assets/images/resource/case-4.png" },
    { id: 5, title: "Online Digital Purchas", text: "Branding, Print", img: "/assets/images/resource/case-1.png" },
    { id: 6, title: "Digital Marketing", text: "Branding, Print", img: "/assets/images/resource/case-2.png" },
    { id: 7, title: "Web Development", text: "Branding, Print", img: "/assets/images/resource/case-3.png" },
    { id: 8, title: "Online Advertising", text: "Branding, Print", img: "/assets/images/resource/case-4.png" },
  ];

  return (
    <section className="case-studies">
      <div className="outer-container">
        <div className="sec-title center">
          <h2>Our Case Studies</h2>
          <p>
            The full monty burke posh excuse my French Richard cheeky bobby spiffing crikey
            <br />
            Why gormless, pear shaped.!
          </p>
        </div>

        <Swiper
          modules={[Pagination]}
          spaceBetween={50}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            599: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="case-swiper"
        >
          {cases.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="case-block-one">
                <div className="inner-box">
                  <div className="image-box">
                    <figure className="image">
                      <Image src={item.img} alt={item.title} width={400} height={300} />
                    </figure>
                    <div className="box">
                      {/* Lightbox link */}
                      <Link href={item.img} data-fancybox="gallery">
                        <i className="fas fa-search"></i>
                      </Link>
                      <Link href="/digital-studio">
                        <i className="fas fa-link"></i>
                      </Link>
                    </div>
                  </div>
                  <div className="lower-content">
                    <h2>
                      <Link href="/digital-studio">{item.title}</Link>
                    </h2>
                    <div className="text">{item.text}</div>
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
