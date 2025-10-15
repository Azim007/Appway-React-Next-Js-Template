import Link from "next/link";
import Tilt from "../../elements/Tilt";

export default function Dashboard() {
  return (
    <section className="dashboard-feature">
        <div className="container">
            <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-12 content-column">
                    <div id="content_block_22">
                        <div className="content-box">
                            <h5>Dashboard features</h5>
                            <div className="sec-title"><h2>How Organizations Use Better startUp</h2></div>
                            <div className="text">The Startup Owner&apos;s Manual walks you, step-by-step, through the tested and proven Customer Development process created by startup expert Steve Blank, unlocking the secrets to building a successful, scalable company.</div>
                            <div className="btn-box"><Link href="/startup" className="theme-btn-two">Learn More</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-7 col-md-12 col-sm-12 inner-column">
                    <div id="content_block_23">
                        <div className="inner-content">
                            <div className="row">
                                <div className="col-lg-6 col-md-6 col-sm-12 feature-column">
                                    <Tilt className="feature-block-one">
                                        <div className="inner-box">
                                            <div className="hover-content"></div>
                                            <div className="icon-box"><i className="flaticon-shield-1"></i></div>
                                            <h3><Link href="/startup">Security Policy</Link></h3>
                                            <div className="text">Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error Getensr nulla pariatur voluptatem?</div>
                                        </div>
                                    </Tilt>
                                    <Tilt className="feature-block-one">
                                        <div className="inner-box">
                                            <div className="hover-content"></div>
                                            <div className="icon-box"><i className="flaticon-dashboard-1"></i></div>
                                            <h3><Link href="/startup">Identify Blind Spots</Link></h3>
                                            <div className="text">Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error Getensr nulla pariatur voluptatem?</div>
                                        </div>
                                    </Tilt>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12 feature-column">
                                    <Tilt className="feature-block-one">
                                        <div className="inner-box">
                                            <div className="hover-content"></div>
                                            <div className="icon-box"><i className="flaticon-seo-and-web-1"></i></div>
                                            <h3><Link href="/startup">Plugins install</Link></h3>
                                            <div className="text">Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error Getensr nulla pariatur voluptatem?</div>
                                        </div>
                                    </Tilt>
                                    <Tilt className="feature-block-one">
                                        <div className="inner-box">
                                            <div className="hover-content"></div>
                                            <div className="icon-box"><i className="flaticon-browser"></i></div>
                                            <h3><Link href="/startup">Automate Boarding</Link></h3>
                                            <div className="text">Ab dolores ea fugiat nesciunt quisquam. Assumenda dolore error Getensr nulla pariatur voluptatem?</div>
                                        </div>
                                    </Tilt>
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
