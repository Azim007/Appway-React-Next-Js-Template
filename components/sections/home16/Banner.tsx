"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Banner() {
  // Target date
  const targetDate = new Date("2026-12-24T05:06:59");

  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        const minutes = Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({
          days: String(days).padStart(2, "0"),
          hours: String(hours).padStart(2, "0"),
          minutes: String(minutes).padStart(2, "0"),
          seconds: String(seconds).padStart(2, "0"),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="banner-style-16">
      {/* Animated Icons */}
      <div className="anim-icons">
        <div className="icon icon-1 rotate-me">
          <Image
            src="/assets/images/icons/anim-icon-10.png"
            alt="icon"
            width={49}
            height={49}
          />
        </div>
        <div className="icon icon-2 rotate-me">
          <Image
            src="/assets/images/icons/anim-icon-11.png"
            alt="icon"
            width={54}
            height={54}
          />
        </div>
        <div className="icon icon-3 rotate-me">
          <Image
            src="/assets/images/icons/anim-icon-9.png"
            alt="icon"
            width={51}
            height={51}
          />
        </div>
      </div>

      {/* Background Layer */}
      <div
        className="image-layer"
        style={{
          backgroundImage: "url(/assets/images/icons/banner-bg-13.png)",
        }}
      ></div>

      <div className="container">
        {/* Upper Content */}
        <div className="upper-box">
          <div className="row align-items-center">
            {/* Left Column */}
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <h1>Accounts Payable Automation 80% Faster Bill Pay & AP</h1>
                <div className="text">
                  Agencies around the world are moving to the digital agencies.
                  So, It is high time to introduce your agency digitally.
                </div>

                <div className="btn-box">
                  <Link href="/crypto" className="btn-one">
                    Get Start <i className="fas fa-angle-right"></i>
                  </Link>
                </div>

                <div className="share-box">
                  <Link href="/crypto">
                    <i className="fab fa-twitter-square"></i> Share On Twitter
                  </Link>
                  <Link href="/crypto">
                    <i className="fab fa-facebook-square"></i> Share On Facebook
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <div className="image-box">
                <figure
                  className="image wow slideInRight"
                  data-wow-delay="00ms"
                  data-wow-duration="1500ms"
                >
                  <Image
                    src="/assets/images/resource/illustration-33.png"
                    alt="Illustration"
                    width={909}
                    height={586}
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Content */}
        <div className="lower-box">
          <div className="timer">
            <div className="cs-countdown">
              <span>{timeLeft.days}<h3>Days</h3></span>
              <span>{timeLeft.hours}<h3>Hours</h3></span>
              <span>{timeLeft.minutes}<h3>Minutes</h3></span>
              <span>{timeLeft.seconds}<h3>Seconds</h3></span>
            </div>
          </div>
          <div className="btn-box">
            <Link href="/crypto" className="btn-one">
              White Paper
            </Link>
            <Link href="/crypto" className="btn-two">
              Buy Token
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
