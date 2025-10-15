"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer10() {
  return (
    <footer className="main-footer style-five style-six">
      {/* Animated Icons */}
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image
            src="/assets/images/icons/pattern-21.png"
            alt="Pattern Icon"
            width={100}
            height={100}
          />
        </div>
      </div>

      {/* Background Image Layer */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/footer-bg-6.png)" }}
      ></div>

      <div className="container">
        {/* Top Section */}
        <div className="footer-top">
          <div className="widget-section">
            <div className="row">
              {/* About Widget */}
              <div className="col-lg-4 col-md-6 col-sm-12 footer-column">
                <div className="about-widget footer-widget">
                  <figure className="footer-logo">
                    <Link href="/">
                      <Image
                        src="/assets/images/footer-logo-2.png"
                        alt="Footer Logo"
                        width={160}
                        height={60}
                      />
                    </Link>
                  </figure>
                  <div className="text">
                    Lorem ipsum dolor sit consectetur adipisicing elit, sed do
                    eiusmod tempor .........
                  </div>
                  <div className="apps-download">
                    <h3>Download the App</h3>
                    <div className="download-btn">
                      <a href="/crypto" className="app-store-btn">
                        <i className="fab fa-apple"></i>
                        <span>Download on the</span>
                        App Store
                      </a>
                      <a href="/crypto" className="google-play-btn">
                        <i className="fab fa-android"></i>
                        <span>Get on it</span>
                        Google Play
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services Widget */}
              <div className="col-lg-2 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">Services</h4>
                  <div className="widget-content">
                    <ul className="list clearfix">
                      <li>
                        <Link href="/crypto">Business Dashboards</Link>
                      </li>
                      <li>
                        <Link href="/crypto">Sales Analytics</Link>
                      </li>
                      <li>
                        <Link href="/crypto">Digital Marketing</Link>
                      </li>
                      <li>
                        <Link href="/crypto">Financial Help</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Widget */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="contact-widget footer-widget">
                  <h4 className="widget-title">Contact Us</h4>
                  <div className="widget-content">
                    <ul className="contact-info clearfix">
                      <li>
                        <i className="fas fa-map-marker-alt"></i> 25 Bedford St.
                        New York City.
                      </li>
                      <li>
                        <i className="fas fa-phone"></i>
                        <a href="tel:0665184575181">(+066) 518 - 457 - 5181</a>
                      </li>
                      <li>
                        <i className="fas fa-envelope"></i>
                        <a href="mailto:info@example.com">info@example.com</a>
                      </li>
                    </ul>
                  </div>
                  <ul className="social-links clearfix">
                    <li>
                      <a href="/crypto">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/crypto">
                        <i className="fab fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/crypto">
                        <i className="fab fa-skype"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/crypto">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* About Company Widget */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">About Company</h4>
                  <div className="widget-content">
                    <ul className="list clearfix">
                      <li>
                        <Link href="/crypto">Appway Online</Link>
                      </li>
                      <li>
                        <Link href="/crypto">Our Leadership</Link>
                      </li>
                      <li>
                        <Link href="/crypto">Careers</Link>
                      </li>
                      <li>
                        <Link href="/crypto">What We Do</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom clearfix">
          <ul className="footer-nav pull-right">
            <li>
              <Link href="/crypto">Terms of Service</Link>
            </li>
            <li>
              <Link href="/crypto">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/crypto">Legal</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="copyright">
        &copy; {new Date().getFullYear()}
        <Link href="/"> appway </Link>
        . All rights reserved
      </div>
    </footer>
  );
}
