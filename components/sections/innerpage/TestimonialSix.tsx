"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";

export default function Testimonial_Inner_Six() {
  return (
    <section
      className="testimonial-style-nine centred"
      style={{ backgroundImage: "url(/assets/images/icons/testimonial-bg-6.png)" }}
    >
      <div className="container relative">
        {/* Swiper */}
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: ".testimonial-prev",
            nextEl: ".testimonial-next",
          }}
          loop
          autoplay
          spaceBetween={30}
          slidesPerView={1}
          className="testimonial-carousel"
        >
          {/* Testimonial 1 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/resource/testimonial-11.png"
                    alt="Testimonial"
                    width={170}
                    height={170}
                  />
                </figure>
                <div className="text">
                  We needed additional insight, which is something that we
                  didn&apos;t find when looking at other companies. I would feel that
                  I was teaching them things, as opposed to LSEO time.
                </div>
                <div className="author-info">
                  <h3 className="name">K. Makanzi Jack</h3>
                  <span className="designation">Creativework</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Testimonial 2 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/resource/testimonial-11.png"
                    alt="Testimonial"
                    width={170}
                    height={170}
                  />
                </figure>
                <div className="text">
                  We needed additional insight, which is something that we
                  didn&apos;t find when looking at other companies. I would feel that
                  I was teaching them things, as opposed to LSEO time.
                </div>
                <div className="author-info">
                  <h3 className="name">K. Makanzi Jack</h3>
                  <span className="designation">Creativework</span>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Testimonial 3 */}
          <SwiperSlide>
            <div className="testimonial-content">
              <div className="inner-box">
                <figure className="image-box">
                  <Image
                    src="/assets/images/resource/testimonial-11.png"
                    alt="Testimonial"
                    width={170}
                    height={170}
                  />
                </figure>
                <div className="text">
                  We needed additional insight, which is something that we
                  didn&apos;t find when looking at other companies. I would feel that
                  I was teaching them things, as opposed to LSEO time.
                </div>
                <div className="author-info">
                  <h3 className="name">K. Makanzi Jack</h3>
                  <span className="designation">Creativework</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div className="testimonial-nav">
          <button className="testimonial-prev"><i className="flaticon-left"></i></button>
          <button className="testimonial-next"><i className="flaticon-right"></i></button>
        </div>
      </div>
    </section>
  );
}
