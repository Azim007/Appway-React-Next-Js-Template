
import Link from "next/link";
import Image from "next/image";
import ModalVideo from "../../../components/elements/VideoPopup";

export default function Banner() {

  return (
    <section
      className="banner-style-four"
      style={{ backgroundImage: "url(/assets/images/icons/banner-bg-3.png)" }}
    >
      {/* Pattern background */}
      <div
        className="pattern-bg"
        style={{ backgroundImage: "url(/assets/images/icons/pattern-5.png)" }}
      ></div>

      {/* Animated icons */}
      <div className="anim-icons">
        <div className="icon icon-1">
          <Image src="/assets/images/icons/anim-icon-1.png" alt="anim1" width={33} height={33} />
        </div>
        <div className="icon icon-2 rotate-me">
          <Image src="/assets/images/icons/anim-icon-2.png" alt="anim2" width={40} height={40} />
        </div>
        <div className="icon icon-3 rotate-me">
          <Image src="/assets/images/icons/anim-icon-3.png" alt="anim3" width={45} height={45} />
        </div>
      </div>

      <div className="container">
        <div className="row">
          {/* Left content */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div
              className="content-box">
              <h1>Hassle-free Invoicing software</h1>
              <div className="text">
                Invoice is web-based invoicing software that helps you craft invoices, 
                automatically send payment reminders & get paid faster online.
              </div>
              <div className="btn-box">
                <Link href="/account-billing" className="link-btn">
                  Access Invoice <i className="fas fa-angle-double-right"></i>
                </Link>
                <Link
                  href="/account-billing" className="video-btn">
                  Overview Video <ModalVideo />
                </Link>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="col-lg-6 col-md-12 col-sm-12 image-column">
            <div className="image-box">
              <div
                className="layer-bg"
                style={{ backgroundImage: "url(/assets/images/icons/leaf-1.png)" }}
              ></div>
              <figure className="image clearfix float-bob-y">
                <Image
                  src="/assets/images/resource/illustration-6.png"
                  alt="Illustration"
                  width={609}
                  height={552}
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
