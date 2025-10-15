
import Link from "next/link";
import Image from "next/image";

export default function Download() {
  return (
    <section className="download-section">
      {/* Background shape */}
      <div
        className="bg-layer wow slideInLeft animated"
        style={{ backgroundImage: "url(/assets/images/icons/shap-3.png)" }}
      ></div>

      <div className="container">
        <div className="row">
          {/* Content */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div id="content_block_05">
              <div
                className="content-box wow fadeInUp"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="sec-title">
                  <h2>Get The App Now!</h2>
                </div>
                <div className="text">
                  Have you ever heard the expression,
                  <br />
                  “Do not count your chickens before they hatch?” Maybe an older,
                  wiser individual
                </div>

                {/* Download Buttons */}
                <div className="download-btn">
                  <Link href="/" className="app-store-btn">
                    <i className="fab fa-apple"></i>
                    <span>Download on the</span>
                    App Store
                  </Link>

                  <Link href="/" className="google-play-btn">
                    <i className="fab fa-android"></i>
                    <span>Get on it</span>
                    Google Play
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="col-lg-6 col-md-12 col-sm-12 image-column">
            <div id="iamge_block_04">
              <div className="image-box">
                <figure
                  className="image image-1 wow slideInUp"
                  data-wow-delay="300ms"
                  data-wow-duration="1500ms"
                >
                  <Image
                    src="/assets/images/resource/phone-4.png"
                    alt="Phone 4"
                    width={357}
                    height={595}
                  />
                </figure>
                <figure
                  className="image image-2 wow slideInUp"
                  data-wow-delay="600ms"
                  data-wow-duration="1500ms"
                >
                  <Image
                    src="/assets/images/resource/phone-5.png"
                    alt="Phone 5"
                    width={533}
                    height={497}
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
