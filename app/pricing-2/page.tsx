
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Pricing from "@/components/sections/home3/Pricing";

export default function Pricing_Page_Two() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Pricing 02">
    <section className="pricing-style-four pricing-page">
        <div className="container">
            <div className="sec-title center"><h2>Unmatched Features With<br />Transparent Pricing</h2></div>
            <div className="row">
                <div className="col-lg-9 col-md-12 col-sm-12 pricing-column">
                    <div className="pricing-inner clearfix">
                        <div className="pricing-table">
                            <div className="table-header">
                                <h3 className="title">Start</h3>
                                <h1 className="price"><span>$</span>200</h1>
                                <div className="text">Per Month</div>
                            </div>
                            <div className="table-content">
                                <ul className="clearfix">
                                    <li><i className="fas fa-times"></i></li>
                                    <li><i className="fas fa-times"></i></li>
                                    <li><i className="fas fa-times"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-2">Choose Plan</Link></div>
                        </div>
                        <div className="pricing-table">
                            <div className="table-header">
                                <h3 className="title">PRO</h3>
                                <h1 className="price"><span>$</span>320</h1>
                                <div className="text">Per Month</div>
                            </div>
                            <div className="table-content">
                                <ul className="clearfix">
                                    <li><i className="fas fa-times"></i></li>
                                    <li><i className="fas fa-times"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-2">Choose Plan</Link></div>
                        </div>
                        <div className="pricing-table">
                            <div className="table-header">
                                <h3 className="title">Premium</h3>
                                <h1 className="price"><span>$</span>450</h1>
                                <div className="text">Per Month</div>
                            </div>
                            <div className="table-content">
                                <ul className="clearfix">
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                    <li><i className="fas fa-check"></i></li>
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-2">Choose Plan</Link></div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-3 col-md-12 col-sm-12 feature-column">
                    <div className="feature-inner">
                        <h2>Comparison Features</h2>
                        <ul className="list clearfix">
                            <li>Adding time manually</li>
                            <li>Timeline</li>
                            <li>Tracking time</li>
                            <li>Adding time manually</li>
                            <li>Tracking time</li>
                            <li>Adding time manually</li>
                            <li>Keyboard shortcuts</li>
                            <li>Tags</li>
                            <li>Time formats</li>
                            <li>Pomodoro timer</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <Pricing />
    <Subscribe />
    <Clients />
    </Layout>
  );
}
