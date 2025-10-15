'use client'
import { useState } from "react"
import Link from "next/link";
import Image from "next/image";

export default function Pricing() {
  const [activeIndex, setActiveIndex] = useState<number>(1);

  const handleOnClick = (index: number) => {
    setActiveIndex(index);
  }

  return (
    <section className="pricing-section centred">
      <div className="container">
        <div className="sec-title center">
          <h2>Our Best Price Plan</h2>
          <p>We provide best price plan for our customer check the list now<br />and select your plan.</p>
        </div>

        <div className="tabs-box">
          <div className="tabs-content">
            {/* Monthly Tab */}
            <div className={`tab ${activeIndex === 1 ? "active-tab" : ""}`}>
              <div className="row">
                <PricingCard title="Basic" price="05.00" img="/assets/images/icons/price-icon-1.png" features={["One User", "Ui elements 1000", "E-mail support"]} />
                <PricingCard title="Premium" price="25.00" img="/assets/images/icons/price-icon-2.png" features={["One User", "Ui elements 1000", "E-mail support", "Phone Support"]} recommended />
                <PricingCard title="Professional" price="50.00" img="/assets/images/icons/price-icon-3.png" features={["One User", "Ui elements 1000", "E-mail support", "Phone Support"]} />
              </div>
            </div>

            {/* Yearly Tab */}
            <div className={`tab ${activeIndex === 2 ? "active-tab" : ""}`}>
              <div className="row">
                <PricingCard title="Basic" price="30.00" img="/assets/images/icons/price-icon-1.png" features={["One User", "Ui elements 1000", "E-mail support"]} />
                <PricingCard title="Premium" price="60.00" img="/assets/images/icons/price-icon-2.png" features={["One User", "Ui elements 1000", "E-mail support", "Phone Support"]} recommended />
                <PricingCard title="Professional" price="99.00" img="/assets/images/icons/price-icon-3.png" features={["One User", "Ui elements 1000", "E-mail support", "Phone Support"]} />
              </div>
            </div>
          </div>

          {/* Tab Buttons */}
          <div className="tab-btn-box">
            <ul className="tab-btns tab-buttons clearfix">
              <li onClick={() => handleOnClick(1)} className={activeIndex === 1 ? "tab-btn active-btn" : "tab-btn"}>Monthly</li>
              <li onClick={() => handleOnClick(2)} className={activeIndex === 2 ? "tab-btn active-btn" : "tab-btn"}>Yearly</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// PricingCard Component
type PricingCardProps = {
  title: string;
  price: string;
  img: string;
  features: string[];
  recommended?: boolean;
};

function PricingCard({ title, price, img, features, recommended = false }: PricingCardProps) {
  return (
    <div className="col-lg-4 col-md-6 col-sm-12 pricing-column">
      <div className={`pricing-block-one ${recommended ? "recommended-block" : ""}`}>
        <div className="pricing-table">
          <figure className="image">
            <Image src={img} alt={title} width={165} height={175} priority />
          </figure>
          <div className="table-header">
            <h3 className="title">{title}</h3>
            <h2 className="price">{price}<span>/Mo</span></h2>
          </div>
          <div className="table-content">
            <ul>
              {features.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
          <div className="table-footer">
            <Link href="/" className="theme-btn-two">Purchase</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
