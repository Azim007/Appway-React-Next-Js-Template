
import Image from "next/image";

export default function Banner() {
  return (
    <section className="banner-style-13">
      {/* Decorative Shapes */}
      <div
        className="image-shap wow slideInLeft"
        data-wow-delay="00ms"
        data-wow-duration="1500ms"
        style={{ backgroundImage: "url(/assets/images/icons/shap-9.png)" }}
      ></div>

      <div className="anim-icons">
        <div className="icon icon-1"></div>
        <div className="icon icon-2"></div>
      </div>

      {/* Background Layer */}
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/banner-bg-5.png)" }}
      ></div>

      <div className="container">
        <div className="row align-items-center">
          {/* Content Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 content-column">
            <div className="content-box">
              <h1>
                Close more deals with the world&apos;s favorite <br />
                <span>CRM</span>
              </h1>
              <div className="text">
                Appway CRM helps you engage with leads and customers, get insights about your business, build a scalable sales process, and grow your business faster
              </div>

              <div className="mail-box">
                <form action="/crm-management" method="post">
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter Your Email"
                      required
                    />
                    <button type="submit">Start Today</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-6 col-md-12 col-sm-12 image-column">
            <div className="image-box">
              <figure
                className="image clearfix wow slideInLeft"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <Image
                  src="/assets/images/resource/illustration-20.png"
                  alt="Banner Illustration"
                  width={660} // adjust width as needed
                  height={714} // adjust height as needed
                  style={{ objectFit: "contain" }}
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
