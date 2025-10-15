import Link from "next/link";
import Image from "next/image";
import Tilt from "../../elements/Tilt";

export default function Banner() {
  return (
    <section className="banner-style-ten">
      {/* Background Layer */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/banner-bg-9.png)" }}
      ></div>

      <div className="container">
        <div className="row align-items-center">
          {/* Content Column */}
          <div className="col-lg-5 col-md-12 col-sm-12 content-column">
            <div className="content-box">
              <h5>Digital Marketing</h5>
              <h1>Know Your Business Find Better Solutions</h1>
              <div className="text">
                We help our clients discover, build and grow exceptional
                data-driven websites
              </div>
              <div className="btn-box">
                <Link href="/digital-marketing" className="theme-btn-two">
                  Get Started
                </Link>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-7 col-md-12 col-sm-12 image-column">
            <Tilt className="image-box">
              <figure className="image-1 clearfix">
                <Image
                  src="/assets/images/resource/illustration-15.png"
                  alt="Illustration"
                  width={719}
                  height={591}
                  priority
                />
              </figure>
              <figure className="image-2 float-bob-y">
                <Image
                  src="/assets/images/resource/men-2.png"
                  alt="Men Illustration"
                  width={521}
                  height={425}
                />
              </figure>
              <figure className="image-3">
                <Image
                  src="/assets/images/icons/icon-19.png"
                  alt="Icon 19"
                  width={44}
                  height={68}
                />
              </figure>
              <figure className="image-4">
                <Image
                  src="/assets/images/icons/icon-20.png"
                  alt="Icon 20"
                  width={44}
                  height={67}
                />
              </figure>
              <figure className="image-5">
                <Image
                  src="/assets/images/icons/icon-21.png"
                  alt="Icon 21"
                  width={59}
                  height={68}
                />
              </figure>
              <figure className="image-6">
                <Image
                  src="/assets/images/icons/icon-22.png"
                  alt="Icon 22"
                  width={45}
                  height={68}
                />
              </figure>
            </Tilt>
          </div>
        </div>
      </div>
    </section>
  );
}
