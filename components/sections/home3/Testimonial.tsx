"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial() {
  return (
    <section className="testimonial-style-three relative">
      {/* Background Image Layer */}
      <div
        className="image-layer absolute inset-0 bg-no-repeat bg-cover"
        style={{ backgroundImage: "url(/assets/images/icons/testimonial-bg-2.png)" }}
      ></div>

      {/* Floating Thumbs */}
      <div className="thumb-box">
        {Array.from({ length: 7 }).map((_, i) => (
          <figure key={i} className={`image image-${i + 1}`}>
            <Image
              src={`/assets/images/resource/thumb-${i + 1}.png`}
              alt={`Thumb ${i + 1}`}
              width={80}
              height={80}
            />
          </figure>
        ))}
      </div>

      <div className="container">
        <div className="row">
          {/* Section Title */}
          <div className="col-lg-12 title-column">
            <div className="sec-title">
              <div className="icon-box">
                <i className="fas fa-quote-left"></i>
              </div>
              <h2>People Experience Share With Us</h2>
            </div>
          </div>

          {/* Swiper Slider */}
          <div className="col-xl-6 col-lg-12 col-md-12 offset-xl-5 carousel-column">
            <Swiper
              modules={[Autoplay, Pagination]}
              pagination={{ clickable: true }}
              spaceBetween={30}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              className="testimonial-swiper"
            >
              {/* Slide 1 */}
              <SwiperSlide>
                <div className="testimonial-content">
                  <div className="inner-box text-center">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-3.png"
                        alt="Martharajas"
                        width={113}
                        height={113}
                      />
                    </figure>
                    <div className="text">
                      &quot;On the other hand we denounce with righteous indignation
                      and dislike men who are so beguiled and demoralized by the
                      charms of pleasure of the moment so blinded by desire that
                      they.&quot;
                    </div>
                    <div className="author-info">
                      <h3 className="name font-bold">Martharajas</h3>
                      <span className="designation">
                        Managing Director, MG Group
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              {/* Slide 2 */}
              <SwiperSlide>
                <div className="testimonial-content">
                  <div className="inner-box text-center">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-4.png"
                        alt="Teamsnap"
                        width={113}
                        height={113}
                      />
                    </figure>
                    <div className="text">
                      &quot;On the other hand we denounce with righteous indignation
                      and dislike men who are so beguiled and demoralized by the
                      charms of pleasure of the moment so blinded by desire that
                      they.&quot;
                    </div>
                    <div className="author-info">
                      <h3 className="name font-bold">Teamsnap</h3>
                      <span className="designation">
                        Manager, MG Group
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              {/* Slide 3 */}
              <SwiperSlide>
                <div className="testimonial-content">
                  <div className="inner-box text-center">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-3.png"
                        alt="Martharajas"
                        width={113}
                        height={113}
                      />
                    </figure>
                    <div className="text">
                      &quot;On the other hand we denounce with righteous indignation
                      and dislike men who are so beguiled and demoralized by the
                      charms of pleasure of the moment so blinded by desire that
                      they.&quot;
                    </div>
                    <div className="author-info">
                      <h3 className="name font-bold">Martharajas</h3>
                      <span className="designation">
                        Managing Director, MG Group
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
