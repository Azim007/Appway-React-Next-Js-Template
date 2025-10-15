import Link from "next/link";
import Tilt from "../../../components/elements/Tilt";

export default function Feature_Two() {
  return (
    <section className="feature-style-two centred">
        <div className="container">
            <div className="row">
                <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                    <div className="feature-block-one wow flipInY animated" data-wow-delay="00ms" data-wow-duration="1500ms">
                        <Tilt className="inner-box">
                            <div className="hover-content"></div>
                            <div className="icon-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/feature-icon-1.png)" }}></div>
                                <i className="flaticon-smartphone"></i>
                            </div>
                            <h5><Link href="/">Flexiable to Use</Link></h5>
                            <div className="text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</div>
                        </Tilt>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                    <div className="feature-block-one wow flipInY animated" data-wow-delay="300ms" data-wow-duration="1500ms">
                        <Tilt className="inner-box">
                            <div className="hover-content"></div>
                            <div className="icon-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/feature-icon-2.png)" }}></div>
                                <i className="flaticon-seo-and-web"></i>
                            </div>
                            <h5><Link href="/">Fully Responsive</Link></h5>
                            <div className="text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</div>
                        </Tilt>
                    </div>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-12 feature-block">
                    <div className="feature-block-one wow flipInY animated" data-wow-delay="600ms" data-wow-duration="1500ms">
                        <Tilt className="inner-box">
                            <div className="hover-content"></div>
                            <div className="icon-box">
                                <div className="bg-layer" style={{ backgroundImage: "url(assets/images/icons/feature-icon-3.png)" }}></div>
                                <i className="flaticon-app"></i>
                            </div>
                            <h5><Link href="/">Easy to Customize</Link></h5>
                            <div className="text">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</div>
                        </Tilt>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
