"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Process() {
  const [activeTab, setActiveTab] = useState("tab-1");

  const tabs = [
    {
      id: "tab-1",
      title: "Design & Wireframe",
      heading: "Visualize Your Concept",
      text: [
        "Envision, test and validate your ideas with quick wireframes and detailed mockups.",
        "Explore and iterate as your team builds momentum - moving seamlessly from lo-fi to hi-fi as your project evolves.",
      ],
      img: "/assets/images/resource/screen-4.png",
    },
    {
      id: "tab-2",
      title: "Prototype",
      heading: "Visualize Your Concept",
      text: [
        "Envision, test and validate your ideas with quick wireframes and detailed mockups.",
        "Explore and iterate as your team builds momentum - moving seamlessly from lo-fi to hi-fi as your project evolves.",
      ],
      img: "/assets/images/resource/screen-4.png",
    },
    {
      id: "tab-3",
      title: "Handoff",
      heading: "Visualize Your Concept",
      text: [
        "Envision, test and validate your ideas with quick wireframes and detailed mockups.",
        "Explore and iterate as your team builds momentum - moving seamlessly from lo-fi to hi-fi as your project evolves.",
      ],
      img: "/assets/images/resource/screen-4.png",
    },
    {
      id: "tab-4",
      title: "Collaboration",
      heading: "Visualize Your Concept",
      text: [
        "Envision, test and validate your ideas with quick wireframes and detailed mockups.",
        "Explore and iterate as your team builds momentum - moving seamlessly from lo-fi to hi-fi as your project evolves.",
      ],
      img: "/assets/images/resource/screen-4.png",
    },
  ];

  return (
    <section className="designe-process-two">
      <div className="container">
        <div className="sec-title center">
          <h2>Your design process, in one place</h2>
          <p>
            Wireframe, design and prototype fast with our intuitive design and prototyping
            tools. Instantly generate design specs and connect integrations that power up
            your workflow. From low to high-fidelity, Appway supports you every step of
            the way.
          </p>
        </div>

        <div className="tabs-box">
          {/* Tab Buttons */}
          <div className="tab-btn-box centred">
            <ul className="tab-btns tab-buttons clearfix">
              {tabs.map((tab) => (
                <li
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? "active-btn" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Tab Content */}
          <div className="tabs-content">
            {tabs.map((tab) =>
              activeTab === tab.id ? (
                <div key={tab.id} className="tab active-tab" id={tab.id}>
                  <div className="row align-items-center">
                    {/* Left Content */}
                    <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                      <div className="content-box">
                        <h3>{tab.heading}</h3>
                        <div className="text">
                          {tab.text.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>
                        <div className="btn-box">
                          <Link href="/prototype-wireframing" className="theme-btn-two">
                            Read More
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Right Image */}
                    <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                      <div className="image-box">
                        <figure className="image animated slideInRight">
                          <Image
                            src={tab.img}
                            alt={tab.title}
                            width={587}
                            height={642}
                            priority
                          />
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
