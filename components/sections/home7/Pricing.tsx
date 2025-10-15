import Link from "next/link";

export default function Pricing() {
  return (
    <section className="pricing-style-two home-7 centred">
        <div className="container">
            <div className="sec-title center">
                <h2>Our Best Price Plan</h2>
                <p>We provide best price plan for our customer check the list now<br />and slect now plan.</p>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                    <div className="pricing-block-two wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="pricing-table">
                            <div className="choice-box">Popular Choice</div>
                            <div className="table-header">
                                <h3 className="title">Standard</h3>
                                <div className="text">on the other hand</div>
                                <h2 className="price">100<span> Per Month</span></h2>
                            </div>
                            <div className="table-content">
                                <ul> 
                                    <li>Free Customer Support</li>
                                    <li>Free installation</li>
                                    <li>Free Back-up</li>
                                    <li>-</li>
                                    <li>-</li>
                                </ul>
                            </div>
                            <div className="table-footer">
                                <Link href="/email-marketing">Buy Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                    <div className="pricing-block-two wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="pricing-table">
                            <div className="choice-box">Popular Choice</div>
                            <div className="table-header">
                                <h3 className="title">Business</h3>
                                <div className="text">on the other hand</div>
                                <h2 className="price">200<span> Per Month</span></h2>
                            </div>
                            <div className="table-content">
                                <ul> 
                                    <li>Free Customer Support</li>
                                    <li>Free installation</li>
                                    <li>Free Back-up</li>
                                    <li>-</li>
                                    <li>-</li>
                                </ul>
                            </div>
                            <div className="table-footer">
                                <Link href="/email-marketing">Buy Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                    <div className="pricing-block-two wow fadeInUp animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="pricing-table">
                            <div className="choice-box">Popular Choice</div>
                            <div className="table-header">
                                <h3 className="title">Executive</h3>
                                <div className="text">on the other hand</div>
                                <h2 className="price">500<span> Per Month</span></h2>
                            </div>
                            <div className="table-content">
                                <ul> 
                                    <li>Free Customer Support</li>
                                    <li>Free installation</li>
                                    <li>Free Back-up</li>
                                    <li>-</li>
                                    <li>-</li>
                                </ul>
                            </div>
                            <div className="table-footer">
                                <Link href="/email-marketing">Buy Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
