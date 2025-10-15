"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Menu() {
  const pathname = usePathname();

  // Checks if a path is active
  const isActive = (path: string) => pathname === path;

  // Checks if a parent dropdown should be active
  const isDropdownActive = (paths: string[]) => paths.some((path) => pathname.startsWith(path));

  return (
    <ul className="navigation clearfix">

        {/* Home */}
        <li className={`dropdown ${isDropdownActive([
            "/e-commerce",
            "/seo",
            "/account-billing",
            "/app-showcase",
            "/hr-management",
            "/email-marketing",
            "/payment-processing",
            "/startup",
            "/digital-marketing",
            "/cloud-saas",
            "/prototype-wireframing",
            "/crm-management",
            "/project-management",
            "/digital-studio",
            "/crypto",
            "/ride-sharing",
            "/web-hosting",
            "/home-charity",
            ]) || isActive("/")
            ? "current"
            : ""
        }`}>
            <Link href="#">Home</Link>
            <ul className="megamenu clearfix">
            <li className={isActive("/") ? "current" : ""}><Link href="/">App Landing</Link></li>
            <li className={isActive("/e-commerce") ? "current" : ""}><Link href="/e-commerce">E-Commerce</Link></li>
            <li className={isActive("/seo") ? "current" : ""}><Link href="/seo">SEO</Link></li>
            <li className={isActive("/account-billing") ? "current" : ""}><Link href="/account-billing">Account & Billing</Link></li>
            <li className={isActive("/app-showcase") ? "current" : ""}><Link href="/app-showcase">App Showcase</Link></li>
            <li className={isActive("/hr-management") ? "current" : ""}><Link href="/hr-management">HR Management</Link></li>
            <li className={isActive("/email-marketing") ? "current" : ""}><Link href="/email-marketing">Email Marketing</Link></li>
            <li className={isActive("/payment-processing") ? "current" : ""}><Link href="/payment-processing">Payment Processing</Link></li>
            <li className={isActive("/startup") ? "current" : ""}><Link href="/startup">Startup</Link></li>
            <li className={isActive("/digital-marketing") ? "current" : ""}><Link href="/digital-marketing">Digital Marketing</Link></li>
            <li className={isActive("/cloud-saas") ? "current" : ""}><Link href="/cloud-saas">Cloud Based Saas</Link></li>
            <li className={isActive("/prototype-wireframing") ? "current" : ""}><Link href="/prototype-wireframing">Prototype & Wireframing</Link></li>
            <li className={isActive("/crm-management") ? "current" : ""}><Link href="/crm-management">CRM Management</Link></li>
            <li className={isActive("/project-management") ? "current" : ""}><Link href="/project-management">Project Management</Link></li>
            <li className={isActive("/digital-studio") ? "current" : ""}><Link href="/digital-studio">Digital Studio</Link></li>
            <li className={isActive("/crypto") ? "current" : ""}><Link href="/crypto">Crypto</Link></li>
            <li className={isActive("/ride-sharing") ? "current" : ""}><Link href="/ride-sharing">Ride Sharing</Link></li>
            <li className={isActive("/web-hosting") ? "current" : ""}><Link href="/web-hosting">Web Hosting</Link></li>
            <li className={isActive("/home-charity") ? "current" : ""}><Link href="/home-charity">Home Charity</Link></li>
            </ul>
      </li>

      {/* Pages Dropdown */}
      <li className={`dropdown ${isDropdownActive(["/team", "/pricing", "/testimonial", "/about", "/faq", "/error"]) ? "current" : ""}`}>
        <Link href="#">Pages</Link>
        <ul>
          {/* Team Page */}
          <li className={`dropdown ${isDropdownActive(["/team", "/team-2", "/team-3"]) ? "current" : ""}`}>
            <Link href="#">Team Page</Link>
            <ul>
              <li className={isActive("/team") ? "current" : ""}><Link href="/team">Team 01</Link></li>
              <li className={isActive("/team-2") ? "current" : ""}><Link href="/team-2">Team 02</Link></li>
              <li className={isActive("/team-3") ? "current" : ""}><Link href="/team-3">Team 03</Link></li>
            </ul>
          </li>

          {/* Pricing Page */}
          <li className={`dropdown ${isDropdownActive(["/pricing", "/pricing-2", "/pricing-3", "/pricing-4"]) ? "current" : ""}`}>
            <Link href="#">Pricing Page</Link>
            <ul>
              <li className={isActive("/pricing") ? "current" : ""}><Link href="/pricing">Pricing 01</Link></li>
              <li className={isActive("/pricing-2") ? "current" : ""}><Link href="/pricing-2">Pricing 02</Link></li>
              <li className={isActive("/pricing-3") ? "current" : ""}><Link href="/pricing-3">Pricing 03</Link></li>
              <li className={isActive("/pricing-4") ? "current" : ""}><Link href="/pricing-4">Pricing 04</Link></li>
            </ul>
          </li>

          {/* Testimonial Page */}
          <li className={`dropdown ${isDropdownActive(["/testimonial", "/testimonial-2"]) ? "current" : ""}`}>
            <Link href="#">Testimonial Page</Link>
            <ul>
              <li className={isActive("/testimonial") ? "current" : ""}><Link href="/testimonial">Testimonial 01</Link></li>
              <li className={isActive("/testimonial-2") ? "current" : ""}><Link href="/testimonial-2">Testimonial 02</Link></li>
            </ul>
          </li>

          <li className={isActive("/about") ? "current" : ""}><Link href="/about">About Us</Link></li>
          <li className={isActive("/faq") ? "current" : ""}><Link href="/faq">Faq</Link></li>
          <li className={isActive("/error") ? "current" : ""}><Link href="/error">Error Page</Link></li>
        </ul>
      </li>

      {/* Services */}
      <li className={`dropdown ${isDropdownActive(["/service", "/service-details", "/service-details-2", "/service-details-3", "/service-details-4", "/service-details-5"]) ? "current" : ""}`}>
        <Link href="#">Services</Link>
        <ul>
          <li className={isActive("/service") ? "current" : ""}><Link href="/service">Our Services</Link></li>
          <li className={isActive("/service-details") ? "current" : ""}><Link href="/service-details">Web Development</Link></li>
          <li className={isActive("/service-details-2") ? "current" : ""}><Link href="/service-details-2">Graphic Designing</Link></li>
          <li className={isActive("/service-details-3") ? "current" : ""}><Link href="/service-details-3">Digital Marketing</Link></li>
          <li className={isActive("/service-details-4") ? "current" : ""}><Link href="/service-details-4">Customer Support</Link></li>
          <li className={isActive("/service-details-5") ? "current" : ""}><Link href="/service-details-5">SEO Optimization</Link></li>
        </ul>
      </li>

      {/* Portfolio */}
      <li className={`dropdown ${isDropdownActive(["/portfolio", "/portfolio-2", "/portfolio-3", "/portfolio-details"]) ? "current" : ""}`}>
        <Link href="#">Portfolio</Link>
        <ul>
          <li className={isActive("/portfolio") ? "current" : ""}><Link href="/portfolio">Portfolio 01</Link></li>
          <li className={isActive("/portfolio-2") ? "current" : ""}><Link href="/portfolio-2">Portfolio 02</Link></li>
          <li className={isActive("/portfolio-3") ? "current" : ""}><Link href="/portfolio-3">Portfolio 03</Link></li>
          <li className={isActive("/portfolio-details") ? "current" : ""}><Link href="/portfolio-details">Portfolio Details</Link></li>
        </ul>
      </li>

      {/* Latest News */}
      <li className={`dropdown ${isDropdownActive(["/blog", "/blog-details"]) ? "current" : ""}`}>
        <Link href="#">Latest News</Link>
        <ul>
          <li className={isActive("/blog") ? "current" : ""}><Link href="/blog">Latest News</Link></li>
          <li className={isActive("/blog-single") ? "current" : ""}><Link href="/blog-single">News Details</Link></li>
        </ul>
      </li>

      {/* Contact */}
      <li className={isActive("/contact") ? "current" : ""}><Link href="/contact">Contact</Link></li>

    </ul>
  );
}
