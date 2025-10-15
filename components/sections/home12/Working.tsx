"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import "swiper/css";
import "swiper/css/navigation";

export default function Working() {
  return (
    <section
      className="designe-process-three">
      <div className="container">
        <div className="sec-title"><h2>Flexible design process<br />in one place.</h2></div>
          <div className="inner-content">
            {/* Swiper */}
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: ".swiper-prev",
              nextEl: ".swiper-next",
            }}
            loop
            autoplay
            spaceBetween={30}
            slidesPerView={1}
            className="four-item-carousel"
            breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1080: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          >
            
            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Receive</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-5.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Archive</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-6.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Insights</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-7.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Send</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-8.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Receive</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-5.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Archive</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-6.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>
            
            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Insights</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-7.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="single-item">
                <div className="inner-box">
                  <h3>
                    <Link href="#">Mail Send</Link>
                  </h3>
                  <div className="text">
                    Brolly off his nut A bit of how&apos;s your father chancer in my flat chinwag bog skive.
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/resource/vactor-image-8.png" // Use public folder path
                      alt="Mail Receive"
                      width={235} // adjust width as needed
                      height={205} // adjust height as needed
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                </div>
              </div>
            </SwiperSlide>

          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="swiper-nav">
            <button className="swiper-prev"><i className="fas fa-angle-left"></i></button>
            <button className="swiper-next"><i className="fas fa-angle-right"></i></button>
          </div>
        </div>
      </div>
    </section>
  );
}
