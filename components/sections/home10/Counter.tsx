"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

function useCountUp(target: number, duration: number) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const stepTime = Math.abs(Math.floor(duration / target));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === target) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

export default function Counter() {
  const happyClients = useCountUp(1200, 1500);
  const finishedProjects = useCountUp(156, 1500);

  return (
    <section className="counter-style-two">
      <div className="container">
        <div className="row">
          {/* Image Column */}
          <div className="col-lg-7 col-md-12 col-sm-12 image-column">
            <div id="image_block_25">
              <div
                className="image-box wow slideInLeft"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <figure className="image js-tilt">
                  <Image
                    src="/assets/images/resource/illustration-17.png"
                    alt="Illustration"
                    width={655}
                    height={445}
                  />
                </figure>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="col-lg-5 col-md-12 col-sm-12 content-column">
            <div id="content_block_26">
              <div className="content-box">
                <div className="sec-title">
                  <h2>Be on the Top & Get More Traffic to Your Website</h2>
                </div>
                <div className="text">
                  Appway stays ahead of the curve with digital marketing trends.
                  Our success has us leading the pack amongst our competitors
                  with our ability to anticipate change and innovation.
                </div>

                {/* Counter Blocks */}
                <div className="counter-inner clearfix">
                  <div className="counter-block">
                    <div
                      className="inner-box wow slideInUp"
                      data-wow-delay="00ms"
                      data-wow-duration="1500ms"
                    >
                      <div className="count-outer count-box">
                        <span className="count-text">{happyClients}</span>
                      </div>
                      <h5>HAPPY CLIENTS</h5>
                    </div>
                  </div>

                  <div className="counter-block">
                    <div
                      className="inner-box wow slideInUp"
                      data-wow-delay="300ms"
                      data-wow-duration="1500ms"
                    >
                      <div className="count-outer count-box">
                        <span className="count-text">{finishedProjects}</span>
                      </div>
                      <h5>FINISHED PROJECTS</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
