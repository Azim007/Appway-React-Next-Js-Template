"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Clients() {
  return (
    <section className="clients-style-three home-9">
      <div className="container">
        <div className="inner-container">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop
            spaceBetween={30}
            slidesPerView={5}
            breakpoints={{
              320: { slidesPerView: 2, spaceBetween: 10 },
              640: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 5, spaceBetween: 30 },
            }}
          >
            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-1.png"
                    alt="Client 1"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-2.png"
                    alt="Client 2"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-3.png"
                    alt="Client 3"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-4.png"
                    alt="Client 4"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-5.png"
                    alt="Client 5"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-1.png"
                    alt="Client 1"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-2.png"
                    alt="Client 2"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-3.png"
                    alt="Client 3"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-4.png"
                    alt="Client 4"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <a href="/startup">
                  <Image
                    src="/assets/images/clients/clients-logo-5.png"
                    alt="Client 5"
                    width={150}
                    height={80}
                  />
                </a>
              </figure>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}
