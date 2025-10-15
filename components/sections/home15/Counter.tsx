"use client";

import Image from "next/image";
import CountUp from "react-countup";

export default function Counter() {
  const counters = [
    { id: 1, value: 693, text: "Happy Clients", bg: "/assets/images/icons/pattern-25.png" },
    { id: 2, value: 453, text: "Trusted Users", bg: "/assets/images/icons/pattern-26.png" },
    { id: 3, value: 276, text: "Our Projects", bg: "/assets/images/icons/pattern-27.png" },
    { id: 4, value: 93, text: "Our Awards", bg: "/assets/images/icons/pattern-28.png" },
  ];

  return (
    <section className="counter-style-three">
      {/* Background & animated icons */}
      <div
        className="bg-layer"
        style={{ backgroundImage: "url(/assets/images/icons/map-shap-5.png)" }}
      ></div>
      <div className="anim-icons">
        <div className="icon icon-1 rotate-me">
          <Image src="/assets/images/icons/anim-icon-6.png" alt="" width={40} height={40} />
        </div>
        <div className="icon icon-2">
          <Image src="/assets/images/icons/anim-icon-4.png" alt="" width={33} height={33} />
        </div>
        <div className="icon icon-3 rotate-me">
          <Image src="/assets/images/icons/anim-icon-5.png" alt="" width={45} height={45} />
        </div>
      </div>

      <div className="container">
        <div className="sec-title center">
          <h2>Some Funfacts Shear</h2>
          <p>
            The full monty burke posh excuse my French Richard cheeky bobby spiffing crikey
            <br />
            Why gormless, pear shaped.!
          </p>
        </div>

        <div className="row">
          {counters.map((item, index) => (
            <div key={item.id} className="col-lg-3 col-md-6 col-sm-12 counter-block">
              <div
                className="inner-box wow zoomIn"
                data-wow-delay={`${index * 300}ms`}
                data-wow-duration="1500ms"
              >
                <div
                  className="layer-bg"
                  style={{ backgroundImage: `url(${item.bg})` }}
                ></div>
                <div className="count-outer count-box">
                  <span className="count-text">
                    <CountUp end={item.value} duration={2} enableScrollSpy />
                  </span>
                </div>
                <div className="text">{item.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
