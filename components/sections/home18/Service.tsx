import Link from "next/link";
export default function Service() {

  return (
    <section className="service-style-four">
        <div className="container">
            <div className="sec-title center">
                <h3>Our Services</h3>
                <h2>What Featured that We Provide</h2>
            </div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInLeft animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-3.png)" }}></div>
                                    <i className="flaticon-profit"></i>
                                </div>
                                <h3><Link href="/web-hosting">Development Server</Link></h3>
                                <div className="text">Get Lightspeed Development Server for your website and fly in the web</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInUp animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-1.png)" }}></div>
                                    <i className="flaticon-shield-2"></i>
                                </div>
                                <h3><Link href="/web-hosting">Web Protection</Link></h3>
                                <div className="text">Best Protection and some tools are provided with our Web servers .</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInRight animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-4.png)" }}></div>
                                    <i className="flaticon-shopping-1"></i>
                                </div>
                                <h3><Link href="/web-hosting">E-commerce Shop</Link></h3>
                                <div className="text">You can build any kind of E-commerce Shop with payment security tools</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInLeft animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-2.png)" }}></div>
                                    <i className="flaticon-money"></i>
                                </div>
                                <h3><Link href="/web-hosting">Money Back Guarantee</Link></h3>
                                <div className="text">We have provided 30 days money back guarantee for our customer</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInUp animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-6.png)" }}></div>
                                    <i className="flaticon-project"></i>
                                </div>
                                <h3><Link href="/web-hosting">Client Satisfaction</Link></h3>
                                <div className="text">Client Satisfaction is our first priority and We are best at it</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 service-block">
                        <div className="service-block-three wow fadeInRight animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-5.png)" }}></div>
                                    <i className="flaticon-support"></i>
                                </div>
                                <h3><Link href="/web-hosting">24/7 Online Support</Link></h3>
                                <div className="text">A Dedicated support team is always ready to provide best support</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
