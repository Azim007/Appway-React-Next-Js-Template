'use client'

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type MobileMenuProps = {
  isSidebar: boolean;
  handleMobileMenu: () => void;
  handleSidebar: () => void;
};

export default function MobileMenu({ isSidebar, handleMobileMenu, handleSidebar }: MobileMenuProps) {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  const toggleDropdown = (key: number) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

  return (
    <>
      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop" onClick={handleMobileMenu} />
        <div className="close-btn" onClick={handleMobileMenu}>
          <span className="far fa-times" />
        </div>
        <nav className="menu-box">
          <div className="nav-logo">
            <Link href="/"><Image src="/assets/images/logo-4.png" alt="Logo Image" width={198} height={51} priority /></Link>
          </div>
          <div className="menu-outer">
            <ul className="navigation clearfix">

              {/* Home */}
              <li className={`dropdown ${activeDropdown === 1 ? "current" : ""}`}>
                <Link href="/#">Home</Link>
                <ul style={{ display: activeDropdown === 1 ? "block" : "none" }}>
                  <li><Link href="/" onClick={handleMobileMenu}>App Landing</Link></li>
                  <li><Link href="/e-commerce" onClick={handleMobileMenu}>E-Commerce</Link></li>
                  <li><Link href="/seo" onClick={handleMobileMenu}>SEO</Link></li>
                  <li><Link href="/account-billing" onClick={handleMobileMenu}>Account & Billing</Link></li>
                  <li><Link href="/app-showcase" onClick={handleMobileMenu}>App Showcase</Link></li>
                  <li><Link href="/hr-management" onClick={handleMobileMenu}>HR Management</Link></li>
                  <li><Link href="/email-marketing" onClick={handleMobileMenu}>Email Marketing</Link></li>
                  <li><Link href="/payment-processing" onClick={handleMobileMenu}>Payment Processing</Link></li>
                  <li><Link href="/startup" onClick={handleMobileMenu}>Startup</Link></li>
                  <li><Link href="/digital-marketing" onClick={handleMobileMenu}>Digital Marketing</Link></li>
                  <li><Link href="/cloud-saas" onClick={handleMobileMenu}>Cloud Based Saas</Link></li>
                  <li><Link href="/prototype-wireframing" onClick={handleMobileMenu}>Prototype & Wireframing</Link></li>
                  <li><Link href="/crm-management" onClick={handleMobileMenu}>CRM Management</Link></li>
                  <li><Link href="/project-management" onClick={handleMobileMenu}>Project Management</Link></li>
                  <li><Link href="/digital-studio" onClick={handleMobileMenu}>Digital Studio</Link></li>
                  <li><Link href="/crypto" onClick={handleMobileMenu}>Crypto</Link></li>
                  <li><Link href="/ride-sharing" onClick={handleMobileMenu}>Ride Sharing</Link></li>
                  <li><Link href="/web-hosting" onClick={handleMobileMenu}>Web Hosting</Link></li>
                  <li><Link href="/home-charity" onClick={handleMobileMenu}>Home Charity</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 1 ? "open" : ""}`} onClick={() => toggleDropdown(1)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Pages */}
              <li className={`dropdown ${activeDropdown === 2 ? "current" : ""}`}>
                <Link href="/#">Pages</Link>
                <ul style={{ display: activeDropdown === 2 ? "block" : "none" }}>
                  <li><Link href="/about" onClick={handleMobileMenu}>About Us</Link></li>
                  <li><Link href="/testimonial" onClick={handleMobileMenu}>Testimonial 01</Link></li>
                  <li><Link href="/testimonial-2" onClick={handleMobileMenu}>Testimonial 02</Link></li>
                  <li><Link href="/faq" onClick={handleMobileMenu}>Faq</Link></li>
                  <li><Link href="/error" onClick={handleMobileMenu}>Error Page</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 2 ? "open" : ""}`} onClick={() => toggleDropdown(2)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Team */}
              <li className={`dropdown ${activeDropdown === 3 ? "current" : ""}`}>
                <Link href="/#">Team Page</Link>
                <ul style={{ display: activeDropdown === 3 ? "block" : "none" }}>
                  <li><Link href="/team" onClick={handleMobileMenu}>Team 01</Link></li>
                  <li><Link href="/team-2" onClick={handleMobileMenu}>Team 02</Link></li>
                  <li><Link href="/team-3" onClick={handleMobileMenu}>Team 03</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 3 ? "open" : ""}`} onClick={() => toggleDropdown(3)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Pricing */}
              <li className={`dropdown ${activeDropdown === 4 ? "current" : ""}`}>
                <Link href="/#">Pricing Page</Link>
                <ul style={{ display: activeDropdown === 4 ? "block" : "none" }}>
                  <li><Link href="/pricing" onClick={handleMobileMenu}>Pricing 01</Link></li>
                  <li><Link href="/pricing-2" onClick={handleMobileMenu}>Pricing 02</Link></li>
                  <li><Link href="/pricing-3" onClick={handleMobileMenu}>Pricing 03</Link></li>
                  <li><Link href="/pricing-4" onClick={handleMobileMenu}>Pricing 04</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 4 ? "open" : ""}`} onClick={() => toggleDropdown(4)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Services */}
              <li className={`dropdown ${activeDropdown === 5 ? "current" : ""}`}>
                <Link href="/#">Services</Link>
                <ul style={{ display: activeDropdown === 5 ? "block" : "none" }}>
                  <li><Link href="/service" onClick={handleMobileMenu}>Our Services</Link></li>
                  <li><Link href="/service-details" onClick={handleMobileMenu}>Web Develpment</Link></li>
                  <li><Link href="/service-details-2" onClick={handleMobileMenu}>Graphic Designing</Link></li>
                  <li><Link href="/service-details-3" onClick={handleMobileMenu}>Digital Marketing</Link></li>
                  <li><Link href="/service-details-4" onClick={handleMobileMenu}>Customer Support</Link></li>
                  <li><Link href="/service-details-5" onClick={handleMobileMenu}>SEO Optimization</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 5 ? "open" : ""}`} onClick={() => toggleDropdown(5)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Portfolio */}
              <li className={`dropdown ${activeDropdown === 6 ? "current" : ""}`}>
                <Link href="/#">Portfolio</Link>
                <ul style={{ display: activeDropdown === 6 ? "block" : "none" }}>
                  <li><Link href="/portfolio" onClick={handleMobileMenu}>Portfolio 01</Link></li>
                  <li><Link href="/portfolio-2" onClick={handleMobileMenu}>Portfolio 02</Link></li>
                  <li><Link href="/portfolio-3" onClick={handleMobileMenu}>Portfolio 03</Link></li>
                  <li><Link href="/portfolio-details" onClick={handleMobileMenu}>Portfolio Details</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 6 ? "open" : ""}`} onClick={() => toggleDropdown(6)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Blog */}
              <li className={`dropdown ${activeDropdown === 7 ? "current" : ""}`}>
                <Link href="/#">Latest News</Link>
                <ul style={{ display: activeDropdown === 7 ? "block" : "none" }}>
                  <li><Link href="/blog" onClick={handleMobileMenu}>Latest News</Link></li>
                  <li><Link href="/blog-details" onClick={handleMobileMenu}>News Details</Link></li>
                </ul>
                <div className={`dropdown-btn ${activeDropdown === 7 ? "open" : ""}`} onClick={() => toggleDropdown(7)}>
                  <span className="fa fa-angle-right" />
                </div>
              </li>

              {/* Contact */}
              <li><Link href="/contact" onClick={handleMobileMenu}>Contact</Link></li>

            </ul>
          </div>

          <div className="contact-info">
              <h4>Contact Info</h4>
              <ul>
                  <li>Chicago 12, Melborne City, USA</li>
                  <li><Link href="tel:+8801682648101">+88 01682648101</Link></li>
                  <li><Link href="mailto:info@example.com">info@example.com</Link></li>
              </ul>
          </div>

          {/* Social Links */}
          <div className="social-links">
            <ul className="clearfix">
              <li><Link href="/#"><span className="fab fa-twitter" /></Link></li>
              <li><Link href="/#"><span className="fab fa-facebook-square" /></Link></li>
              <li><Link href="/#"><span className="fab fa-pinterest-p" /></Link></li>
              <li><Link href="/#"><span className="fab fa-instagram" /></Link></li>
              <li><Link href="/#"><span className="fab fa-youtube" /></Link></li>
            </ul>
          </div>

        </nav>
      </div>

      {/* Overlay */}
      <div
        className="nav-overlay"
        style={{ display: isSidebar ? "block" : "none" }}
        onClick={handleSidebar}
      />
    </>
  );
}
