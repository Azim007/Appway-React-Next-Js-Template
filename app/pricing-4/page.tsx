"use client";
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Pricing from "@/components/sections/home4/Pricing";

export default function Pricing_Page_Four() {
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
      <Pricing />

      {/* FAQ Section */}
      <section className="faq-section pricing-page-4">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 col-md-12 col-sm-12 content-column">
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

      <Subscribe />
      <Clients />
    </Layout>
  );
}
