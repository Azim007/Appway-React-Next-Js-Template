'use client'
import React from 'react'
import Image from "next/image";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"

const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation, EffectFade],
  slidesPerView: 1,
  spaceBetween: 30,
  effect: "fade", // 👈 enable fade
  fadeEffect: {
    crossFade: true, // smooth cross-fade
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  loop: true,

  // Pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 30 },
    575: { slidesPerView: 1, spaceBetween: 30 },
    767: { slidesPerView: 1, spaceBetween: 30 },
    991: { slidesPerView: 1, spaceBetween: 30 },
    1199: { slidesPerView: 1, spaceBetween: 30 },
    1350: { slidesPerView: 1, spaceBetween: 30 },
  },
};


export default function Testimonial_Inner_One() {
    return (
        <> 

        <section className="testimonial-section centred">
          <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/testimonial-bg.png)" }}></div>
          <div className="container">
              <div className="sec-title center">
                  <h2>Our Users Review</h2>
                  <p>Trusted by more than 9,000 businesses in 140 countries.<br />all of our resources are free</p>
              </div>
              <Swiper {...swiperOptions} className="testimonial-carousel">
                <SwiperSlide>
                    <div className="testimonial-inner">
                      <div className="row">
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>  
                                      <div className="author-info">
                                          <h5 className="name">TeamSnap</h5>
                                          <span className="designation">VP of Customer Experience</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>   
                                      <div className="author-info">
                                          <h5 className="name">Steven smith</h5>
                                          <span className="designation">Programmer Doritibe</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="testimonial-inner">
                      <div className="row">
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>  
                                      <div className="author-info">
                                          <h5 className="name">TeamSnap</h5>
                                          <span className="designation">VP of Customer Experience</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>   
                                      <div className="author-info">
                                          <h5 className="name">Steven smith</h5>
                                          <span className="designation">Programmer Doritibe</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="testimonial-inner">
                      <div className="row">
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-1.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>  
                                      <div className="author-info">
                                          <h5 className="name">TeamSnap</h5>
                                          <span className="designation">VP of Customer Experience</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <div className="col-lg-6 col-md-6 col-sm-12 testimonial-block">
                              <div className="testimonial-block-one">
                                  <div className="inner-box">
                                      <figure className="image-box"><Image src="/assets/images/resource/testimonial-2.png" alt="Image" width={123} height={123} priority /></figure>
                                      <div className="text">&quot;We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.&quot;</div>   
                                      <div className="author-info">
                                          <h5 className="name">Steven smith</h5>
                                          <span className="designation">Programmer Doritibe</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
                </SwiperSlide>
                <div className="swiper-pagination"></div>
              </Swiper>
          </div>
      </section>

        </>
    )
}
