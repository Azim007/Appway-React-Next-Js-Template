"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial() {
  return (
    <section className="testimonial-style-four">
      {/* Background Layer */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/shap-6.png)" }}
      ></div>

      <div className="container-fluid">
        {/* Section Title */}
        <div className="sec-title center">
          <h2>What People Says</h2>
          <p>
            Trusted by more than 9,000 businesses in 140 countries.
            <br />
            all of our resources are free
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="testimonial-inner">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={3}
            loop={true}
            autoplay={{ delay: 3000 }}
            pagination={{ clickable: true }}
            breakpoints={{
              499: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {/* Slide 1 */}
            <SwiperSlide>
              <div className="testimonial-content">
                <div className="inner-box">
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-1.png"
                      alt="icon"
                      width={50}
                      height={50}
                    />
                  </figure>
                  <div className="author-info">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-5.png"
                        alt="author"
                        width={80}
                        height={80}
                      />
                    </figure>
                    <h5 className="name">TeamSnap</h5>
                    <span className="designation">VP Experience</span>
                  </div>
                  <div className="text">
                    &quot;We don&apos;t take ourselves too seriously, but seriously enough
                    to ensure we&apos;re creating the best product and experience for
                    our customers. I feel like Help Scout does the same.&quot;
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 2 */}
            <SwiperSlide>
              <div className="testimonial-content">
                <div className="inner-box">
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-2.png"
                      alt="icon"
                      width={107}
                      height={106}
                    />
                  </figure>
                  <div className="author-info">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-6.png"
                        alt="author"
                        width={107}
                        height={106}
                      />
                    </figure>
                    <h5 className="name">Steven Smith</h5>
                    <span className="designation">Programmer</span>
                  </div>
                  <div className="text">
                    &quot;We don&apos;t take ourselves too seriously, but seriously enough
                    to ensure we&apos;re creating the best product and experience for
                    our customers. I feel like Help Scout does the same.&quot;
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 3 */}
            <SwiperSlide>
              <div className="testimonial-content">
                <div className="inner-box">
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-1.png"
                      alt="icon"
                      width={50}
                      height={50}
                    />
                  </figure>
                  <div className="author-info">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-5.png"
                        alt="author"
                        width={80}
                        height={80}
                      />
                    </figure>
                    <h5 className="name">TeamSnap</h5>
                    <span className="designation">VP Experience</span>
                  </div>
                  <div className="text">
                    &quot;We don&apos;t take ourselves too seriously, but seriously enough
                    to ensure we&apos;re creating the best product and experience for
                    our customers. I feel like Help Scout does the same.&quot;
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* Slide 4 */}
            <SwiperSlide>
              <div className="testimonial-content">
                <div className="inner-box">
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-2.png"
                      alt="icon"
                      width={107}
                      height={106}
                    />
                  </figure>
                  <div className="author-info">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/testimonial-6.png"
                        alt="author"
                        width={107}
                        height={106}
                      />
                    </figure>
                    <h5 className="name">Steven Smith</h5>
                    <span className="designation">Programmer</span>
                  </div>
                  <div className="text">
                    &quot;We don&apos;t take ourselves too seriously, but seriously enough
                    to ensure we&apos;re creating the best product and experience for
                    our customers. I feel like Help Scout does the same.&quot;
                  </div>
                </div>
              </div>
            </SwiperSlide>

            {/* 👉 You can duplicate SwiperSlide blocks for more testimonials */}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
