import Link from "next/link";

export default function Hosting() {

  return (
    <section className="best-hosting">
        <div className="container">
            <div className="sec-title center">
                <h3>Best Hosting</h3>
                <h2>Why You Should Choose Us</h2>
            </div>
            <div className="inner-content">
                <div className="row">
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-34.png)" }}></div>
                                <div className="icon-box"><i className="flaticon-trophy"></i></div>
                                <h3><Link href="/web-hosting">Domain Registration and Web Hosting</Link></h3>
                                <div className="text">We have support team for 24/7 operation. They provide help and ongoing assistance at any time.</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="fas fa-long-arrow-alt-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-34.png)" }}></div>
                                <div className="icon-box"><i className="flaticon-startup"></i></div>
                                <h3><Link href="/web-hosting">Website Design and Development</Link></h3>
                                <div className="text">Moving from another host? Our master bolster group is holding on to move your site.</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="fas fa-long-arrow-alt-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                        <div className="single-item wow flipInY" data-wow-delay="600ms" data-wow-duration="1500ms">
                            <div className="inner-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/pattern-34.png)" }}></div>
                                <div className="icon-box"><i className="flaticon-server-1"></i></div>
                                <h3><Link href="/web-hosting">Dedicated Server and Cloud Hosting</Link></h3>
                                <div className="text">LiteSpeed Web Server is a superior HTTP server and known for its elite.</div>
                                <div className="link-btn"><Link href="/web-hosting"><i className="fas fa-long-arrow-alt-right"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
