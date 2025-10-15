import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      id: 1,
      title: "Standard",
      text: "on the other hand",
      price: 100,
      features: ["Free Customer Support", "Free installation", "Free Back-up", "-", "-"],
      delay: "0ms",
    },
    {
      id: 2,
      title: "Business",
      text: "on the other hand",
      price: 200,
      features: ["Free Customer Support", "Free installation", "Free Back-up", "-", "-"],
      delay: "300ms",
    },
    {
      id: 3,
      title: "Executive",
      text: "on the other hand",
      price: 500,
      features: ["Free Customer Support", "Free installation", "Free Back-up", "-", "-"],
      delay: "600ms",
    },
  ];

  return (
    <section className="pricing-style-two centred">
      <div className="container">
        <div className="sec-title center">
          <h2>Our Best Price Plan</h2>
          <p>
            We provide best price plan for our customer, check the list now
            <br />
            and select your plan.
          </p>
        </div>

        <div className="row">
          {plans.map((plan) => (
            <div key={plan.id} className="col-lg-4 col-md-6 col-sm-12 pricing-block">
              <div
                className="pricing-block-two wow fadeInUp animated"
                data-wow-delay={plan.delay}
                data-wow-duration="1500ms"
              >
                <div className="pricing-table">
                  <div className="choice-box">Popular Choice</div>
                  <div className="table-header">
                    <h3 className="title">{plan.title}</h3>
                    <div className="text">{plan.text}</div>
                    <h2 className="price">
                      {plan.price}
                      <span> Per Month</span>
                    </h2>
                  </div>

                  <div className="table-content">
                    <ul>
                      {plan.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="table-footer">
                    <Link href="/seo" className="theme-btn">
                      Buy Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
