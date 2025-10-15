import Link from "next/link";

export default function Pricing() {
  return (
    <section className="pricing-style-four home-15">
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
                            <div className="table-footer"><Link href="/digital-studio">Choose Plan</Link></div>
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
                            <div className="table-footer"><Link href="/digital-studio">Choose Plan</Link></div>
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
                            <div className="table-footer"><Link href="/digital-studio">Choose Plan</Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
