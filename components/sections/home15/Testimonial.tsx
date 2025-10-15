"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      img: "/assets/images/resource/testimonial-9.png",
      name: "Lurch Schpellchek",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
    {
      id: 2,
      img: "/assets/images/resource/testimonial-10.png",
      name: "Liona Moresa",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
    {
      id: 3,
      img: "/assets/images/resource/testimonial-13.png",
      name: "Lurch Schpellchek",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
    {
      id: 4,
      img: "/assets/images/resource/testimonial-9.png",
      name: "Lurch Schpellchek",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
    {
      id: 5,
      img: "/assets/images/resource/testimonial-10.png",
      name: "Liona Moresa",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
    {
      id: 6,
      img: "/assets/images/resource/testimonial-13.png",
      name: "Lurch Schpellchek",
      designation: "Manager",
      text: "What a load of rubbish bits and bobs pear shaped owt to do with me bubble and squeak jolly good morish tinkety tonk old fruit, car boot my good sir buggered plastered cheeky David.",
    },
  ];

  return (
    <section className="testimonial-style-12">
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/testimonial-bg-5.png)" }}
      ></div>

      <div className="container">
        <div className="sec-title center">
          <h2>
            What client&apos;s are saying <br /> about SaasWeb
          </h2>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={3}
          autoplay
          loop= {true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="testimonial-content">
                <div className="inner-box">
                  <div className="author-info">
                    <figure className="image-box">
                      <Image src={item.img} alt={item.name} width={100} height={100} />
                    </figure>
                    <h5 className="name">{item.name}</h5>
                    <span className="designation">{item.designation}</span>
                  </div>
                  <div className="text">{item.text}</div>
                  <div className="icon-box">
                    <i className="fas fa-quote-right"></i>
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
