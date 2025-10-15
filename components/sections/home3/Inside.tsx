import Link from "next/link";
import Image from "next/image";
import Tilt from "../../../components/elements/Tilt";

export default function Inside() {
  return (
    <section className="inside-software">
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/layer-image-2.png)" }}
      ></div>

      <div className="container">
        <div className="row">
          {/* Left Content Column */}
          <div className="col-lg-5 col-md-12 col-sm-12 content-column">
            <div id="content_block_13">
              <div className="content-box">
                <div className="sec-title">
                  <h2>What&apos;s Inside of The Software?</h2>
                </div>
                <div className="text">
                  Comprehensive SEO involves keyword research and rank tracking,
                  on-site optimizations, backlink analysis, and link building.
                  The four tools inside SEO PowerSuite.
                </div>

                <div className="btn-box">
                  <Link href="/seo" className="theme-btn">
                    See More <i className="fas fa-angle-right"></i>
                  </Link>
                </div>

                <Tilt className="image-box">
                  <figure className="image">
                    <Image
                      src="/assets/images/resource/illustration-5.png"
                      alt="Software Illustration"
                      width={460}
                      height={364}
                    />
                  </figure>
                </Tilt>
              </div>
            </div>
          </div>

          {/* Right Feature Column */}
          <div className="col-lg-7 col-md-12 col-sm-12 inner-column">
            <div id="content_block_14">
              <div className="inner-content">
                <div className="row">
                  {/* Left Features */}
                  <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <Tilt className="feature-block-one">
                      <div className="inner-box">
                        <div className="hover-content"></div>
                        <div className="icon-box">
                          <i className="flaticon-profit"></i>
                        </div>
                        <h5>
                          <Link href="/seo">Rank Tracker</Link>
                        </h5>
                        <div className="text">
                          Keyword research & ranking to ensure every step of
                          your SEO campaign is taken care of.
                        </div>
                      </div>
                    </Tilt>

                    <Tilt className="feature-block-one">
                      <div className="inner-box">
                        <div className="hover-content"></div>
                        <div className="icon-box">
                          <i className="flaticon-search"></i>
                        </div>
                        <h5>
                          <Link href="/seo">SEO Spyglass</Link>
                        </h5>
                        <div className="text">
                          Analyze competitor backlinks and improve your SEO
                          strategy with insights.
                        </div>
                      </div>
                    </Tilt>
                  </div>

                  {/* Right Features */}
                  <div className="col-lg-6 col-md-6 col-sm-12 single-column">
                    <Tilt className="feature-block-one">
                      <div className="inner-box">
                        <div className="hover-content"></div>
                        <div className="icon-box">
                          <i className="flaticon-check-box"></i>
                        </div>
                        <h5>
                          <Link href="/seo">Website Auditor</Link>
                        </h5>
                        <div className="text">
                          Audit your site structure, fix errors, and optimize
                          for higher search engine rankings.
                        </div>
                      </div>
                    </Tilt>

                    <Tilt className="feature-block-one">
                      <div className="inner-box">
                        <div className="hover-content"></div>
                        <div className="icon-box">
                          <i className="flaticon-atom"></i>
                        </div>
                        <h5>
                          <Link href="/seo">Link Assistant</Link>
                        </h5>
                        <div className="text">
                          Manage outreach and build high-quality backlinks
                          efficiently.
                        </div>
                      </div>
                    </Tilt>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Right Column */}
        </div>
      </div>
    </section>
  );
}
