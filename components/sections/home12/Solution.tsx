"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Solution() {
  const [open, setOpen] = useState(false);

  return (
    <section className="solution-section">
      <div className="container">
        <div className="sec-title center">
          <h2>
            A flexible design solution that
            <br /> adapts to your workflow.
          </h2>
        </div>

        <div className="inner-content">
          {/* First Block */}
          <div className="inner-box">
            <div className="row align-items-center">
              <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                <div id="image_block_31">
                  <div
                    className="image-box wow slideInLeft"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <figure className="image">
                      <Image
                        src="/assets/images/resource/screen-3.png"
                        alt="Screen"
                        width={776}
                        height={549}
                      />
                    </figure>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                <div id="content_block_32">
                  <div
                    className="content-box wow fadeInRight"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="icon-box">
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-3.png"
                          alt=""
                          width={39}
                          height={36}
                        />
                      </figure>
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-7.png"
                          alt=""
                          width={40}
                          height={36}
                        />
                      </figure>
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-8.png"
                          alt=""
                          width={36}
                          height={36}
                        />
                      </figure>
                    </div>
                    <div className="sec-title">
                      <h2>Create rich interactive prototypes</h2>
                    </div>
                    <div className="text">
                      A big part of our design process is validation and nailing
                      the details. InVision lets us iterate quickly, elevate
                      quality, and ship fast.
                    </div>
                    <div className="btn-box">
                      <Link href="/prototype-wireframing" className="theme-btn">
                        Read More <i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Block with Lightbox */}
          <div className="inner-box">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                <div id="content_block_32">
                  <div
                    className="content-box wow fadeInLeft"
                    data-wow-delay="300ms"
                    data-wow-duration="1500ms"
                  >
                    <div className="icon-box">
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-3.png"
                          alt=""
                          width={39}
                          height={36}
                        />
                      </figure>
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-7.png"
                          alt=""
                          width={40}
                          height={36}
                        />
                      </figure>
                      <figure className="icon">
                        <Image
                          src="/assets/images/icons/icon-8.png"
                          alt=""
                          width={36}
                          height={36}
                        />
                      </figure>
                    </div>
                    <div className="sec-title">
                      <h2>
                        Magically better handoffs from design to development
                      </h2>
                    </div>
                    <div className="text">
                      A big part of our design process is validation and nailing
                      the details. InVision lets us iterate quickly, elevate
                      quality, and ship fast.
                    </div>
                    <div className="btn-box">
                      <Link href="/prototype-wireframing" className="theme-btn">
                        Read More <i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                <div id="image_block_32">
                  <div
                    className="image-box wow slideInRight"
                    data-wow-delay="300ms"
                    data-wow-duration="1500ms"
                  >
                    <figure className="image">
                      {/* Thumbnail that triggers lightbox */}
                      <div
                        onClick={() => setOpen(true)}
                        className="cursor-pointer"
                      >
                        <Image
                          src="/assets/images/resource/screen-3.jpg"
                          alt="Screen Lightbox"
                          width={671}
                          height={608}
                        />
                      </div>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={[{ src: "/assets/images/resource/screen-3.jpg" }]}
      />
    </section>
  );
}
