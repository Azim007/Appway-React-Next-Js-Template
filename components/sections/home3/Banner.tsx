import Link from "next/link";
import Image from "next/image";
import ModalVideo from "../../../components/elements/VideoPopup";

export default function Banner() {
  return (
    <section className="banner-style-three">
      {/* Background image */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/banner-bg-2.png)" }}
      ></div>

      <div className="container">
        <div className="row">
          {/* Content Column */}
          <div className="col-lg-5 col-md-12 col-sm-12 content-column">
            <div className="content-box">
              <div className="top-text">One Platform. All Of SEO.</div>
              <h1>
                Improve your website&apos;s{" "}
                <span>search engine rankings.</span>
              </h1>
              <div className="text">
                Solution is an easy to use tool for SEO. With the help of our
                system you can present your website. It is all very easy!
              </div>
              <div className="video-box">
                <Link
                  href="/seo">
                  Watch About Video <ModalVideo />
                </Link>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-7 col-md-12 col-sm-12 image-column">
            <div className="image-box">
              <figure
                className="image image-1 clearfix wow fadeInUp"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <Image
                  src="/assets/images/resource/laptop-1.png"
                  alt="Laptop"
                  width={847}
                  height={584}
                  priority
                />
              </figure>

              <figure
                className="image image-2 wow slideInRight"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <Image
                  src="/assets/images/resource/dashbord-10.jpg"
                  alt="Dashboard 10"
                  width={312}
                  height={220}
                />
              </figure>

              <figure
                className="image image-3 wow slideInLeft"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <Image
                  src="/assets/images/resource/dashbord-11.jpg"
                  alt="Dashboard 11"
                  width={286}
                  height={82}
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
