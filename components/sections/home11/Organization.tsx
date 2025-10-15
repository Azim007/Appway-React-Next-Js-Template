import Link from "next/link";

export default function Organization() {
  return (
    <section className="organization-section centred">
        <div className="container">
            <div className="sec-title center">
                <h2>Why Organizations Love BetterCloud.</h2>
                <p>BetterCloud makes it easy to secure and manage<br />any SaaS or cloud application.</p>
            </div>
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box"><i className="flaticon-intersect"></i></div>
                            <h4><Link href="/cloud-saas">Depth of Integrations</Link></h4>
                            <div className="text">Build granular policies to address critical security threats, without disrupting user workflows.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box"><i className="flaticon-project"></i></div>
                            <h4><Link href="/cloud-saas">Purpose-Built Policies</Link></h4>
                            <div className="text">Build granular policies to address critical security threats, without disrupting user workflows.</div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                    <div className="single-item wow flipInY" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <div className="inner-box">
                            <div className="left-layer"></div>
                            <div className="right-layer"></div>
                            <div className="icon-box"><i className="flaticon-feature"></i></div>
                            <h4><Link href="/cloud-saas">Customizable Orchestration</Link></h4>
                            <div className="text">Build granular policies to address critical security threats, without disrupting user workflows.</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="more-btn"><Link href="/cloud-saas" className="theme-btn-two">Why More</Link></div>
        </div>
    </section>
  );
}
