
import Link from "next/link";
import Image from "next/image";

export default function Feature() {
  return (
    <section className="feature-style-six">
      <div className="container">
        {/* First Block */}
        <div className="inner-box">
          <div className="row align-items-center">
            {/* Content */}
            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div id="content_block_15">
                <div
                  className="content-box wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="sec-title">
                    <h2>The simplest way to create and send invoices</h2>
                  </div>
                  <div className="text">
                    Get everything you&apos;ll ever need to manage your paperwork.
                    There are many variations of passages of Lorem Ipsum
                    available, but the majority have suffered alteration in some
                    form, by injected you are going.
                  </div>
                  <div className="btn-box">
                    <Link href="/account-billing" className="theme-btn">
                      Learn More <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="col-lg-7 col-md-12 col-sm-12 image-column">
              <div id="image_block_14">
                <div className="image-box">
                  <div
                    className="bg-layer"
                    style={{ backgroundImage: "url(/assets/images/icons/image-shap-5.png)" }}
                  ></div>
                  <figure
                    className="image image-1 clearfix wow slideInRight animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/tab-1.png"
                      alt="Tab"
                      width={775}
                      height={551}
                    />
                  </figure>
                  <figure
                    className="image image-2 wow slideInUp animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/phone-6.png"
                      alt="Phone"
                      width={234}
                      height={431}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Second Block */}
        <div className="inner-box">
          <div className="row align-items-center">
            {/* Image */}
            <div className="col-lg-7 col-md-12 col-sm-12 image-column">
              <div id="image_block_15">
                <div className="image-box">
                  <figure
                    className="image clearfix wow slideInLeft animated"
                    data-wow-delay="00ms"
                    data-wow-duration="1500ms"
                  >
                    <Image
                      src="/assets/images/resource/screen-1.png"
                      alt="Screen"
                      width={876}
                      height={597}
                    />
                  </figure>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="col-lg-5 col-md-12 col-sm-12 content-column">
              <div id="content_block_15">
                <div
                  className="content-box wow fadeInUp animated"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <div className="sec-title">
                    <h2>How we help our clients measure social</h2>
                  </div>
                  <div className="text">
                    Get everything you&apos;ll ever need to manage your paperwork.
                    There are many variations of passages of Lorem Ipsum
                    available, but the majority have suffered alteration in some
                    form, by injected you are going.
                  </div>
                  <div className="btn-box">
                    <Link href="/account-billing" className="theme-btn">
                      Learn More <i className="fas fa-angle-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </section>
  );
}
