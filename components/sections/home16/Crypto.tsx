
import Image from "next/image";
import Link from "next/link";

export default function Crypto() {
  const services = [
    {
      id: 1,
      icon: "/assets/images/icons/icon-12.png",
      title: "Encryption",
      delay: "00ms",
      text: "Provide your payout wallet address and callback URL to PayBear API. eiusmod tempor incididunt",
    },
    {
      id: 2,
      icon: "/assets/images/icons/icon-13.png",
      title: "Framework",
      delay: "300ms",
      text: "Provide your payout wallet address and callback URL to PayBear API. eiusmod tempor incididunt",
    },
    {
      id: 3,
      icon: "/assets/images/icons/icon-14.png",
      title: "Transactions",
      delay: "600ms",
      text: "Provide your payout wallet address and callback URL to PayBear API. eiusmod tempor incididunt",
    },
  ];

  return (
    <section className="crypto-service">
      {/* Background Layer */}
      <div
        className="image-layer"
        style={{
          backgroundImage: "url(/assets/images/icons/layer-image-3.png)",
        }}
      ></div>

      <div className="container">
        {/* Section Title */}
        <div className="sec-title center">
          <h2>
            Crypto is the crowdsale service!
            <br />
            What We Offer
          </h2>
        </div>

        <div className="inner-content">
          <div className="row">
            {services.map((service) => (
              <div
                key={service.id}
                className="col-lg-4 col-md-6 col-sm-12 single-column"
              >
                <div
                  className="single-item wow flipInY"
                  data-wow-delay={service.delay}
                  data-wow-duration="1500ms"
                >
                  <div className="inner-box">
                    <figure className="icon-box">
                      <Image
                        src={service.icon}
                        alt={service.title}
                        width={70}
                        height={70}
                      />
                    </figure>
                    <h3>
                      <Link href="/crypto">{service.title}</Link>
                    </h3>
                    <div className="text">{service.text}</div>
                    <div className="btn-box">
                      <Link href="/crypto" className="theme-btn-two">
                        Read More
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
