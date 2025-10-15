"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer8() {
  return (
    <footer className="main-footer style-five">
      {/* Animated Icon */}
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image
            src="/assets/images/icons/pattern-21.png"
            alt="pattern"
            width={120}
            height={179}
          />
        </div>
      </div>

      {/* Background Image */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/footer-bg-6.png)" }}
      ></div>

      {/* Footer Top */}
      <div className="footer-top">
        <div className="container">
          <div className="widget-section">
            <div className="row">
              {/* About */}
              <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                <div className="about-widget footer-widget">
                  <figure className="footer-logo">
                    <Link href="/">
                      <Image
                        src="/assets/images/footer-logo-2.png"
                        alt="Footer Logo"
                        width={204}
                        height={51}
                      />
                    </Link>
                  </figure>
                  <div className="text">
                    Lorem ipsum dolor sit consectetur adipisicing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </div>
                  <h2 className="phone">
                    <i className="fas fa-phone-volume"></i>
                    <Link href="tel:5184575182">518 - 457 - 5182</Link>
                  </h2>
                </div>
              </div>

              {/* Services */}
              <div className="col-lg-2 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">Services</h4>
                  <ul className="list">
                    <li>
                      <Link href="/project-management">Business Dashboards</Link>
                    </li>
                    <li>
                      <Link href="/project-management">Sales Analytics</Link>
                    </li>
                    <li>
                      <Link href="/project-management">Digital Marketing</Link>
                    </li>
                    <li>
                      <Link href="/project-management">Financial Help</Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Contact */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="contact-widget footer-widget">
                  <h4 className="widget-title">
                    Contact Us
                  </h4>
                  <ul className="contact-info">
                    <li>
                      <i className="fas fa-map-marker-alt"></i>25 Bedford
                      St. New York City.
                    </li>
                    <li>
                      <i className="fas fa-phone"></i>
                      <Link href="tel:0665184575181">
                        (+066) 518 - 457 - 5181
                      </Link>
                    </li>
                    <li>
                      <i className="fas fa-envelope"></i>
                      <Link href="mailto:info@example.com">
                        info@example.com
                      </Link>
                    </li>
                  </ul>

                  {/* Social Links */}
                  <ul className="social-links flex gap-3 mt-4">
                    <li>
                      <Link href="/project-management">
                        <i className="fab fa-facebook-f"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="/project-management">
                        <i className="fab fa-twitter"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="/project-management">
                        <i className="fab fa-skype"></i>
                      </Link>
                    </li>
                    <li>
                      <Link href="/project-management">
                        <i className="fab fa-linkedin-in"></i>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* About Company */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">
                    About Company
                  </h4>
                  <ul className="list">
                    <li>
                      <Link href="/project-management">Appway Online</Link>
                    </li>
                    <li>
                      <Link href="/project-management">Our Leadership</Link>
                    </li>
                    <li>
                      <Link href="/project-management">Careers</Link>
                    </li>
                    <li>
                      <Link href="/project-management">What We Do</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container clearfix">
          <div className="copyright pull-left">
            &copy; {new Date().getFullYear()}
            <Link href="/">
              Appway
            </Link>
            . All rights reserved
          </div>
          <ul className="footer-nav pull-right">
            <li>
              <Link href="/project-management">Terms of Service</Link>
            </li>
            <li>
              <Link href="/project-management">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/project-management">Legal</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
