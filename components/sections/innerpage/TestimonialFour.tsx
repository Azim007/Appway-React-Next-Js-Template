"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Testimonial_Inner_Four() {
  return (
    <section
      className="testimonial-style-seven"
      style={{ backgroundImage: "url(/assets/images/icons/testimonial-bg-4.png)" }}
    >
      <div className="container">
        <div className="row">
          {/* Thumbs Section */}
          <div className="col-lg-6 col-md-6 col-sm-12 thumb-column">
            <div className="thumb-box">
              <figure className="thumb thumb-1">
                <Image
                  src="/assets/images/resource/thumb-8.png"
                  alt="Thumb 8"
                  width={118}
                  height={119}
                />
              </figure>
              <figure className="thumb thumb-2">
                <Image
                  src="/assets/images/resource/thumb-9.png"
                  alt="Thumb 9"
                  width={118}
                  height={119}
                />
              </figure>
              <figure className="thumb thumb-3">
                <Image
                  src="/assets/images/resource/thumb-10.png"
                  alt="Thumb 10"
                  width={164}
                  height={164}
                />
              </figure>
              <figure className="thumb thumb-4">
                <Image
                  src="/assets/images/resource/thumb-11.png"
                  alt="Thumb 11"
                  width={175}
                  height={175}
                />
              </figure>
            </div>
          </div>

          {/* Swiper Slider Section */}
          <div className="col-lg-6 col-md-12 col-sm-12 carousel-column">
            <div className="testimonial-inner">
              <div className="sec-title">
                <h2>What customers say about it</h2>
              </div>

              <Swiper
                modules={[Autoplay]}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                spaceBetween={30}
              >
                {/* Slide 1 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        &aqos;We don&apos;t take ourselves too seriously, but seriously
                        enough to ensure we&apos;re creating the best product and
                        experience for our customers. I feel like Help Scout
                        does the same.&aqos;
                      </div>
                      <div className="author-info">
                        <figure className="image-box">
                          <Image
                            src="/assets/images/resource/testimonial-8.png"
                            alt="testimonial"
                            width={128}
                            height={128}
                          />
                        </figure>
                        <h5 className="name">TeamSnap</h5>
                        <span className="designation">
                          VP of Customer Experience
                        </span>
                        <ul className="rating clearfix">
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i className="fas fa-star"></i>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        &aqos;Great service and outstanding support! Highly
                        recommended for teams who want seamless workflows.&aqos;
                      </div>
                      <div className="author-info">
                        <figure className="image-box">
                          <Image
                            src="/assets/images/resource/testimonial-8.png"
                            alt="testimonial"
                            width={128}
                            height={128}
                          />
                        </figure>
                        <h5 className="name">Acme Corp</h5>
                        <span className="designation">CEO</span>
                        <ul className="rating clearfix">
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i className="fas fa-star"></i>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        &aqos;Their team really understands what customers need.
                        We&apos;re impressed by the quality and professionalism.&aqos;
                      </div>
                      <div className="author-info">
                        <figure className="image-box">
                          <Image
                            src="/assets/images/resource/testimonial-8.png"
                            alt="testimonial"
                            width={128}
                            height={128}
                          />
                        </figure>
                        <h5 className="name">Global Tech</h5>
                        <span className="designation">Head of Operations</span>
                        <ul className="rating clearfix">
                          {[...Array(5)].map((_, i) => (
                            <li key={i}>
                              <i className="fas fa-star"></i>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
