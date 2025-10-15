"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Management() {
  const [activeTab, setActiveTab] = useState("tab-1");

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const slides = [
    { src: "/assets/images/resource/product-image.jpg" },
    { src: "/assets/images/resource/product-image.jpg" },
    { src: "/assets/images/resource/product-image.jpg" },
  ];

  const products = [
    "/assets/images/resource/product-image.jpg",
    "/assets/images/resource/product-image.jpg",
    "/assets/images/resource/product-image.jpg",
  ];

  const renderSwiper = () => (
    <Swiper
      spaceBetween={30}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 3000 }}
      pagination={{ clickable: true }}
      modules={[Pagination, Autoplay]}
    >
      {products.map((src, idx) => (
        <SwiperSlide key={idx}>
          <div className="image-box">
            <div onClick={() => { setIndex(1); setOpen(true); }} className="cursor-pointer">
                <Image
                  src={src}
                  alt={`Product ${idx + 1}`}
                  width={970}
                  height={602}
                  style={{ objectFit: "cover" }}
                />
              </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );

  return (
    <section className="management-section centred">
      <div className="pattern-bg">
        <div
          className="pattern-1"
          style={{ backgroundImage: "url(/assets/images/icons/pattern-1.png)" }}
        ></div>
        <div
          className="pattern-2"
          style={{ backgroundImage: "url(/assets/images/icons/pattern-2.png)" }}
        ></div>
      </div>

      <div className="container">
        <div className="sec-title center">
          <h2>Inventory Management</h2>
        </div>

        {/* Tabs */}
        <div className="tabs-box">
          <div className="tab-btn-box">
            <ul className="tab-btns tab-buttons clearfix">
              <li
                className={`tab-btn ${activeTab === "tab-1" ? "active-btn" : ""}`}
                onClick={() => setActiveTab("tab-1")}
              >
                All Product
              </li>
              <li
                className={`tab-btn ${activeTab === "tab-2" ? "active-btn" : ""}`}
                onClick={() => setActiveTab("tab-2")}
              >
                Active Product
              </li>
              <li
                className={`tab-btn ${activeTab === "tab-3" ? "active-btn" : ""}`}
                onClick={() => setActiveTab("tab-3")}
              >
                Inactive Product
              </li>
            </ul>
          </div>

          <div className="tabs-content">
            {activeTab === "tab-1" && (
              <div className="tab active-tab">{renderSwiper()}</div>
            )}
            {activeTab === "tab-2" && (
              <div className="tab active-tab">{renderSwiper()}</div>
            )}
            {activeTab === "tab-3" && (
              <div className="tab active-tab">{renderSwiper()}</div>
            )}
          </div>
        </div>
      </div>
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={slides}
      />
    </section>
  );
}
