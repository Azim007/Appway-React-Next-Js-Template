"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Feature() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Collect all lightbox images in one array
  const slides = [
    { src: "/assets/images/resource/dashbord-5.jpg" },
    { src: "/assets/images/resource/dashbord-6.jpg" },
    { src: "/assets/images/resource/dashbord-7.jpg" },
    { src: "/assets/images/resource/dashbord-8.jpg" },
    { src: "/assets/images/resource/dashbord-9.jpg" },
  ];

  return (
    <section className="feature-style-four">
      <div className="container">
        <div className="inner-container">
          
          {/* Inner Box 1 */}
          <div className="inner-box">
            <div className="row">
              <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                <div id="content_block_07">
                  <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                    <h3>Messaging</h3>
                    <div className="sec-title"><h2>Look and feel matters</h2></div>
                    <div className="text">
                      Replace robo-emails and ticket numbers with emails that were clearly sent by a real person.
                    </div>
                    <div className="btn-box">
                      <Link href="/e-commerce" className="theme-btn">
                        Learn More<i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                <div id="image_block_06">
                  <div className="image-box">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/image-shap-3.png)" }}></div>
                    <figure className="image wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                      <div onClick={() => { setIndex(0); setOpen(true); }} className="cursor-pointer">
                        <Image src="/assets/images/resource/dashbord-5.jpg" alt="Dashboard 5" width={670} height={575} />
                      </div>
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inner Box 2 */}
          <div className="inner-box">
            <div className="row">
              {/* Image */}
              <div className="col-lg-7 col-md-12 col-sm-12 image-column">
                <div id="image_block_07">
                  <div className="image-box">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/icons/image-shap-4.png)" }}></div>
                    <figure className="image clearfix wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                      <div onClick={() => { setIndex(1); setOpen(true); }} className="cursor-pointer">
                        <Image src="/assets/images/resource/dashbord-6.jpg" alt="Dashboard 6" width={734} height={559} />
                      </div>
                    </figure>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                <div id="content_block_08">
                  <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                    <h3>Docs</h3>
                    <div className="sec-title"><h2>Make impressive help docs in minutes</h2></div>
                    <div className="text">
                      Anyone on your team can build out articles that answer common customer questions.
                    </div>
                    <div className="btn-box">
                      <Link href="/e-commerce" className="theme-btn">
                        Learn More<i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                    <figure className="image">
                      <Image src="/assets/images/resource/illustration-2.png" alt="Illustration 2" width={368} height={216} />
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inner Box 3 */}
          <div className="inner-box">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12 left-column">
                <div id="content_block_09">
                  <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                    <h3>Chat</h3>
                    <div className="sec-title"><h2>Connect with customers</h2></div>
                    <div className="text">
                      Beacon is your all-in-one customer companion, making help docs, messaging, and chat available.
                    </div>
                    <div className="btn-box">
                      <Link href="/e-commerce" className="theme-btn">
                        Learn More<i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>

                <div id="image_block_08">
                  <div className="image-box">
                    <figure className="image wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                      <div onClick={() => { setIndex(2); setOpen(true); }} className="cursor-pointer">
                        <Image src="/assets/images/resource/dashbord-7.jpg" alt="Dashboard 7" width={370} height={634} />
                      </div>
                    </figure>
                    <div className="image-content">
                      <h3><Link href="/e-commerce">Give customers a choice</Link></h3>
                      <div className="text">
                        When chat is available, customers can reach out using the channel that works best.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 col-md-12 col-sm-12 right-column">
                <div id="image_block_09">
                  <div className="image-box">
                    <figure className="image wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                      <div onClick={() => { setIndex(3); setOpen(true); }} className="cursor-pointer">
                        <Image src="/assets/images/resource/dashbord-8.jpg" alt="Dashboard 8" width={370} height={635} />
                      </div>
                    </figure>
                    <div className="image-content">
                      <h3><Link href="/e-commerce">A chatbot that helps</Link></h3>
                      <div className="text">Help Bot won&apos;t waste time. It connects you with a real person.</div>
                    </div>
                  </div>
                  <figure className="lower-image wow slideInRight" data-wow-delay="00ms" data-wow-duration="1500ms">
                    <Image src="/assets/images/resource/illustration-3.png" alt="Illustration 3" width={371} height={393} />
                  </figure>
                </div>
              </div>
            </div>
          </div>

          {/* Inner Box 4 */}
          <div className="inner-box">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12 image-column">
                <div id="image_block_10">
                  <div className="image-box">
                    <figure className="image clearfix wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms">
                      <div onClick={() => { setIndex(4); setOpen(true); }} className="cursor-pointer">
                        <Image src="/assets/images/resource/dashbord-9.jpg" alt="Dashboard 9" width={727} height={503} />
                      </div>
                    </figure>
                  </div>
                </div>
              </div>

              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <div id="content_block_10">
                  <div className="content-box wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                    <h3>Reporting</h3>
                    <div className="sec-title"><h2>Look smarter in meetings</h2></div>
                    <div className="text">
                      Intuitive, built-in reports make for valuable “aha” moments with your team.
                    </div>
                    <div className="btn-box">
                      <Link href="/e-commerce" className="theme-btn">
                        Learn More<i className="fas fa-angle-right"></i>
                      </Link>
                    </div>
                    <figure className="image">
                      <Image src="/assets/images/resource/illustration-4.png" alt="Illustration 4" width={170} height={185} />
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={open}
        index={index}
        close={() => setOpen(false)}
        slides={slides}
      />
    </section>
  );
}
