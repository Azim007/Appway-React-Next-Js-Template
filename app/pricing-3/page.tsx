
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Clients from "@/components/sections/innerpage/Clients";
import Subscribe from "@/components/sections/home16/Subscribe";
import Pricing from "@/components/sections/home3/Pricing";

export default function Pricing_Page_Three() {

  return (
    <Layout headerStyle={17} footerStyle={10} breadcrumbTitle="Pricing 03">
    <section className="pricing-style-four paricing-page-3">
        <div className="container">
            <div className="sec-title center"><h2>No hidden charge choose<br />your pricing plan</h2></div>
            <div className="row">
                <div className="col-lg-3 col-md-12 col-sm-12 feature-column">
                    <div className="feature-inner">
                        <h2>Unlimited Campaigns</h2>
                        <ul className="list clearfix">
                            <li>Basic Donor Data</li>
                            <li>Team Fundraising</li>
                            <li>Customizable Emails</li>
                            <li>Complex Programs</li>
                        </ul>
                    </div>
                </div>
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
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-3">Choose Plan</Link></div>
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
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-3">Choose Plan</Link></div>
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
                                </ul>
                            </div>
                            <div className="table-footer"><Link href="/pricing-3">Choose Plan</Link></div>
                        </div>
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
