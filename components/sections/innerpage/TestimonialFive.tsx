'use client'
import React from 'react'
import Image from "next/image";
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
const swiperOptions = {
    modules: [Autoplay, Pagination, Navigation],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
        delay: 5000,
        disableOnInteraction: false,
    },
    loop: true,

    // Navigation
    navigation: {
        nextEl: '.swiper-prev',
        prevEl: '.swiper-next',
    },

    breakpoints: {
        320: {
            slidesPerView: 1,
        },
        575: {
            slidesPerView: 1,
        },
        767: {
            slidesPerView: 1,
        },
        991: {
            slidesPerView: 1,
        },
        1199: {
            slidesPerView: 1,
        },
        1350: {
            slidesPerView: 1,
        },
    }
}

export default function Testimonial_Inner_Five() {
    return (
        <> 

        <section className="testimonial-style-six">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6 offset-lg-6 title-column">
                        <div className="sec-title">
                            <h2>People Experience Share With Us</h2>
                        </div>
                    </div>
                </div>
                <div className="inner-box">
                    <Swiper {...swiperOptions} className="testimonial-carousel">
                        <SwiperSlide>
                            <div className="testimonial-content">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={165} height={175} priority /></figure>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="text">“We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.”</div>
                                            <div className="author-info">
                                                <h3 className="name">TeamSnap</h3>
                                                <span className="designation">VP of Customer Experience</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-content">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={165} height={175} priority /></figure>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="text">“We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.”</div>
                                            <div className="author-info">
                                                <h3 className="name">TeamSnap</h3>
                                                <span className="designation">VP of Customer Experience</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="testimonial-content">
                                <div className="row align-items-center">
                                    <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                                        <div className="image-box">
                                            <figure className="image"><Image src="/assets/images/resource/testimonial-7.png" alt="Image" width={165} height={175} priority /></figure>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                                        <div className="content-box">
                                            <div className="text">“We don&apos;t take ourselves too seriously, but seriously enough to ensure we&apos;re creating the best product and experience for our customers. I feel like Help Scout does the same.”</div>
                                            <div className="author-info">
                                                <h3 className="name">TeamSnap</h3>
                                                <span className="designation">VP of Customer Experience</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <div className="swiper-nav">
                            <button className="swiper-prev"><span className="fas fa-long-arrow-alt-left"></span></button>
                            <button className="swiper-next"><span className="fas fa-long-arrow-alt-right"></span></button>
                        </div>
                    </Swiper>
                </div>
            </div>
        </section>

        </>
    )
}
