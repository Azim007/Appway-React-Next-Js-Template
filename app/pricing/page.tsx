"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";

export default function Pricing_Page() {
  const [activeTab, setActiveTab] = useState("monthly");

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Pricing 01">
      <section className="pricing-section pricing-page centred">
        <div className="container">
          <div className="sec-title center">
            <h2>Our Best Price Plan</h2>
            <p>
              We provide best price plan for our customer check the list now
              <br />
              and select plan now.
            </p>
          </div>

          {/* Tabs */}
          <div className="tabs-box">
            {/* Tab Content */}
            <div className="tabs-content">
              {activeTab === "monthly" && (
                <div className="tab active-tab" id="tab-1">
                  <div className="row">
                    {/* Basic */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-1.png"
                              alt="Basic"
                              width={165}
                              height={175}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">Basic</h3>
                            <h2 className="price">
                              05.00<span>/Mo</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Premium */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-2.png"
                              alt="Premium"
                              width={139}
                              height={174}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">Premium</h3>
                            <h2 className="price">
                              25.00<span>/Mo</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                              <li>Phone Support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Professional */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-3.png"
                              alt="Professional"
                              width={166}
                              height={173}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">PROFESSIONAL</h3>
                            <h2 className="price">
                              50.00<span>/Mo</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                              <li>Phone Support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "yearly" && (
                <div className="tab active-tab" id="tab-2">
                  <div className="row">
                    {/* Basic */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-1.png"
                              alt="Basic"
                              width={165}
                              height={175}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">Basic</h3>
                            <h2 className="price">
                              30.00<span>/Yr</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Premium */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-2.png"
                              alt="Premium"
                              width={165}
                              height={175}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">Premium</h3>
                            <h2 className="price">
                              60.00<span>/Yr</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                              <li>Phone Support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Professional */}
                    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
                      <div className="pricing-block-one">
                        <div className="pricing-table">
                          <figure className="image">
                            <Image
                              src="/assets/images/icons/price-icon-3.png"
                              alt="Professional"
                              width={166}
                              height={173}
                            />
                          </figure>
                          <div className="table-header">
                            <h3 className="title">PROFESSIONAL</h3>
                            <h2 className="price">
                              99.00<span>/Yr</span>
                            </h2>
                          </div>
                          <div className="table-content">
                            <ul>
                              <li>One User</li>
                              <li>Ui elements 1000</li>
                              <li>E-mail support</li>
                              <li>Phone Support</li>
                            </ul>
                          </div>
                          <div className="table-footer">
                            <Link href="/pricing" className="theme-btn-two">
                              Purchase
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Tab Buttons */}
            <div className="tab-btn-box">
              <ul className="tab-btns tab-buttons clearfix">
                <li
                  className={`tab-btn ${activeTab === "monthly" ? "active-btn" : ""}`}
                  onClick={() => setActiveTab("monthly")}
                >
                  Monthly
                </li>
                <li
                  className={`tab-btn ${activeTab === "yearly" ? "active-btn" : ""}`}
                  onClick={() => setActiveTab("yearly")}
                >
                  Yearly
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Subscribe />
      <Clients />
    </Layout>
  );
}
