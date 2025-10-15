"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Testimonial() {
  return (
    <section className="testimonial-style-eight">
      {/* Background Image Layer */}
      <div
        className="image-layer"
        style={{
          backgroundImage: "url(/assets/images/icons/testimonial-bg-5.png)",
        }}
      ></div>

      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <h5>Testimonial for way in appway</h5>
          <h2>
            What client&apos;s are saying
            <br /> about SaasWeb
          </h2>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination]}
          navigation
          pagination={{ clickable: true }}
          loop
          spaceBetween={30}
          slidesPerView={3}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <div className="text">
                  What a load of rubbish bits and bobs pear shaped owt to do
                  with me bubble and squeak jolly good morish tinkety tonk old
                  fruit, car boot my good sir buggered plastered cheeky David.
                </div>
                <div className="icon-box">
                  <i className="fas fa-quote-right"></i>
                </div>
                <div className="author-info">
                  <h5 className="name">Lurch Schpellchek</h5>
                  <span className="designation">Manager</span>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/testimonial-9.png"
                      alt="testimonial 1"
                      width={100}
                      height={100}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <div className="text">
                  What a load of rubbish bits and bobs pear shaped owt to do
                  with me bubble and squeak jolly good morish tinkety tonk old
                  fruit, car boot my good sir buggered plastered cheeky David.
                </div>
                <div className="icon-box">
                  <i className="fas fa-quote-right"></i>
                </div>
                <div className="author-info">
                  <h5 className="name">Liona Moresa</h5>
                  <span className="designation">Manager</span>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/testimonial-10.png"
                      alt="testimonial 2"
                      width={100}
                      height={100}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <div className="text">
                  What a load of rubbish bits and bobs pear shaped owt to do
                  with me bubble and squeak jolly good morish tinkety tonk old
                  fruit, car boot my good sir buggered plastered cheeky David.
                </div>
                <div className="icon-box">
                  <i className="fas fa-quote-right"></i>
                </div>
                <div className="author-info">
                  <h5 className="name">Lurch Schpellchek</h5>
                  <span className="designation">Manager</span>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/testimonial-9.png"
                      alt="testimonial 3"
                      width={100}
                      height={100}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 4 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <div className="text">
                  What a load of rubbish bits and bobs pear shaped owt to do
                  with me bubble and squeak jolly good morish tinkety tonk old
                  fruit, car boot my good sir buggered plastered cheeky David.
                </div>
                <div className="icon-box">
                  <i className="fas fa-quote-right"></i>
                </div>
                <div className="author-info">
                  <h5 className="name">Liona Moresa</h5>
                  <span className="designation">Manager</span>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/testimonial-10.png"
                      alt="testimonial 4"
                      width={100}
                      height={100}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
