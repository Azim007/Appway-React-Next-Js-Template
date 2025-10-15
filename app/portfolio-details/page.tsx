"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Subscribe from "@/components/sections/home16/Subscribe";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Lightbox
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Zoom from "yet-another-react-lightbox/plugins/zoom";

export default function Portfolio_Details() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const galleryImages = [
    { src: "/assets/images/gallery/portfolio-single-4.jpg" },
    { src: "/assets/images/gallery/portfolio-single-5.jpg" },
    { src: "/assets/images/gallery/portfolio-single-1.jpg" },
    { src: "/assets/images/gallery/portfolio-single-2.jpg" },
    { src: "/assets/images/gallery/portfolio-single-3.jpg" },
  ];

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Portfolio Details">
      <section className="portfolio-details">
        {/* 🔹 Swiper Gallery */}
        <div className="upper-box">
          <div className="outer-container">
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              loop={true}
              spaceBetween={50}
              slidesPerView={2}
              navigation
              breakpoints={{
                499: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
              }}
            >
              <SwiperSlide>
                  <figure className="image"><Image src="/assets/images/gallery/portfolio-single-4.jpg" alt="Image" width={945} height={670} priority /></figure>
              </SwiperSlide>
              <SwiperSlide>
                  <figure className="image"><Image src="/assets/images/gallery/portfolio-single-5.jpg" alt="Image" width={945} height={670} priority /></figure>
              </SwiperSlide>
              <SwiperSlide>
                  <figure className="image"><Image src="/assets/images/gallery/portfolio-single-4.jpg" alt="Image" width={945} height={670} priority /></figure>
              </SwiperSlide>
              <SwiperSlide>
                  <figure className="image"><Image src="/assets/images/gallery/portfolio-single-5.jpg" alt="Image" width={945} height={670} priority /></figure>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>

        {/* 🔹 Lower content */}
        <div className="lower-box">
          <div className="container">
            <div className="row">
              {/* Images & description */}
              <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                <div className="image-content">
                  <div className="title-box">
                    <span>Graphic Design , Digital marketing</span>
                    <h2>Digital strategy, UX and design Concept</h2>
                  </div>

                  {galleryImages.slice(2).map((img, i) => (
                    <div
                      key={i}
                      className="image-box mb-3"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setIndex(i + 2);
                        setOpen(true);
                      }}
                    >
                      <figure className="image">
                        <img src={img.src} alt={`portfolio-extra-${i}`} className="img-fluid" />
                      </figure>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content box */}
              <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                <div className="content-box">
                  <h5>ABOUT THE PROJECT</h5>
                  <div className="text">
                    <p>
                      Great code deserves an equally stunning visual
                      representation, and this is what we deliver. Our Product
                      Design team combines beautiful interfaces with captivating
                      user experience.
                    </p>
                  </div>
                  <ul className="info-list list-unstyled">
                    <li><span>Client:</span> Envato, Inc</li>
                    <li><span>Date:</span> 16 Nov 2019</li>
                    <li><span>Categories:</span> Design, UX, Marketing</li>
                    <li>
                      <span>Live demo:</span>{" "}
                      <Link href="https://www.envato.com" target="_blank">
                        www.envato.com
                      </Link>
                    </li>
                  </ul>
                  <ul className="social-icons">
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-facebook-square"></i></Link></li>
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-twitter-square"></i></Link></li>
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-linkedin"></i></Link></li>
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-dribbble-square"></i></Link></li>
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-behance"></i></Link></li>
                    <li className="list-inline-item"><Link href="/portfolio-details"><i className="fab fa-pinterest-square"></i></Link></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="load-more-option">
              <div className="clearfix">
                <div className="prev-btn pull-left"><Link href="/portfolio-details">Previous Project</Link></div>
                <div className="next-btn pull-right"><Link href="/portfolio-details">Next Project</Link></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Subscribe />

      {/* Lightbox */}
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={galleryImages}
        plugins={[Fullscreen, Zoom]}
      />
    </Layout>
  );
}
