"use client";

import Image from "next/image";
import CountUp from "react-countup";

export default function Trusted() {
  return (
    <section className="trusted-section">
      <div className="container">
        <div className="inner-container">
          <div className="sec-title center">
            <h5>Funfacts for way in appway</h5>
            <div className="sec-title">
              <h2>The People Trusted us</h2>
            </div>
          </div>

          <div className="image-box">
            <figure className="image">
              <Image
                src="/assets/images/resource/illustration-14.png"
                alt="Illustration"
                width={1175}
                height={667}
              />
            </figure>
          </div>

          <div className="fact-counter centred">
            <div className="row">
              {/* Counter 1 */}
              <div className="col-lg-4 col-md-6 col-sm-12 counter-block">
                <div className="inner-box">
                  <div className="count-outer count-box">
                    <span className="count-text">
                      <CountUp end={87000} duration={2.5} separator="," />
                    </span>
                    <span>+</span>
                  </div>
                  <h2>Users trust our tools</h2>
                </div>
              </div>

              {/* Counter 2 */}
              <div className="col-lg-4 col-md-6 col-sm-12 counter-block">
                <div className="inner-box">
                  <div className="count-outer count-box">
                    <span className="count-text">
                      <CountUp end={108} duration={2.5} />
                    </span>
                    <span>+</span>
                  </div>
                  <h2>Awards Won</h2>
                </div>
              </div>

              {/* Counter 3 */}
              <div className="col-lg-4 col-md-6 col-sm-12 counter-block">
                <div className="inner-box">
                  <div className="count-outer count-box">
                    <span className="count-text">
                      <CountUp end={200} duration={2.5} />
                    </span>
                    <span>+</span>
                  </div>
                  <h2>Join every month</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
