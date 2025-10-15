"use client";
import { useState } from "react";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";

export default function Faq_Page() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I repair an item?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "Where can I find instructions on how to use my watch?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "Is there a warranty on my item?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "Where to look at your rates?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "On the other hand the strengthening?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "And development of the structure?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "Largely determines the creation?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
    {
      question: "Substantial financial?",
      answer:
        "Why I say old chap that is spiffing pukka, bamboozled wind up bugger buggered zonked hanky panky...",
    },
  ];

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Pricing 04">
      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="row">
          <div className="col-lg-4 col-md-12 col-sm-12 sidebar-column">
              <div className="faq-sidebar">
                  <h3>Quick Navigation</h3>
                  <div className="online-purchase"><Link href="/faq">Purchasing Online</Link></div>
                  <ul className="list-item">
                      <li><Link href="/faq">Returns</Link></li>
                      <li><Link href="/faq">Pricing & Support</Link></li>
                      <li><Link href="/faq">Care & Repair</Link></li>
                  </ul>
              </div>
          </div>
            <div className="col-lg-8 col-md-12 col-sm-12 content-column">
              <div className="faq-content">
                <div className="sec-title">
                  <h2>How To Purchase</h2>
                </div>
                <ul className="accordion-box">
                  {faqs.map((faq, index) => (
                    <li
                      key={index}
                      className={`accordion block ${
                        activeIndex === index ? "active-block" : ""
                      }`}
                    >
                      <div
                        className={`acc-btn ${
                          activeIndex === index ? "active" : ""
                        }`}
                        onClick={() => toggleFAQ(index)}
                      >
                        <div className="icon-outer">
                          <i
                            className={`fas ${
                              activeIndex === index ? "fa-minus" : "fa-plus"
                            }`}
                          ></i>
                        </div>
                        <h4>{faq.question}</h4>
                      </div>
                      <div
                        className={`acc-content ${
                          activeIndex === index ? "current" : ""
                        }`}
                        style={{
                          display: activeIndex === index ? "block" : "none",
                        }}
                      >
                        <div className="content">
                          <div className="text">{faq.answer}</div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="question-section">
          <div className="image-layer" style={{ backgroundImage: "url(assets/images/icons/layer-image-8.png)" }}></div>
          <div className="container">
              <div className="row">
                  <div className="col-lg-10 col-md-12 col-sm-12 offset-lg-1 inner-column">
                      <div className="sec-title center">
                          <h2>Tell Us Any Question</h2>
                          <p>We provide best service for our customer check the list now.</p>
                      </div>
                      <div className="question-form">
                          <form action="/faq" method="post">
                              <div className="row">
                                  <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                      <input type="text" name="name" placeholder="First Name" required />
                                  </div>
                                  <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                      <input type="email" name="email" placeholder="Email Address" required />
                                  </div>
                                  <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                      <input type="text" name="subject" placeholder="Subject" required />
                                  </div>
                                  <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                      <textarea name="message" placeholder="Massage Now"></textarea>
                                  </div>
                                  <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn centred">
                                      <button type="submit" className="theme-btn-two">Submit Now</button>
                                  </div>
                              </div>
                          </form>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      <Subscribe />
      <Clients />
    </Layout>
  );
}
