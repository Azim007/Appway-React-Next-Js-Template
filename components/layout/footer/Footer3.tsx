import Image from "next/image";
import Link from "next/link";

export default function Footer3() {
  return (
    <footer className="main-footer style-two style-three">
      {/* Animated icons */}
      <div className="anim-icons">
        <div className="icon icon-1"></div>
        <div className="icon icon-2"></div>
        <div className="icon icon-3"></div>
        <div className="icon icon-4"></div>
        <div className="icon icon-5"></div>
        <div className="icon icon-6"></div>
        <div className="icon icon-7"></div>
        <div className="icon icon-8"></div>
        <div className="icon icon-9"></div>
        <div className="icon icon-10"></div>
      </div>

      <div className="container">
        {/* Footer Top */}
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
                        width={204}
                        height={51}
                      />
                    </Link>
                  </figure>
                  <div className="text">
                    Lorem ipsum dolor sit consectetur adipisicing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    Ut enim ad minim lorem sed do eiusmod.
                  </div>
                  <ul className="social-links">
                    <li>
                      <h6>Follow Us :</h6>
                    </li>
                    <li>
                      <a href="/startup">
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/startup">
                        <i className="fab fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/startup">
                        <i className="fab fa-skype"></i>
                      </a>
                    </li>
                    <li>
                      <a href="/startup">
                        <i className="fab fa-linkedin-in"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Support Links */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">Support</h4>
                  <div className="widget-content">
                    <ul className="list clearfix">
                      <li>
                        <Link href="/startup">Contact Us</Link>
                      </li>
                      <li>
                        <Link href="/startup">Submit a Ticket</Link>
                      </li>
                      <li>
                        <Link href="/startup">Visit Knowledge Base</Link>
                      </li>
                      <li>
                        <Link href="/startup">Support System</Link>
                      </li>
                      <li>
                        <Link href="/startup">Refund Policy</Link>
                      </li>
                      <li>
                        <Link href="/startup">Professional Services</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-lg-2 col-md-6 col-sm-12 footer-column">
                <div className="links-widget footer-widget">
                  <h4 className="widget-title">Links</h4>
                  <div className="widget-content">
                    <ul className="list clearfix">
                      <li>
                        <Link href="/">Home</Link>
                      </li>
                      <li>
                        <Link href="/services">Services</Link>
                      </li>
                      <li>
                        <Link href="/pricing">Price Plan</Link>
                      </li>
                      <li>
                        <Link href="/testimonials">Testimonials</Link>
                      </li>
                      <li>
                        <Link href="/news">News</Link>
                      </li>
                      <li>
                        <Link href="/contact">Contact</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
                <div className="contact-widget footer-widget">
                  <h4 className="widget-title">Contact Info</h4>
                  <div className="widget-content">
                    <ul className="list clearfix">
                      <li>
                        <i className="fas fa-map-marker-alt"></i>25 Bedford St.
                        <br />
                        New York City, N.Y.
                      </li>
                      <li>
                        <i className="fas fa-phone-volume"></i>
                        <a href="tel:+0665184575181">(+066) 518 - 457 - 5181</a>
                        <br />
                        <a href="tel:+0665184575182">(+066) 518 - 457 - 5182</a>
                      </li>
                      <li>
                        <i className="fas fa-envelope"></i>
                        <a href="mailto:info@example.com">info@example.com</a>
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
          <div className="copyright">
            &copy; {new Date().getFullYear()}{" "}
            <Link href="/">appway</Link>. All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
