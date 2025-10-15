
import Link from "next/link";

export default function Service() {
  return (
    <section className="service-style-two centred">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <h2>Our Service</h2>
          <p>Get everything you&apos;ll ever need to manage your paperwork.</p>
        </div>

        {/* Inner Content */}
        <div className="inner-content">
          <div className="row">
            {/* Service Item 1 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInLeft animated"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-bill"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Quick Invoicing</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
                  </div>
                </div>
              </div>
            </div>

            {/* Service Item 2 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-search-1"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Easy Time Tracking</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
                  </div>
                </div>
              </div>
            </div>

            {/* Service Item 3 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInRight animated"
                data-wow-delay="00ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-payment"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Online Payments</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
                  </div>
                </div>
              </div>
            </div>

            {/* Service Item 4 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInLeft animated"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-reminder"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Automated Reminders</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
                  </div>
                </div>
              </div>
            </div>

            {/* Service Item 5 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInUp animated"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-wallet"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Expense Management</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
                  </div>
                </div>
              </div>
            </div>

            {/* Service Item 6 */}
            <div className="col-lg-4 col-md-6 col-sm-12 service-block">
              <div
                className="service-block-two wow fadeInRight animated"
                data-wow-delay="300ms"
                data-wow-duration="1500ms"
              >
                <div className="inner-box">
                  <div className="icon-box">
                    <i className="flaticon-data"></i>
                  </div>
                  <h4>
                    <Link href="/account-billing">Insightful Reports</Link>
                  </h4>
                  <div className="text">
                    Solution is an easy to use tool all very easy! eCommerce. With
                    the help of our system you can present.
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
