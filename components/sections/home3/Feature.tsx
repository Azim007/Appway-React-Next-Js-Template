"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Inside() {
  const [open, setOpen] = useState(false);
  return (
    <section className="feature-style-five">
      <div className="container">
        {/* First Block */}
        <div className="inner-box">
          <div className="row align-items-center">
            <div className="col-lg-4 col-md-12 col-sm-12 content-column">
              <div id="content_block_14">
                <div
                  className="content-box wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="sec-title">
                    <h2>Search Engine Optimization Software.</h2>
                  </div>
                  <div className="text">
                    Comprehensive SEO involves keyword research and rank tracking,
                    on-site optimizations, backlink analysis, and link building.
                  </div>
                  <div className="btn-box">
                    <Link href="/seo" className="theme-btn">
                      Download Free <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8 col-md-12 col-sm-12 image-column">
              <div id="image_block_12">
                <div className="image-box">
                  <figure
                    className="image image-1 wow slideInRight animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/dashbord-12.jpg"
                      alt="Dashboard 12"
                      width={670}
                      height={486}
                    />
                  </figure>
                  <figure
                    className="image image-2 wow slideInUp animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/dashbord-13.jpg"
                      alt="Dashboard 13"
                      width={229}
                      height={162}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Block */}
        <div className="inner-box">
          <div className="row align-items-center">
            <div className="col-lg-7 col-md-12 col-sm-12 image-column">
              <div id="image_block_12">
                <div className="image-box">
                  <figure
                    className="image image-1 wow slideInLeft animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/dashbord-14.jpg"
                      alt="Dashboard 14"
                      width={680}
                      height={457}
                    />
                  </figure>
                  <figure
                    className="image image-2 wow slideInUp animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/dashbord-15.jpg"
                      alt="Dashboard 15"
                      width={229}
                      height={172}
                    />
                  </figure>
                </div>
              </div>
            </div>

            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div id="content_block_14">
                <div
                  className="content-box wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="sec-title">
                    <h2>Branded Search Engine Optimization Reports.</h2>
                  </div>
                  <div className="text">
                    Comprehensive SEO involves keyword research and rank tracking,
                    on-site optimizations, backlink analysis, and link building.
                  </div>
                  <div className="btn-box">
                    <Link href="/seo" className="theme-btn">
                      More Details <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Third Block */}
        <div className="inner-box">
          <div className="row align-items-center">
            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div id="content_block_14">
                <div
                  className="content-box wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="sec-title">
                    <h2>
                      Uncover technical mistakes that may affect your rankings.
                    </h2>
                  </div>
                  <div className="text">
                    Comprehensive SEO involves keyword research and rank tracking,
                    on-site optimizations, backlink analysis, and link building.
                  </div>
                  <div className="btn-box">
                    <Link href="/seo" className="theme-btn">
                      More Details <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7 col-md-12 col-sm-12 image-column">
              <div id="image_block_13">
                <div
                  className="image-box wow slideInRight animated"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                >
                  <figure className="image">
                    <div
                        onClick={() => setOpen(true)}
                        className="cursor-pointer"
                      >
                      <Image
                        src="/assets/images/resource/dashbord-16.jpg"
                        alt="Dashboard 16"
                        width={674}
                        height={445}
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={[{ src: "/assets/images/resource/dashbord-16.jpg" }]}
      />
    </section>
  );
}
