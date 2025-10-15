"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Clients() {
  return (
    <section className="clients-style-three">
      <div className="container">
        <div className="inner-container">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            loop
            slidesPerView={5}
            spaceBetween={30}
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 10 },
              640: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 5, spaceBetween: 30 },
            }}
          >
            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-1.png"
                    alt="Client 1"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-2.png"
                    alt="Client 2"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-3.png"
                    alt="Client 3"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-4.png"
                    alt="Client 4"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-5.png"
                    alt="Client 5"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-1.png"
                    alt="Client 1"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-2.png"
                    alt="Client 2"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-3.png"
                    alt="Client 3"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-4.png"
                    alt="Client 4"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>

            <SwiperSlide>
              <figure className="image-box">
                <Link href="/ment-processing">
                  <Image
                    src="/assets/images/clients/clients-logo-5.png"
                    alt="Client 5"
                    width={160}
                    height={70}
                  />
                </Link>
              </figure>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </section>
  );
}
