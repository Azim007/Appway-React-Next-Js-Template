"use client";

import { useState } from "react";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Whereyou() {
  const [activeTab, setActiveTab] = useState<"bike" | "car">("bike");

  return (
    <section className="whereyou-section">
      {/* Background */}
      <div
        className="bg-layer"
        style={{ backgroundImage: "url(/assets/images/icons/pattern-33.png)" }}
      ></div>

      {/* Animated Icon */}
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image
            src="/assets/images/icons/car-1.png"
            alt="Car Icon"
            width={162}
            height={51}
          />
        </div>
      </div>

      <div className="container">
        {/* Title */}
        <div className="sec-title center">
          <h2>Where to You?</h2>
          <p>
            How much does GoDrive cost in your city? Calculate a fare estimate
            for your next trip. Simply enter a pickup location and destination
            to get started.
          </p>
        </div>

        <div className="row align-items-center">
          {/* Tabs Section */}
          <div className="col-lg-5 col-md-12 col-sm-12 content-column">
            <div id="content_block_43">
                <div className="content-box">
                    <div className="tabs-box">
                        {/* Tab Buttons */}
                        <div className="tab-btn-box">
                        <ul className="tab-btns tab-buttons clearfix">
                            <li
                            className={`tab-btn ${activeTab === "bike" ? "active-btn" : ""}`}
                            onClick={() => setActiveTab("bike")}
                            >
                            <i className="fas fa-motorcycle"></i>
                            </li>
                            <li
                            className={`tab-btn ${activeTab === "car" ? "active-btn" : ""}`}
                            onClick={() => setActiveTab("car")}
                            >
                            <i className="fas fa-car"></i>
                            </li>
                        </ul>
                        </div>

                        {/* Tab Contents */}
                        <div className="tabs-content">
                        {activeTab === "bike" && (
                            <div className="tab active-tab">
                            <form action="/ride-sharing" method="post" className="estimate-form">
                                <div className="form-group">
                                <i className="far fa-map"></i>
                                <input
                                    type="text"
                                    name="pickup_location"
                                    placeholder="Enter Your Pickup Location"
                                />
                                </div>
                                <div className="form-group">
                                <i className="far fa-map"></i>
                                <input
                                    type="text"
                                    name="drop_location"
                                    placeholder="Enter Your Drop-off Location"
                                />
                                </div>
                                <div className="btn-box">
                                <button type="submit">
                                    Get Estimate <i className="fas fa-angle-right"></i>
                                </button>
                                </div>
                            </form>
                            </div>
                        )}

                        {activeTab === "car" && (
                            <div className="tab active-tab">
                            <form action="/ride-sharing" method="post" className="estimate-form">
                                <div className="form-group">
                                <i className="far fa-map"></i>
                                <input
                                    type="text"
                                    name="pickup_location"
                                    placeholder="Enter Your Pickup Location Two"
                                />
                                </div>
                                <div className="form-group">
                                <i className="far fa-map"></i>
                                <input
                                    type="text"
                                    name="drop_location"
                                    placeholder="Enter Your Drop-off Location Two"
                                />
                                </div>
                                <div className="btn-box">
                                <button type="submit">
                                    Get Estimate <i className="fas fa-angle-right"></i>
                                </button>
                                </div>
                            </form>
                            </div>
                        )}
                        </div>
                    </div>
                    </div>
            </div>
          </div>

          {/* Image Section */}
          <div className="col-lg-7 col-md-12 col-sm-12 image-column">
            <div id="image_block_40">
                <div className="image-box wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                <Tilt>
                    <figure className="image clearfix">
                    <Image
                        src="/assets/images/resource/illustration-35.png"
                        alt="Ride Illustration"
                        width={731}
                        height={628}
                    />
                    </figure>
                </Tilt>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
