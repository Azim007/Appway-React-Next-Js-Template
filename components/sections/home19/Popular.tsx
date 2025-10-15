"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import DonatePopup from "../../../components/layout/DonatePopup";

export default function Popular() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);

  // Animate progress bar
  useEffect(() => {
    let value = 0;
    const target = 85;
    const interval = setInterval(() => {
      value += 1;
      if (value >= target) {
        clearInterval(interval);
      }
      setProgress(value);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section className="popular-causes">
        {/* background icon */}
        <div
          className="image-bg wow slideInRight animated"
          data-wow-delay="00ms"
          data-wow-duration="1500ms"
          style={{
            backgroundImage: "url(/assets/images/icons/icon-15.png)",
          }}
        ></div>

        <div className="container">
          <div className="row">
            {/* Left Image */}
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <div id="image_block_43">
                <div className="image-box">
                  <div
                    className="bg-layer"
                    style={{
                      backgroundImage:
                        "url(/assets/images/icons/pattern-36.png)",
                    }}
                  ></div>
                  <figure className="image">
                    <div
                      onClick={() => setOpen(true)}
                      className="cursor-pointer"
                    >
                      <Image
                        src="/assets/images/resource/case-5.png"
                        alt="Popular Cause"
                        width={470}
                        height={600}
                      />
                    </div>
                  </figure>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div id="content_block_46">
                <div className="content-box">
                  <div className="sec-title">
                    <h2>Popular Causes</h2>
                  </div>
                  <h3>Donation For Poor Peoples</h3>
                  <div className="text">
                    Lorem ipsum dolor sit amet, vix an natum labuti eleifd, mel
                    am laoreetmenandri. Ei justo complectitur duo. Ei solet tos
                    soletu possit quo. Sea cu justo laudem.
                  </div>
                  <div className="link-btn">
                    <Link href="/home-charity">See All</Link>
                  </div>

                  {/* Progress Bar */}
                  <div className="progress-content">
                    <div className="single-progress-box">
                      <div className="progress">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${progress}%` }}
                          aria-valuenow={progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div className="value-holder">
                            <span className="value">{progress}</span>%
                          </div>
                        </div>
                      </div>
                    </div>
                    <ul className="price clearfix">
                      <li>Raised: $8,500</li>
                      <li>Goal: $10,000</li>
                    </ul>
                  </div>

                  {/* Buttons */}
                  <div className="btn-box clearfix">
                    <button
                      onClick={() => setIsDonateOpen(true)}
                      className="donate-box-btn btn-one"
                    >
                      Donate Now
                    </button>
                    <Link href="/home-charity" className="btn-two">
                      More Detail
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lightbox for image */}
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          slides={[{ src: "/assets/images/resource/case-5.png" }]}
        />
      </section>

      {/* Donate popup */}
      <DonatePopup
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
      />
    </>
  );
}
