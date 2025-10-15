"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

export default function Testimonial() {
  return (
    <section className="testimonial-style-ten">
      <div className="container">
        <div className="row align-items-center">
          {/* User Thumbnails Column */}
          <div className="col-xl-6 col-lg-12 col-md-12 user-column">
            <div className="user-thumb">
              <div className="thumb-box">
                <div
                  className="pattern-bg1"
                  style={{
                    backgroundImage: "url(/assets/images/icons/thumb-bg.png)",
                  }}
                ></div>
                <div
                  className="pattern-bg2"
                  style={{
                    backgroundImage: "url(/assets/images/icons/map-shap-3.png)",
                  }}
                ></div>

                {/* Thumbnails */}
                {["user-8.png","user-9.png","user-10.png","user-11.png","user-12.png","user-13.png","user-14.png","user-15.png"].map((user, i) => (
                  <figure key={i} className={`thumb thumb-${i + 1}`}>
                    <Image
                      src={`/assets/images/resource/${user}`}
                      alt={`User ${i + 1}`}
                      width={80}
                      height={80}
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Testimonial Slider Column */}
          <div className="col-xl-6 col-lg-12 col-md-12 content-column">
            <div className="content-box">
              <div className="sec-title">
                <h2>How Clients React</h2>
              </div>

              {/* Swiper Slider */}
              <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                spaceBetween={30}
                slidesPerView={1}
                loop
                className="testimonial-carousel"
              >
                {/* Slide 1 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        “Even if you use Okta for deprovisioning, it can&apos;t do
                        everything you need to do. BetterCloud picks up where
                        Okta leaves off.”
                      </div>
                      <div className="author-info">
                        <ul className="rating clearfix">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <li key={i}>
                                <i className="fas fa-star"></i>
                              </li>
                            ))}
                        </ul>
                        <h4 className="name">Ryan Donnon</h4>
                        <span className="designation">
                          Head of IT, First Round Capital
                        </span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        “Even if you use Okta for deprovisioning, it can&apos;t do
                        everything you need to do. BetterCloud picks up where
                        Okta leaves off.”
                      </div>
                      <div className="author-info">
                        <ul className="rating clearfix">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <li key={i}>
                                <i className="fas fa-star"></i>
                              </li>
                            ))}
                        </ul>
                        <h4 className="name">Ryan Donnon</h4>
                        <span className="designation">
                          Head of IT, First Round Capital
                        </span>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                  <div className="testimonial-content">
                    <div className="inner-box">
                      <div className="text">
                        “Even if you use Okta for deprovisioning, it can&apos;t do
                        everything you need to do. BetterCloud picks up where
                        Okta leaves off.”
                      </div>
                      <div className="author-info">
                        <ul className="rating clearfix">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <li key={i}>
                                <i className="fas fa-star"></i>
                              </li>
                            ))}
                        </ul>
                        <h4 className="name">Ryan Donnon</h4>
                        <span className="designation">
                          Head of IT, First Round Capital
                        </span>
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
