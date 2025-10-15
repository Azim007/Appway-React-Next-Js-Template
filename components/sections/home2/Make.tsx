"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Make() {
  const [open, setOpen] = useState(false);
  return (
    <section className="make-difference">
      {/* Background layer */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/layer-image-1.png)" }}
      ></div>

      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <h2>People Make the Difference.</h2>
          <p>
            We&apos;re an extension of your customer service team,
            <br />
            and all of our resources are free.
          </p>
        </div>

        <div className="row">
          {/* Left Content Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div id="content_block_12">
              <div className="content-box">
                {/* Item 1 */}
                <div
                  className="single-item wow fadeInUp"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                >
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-4.png"
                      alt="World class support"
                      width={76}
                      height={88}
                    />
                  </figure>
                  <h4>
                    <Link href="/e-commerce">World class 24x7 Support</Link>
                  </h4>
                  <div className="text">
                    These friendly and knowledgeable folks are available via
                    email and chat.
                  </div>
                </div>

                {/* Item 2 */}
                <div
                  className="single-item wow fadeInUp"
                  data-wow-delay="200ms"
                  data-wow-duration="1500ms"
                >
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-5.png"
                      alt="Training & Classes"
                      width={86}
                      height={66}
                    />
                  </figure>
                  <h4>
                    <Link href="/e-commerce">Training & Classes</Link>
                  </h4>
                  <div className="text">
                    Weekly resources designed to help you get the most out of
                    Help Scout.
                  </div>
                </div>

                {/* Item 3 */}
                <div
                  className="single-item wow fadeInUp"
                  data-wow-delay="400ms"
                  data-wow-duration="1500ms"
                >
                  <figure className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-6.png"
                      alt="Education from Help"
                      width={83}
                      height={64}
                    />
                  </figure>
                  <h4>
                    <Link href="/e-commerce">Education from Help</Link>
                  </h4>
                  <div className="text">
                    We&apos;ll teach your team how to master the craft of customer
                    service.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 image-column">
            <div id="image_block_11">
              <div className="image-box">
                <div
                  className="layer-bg"
                  style={{ backgroundImage: "url(/assets/images/icons/pattern-4.png)" }}
                ></div>
                <figure
                  className="image wow slideInRight"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                >
                    <div
                      onClick={() => setOpen(true)}
                      className="cursor-pointer"
                    >
                      <Image
                        src="/assets/images/resource/difference-1.jpg"
                        alt="Screen Lightbox"
                        width={500}
                        height={404}
                      />
                    </div>
                  </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={[{ src: "/assets/images/resource/difference-1.jpg" }]}
      />
    </section>
  );
}
