"use client";

import Link from "next/link";
import Image from "next/image";
import CountUp from "react-countup";
import Tilt from "../../elements/Tilt";

export default function Weworks() {
  return (
    <section className="weworks-section">
      <div className="container">
        <div className="row">
          {/* Left Content */}
          <div className="col-lg-4 col-md-12 col-sm-12 content-column">
            <div id="content_block_47">
              <div className="content-box">
                <div className="upper-box">
                  <div className="sec-title">
                    <h2>How We Works</h2>
                  </div>
                  <div className="text">
                    Water is a non-profit organization bringing clean and safe
                    drinking water to people in developing countries
                  </div>
                  <div className="btn-box">
                    <Link href="/home-charity" className="theme-btn">
                      Learn More <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>

                {/* Counter Section */}
                <div
                  className="counter-inner wow slideInUp"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="row">
                    <div className="col-lg-12 col-md-12 col-sm-12 counter-column">
                      <div className="single-counter-box">
                        <div className="count-outer count-box">
                          <span className="count-text">
                            <CountUp end={3586} duration={2} />
                          </span>
                        </div>
                        <h3>Donator</h3>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 counter-column">
                      <div className="single-counter-box">
                        <div className="count-outer count-box">
                          <span className="count-text">
                            <CountUp end={95580} duration={2.5} />+
                          </span>
                        </div>
                        <h3>Fundrising</h3>
                      </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-sm-12 counter-column">
                      <div className="single-counter-box">
                        <div className="count-outer count-box">
                          <span className="count-text">
                            <CountUp end={640} duration={2} />+
                          </span>
                        </div>
                        <h3>Volunteer</h3>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End Counter */}
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-8 col-md-12 col-sm-12 inner-column">
            <div id="content_block_48">
              <div className="inner-box">
                <div
                  className="bg-layer wow slideInRight"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                  style={{
                    backgroundImage: "url(/assets/images/icons/pattern-37.png)",
                  }}
                ></div>

                <div className="row align-items-center">
                  <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <Tilt className="single-item">
                      <figure className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-16.png"
                          alt="icon"
                          width={110}
                          height={120}
                        />
                      </figure>
                      <h3>
                        <Link href="/home-charity">We Prove Every Project</Link>
                      </h3>
                      <div className="text">
                        We track every dollar you raise, and show the projects
                        you helped fund with photos.
                      </div>
                    </Tilt>
                  </div>

                  <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <Tilt className="single-item">
                      <figure className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-17.png"
                          alt="icon"
                          width={112}
                          height={118}
                        />
                      </figure>
                      <h3>
                        <Link href="/home-charity">100% Goes to the field</Link>
                      </h3>
                      <div className="text">
                        Private donors cover our operating costs so 100% of your
                        money can fund water projects.
                      </div>
                    </Tilt>

                    <Tilt className="single-item">
                      <figure className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-18.png"
                          alt="icon"
                          width={124}
                          height={123}
                        />
                      </figure>
                      <h3>
                        <Link href="/home-charity">
                          We Are <br /> An Open Book
                        </Link>
                      </h3>
                      <div className="text">
                        We track every dollar you raise, and show the projects
                        you helped fund with photos.
                      </div>
                    </Tilt>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Right Content */}
        </div>
      </div>
    </section>
  );
}
