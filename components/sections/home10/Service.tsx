import Link from "next/link";

export default function Service() {
  return (
    <section className="service-style-three">
        <div className="image-layer wow slideInLeft" data-wow-delay="00ms" data-wow-duration="1500ms" style={{ backgroundImage: "url(assets/images/icons/shap-12.png)" }}></div>
        <div className="container">
            <div className="inner-container">
                <div className="row">
                    <div className="col-lg-4 col-md-12 col-sm-12 single-column">
                        <div className="sec-title"><h2>Let&apos;s See Features Digital Business</h2></div>
                        <div className="service-block-three wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-3.png)" }}></div>
                                    <i className="flaticon-profit-1"></i>
                                </div>
                                <h3><Link href="/digital-marketing">Marketing Analysis.</Link></h3>
                                <div className="text">Increase web traffic with pay-per click and retargeting advertising for your web pages.</div>
                                <div className="link-btn"><Link href="/digital-marketing"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="service-block-three wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-1.png)" }}></div>
                                    <i className="flaticon-mail"></i>
                                </div>
                                <h3><Link href="/digital-marketing">Social Media</Link></h3>
                                <div className="text">Use customers preferences to engage in strategic conversations and build brand loyalty.</div>
                                <div className="link-btn"><Link href="/digital-marketing"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                        <div className="service-block-three wow fadeInUp" data-wow-delay="600ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-2.png)" }}></div>
                                    <i className="flaticon-checkout"></i>
                                </div>
                                <h3><Link href="/digital-marketing">Ecommerce</Link></h3>
                                <div className="text">Business to business (B2B) or business to consumer (B2C) we have the experience you need to cater to your online consumers.</div>
                                <div className="link-btn"><Link href="/digital-marketing"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="service-block-three wow fadeInUp" data-wow-delay="900ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-4.png)" }}></div>
                                    <i className="flaticon-startup"></i>
                                </div>
                                <h3><Link href="/digital-marketing">SEO & Backlinks.</Link></h3>
                                <div className="text">Grow and continually improve your website’s visibility and ranking with organic search.</div>
                                <div className="link-btn"><Link href="/digital-marketing"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                        <div className="service-block-three wow fadeInUp" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="icon-box">
                                    <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/icon-bg-5.png)" }}></div>
                                    <i className="flaticon-server"></i>
                                </div>
                                <h3><Link href="/digital-marketing">Hosting & Email</Link></h3>
                                <div className="text">Reliable website hosting with professional grade email services. We can even manage your domain names for you!</div>
                                <div className="link-btn"><Link href="/digital-marketing"><i className="far fa-arrow-alt-circle-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
