import Link from "next/link";

export default function Service() {
  return (
    <section className="service-section">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <div className="icon-box">
            <i className="flaticon-shopping-1"></i>
          </div>
          <h2>
            Appway empowers customer-centric businesses with tools that make
            every interaction more human and helpful.
          </h2>
        </div>

        {/* Service Blocks */}
        <div className="row">
          {/* Analytics */}
          <div className="col-lg-4 col-md-6 col-sm-12 service-block">
            <div
              className="service-block-one wow flipInY animated"
              data-wow-delay="00ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <div
                  className="bg-layer"
                  style={{
                    backgroundImage: "url(/assets/images/icons/shap-5.png)",
                  }}
                ></div>
                <div className="icon-box">
                  <i className="flaticon-smartphone-1"></i>
                </div>
                <h3>
                  <Link href="/e-commerce">Analytics</Link>
                </h3>
                <div className="text">
                  Appway is an easy to use tool all very easy! e - Commerce.
                  With the help of our system you can present.
                </div>
              </div>
            </div>
          </div>

          {/* Ecommerce */}
          <div className="col-lg-4 col-md-6 col-sm-12 service-block">
            <div
              className="service-block-one wow flipInY animated"
              data-wow-delay="300ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <div
                  className="bg-layer"
                  style={{
                    backgroundImage: "url(/assets/images/icons/shap-5.png)",
                  }}
                ></div>
                <div className="icon-box">
                  <i className="flaticon-shopping"></i>
                </div>
                <h3>
                  <Link href="/e-commerce">Ecommerce</Link>
                </h3>
                <div className="text">
                  Appway is an easy to use tool all very easy! e - Commerce.
                  With the help of our system you can present.
                </div>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="col-lg-4 col-md-6 col-sm-12 service-block">
            <div
              className="service-block-one wow flipInY animated"
              data-wow-delay="600ms"
              data-wow-duration="1500ms"
            >
              <div className="inner-box">
                <div
                  className="bg-layer"
                  style={{
                    backgroundImage: "url(/assets/images/icons/shap-5.png)",
                  }}
                ></div>
                <div className="icon-box">
                  <i className="flaticon-wallet"></i>
                </div>
                <h3>
                  <Link href="/e-commerce">Payment</Link>
                </h3>
                <div className="text">
                  Appway is an easy to use tool all very easy! e - Commerce.
                  With the help of our system you can present.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
